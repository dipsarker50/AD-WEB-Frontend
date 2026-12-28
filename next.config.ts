import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  reactCompiler: true,

  images: {
    unoptimized: true,

    remotePatterns: [
      {
        protocol: "https",
        hostname: "agrimarket.dipsarker.dev",
        pathname: "/api/storage/products/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "10000",
        pathname: "/storage/products/**",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",

        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
