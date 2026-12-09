import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@petshop/shared"],
  // Hide the floating Next.js dev tools button.
  devIndicators: false,
};

export default nextConfig;
