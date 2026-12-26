import type { NextConfig } from "next";

const config: NextConfig = process.env.PORTFOLIO_EXPORT === "true" ? {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
} : {
  poweredByHeader: false,
  devIndicators: false,
  images: { formats: ["image/webp"], minimumCacheTTL: 86400 },
  async headers() {
    return [{
      source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ]
    }];
  },
};
export default config;
