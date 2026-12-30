import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: "4mb" } }, // room for four shrunk photos
  async redirects() {
    return [
      { source: "/book-appointment", destination: "/contact", permanent: true },
      // Temporary until there are real job photos and real reviews.
      { source: "/gallery", destination: "/services", permanent: false },
      { source: "/reviews", destination: "/about", permanent: false },
    ];
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
};

export default config;
