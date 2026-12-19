import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/system.html",
        destination: "/system",
        permanent: true,
      },
      {
        source: "/protocol.html",
        destination: "/protocol",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
