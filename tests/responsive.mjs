import assert from "node:assert/strict";
import { firefox, webkit } from "playwright";

const screens = [
  [320, 568],
  [360, 800],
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
        await page
          .getByRole("button", { name: "Switch to light mode" })
          .click();
      }
      assert.equal(
        await page.locator("html").getAttribute("data-theme"),
        "light",
      );
      if (route === "/") {
        assert.equal(
          await page.locator("#experience details[open]").count(),
          0,
        );
        await page.locator("#experience summary").first().click();
        await page
          .getByLabel("Filter work samples")
          .selectOption("All samples");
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
          const resume = page
            .locator(".hero .actions")
            .getByRole("button", { name: "View resume" });
          const bounds = await resume.boundingBox();
          assert.ok(
            bounds.height >= 48 && bounds.width >= 120,
            "Résumé button at " + width,
          );
          await resume.click();
          const preview = page.locator("dialog[open]");
          await preview.locator(".resume-sheet").waitFor();
          assert.ok(
            await preview.evaluate(
              (el) =>
                el.scrollWidth <= el.clientWidth &&
                el.scrollHeight > el.clientHeight,
            ),
            "Résumé layout at " + width,
          );
          assert.ok((await preview.locator(".resume-sheet h3").count()) > 0);
          await preview.getByRole("button", { name: "Close modal" }).click();
          const projects = await page
            .locator(".hero + #projects")
            .boundingBox();
          const impact = await page.locator("#impact").boundingBox();
          assert.ok(
            impact.y >= projects.y + projects.height - 1,
            "Projects overlap results at " + width,
          );
          const covers = await page
            .locator("#case-studies > .project-grid img")
            .evaluateAll((images) =>
              images.map((img) => img.getBoundingClientRect().toJSON()),
            );
          assert.equal(covers.length, 3);
          for (const [index, cover] of covers.entries()) {
            if (width < 760) {
              assert.ok(
                cover.width > width * 0.85 && cover.height > width * 0.75,
              );
              if (index) assert.ok(cover.top > covers[index - 1].bottom);
            } else if (width < 960) {
              assert.ok(cover.width > width * 0.38);
              if (index) assert.ok(cover.top > covers[index - 1].bottom);
            } else {
              assert.equal(cover.y, covers[0].y);
            }
          }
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
