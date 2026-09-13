import type { NextConfig } from 'next';

export default function nextImagePlugin(nextConfig: NextConfig) {
  const ALLOWED_HOSTS = [
    'localhost',
    '127.0.0.1',
    'images.unsplash.com',
    'ik.imagekit.io',
    'storage.googleapis.com',
  ];
  nextConfig.images = {
    remotePatterns: ALLOWED_HOSTS.map((hostname) => ({ hostname })),
    // Prefer AVIF over the WebP-only default for better compression; encoded once per size then cached
    formats: ['image/avif', 'image/webp'],
    // Next 16 only serves qualities on this allowlist (default [75]); 50 enables stronger compression for large photos
    qualities: [50, 75],
  };
  return nextConfig;
}
