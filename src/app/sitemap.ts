import type { MetadataRoute } from "next";
import { caseStudies } from "../caseStudies";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://natasha-portfolio.vercel.app";
  return [
    { url: base },
    ...caseStudies.map((study) => ({ url: `${base}/work/${study.slug}` })),
  ];
}
