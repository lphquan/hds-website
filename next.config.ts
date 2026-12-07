import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // /wix was the draft of this look; it is now the home page.
  async redirects() {
    return [{ source: '/wix', destination: '/', permanent: false }];
  },
};

export default nextConfig;
