"use client";

import { useActionState, useEffect, useRef } from "react";
import { addProduct, type FormState } from "./actions";

const initial: FormState = { ok: false, message: "" };
const SARAN = [
  "Ayam Bakar + Nasi",
  "Tahu dan Tempe Goreng",
  "Es Teh Kampul",
  "Ati Ampela",
];

const field =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm placeholder:text-stone-400 focus:border-pawon";

export default function ProductForm() {
  const [state, action, pending] = useActionState(addProduct, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Nama produk
        </label>
        <input
          id="name"
          name="name"
          list="saran-menu"
          required
          maxLength={100}
          placeholder="Contoh: Ayam Bakar + Nasi"
          className={field}
        />
        <datalist id="saran-menu">
          {SARAN.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      </div>

      <div>
        <label htmlFor="price" className="mb-1 block text-sm font-medium">
          Harga (Rp)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          inputMode="numeric"
          required
          min={1}
          step={1}
          placeholder="25000"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium">
          Deskripsi <span className="font-normal text-stone-500">(opsional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          maxLength={500}
          placeholder="Keterangan singkat produk"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="image" className="mb-1 block text-sm font-medium">
          Foto <span className="font-normal text-stone-500">(opsional)</span>
        </label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className={`${field} file:mr-3 file:rounded-md file:border-0 file:bg-stone-100 file:px-3 file:py-1.5 file:text-sm`}
        />
        <p className="mt-1 text-xs text-stone-500">JPG, PNG, atau WebP. Maksimal 4 MB.</p>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-pawon px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-pawon-dark disabled:opacity-60"
      >
        {pending ? "Menyimpan…" : "Simpan produk"}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={`min-h-5 text-sm ${state.ok ? "text-emerald-700" : "text-bara"}`}
      >
        {state.message}
      </p>
    </form>
  );
}
