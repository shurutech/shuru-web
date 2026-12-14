import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // Required for Docker
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "shurutech.com",
        pathname: "/**", // allow all paths
      },
      {
        protocol: "https",
        hostname: "media.shurutech.ai",
        pathname: "/**", // allow all paths
      },
      {
        protocol: "https",
        hostname: "cms.shurutech.ai",
        pathname: "/**", // allow all paths
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blog/:slug",
        destination: "/insights/blog/:slug",
        permanent: true,
      },
      {
        source: "/case-study/:slug",
        destination: "/insights/case-study/:slug",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/insights/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
