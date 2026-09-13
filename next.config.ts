import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  compress: true,
  distDir: 'dist',
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
};

export default nextConfig;
