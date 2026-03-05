import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images : {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'https://www.clipartmax.com/png/full/71-713336_harry-potter-logo-harry-potter-logo-png.png',
        pathname: '/image/harrypotter'
      },
    ],
  },
};

export default nextConfig;
