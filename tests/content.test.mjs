import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  dossiers,
  modules,
  orvanaInstagram,
  presentation,
  projectCovers,
  projectOrder,
  workSamples,
} from "../src/data.ts";

const slugs = dossiers.map(({ slug }) => slug);

test("every case study appears exactly once in the grid and deck", () => {
  assert.equal(new Set(slugs).size, slugs.length, "Duplicate case study slug");
  const expected = slugs.toSorted();
  assert.deepEqual(projectOrder.toSorted(), expected);
  assert.deepEqual(Object.keys(projectCovers).sort(), expected);
  assert.deepEqual(Object.keys(presentation.chapters).sort(), expected);
  for (const [slug, slide] of Object.entries(presentation.chapters)) {
    assert.ok(
      Number.isInteger(slide) && slide > 0 && slide <= presentation.slideCount,
      "Invalid presentation chapter for " + slug,
    );
  }
});

test("navigation targets and sample references are valid", () => {
  const ids = modules.map(([id]) => id);
  assert.equal(new Set(ids).size, ids.length, "Duplicate section ID");
  for (const sample of workSamples) {
    assert.ok(
      slugs.includes(sample.slug),
      "Unknown project for " + sample.title,
    );
  }
  for (const { postId } of orvanaInstagram.highlights) {
    if (postId) {
      assert.ok(
        orvanaInstagram.posts.some(({ id }) => id === postId),
        postId,
      );
    }
  }
});

test("each cover, post, highlight and reel has a local source", () => {
  const sources = [
    ...Object.values(projectCovers).flat(),
    ...orvanaInstagram.highlights.map(({ cover }) => cover),
    ...orvanaInstagram.posts.map(({ image }) => image),
    ...orvanaInstagram.reels.flatMap(({ poster, video }) => [poster, video]),
  ];
  for (const source of new Set(sources)) {
    const root = source.startsWith("/images/") ? "assets" : "public";
    assert.ok(existsSync(join(root, source)), "Missing file " + source);
  }
});
