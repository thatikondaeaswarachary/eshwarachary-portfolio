import type { MetadataRoute } from "next";
import { getSiteUrl, hasPublicSiteUrl } from "./site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    ...(hasPublicSiteUrl() ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
