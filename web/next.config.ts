import type { NextConfig } from "next";

const releaseOrigin = "https://pressure-releases.hvm-strategies.workers.dev";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    return [
      { source: "/install.sh", destination: `${releaseOrigin}/install.sh` },
      { source: "/bin/:path*", destination: `${releaseOrigin}/bin/:path*` },
    ];
  },
};

export default nextConfig;
