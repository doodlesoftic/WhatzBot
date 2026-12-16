import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/pricing-plan", destination: "/pricing", permanent: true },
      { source: "/pricing-plan/", destination: "/pricing", permanent: true },
      { source: "/aboutus", destination: "/about", permanent: true },
      { source: "/aboutus/", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contact-us/", destination: "/contact", permanent: true },
      { source: "/home-ai-software", destination: "/", permanent: true },
      { source: "/home-ai-software/", destination: "/", permanent: true },
      { source: "/refund_returns", destination: "/refund-policy", permanent: true },
      { source: "/refund_returns/", destination: "/refund-policy", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
