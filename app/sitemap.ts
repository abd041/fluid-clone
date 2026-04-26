import type { MetadataRoute } from "next";
import {
  INTERNAL_MARKETING_PATHS,
  pathToSegments,
  segmentsToPathname,
} from "@/lib/siteRoutes";
import { getSiteUrl } from "@/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl().origin;
  const now = new Date();

  const home: MetadataRoute.Sitemap[number] = {
    url: `${base}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1,
  };

  const inner: MetadataRoute.Sitemap = INTERNAL_MARKETING_PATHS.map((path) => ({
    url: `${base}${segmentsToPathname(pathToSegments(path))}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [home, ...inner];
}
