/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'lh3.googleusercontent.com', // Google profile photos
      'pub-*.r2.dev',               // Cloudflare R2
    ],
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig
