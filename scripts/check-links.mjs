import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  dossiers,
  nykaaPitchDeckUrl,
  presentation,
  profile,
  workSamples,
} from "../src/data.ts";

const routes = [
  "/",
  "/portfolio",
  ...dossiers.map((item) => "/work/" + item.slug),
];
const pages = new Map();
const external = new Set();
const failures = new Set();

for (const route of routes) {
  const path = route === "/" ? "/index" : route;
  const html = readFileSync(".next/server/app" + path + ".html", "utf8");
  pages.set(route, html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""));
}

function check(href, route = "/") {
  if (!href || href.startsWith("mailto:")) return;
  const url = new URL(href.replaceAll("&amp;", "&"), profile.site + route);
  if (url.origin !== profile.site) {
    external.add(url.href);
    return;
  }
  const path = decodeURIComponent(url.pathname);
  const page = pages.get(path);
  if (page !== undefined) {
    if (!url.hash || page.includes('id="' + url.hash.slice(1) + '"')) return;
  } else if (existsSync(join("public", path))) {
    return;
  }
  failures.add(route + " → " + href);
}

for (const [route, html] of pages) {
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    check(match[1], route);
  }
}

for (const sample of workSamples) {
  [sample.href, sample.image, sample.result, sample.video].forEach((link) =>
    check(link),
  );
}
check(nykaaPitchDeckUrl);
check(presentation.pdf);
check(presentation.pptx);
check(profile.resume);

if (process.argv.includes("--external")) {
  for (const href of external) {
    try {
      const response = await fetch(href, {
        signal: AbortSignal.timeout(10000),
      });
      await response.body?.cancel();
      if ([404, 410].includes(response.status)) failures.add(href);
      else if (!response.ok) console.warn("Review", response.status, href);
    } catch {
      console.warn("Could not verify", href);
    }
  }
}
if (failures.size) {
  console.error("Broken links", [...failures]);
  process.exitCode = 1;
} else {
  console.log("Checked internal links and samples on", pages.size, "pages");
}
