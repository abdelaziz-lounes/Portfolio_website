import type { NextConfig } from "next";

// Set by the GitHub Pages workflow (e.g. "/Portfolio_website"); empty for local dev / root domains.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The site is 100% static: build to ./out so any free static host can serve it.
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
