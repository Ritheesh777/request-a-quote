import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  // The photos are about 1,600 px wide, so larger versions would only add weight.
  images: { deviceSizes: [420, 640, 828, 1080, 1440, 1672] },
  turbopack: {
    // Packages are installed once, in the project folder above this one.
    root: path.join(import.meta.dirname, ".."),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
