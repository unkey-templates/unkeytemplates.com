import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Screenshots are mostly text, so they get a higher quality than the default of 75.
    qualities: [75, 90],
  },
};

export default nextConfig;
