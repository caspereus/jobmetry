import type { MetadataRoute } from "next";

import { getBlogPosts } from "@/lib/blog";
import { LOCALES } from "@/lib/i18n/config";
import { getPublicPath } from "@/lib/i18n/paths";
import { absoluteUrl } from "@/lib/site";

const staticRoutes = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/kalkulator-pph-21", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/login", changeFrequency: "monthly" as const, priority: 0.5 },
  { path: "/register", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.flatMap((route) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(getPublicPath(route.path, locale)),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
  );

  const blogEntries: MetadataRoute.Sitemap = getBlogPosts().flatMap((post) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(getPublicPath(`/blog/${post.slug}`, locale)),
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  return [...staticEntries, ...blogEntries];
}
