import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  outputFileTracingIncludes: {
    "/app-ads.txt": ["./app-ads.txt"],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
