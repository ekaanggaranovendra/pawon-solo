-- Skema tabel produk. Jalankan di SQL Editor Neon/Supabase (opsional:
-- aplikasi juga membuat tabel ini otomatis saat pertama kali dibuka).
CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  price       INTEGER      NOT NULL CHECK (price > 0),
  description TEXT         NOT NULL DEFAULT '',
  image_url   TEXT,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Jika tabel sudah dibuat sebelum fitur foto, jalankan ini:
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Data awal (opsional)
INSERT INTO products (name, price, description) VALUES
  ('Ayam Bakar + Nasi', 25000, 'Ayam bakar bumbu khas Solo dengan nasi hangat dan sambal.'),
  ('Tahu dan Tempe Goreng', 8000, 'Tahu dan tempe goreng renyah, teman makan yang pas.'),
  ('Es Teh Kampul', 6000, 'Es teh manis segar dengan irisan jeruk.'),
  ('Ati Ampela', 7000, 'Ati ampela bacem bakar, gurih dan empuk.');
