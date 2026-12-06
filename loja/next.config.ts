import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Fotos de produto chegam pelo painel: o padrão do Next (1 MB) recusaria foto de celular. 4,5 MB é também o teto de requisição da Vercel. */
  experimental: { serverActions: { bodySizeLimit: "4.5mb" } },
  async redirects() {
    return [
      { source: "/v2", destination: "/", permanent: false },
      { source: "/v3", destination: "/", permanent: false },
    ];
  },
  images: { remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }] },
};

export default nextConfig;
