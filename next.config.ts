import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // How it works and FAQ are sections of the landing page now.
  async redirects() {
    return [
      { source: "/how-it-works", destination: "/#how-it-works", permanent: true },
      { source: "/faq", destination: "/#faq", permanent: true },
    ];
  },
};

export default nextConfig;
