import { Pool } from "pg";

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  image_url: string | null;
};

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
  pgReady?: Promise<void>;
};

function getPool(): Pool {
  // Kredensial HANYA dibaca dari environment variable.
  const raw = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  if (!raw) {
    throw new Error("Environment variable DATABASE_URL belum diatur.");
  }

  if (!globalForPg.pgPool) {
    const url = new URL(raw);
    const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);
    // Hapus parameter sslmode agar pengaturan ssl di bawah yang dipakai.
    url.searchParams.delete("sslmode");

    globalForPg.pgPool = new Pool({
      connectionString: url.toString(),
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 3, // kecil, cocok untuk serverless
    });
  }
  return globalForPg.pgPool;
}

/** Membuat tabel jika belum ada (sama dengan db/schema.sql). */
function ensureTable(): Promise<void> {
  if (!globalForPg.pgReady) {
    globalForPg.pgReady = getPool()
      .query(
        `CREATE TABLE IF NOT EXISTS products (
           id          SERIAL PRIMARY KEY,
           name        VARCHAR(100) NOT NULL,
           price       INTEGER      NOT NULL CHECK (price > 0),
           description TEXT         NOT NULL DEFAULT '',
           created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
         )`
      )
      .then(() =>
        getPool().query(
          "ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT"
        )
      )
      .then(() => undefined)
      .catch((err) => {
        globalForPg.pgReady = undefined; // coba lagi pada request berikutnya
        throw err;
      });
  }
  return globalForPg.pgReady;
}

export async function listProducts(): Promise<Product[]> {
  await ensureTable();
  const { rows } = await getPool().query<Product>(
    "SELECT id, name, price, description, image_url FROM products ORDER BY created_at DESC, id DESC"
  );
  return rows;
}

export async function insertProduct(
  name: string,
  price: number,
  description: string,
  imageUrl: string | null = null
): Promise<void> {
  await ensureTable();
  await getPool().query(
    "INSERT INTO products (name, price, description, image_url) VALUES ($1, $2, $3, $4)",
    [name, price, description, imageUrl]
  );
}

export async function pingDatabase(): Promise<void> {
  await getPool().query("SELECT 1");
}

/** Menghapus produk dan mengembalikan URL fotonya (jika ada). */
export async function deleteProductById(id: number): Promise<string | null> {
  await ensureTable();
  const { rows } = await getPool().query<{ image_url: string | null }>(
    "DELETE FROM products WHERE id = $1 RETURNING image_url",
    [id]
  );
  return rows[0]?.image_url ?? null;
}
