"use server";

import { revalidatePath } from "next/cache";
import { insertProduct } from "@/lib/db";

export type FormState = { ok: boolean; message: string };

export async function addProduct(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const priceRaw = String(formData.get("price") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!name) return { ok: false, message: "Nama produk wajib diisi." };
  if (name.length > 100)
    return { ok: false, message: "Nama produk maksimal 100 karakter." };

  const price = Number(priceRaw);
  if (!priceRaw || !Number.isInteger(price) || price <= 0)
    return { ok: false, message: "Harga harus berupa angka bulat positif." };
  if (price > 2_000_000_000)
    return { ok: false, message: "Harga terlalu besar." };

  try {
    await insertProduct(name, price, description.slice(0, 500));
  } catch {
    return {
      ok: false,
      message: "Produk gagal disimpan. Periksa koneksi database.",
    };
  }

  revalidatePath("/");
  return { ok: true, message: `"${name}" berhasil disimpan.` };
}
