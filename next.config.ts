import type { NextConfig } from "next";

/**
 * Aba Vendors Hub
 *
 * Deployed as a fully static export so it can be hosted on GitHub Pages.
 * Set NEXT_PUBLIC_BASE_PATH when serving from a repository subpath
 * (e.g. "/aba-vendors-hub"); leave it unset for a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // GitHub Pages has no image optimisation server. We ship pre-sized assets.
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
