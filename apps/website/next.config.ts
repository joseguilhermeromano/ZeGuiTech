import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@zegui/ui', '@zegui/animations', '@zegui/utils', '@zegui/types'],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
