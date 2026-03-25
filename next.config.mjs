/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'task-manager-beta-snowy.vercel.app'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'task-manager-beta-snowy.vercel.app',
        pathname: '/uploads/**',
      },
    ],
  },
};

export default nextConfig;
