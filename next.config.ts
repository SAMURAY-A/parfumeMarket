import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'la.louisvuitton.com',
      },
      {
        protocol: 'https',
        hostname: 'us.louisvuitton.com',
      },
    ],
  },
};

export default nextConfig;
