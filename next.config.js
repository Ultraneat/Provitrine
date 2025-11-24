/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  images: {
    domains: ['localhost'],
  },
  // Désactive le cache pour le déploiement
  experimental: {
    serverActions: true,
  },
  // Configuration pour Netlify
  target: 'serverless',
  // Activation du support des images distantes si nécessaire
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

module.exports = nextConfig;
