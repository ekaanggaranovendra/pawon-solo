# Ayam Bakar Pawon Solo — Katalog Produk UMKM

Tugas Cloud Computing: Next.js (App Router) + TypeScript + Tailwind CSS + Postgres, di-deploy di Vercel.

## 1. Jalankan di lokal
```bash
npm install
cp .env.example .env.local     # lalu isi DATABASE_URL dengan connection string Neon/Supabase
npm run dev                    # http://localhost:3000
```

## 2. Buat tabel di Postgres
Pilih salah satu:
- Buka SQL Editor di Neon/Supabase, tempel isi `db/schema.sql`, lalu Run.
- Atau biarkan saja: aplikasi menjalankan `CREATE TABLE IF NOT EXISTS` otomatis saat pertama kali dibuka.

## 3. Deploy ke Vercel
1. Push repo ke GitHub (pastikan `.env.local` tidak ikut — sudah ada di `.gitignore`).
2. Vercel Dashboard → Add New → Project → import repo → Deploy.
3. Buka proyek → tab **Storage** → **Create Database** → pilih **Neon** (Marketplace) → hubungkan ke proyek.
   Vercel otomatis membuat environment variable `DATABASE_URL` / `POSTGRES_URL`
   (cek di Settings → Environment Variables).
4. **Redeploy** agar variabel terbaca.

## 4. Preview deployment
```bash
git checkout -b ubah-deskripsi
# ubah sesuatu, lalu
git push -u origin ubah-deskripsi
```
Vercel membuat URL preview sendiri. Buat Pull Request lalu merge ke `main` → deploy produksi otomatis.

## 5. Uji /health
Buka `https://<nama-proyek>.vercel.app/health`
- Berhasil: HTTP 200 `{"status":"ok","database":"connected",...}`
- Gagal: HTTP 500 `{"status":"error","database":"disconnected",...}`

Atau: `curl -i https://<nama-proyek>.vercel.app/health`
