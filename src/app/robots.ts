import type { MetadataRoute } from "next";
import { getCanonicalBaseUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getCanonicalBaseUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/go/", "/styleguide", "/prelanders/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
