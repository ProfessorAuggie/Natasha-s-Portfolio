import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { profile, profileImage, shareCard } from "@/data";
import { alt, contentType, size } from "./card";

const url = new URL("/", profile.site);
// Only the image URL changes when the preview is edited.
const version = createHash("sha256")
  .update(readFileSync(join(process.cwd(), "portfolio link preview/card.tsx")))
  .update(readFileSync(join(process.cwd(), "assets", profileImage)))
  .update(alt)
  .update(JSON.stringify(shareCard))
  .digest("hex")
  .slice(0, 12);
export const previewFilename = `natasha-pandey-${version}.jpg`;
const image = new URL(`/preview/${previewFilename}`, profile.site);

export const portfolioMetadata: Metadata = {
  ...shareCard,
  alternates: { canonical: url },
  openGraph: {
    ...shareCard,
    type: "website",
    url,
    siteName: profile.name,
    images: [{ url: image, secureUrl: image, alt, ...size, type: contentType }],
  },
  twitter: {
    card: "summary_large_image",
    ...shareCard,
    images: [{ url: image, alt }],
  },
};
