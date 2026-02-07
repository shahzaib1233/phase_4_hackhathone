/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Changed to export for static build
  images: {
    domains: ['localhost', 'your-backend-domain.com'],
  },
  trailingSlash: true, // Recommended for static exports
};

module.exports = nextConfig;