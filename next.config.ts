import type { NextConfig } from "next";

/** Sitio 100 % estático: `next build` genera HTML en `out/` listo para CDN o hosting estático. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
