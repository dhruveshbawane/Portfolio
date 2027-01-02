import type { NextConfig } from "next";

// The site is exported as static files (out/), so it runs on Vercel, GitHub Pages
// or any plain web server. trailingSlash gives /de/ its own index.html.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  experimental: { globalNotFound: true },
};

export default nextConfig;
