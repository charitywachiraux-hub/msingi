import type { NextConfig } from "next";
import path from "node:path";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// The plugin is passed by path, as Turbopack needs (functions can't cross into Rust).
const withMDX = createMDX({
  options: {
    remarkPlugins: [path.resolve("mdx/remark-keep-code-indent.mjs")],
  },
});

export default withMDX(nextConfig);
