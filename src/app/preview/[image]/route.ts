import renderCard from "@preview/card";
import { previewFilename } from "@preview/metadata";

// Publish just the current JPEG. Old filenames must not resolve to a new card.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ image: previewFilename }];
}

export async function GET() {
  return renderCard();
}
