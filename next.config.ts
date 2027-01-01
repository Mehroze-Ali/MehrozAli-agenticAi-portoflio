import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // the phone loops never change under the same name
  headers: async () => [{ source: "/loops/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }],
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
