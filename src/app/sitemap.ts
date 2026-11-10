import type { MetadataRoute } from "next";
import { getAllProjectIds } from "@/lib/projects";
import { getPublicRoutes, homeRoute, projectRoute } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

/** Sitemap estático para buscadores y despliegue en soridev.com. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${siteConfig.domain}`;
  const lastModified = new Date();

  return getPublicRoutes(getAllProjectIds()).map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: path === homeRoute ? "monthly" : "weekly",
    priority: path === homeRoute ? 1 : 0.85,
  }));
}
