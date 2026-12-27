import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({
    baseURL: process.env.TEST_URL || "http://localhost:3000",
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
    deviceScaleFactor: 0.65,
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
    const shot = await page.screenshot({ type: "jpeg", quality: 60 });
    console.log("CAPTURE-" + name, shot.toString("base64"));
  }
  await page.goto("/");
  await page.waitForFunction(() =>
    document.querySelector("time")?.textContent.includes(":"),
  );
  await capture("home");
  await click("Recruiter mode");
  await modal.getByText("Ziply AI", { exact: false }).first().waitFor();
  await capture("recruiter");
  await modal.getByText("View resume").click();
  await modal.locator(".resume-sheet").waitFor();
  await close();
  await page.locator("#case-ziply .save-project").click();
  await page.reload();
  await click("Saved (1)");
  await modal.getByRole("link", { name: "Ziply AI" }).click();
  await page.waitForURL("**/work/ziply");
  await click("Copy link");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "https://natashapandey.vercel.app/work/ziply",
  );
  await page.locator(".study-actions .save-project").click();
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
  await click("Return to top");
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
  await page.locator(".motion-toggle").click();
  await page.waitForSelector("html.paused");
  await page.mouse.wheel(0, 700);
  await page.waitForFunction(() => scrollY > 100);
  await page.locator(".motion-toggle").click();
  await page.waitForSelector("html:not(.paused)");
  assert.deepEqual(errors, []);
  console.log("Reader checks passed");
} finally {
  await browser.close();
}
