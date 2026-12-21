import type { MetadataRoute } from "next";
import { getAllVerticals } from "@/lib/content";
import { getCanonicalBaseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalBaseUrl();
  const now = new Date();

  const staticPaths = [
    "/",
    "/about",
    "/services",
    "/advertisers",
    "/publishers",
    "/quality-compliance",
    "/verticals",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
  ];

  const verticalPaths = getAllVerticals().map((v) => `/verticals/${v.slug}`);

  // Pre-landers (/go/* and /prelanders/*) are intentionally excluded (noindex, nofollow).
  return [...staticPaths, ...verticalPaths].map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : staticPaths.includes(route) ? 0.8 : 0.7,
  }));
}
