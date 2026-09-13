import type { NextConfig } from 'next';

export default function nextHeaderPlugin(nextConfig: NextConfig) {
  // nextConfig.headers = async () => {
  //   return [
  //     {
  //       source: '/(.*)',
  //       headers: [
  //         // X-Content-Type-Options: nosniff
  //         {
  //           key: 'X-Content-Type-Options',
  //           value: 'nosniff',
  //         },

  //         // Strict-Transport-Security
  //         {
  //           key: 'Strict-Transport-Security',
  //           value: 'max-age=31536000; includeSubDomains; preload',
  //         },

  //         // Cross-Origin-Embedder-Policy disabled
  //         {
  //           key: 'Cross-Origin-Embedder-Policy',
  //           value: 'unsafe-none',
  //         },

  //         // Content-Security-Policy disabled (intentionally omitted)
  //       ],
  //     },
  //   ];
  // };

  return nextConfig;
}
