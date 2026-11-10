import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/** Robots.txt para indexación del sitio estático. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${siteConfig.domain}`;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
