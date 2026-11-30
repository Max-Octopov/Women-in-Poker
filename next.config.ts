import type { NextConfig } from "next";

// Static export: `npm run build` writes a self-contained site to /out,
// which can be hosted on Vercel or uploaded as-is to go.octopipoker.ai.
// `npm run build:go` builds the copy for go.octopipoker.ai/women-in-poker/ (repo
// Octopi-Poker/octopi-landings): served from a subfolder, with GA4 + Meta Pixel.
// Plain `npm run build` (Vercel portfolio) stays at the root and without tracking.
const goBuild = process.env.npm_lifecycle_event === "build:go";

const nextConfig: NextConfig = {
  output: "export",
  basePath: goBuild ? "/women-in-poker" : undefined,
  env: { BUILD_TARGET: goBuild ? "go" : "default" },
  trailingSlash: true,
  images: { unoptimized: true },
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
