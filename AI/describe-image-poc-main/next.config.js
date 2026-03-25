/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    images: {
      domains: ["cdn.ezmall.com","cdn3.ezmall.com","cdndocument.ezmall.com","cdn1.turbineproject.in"],
    },
    experimental: {
      appDir: true,
    },
    async rewrites() {
      return [
        {
          source: "/attachments/:path*",
          destination: "https://cdn.discordapp.com/attachments/:path*",
        },
        {
          source: "/ephemeral-attachments/:path*",
          destination: "https://cdn.discordapp.com/ephemeral-attachments/:path*",
        },
      ];
    },
  }
  
  module.exports = nextConfig
  