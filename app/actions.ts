"use server";

import { revalidatePath } from "next/cache";
import { put, del } from "@vercel/blob";
import { insertProduct, deleteProductById } from "@/lib/db";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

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

  // Foto (opsional) -> Vercel Blob
  let imageUrl: string | null = null;
  const file = formData.get("image");
  if (file && typeof file !== "string" && file.size > 0) {
    if (!IMAGE_TYPES.includes(file.type))
      return { ok: false, message: "Foto harus berformat JPG, PNG, atau WebP." };
    if (file.size > MAX_IMAGE_BYTES)
      return { ok: false, message: "Ukuran foto maksimal 4 MB." };
    if (!process.env.BLOB_READ_WRITE_TOKEN)
      return {
        ok: false,
        message: "Penyimpanan foto belum diatur (BLOB_READ_WRITE_TOKEN).",
      };
    try {
      const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-60);
      const blob = await put(`menu/${safe}`, file, {
        access: "public",
        addRandomSuffix: true,
      });
      imageUrl = blob.url;
    } catch {
      return { ok: false, message: "Foto gagal diunggah. Coba lagi." };
    }
  }

  try {
    await insertProduct(name, price, description.slice(0, 500), imageUrl);
  } catch {
    return {
      ok: false,
      message: "Produk gagal disimpan. Periksa koneksi database.",
    };
  }

  revalidatePath("/");
  return {
    ok: true,
    message: `"${name}" berhasil disimpan${imageUrl ? " dengan foto" : " (tanpa foto)"}.`,
  };
}

export async function deleteProduct(id: number): Promise<void> {
  if (!Number.isInteger(id) || id <= 0) return;
  const imageUrl = await deleteProductById(id);
  if (imageUrl && process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await del(imageUrl); // hapus juga file fotonya dari Blob
    } catch {
      // abaikan: data produk sudah terhapus
    }
  }
  revalidatePath("/");
}
