import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  transpilePackages: ['@zegui/ui', '@zegui/animations', '@zegui/utils', '@zegui/types'],
  images: {
    formats: ['image/avif', 'image/webp'],
    // A Image Optimization API precisa de um servidor Node em runtime, o
    // que não existe em `output: 'export'` (arquivos estáticos servidos
    // direto por um host/CDN) — sem isso o build falha.
    unoptimized: true,
  },
};

export default nextConfig;
