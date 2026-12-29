import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // CSS vai dentro do HTML: a primeira pintura não espera outro download.
    inlineCss: true,
  },
};

export default nextConfig;
