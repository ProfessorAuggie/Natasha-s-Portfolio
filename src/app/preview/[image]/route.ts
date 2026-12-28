import renderCard from "../../../../portfolio link preview/card";
import { previewFilename } from "../../../../portfolio link preview/metadata";

// Publish just the current JPEG. Old filenames must not resolve to a new card.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ image: previewFilename }];
}

export async function GET() {
  return renderCard();
}
