import { copyFile, mkdir, readdir, unlink } from "node:fs/promises";
import { basename } from "node:path";
import {
  doodleImage,
  orvanaInstagram,
  projectCovers,
  profileImage,
  workSamples,
} from "../src/data.ts";

// Publish only referenced artwork. Vercel can resize static public files.
const files = new Set(["icon.svg"]);
for (const url of [
  profileImage,
  doodleImage,
  orvanaInstagram.logo,
  ...orvanaInstagram.posts.map(({ image }) => image),
  ...orvanaInstagram.reels.map(({ poster }) => poster),
  ...orvanaInstagram.highlights.map(({ cover }) => cover),
  ...Object.values(projectCovers).flat(),
  ...workSamples.flatMap(({ image, result }) => [image, result]),
]) {
  if (!url?.startsWith("/images/")) continue;
  const file = basename(url);
  if (url !== "/images/" + file || !/\.(jpeg|png|webp|svg)$/.test(file))
    throw new Error("Invalid portfolio image path " + url);
  files.add(file);
}

await mkdir("public/images", { recursive: true });
for (const file of files)
  await copyFile("assets/images/" + file, "public/images/" + file);

// Remove stale generated copies when a sample is unpublished.
for (const file of await readdir("public/images"))
  if (!files.has(file) && /\.(jpeg|png|webp|svg)$/.test(file))
    await unlink("public/images/" + file);
