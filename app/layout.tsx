import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayam Bakar Pawon Solo | Katalog Menu",
  description:
    "Katalog menu Ayam Bakar Pawon Solo — ayam bakar bumbu khas Solo. Tugas Cloud Computing di Vercel.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
