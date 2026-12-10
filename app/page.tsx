import Image from "next/image";
import ProductForm from "./product-form";
import { listProducts, type Product } from "@/lib/db";

export const dynamic = "force-dynamic";

const rupiah = (n: number) => "Rp" + new Intl.NumberFormat("id-ID").format(n);

export default async function Home() {
  let products: Product[] = [];
  let dbError = false;
  try {
    products = await listProducts();
  } catch {
    dbError = true;
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-5 sm:px-8">
      <header className="flex flex-col items-center gap-4 border-b border-stone-200 py-8 text-center sm:flex-row sm:text-left">
        <Image
          src="/logo.png"
          alt="Logo Ayam Bakar Pawon Solo"
          width={132}
          height={132}
          priority
          className="h-32 w-32 shrink-0"
        />
        <div>
          <p className="text-sm text-stone-600">Katalog menu</p>
          <h1 className="font-serif-pawon text-4xl font-bold text-pawon sm:text-5xl">
            Ayam Bakar Pawon Solo
          </h1>
          <p className="mt-2 max-w-xl text-stone-700">
            Ayam bakar bumbu khas Solo, dimasak di atas bara dengan resep keluarga.
            Lengkap dengan tahu-tempe goreng, ati ampela, dan es teh kampul.
          </p>
        </div>
      </header>

      <main className="grid flex-1 gap-6 py-8 md:grid-cols-[320px_1fr]">
        <section
          aria-labelledby="judul-form"
          className="h-fit rounded-xl border border-stone-200 bg-white p-5"
        >
          <h2 id="judul-form" className="font-serif-pawon text-xl font-bold text-pawon">
            Tambah produk
          </h2>
          <p className="mb-4 text-sm text-stone-500">Data disimpan ke database Postgres.</p>
          <ProductForm />
        </section>

        <section aria-labelledby="judul-daftar">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 id="judul-daftar" className="font-serif-pawon text-xl font-bold text-pawon">
              Daftar produk
            </h2>
            <span className="text-sm text-stone-600">{products.length} produk</span>
          </div>

          {dbError ? (
            <p className="rounded-xl border border-bara/40 bg-red-50 p-4 text-sm text-bara">
              Database belum terhubung. Atur DATABASE_URL di environment variable,
              lalu muat ulang halaman.
            </p>
          ) : products.length === 0 ? (
            <p className="rounded-xl border border-dashed border-stone-300 p-6 text-sm text-stone-600">
              Belum ada produk. Isi formulir di samping untuk menambahkan menu pertama.
            </p>
          ) : (
            <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
              {products.map((p) => (
                <li key={p.id} className="flex items-start justify-between gap-4 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="font-semibold">{p.name}</p>
                    {p.description && (
                      <p className="text-sm text-stone-600">{p.description}</p>
                    )}
                  </div>
                  <p className="shrink-0 font-semibold text-pawon">{rupiah(p.price)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="flex flex-col gap-1 border-t border-stone-200 py-5 text-sm text-stone-600 sm:flex-row sm:justify-between">
        <p>Dibuat oleh Novendra Eka Anggara, NIM 241011700427</p>
        <p>Tugas Cloud Computing, di-deploy di Vercel</p>
      </footer>
    </div>
  );
}
