/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Izinkan upload foto lewat formulir (batas Vercel Functions: 4,5 MB)
    serverActions: { bodySizeLimit: "4.5mb" },
  },
};
export default nextConfig;
