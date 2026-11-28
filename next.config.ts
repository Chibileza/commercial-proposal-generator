import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // react-pdf works on client only
  serverExternalPackages: ["@react-pdf/renderer"],
};

export default nextConfig;
