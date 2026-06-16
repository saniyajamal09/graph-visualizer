import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",   // enables static HTML export for Netlify / GitHub Pages
  trailingSlash: true,
};

export default nextConfig;
