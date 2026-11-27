import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Allow server actions and external packages
  serverExternalPackages: ["pdf-parse", "mammoth"],
};

export default nextConfig;
