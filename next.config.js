/** @type {import('next').NextConfig} */
const nextConfig = {
  // Analytics
  assetPrefix: '',

  // Performance
  compress: true,
  swcMinify: true,

  // Image optimization
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
    formats: ['image/avif', 'image/webp'],
  },

  // Static export for Cloudflare Workers (static assets)
  output: 'export',
};

module.exports = nextConfig;
