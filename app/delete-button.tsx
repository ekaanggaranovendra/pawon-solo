"use client";

import { useTransition } from "react";
import { deleteProduct } from "./actions";

export default function DeleteButton({ id, name }: { id: number; name: string }) {
  const [pending, start] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      aria-label={`Hapus ${name}`}
      onClick={() => {
        if (!window.confirm(`Hapus menu "${name}"?`)) return;
        start(async () => {
          await deleteProduct(id);
        });
      }}
      className="shrink-0 rounded-md border border-stone-300 px-2.5 py-1 text-xs font-medium text-stone-600 transition hover:border-bara hover:text-bara disabled:opacity-50"
    >
      {pending ? "Menghapus…" : "Hapus"}
    </button>
  );
}
