/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["sharp", "zlib"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/epsteinclicker.embed',
        destination: '/game/epsteinclicker/index.html',
      },
      {
        source: '/sofloWheelieLife.embed',
        destination: '/game/soFlowheelielife/index.html',
      },
      {
        source: '/street-wheelie.embed',
        destination: '/game/streetWheelie/index.html',
      },
      {
        source: '/stickman-bike.embed',
        destination: '/game/stickmanbike/index.html',
      },
      {
        source: '/wheelie-life.embed',
        destination: '/game/wheelielife/index.html',
      },
    ];
  },
};

module.exports = nextConfig;