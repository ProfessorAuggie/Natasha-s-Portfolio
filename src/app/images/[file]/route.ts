import { readFile } from "node:fs/promises";
import path from "node:path";
import { doodleImage, profileImage, workSamples } from "@/data";

// Only generate files published by the portfolio. Source artwork stays offline.
export const dynamicParams = false;
export const dynamic = "force-static";

const published = new Set([
  "/images/icon.svg",
  profileImage,
  doodleImage,
  ...workSamples.flatMap(({ image, result }) => [image, result]),
]);

export function generateStaticParams() {
  return [...published].flatMap((url) =>
    url?.startsWith("/images/") ? [{ file: path.basename(url) }] : [],
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  if (!published.has("/images/" + file))
    return new Response(null, { status: 404 });
  const bytes = await readFile(path.join(process.cwd(), "assets/images", file));
  const type = file.endsWith(".svg") ? "svg+xml" : path.extname(file).slice(1);
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": "image/" + type },
  });
}
