import assert from "node:assert/strict";
import { firefox, webkit } from "playwright";

const screens = [
  [320, 568],
  [390, 844],
  [568, 320],
  [679, 900],
  [680, 900],
  [768, 1024],
  [844, 390],
  [1024, 768],
  [1440, 900],
  [2560, 1440],
];

for (const engine of [firefox, webkit]) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({
      baseURL: process.env.TEST_URL || "http://localhost:3000",
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    assert.equal((await page.goto("/")).status(), 200);
    const projects = await page
      .locator(".project-grid a")
      .evaluateAll((links) => links.map((link) => link.pathname));
    assert.equal(new Set(projects).size, 5);
    for (const route of ["/", ...projects]) {
      if (route !== "/") assert.equal((await page.goto(route)).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      if (route === "/") {
        assert.equal(
          await page.locator("#experience details[open]").count(),
          0,
        );
        await page.locator("#experience summary").first().click();
        await page
          .getByRole("button", { name: "All samples", exact: true })
          .click();
        assert.ok(await page.locator(".sample-art img[srcset]").count());
      }
      for (const [width, height] of screens) {
        await page.setViewportSize({ width, height });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        assert.ok(
          overflow <= 1,
          engine.name() + " " + route + " " + width + " overflow " + overflow,
        );
        if (route === "/") {
          const name = await page.locator("h1").boundingBox();
          const reactor = await page.locator(".core").boundingBox();
          assert.ok(
            width < 680
              ? reactor.y >= name.y + name.height
              : reactor.x >= name.x + name.width - 1,
            "Hero overlap at " + width,
          );
        }
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      engine.name(),
      "passed",
      screens.length,
      "sizes across six pages",
    );
  } finally {
    await browser.close();
  }
}
