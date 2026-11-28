import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a plain site to `out/`, so it runs on
 * GitHub Pages, Vercel, Netlify or any static host.
 *
 * GitHub Pages project sites live under a sub-path (e.g. /portfolio-website).
 * The deploy workflow sets NEXT_PUBLIC_BASE_PATH for that; leave it empty for
 * a root domain or Vercel.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
