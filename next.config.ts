import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site — `next build` emits a deployable `out/` directory.
  output: "export",
  trailingSlash: true,
  images: {
    // Images are pre-optimised WebP files in /public/images.
    unoptimized: true,
  },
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
