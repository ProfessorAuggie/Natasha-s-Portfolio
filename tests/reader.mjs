import assert from "node:assert/strict";
import { chromium } from "playwright";
import sharp from "sharp";

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({
    baseURL: process.env.TEST_URL || "http://localhost:3000",
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
  });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const modal = page.locator("dialog[open]");
  const click = (name) => page.getByRole("button", { name }).click();
  const close = () => page.keyboard.press("Escape");
  async function capture(name) {
    if (!process.env.CAPTURE) return;
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "test-results/" + name + ".png" });
  }
  await page.goto("/");
  await page.waitForFunction(() =>
    document.querySelector("time")?.textContent.includes(":"),
  );
  await capture("home");

  const meta = (key) =>
    page
      .locator(`meta[property="${key}"], meta[name="${key}"]`)
      .getAttribute("content");
  const card = new URL(await meta("og:image"));
  assert.equal(card.protocol, "https:");
  assert.equal(card.origin, "https://natashapandey.vercel.app");
  assert.match(card.pathname, /^\/preview\/natasha-pandey-[a-f0-9]{12}\.jpg$/);
  assert.equal(card.search, "");
  assert.equal(await meta("og:image:secure_url"), card.href);
  assert.equal(new URL(await meta("og:url")).href, card.origin + "/");
  assert.equal(await meta("twitter:image"), card.href);
  assert.equal(await meta("twitter:card"), "summary_large_image");
  assert.equal(await meta("og:image:type"), "image/jpeg");
  const preview = await page.request.get(card.pathname, { maxRedirects: 0 });
  assert.equal(preview.status(), 200);
  assert.equal(preview.headers()["content-type"], "image/jpeg");
  const bytes = await preview.body();
  assert.ok(bytes.length < 100_000, "Keep the homepage share card lightweight");
  const { width, height, format } = await sharp(bytes).metadata();
  assert.equal(format, "jpeg");
  assert.equal(width, 1200);
  assert.equal(height, 630);
  assert.equal(await meta("og:image:width"), String(width));
  assert.equal(await meta("og:image:height"), String(height));
  // Only the homepage is shared. Keep earlier links working.
  const legacy = await page.request.get("/portfolio", { maxRedirects: 0 });
  assert.equal(legacy.status(), 308);
  assert.equal(new URL(legacy.headers().location, page.url()).href, page.url());
  for (const retired of [
    "/opengraph-image",
    "/natasha-pandey-portfolio.jpg",
    "/natasha-pandey-f2d9bf41df73.jpg",
    "/natasha-pandey-9482ab9742b6.jpg",
    "/preview/natasha-pandey-000000000000.jpg",
  ]) {
    const response = await page.request.get(retired, { maxRedirects: 0 });
    assert.equal(response.status(), 404, retired);
  }

  // A messaging crawler should see the same card in plain HTML.
  const share = await browser.newPage({
    baseURL: page.url(),
    javaScriptEnabled: false,
    userAgent: "WhatsApp/2.24.1.1",
  });
  const response = await share.goto("/");
  assert.equal(response.status(), 200);
  assert.equal(response.request().redirectedFrom(), null);
  assert.equal(await share.locator("h1").textContent(), "Natasha Pandey");
  assert.equal(await share.title(), await meta("og:title"));
  for (const [selector, attr, expected] of [
    ['link[rel="canonical"]', "href", card.origin + "/"],
    ['meta[property="og:url"]', "content", card.origin + "/"],
    ['meta[property="og:image"]', "content", card.href],
    ['meta[name="twitter:image"]', "content", card.href],
    ['meta[name="description"]', "content", await meta("og:description")],
  ]) {
    const tag = share.locator("head " + selector);
    assert.equal(await tag.count(), 1, selector);
    const value = await tag.getAttribute(attr);
    assert.equal(
      expected === card.origin + "/" ? new URL(value).href : value,
      expected,
    );
  }
  const crawlerImage = await share.request.get(card.pathname, {
    maxRedirects: 0,
  });
  assert.equal(crawlerImage.status(), 200);
  assert.deepEqual(await crawlerImage.body(), bytes);
  await share.close();
  await click("Recruiter mode");
  await modal.getByText("Ziply AI", { exact: false }).first().waitFor();
  await capture("recruiter");
  await modal.getByText("View resume").click();
  await modal.locator(".resume-sheet").waitFor();
  await close();
  await page.locator("#case-ziply a").click();
  await page.waitForURL("**/work/ziply");
  await click("Copy link");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "https://natashapandey.vercel.app/work/ziply",
  );
  assert.equal(await page.locator(".study-actions button").count(), 1);
  await page.getByText("04 Results").click();
  await page.waitForURL("**/work/ziply#step-impact");
  await click("Clicks");
  await page.getByText("2.70%", { exact: true }).waitFor();
  await page.getByRole("slider").press("Home");
  assert.equal(await page.getByRole("slider").inputValue(), "0");
  await page.getByRole("slider").press("ArrowRight");
  assert.equal(await page.getByRole("slider").inputValue(), "1");
  await page.getByRole("slider").fill("40");
  await page.locator(".performance").scrollIntoViewIfNeeded();
  await capture("performance");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.locator(".overview-link").waitFor();
  await page.waitForFunction(() =>
    document.querySelector("time")?.textContent.includes(":"),
  );
  await capture("mobile");
  await click("Recruiter mode");
  assert.ok(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await modal.getByText("Contact Natasha").click();
  await modal.locator(".email-options").waitFor();
  await close();
  await click("Bookshelf");
  assert.ok((await modal.locator("a").count()) >= 9);
  await close();
  await page.getByRole("slider").press("End");
  await click("View doodle");
  assert.equal(await page.getByRole("slider").inputValue(), "0");
  await page.locator(".topbar .brand-up").waitFor();
  await page.locator(".topbar .brand").click();
  await page.waitForFunction(() => scrollY === 0);
  await page.locator(".intro .primary").click();
  await modal.locator("select").selectOption("Freelance project");
  for (const url of await modal
    .locator("a")
    .evaluateAll((links) => links.map((item) => item.href))) {
    assert.equal(new URL(url).searchParams.get("subject"), "Freelance project");
  }
  await close();
  for (const slug of [
    "grafiti",
    "orvana",
    "ziply",
    "nykaa",
    "traction-layer",
  ]) {
    const path = "/work/" + slug;
    await page.goto(path);
    const image = await page
      .locator('meta[property="og:image"]')
      .first()
      .getAttribute("content");
    assert.equal(new URL(image).pathname, path + "/opengraph-image");
    const response = await page.request.get(new URL(image).pathname);
    assert.equal(response.headers()["content-type"], "image/png");
    assert.ok((await response.body()).length > 5000);
  }
  await page.goto("/work/nonexistent");
  await page.getByText("404 · Page not found").waitFor();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#main");
  await page.waitForFunction(() =>
    document.querySelector("time")?.textContent.includes(":"),
  );
  await page.locator(".theme-toggle").click();
  await page.waitForSelector('html[data-theme="light"]');
  await page.locator(".theme-toggle").press("Tab");
  await page.waitForTimeout(600);
  await capture("light");
  await page.setViewportSize({ width: 360, height: 800 });
  await page.locator(".overview-link").evaluate((link) =>
    window.scrollTo({
      top: link.getBoundingClientRect().top + scrollY - 145,
      behavior: "instant",
    }),
  );
  await page.waitForTimeout(650);
  const recruiter = await page.locator(".overview-link").boundingBox();
  const illustration = await page.locator(".typewriter").boundingBox();
  assert.ok(illustration.y >= recruiter.y + recruiter.height);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.locator(".motion-toggle").click();
  await page.waitForSelector("html.paused");
  await page.mouse.wheel(0, 700);
  await page.waitForFunction(() => scrollY > 100);
  await page.locator(".motion-toggle").click();
  await page.waitForSelector("html:not(.paused)");
  await page.goto("/#creative");
  await page.waitForFunction(() =>
    document.querySelector("time")?.textContent.includes(":"),
  );
  // Hold the sheet while checking direction, including the wrap to the last sample.
  const hold = await page.addStyleTag({
    content: ".paper-leaf { animation-play-state: paused !important }",
  });
  await click("Previous brief");
  const leaf = page.locator(".showcase-art .paper-leaf");
  assert.equal(await leaf.getAttribute("data-backward"), "true");
  assert.equal(
    await leaf.evaluate((el) => getComputedStyle(el).animationName),
    "turn-sheet",
  );
  await page.locator(".showcase-art").click();
  await modal.waitFor();
  await page.keyboard.press("ArrowRight");
  await modal.locator("video").waitFor();
  assert.equal(
    await modal.locator(".paper-leaf").getAttribute("data-backward"),
    "false",
  );
  await page.keyboard.press("ArrowLeft");
  assert.equal(await modal.locator("video").count(), 0);
  await hold.evaluate((el) => el.remove());
  await modal.locator(".paper-leaf").waitFor({ state: "detached" });
  await close();
  assert.deepEqual(errors, []);
  console.log("Reader checks passed");
} finally {
  await browser.close();
}
