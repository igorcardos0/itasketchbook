import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Fotos de produto chegam pelo painel: o padrão do Next (1 MB) recusaria foto de celular. 4,5 MB é também o teto de requisição da Vercel. */
  experimental: { serverActions: { bodySizeLimit: "4.5mb" } },
  images: { remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }] },
};

export default nextConfig;
