import type { MetadataRoute } from "next";
import { projects, projectHref } from "../data/projects";
import { serviceDetails } from "../data/copy";
import { HOMEPAGE_ONLY } from "../lib/routes";
import { SITE_URL } from "../lib/site";

/**
 * Every public page: the main pages, the four service pages and each
 * project page. Built from the same data as the site, so a new project
 * appears here on its own. While the pre-launch gate is on, only the
 * homepage is listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const home = { url: `${SITE_URL}/`, changeFrequency: "monthly" as const, priority: 1 };
  if (HOMEPAGE_ONLY) return [home];

  return [
    home,
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.7 },
    ...serviceDetails.map((s) => ({
      url: `${SITE_URL}/work/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...projects.map((p) => ({
      url: `${SITE_URL}${projectHref(p)}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
