import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.tvmaze.com"
      }
    ],
    dangerouslyAllowLocalIP: true
  }
};

export default nextConfig;
