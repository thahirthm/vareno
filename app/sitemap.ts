import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { allPages } from "@/data/navigation";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages.map((p) => ({
    url: `${SITE_URL}${p.href}`,
    changeFrequency: "monthly",
    priority: p.href === "/" ? 1 : 0.7,
  }));
}
