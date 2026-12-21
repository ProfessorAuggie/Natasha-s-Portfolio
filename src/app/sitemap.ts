import type { MetadataRoute } from "next";
import { caseStudies, profile } from "../data";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.site;
  return [
    { url: base },
    ...caseStudies.map((study) => ({ url: `${base}/work/${study.slug}` })),
  ];
}
