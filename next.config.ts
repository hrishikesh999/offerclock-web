import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/offerclock-launch.html" }],
    };
  },
};

export default nextConfig;
