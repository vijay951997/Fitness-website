import type { MetadataRoute } from "next";
import { landingPages } from "@/config/landing";
import { site } from "@/config/site";

/** Required by `output: "export"` — generated once at build time. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...landingPages.map(({ slug }) => ({
      url: `${site.url}/${slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${site.url}/calorie-calculator/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
