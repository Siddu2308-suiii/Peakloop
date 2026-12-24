import type { NextConfig } from "next";

const isLocalWindows = process.platform === "win32" && !process.env.VERCEL;

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  ...(isLocalWindows
    ? {
        experimental: {
          cpus: 1,
          webpackBuildWorker: false,
        },
      }
    : {}),
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/system",
        destination: "/#approach",
        permanent: true,
      },
      {
        source: "/system.html",
        destination: "/#approach",
        permanent: true,
      },
      {
        source: "/protocol",
        destination: "/#approach",
        permanent: true,
      },
      {
        source: "/protocol.html",
        destination: "/#approach",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
