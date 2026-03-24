import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cards-forge.b-cdn.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
