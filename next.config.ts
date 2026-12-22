import type { NextConfig } from "next";
import { LOCALES } from "./src/i18n/locales";

const LANGS = LOCALES.map((l) => l.code).join("|");

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75], minimumCacheTTL: 60 * 60 * 24 * 30 },
  poweredByHeader: false,
  // English has no prefix: /journeys is served by /en/journeys, and /zh/journeys and /ja/journeys sit beside it.
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: true }, { source: "/en/:path*", destination: "/:path*", permanent: true }];
  },
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/en" }, { source: `/:path((?!(?:${LANGS}|api|_next)(?:/|$))(?!.*\\.).*)`, destination: "/en/:path" }], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
