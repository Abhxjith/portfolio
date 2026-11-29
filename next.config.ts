import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Christmas invite is a single static page in public/invite.
  async rewrites() {
    return [
      { source: "/invite", destination: "/invite/index.html" },
      // /invite/Maya-Rose shows Maya Rose's envelope; the page reads the name from the address
      { source: "/invite/:name", destination: "/invite/index.html" },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
