import type { Metadata } from "next";
import { profile, shareCard } from "@/data";

// Give chat previews a distinct URL even when the app drops query strings.
export function portfolioMetadata(path: "/" | "/portfolio"): Metadata {
  const url = new URL(path, profile.site);
  const image = new URL("/natasha-pandey-portfolio.jpg", profile.site);
  const alt = profile.name + " · " + profile.role + " · Portfolio";
  return {
    ...shareCard,
    alternates: { canonical: url },
    openGraph: {
      ...shareCard,
      type: "website",
      url,
      siteName: profile.name,
      images: [
        {
          url: image,
          secureUrl: image,
          alt,
          width: 1200,
          height: 630,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      ...shareCard,
      images: [{ url: image, alt }],
    },
  };
}
