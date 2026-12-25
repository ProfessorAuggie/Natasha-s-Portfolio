import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
const resumePath = "/natasha-pandey-resume.pdf";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({
    baseURL: process.env.TEST_URL || "http://localhost:3000",
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.setDefaultTimeout(10000);
  for (const route of [
    "/",
    "/work/nykaa",
    "/work/orvana",
    "/work/ziply",
    "/work/grafiti",
    "/work/traction-layer",
  ]) {
    assert.equal((await page.goto(route)).status(), 200);
    assert.equal(await page.locator("h1").count(), 1);
    assert.equal(
      await page.locator(`a[download][href="${resumePath}"]`).count(),
      1,
    );
    assert.doesNotMatch(await page.title(), /content[.]os/i);
    if (route === "/") {
      assert.equal(
        await page.locator(".topbar .brand").textContent(),
        "Natasha Pandey",
      );
      assert.equal(await page.locator("h1").textContent(), "Natasha Pandey");
      assert.equal(
        await page
          .locator("h1")
          .evaluate((el) => getComputedStyle(el).fontWeight),
        "700",
      );
    }
    assert.equal(
      await page.locator('#writing, a[href$="#writing"]').count(),
      0,
    );
    const role = {
      "/work/ziply": "Marketing Executive",
      "/work/traction-layer": "Content Marketing & Creative Communication",
      "/work/grafiti": "Reddit Content & Community Marketing",
      "/work/orvana": "Freelance Marketing & Content Strategist (Part-Time)",
    }[route];
    if (role)
      assert.equal(await page.locator(".dossier dd").first().innerText(), role);
    assert.ok(
      await page
        .locator('meta[property="og:image"]')
        .first()
        .getAttribute("content"),
    );
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    const roles = page.locator("#experience details");
    if (route === "/") {
      assert.equal(await roles.count(), 8);
      assert.equal(await page.locator("#experience details[open]").count(), 0);
      for (const role of await roles.all()) {
        const summary = role.locator("summary");
        await summary.focus();
        await page.keyboard.press("Enter");
        assert.ok(await role.locator(".detail-body > p").isVisible());
        assert.ok((await role.locator("li:visible strong").count()) >= 2);
      }
      const insights = page.locator("#reports details");
      assert.equal(await insights.count(), 5);
      for (const insight of await insights.all()) {
        await insight.locator("summary").click();
        assert.ok(await insight.locator("a").isVisible());
      }
      const ziply = roles.first();
      assert.equal(await ziply.locator("li:visible").count(), 5);
      assert.match(await ziply.innerText(), /founder-led posts/);
      assert.match(await ziply.innerText(), /217[.]8K views and 433 comments/);
    }
    for (const width of [
      280, 320, 360, 375, 390, 430, 550, 640, 679, 680, 768, 800, 801, 844, 960,
      1024, 1051, 1280, 1440, 1920, 2560,
    ]) {
      await page.setViewportSize({ width, height: width === 844 ? 390 : 850 });
      // SVG text uses transformed user units. Only HTML boxes have comparable scroll widths.
      const overflow = await page.evaluate(() =>
        Array.from(document.querySelectorAll("body *"))
          .filter(
            (e) =>
              !e.classList.contains("sr-only") &&
              e.clientWidth &&
              (e.getBoundingClientRect().right > innerWidth + 2 ||
                (e instanceof HTMLElement &&
                  e.scrollWidth > e.clientWidth + 3)),
          )
          .map((e) => e.outerHTML.slice(0, 100)),
      );
      assert.deepEqual(overflow, [], route + " at " + width);
    }
    if (route === "/") {
      for (const role of await roles.all())
        await role.locator("summary").click();
      assert.equal(await page.locator("#experience details[open]").count(), 0);
    }
    if (route === "/") {
      await page
        .getByRole("button", { name: "Assistant", exact: true })
        .click();
      await page.waitForSelector("#search");
      await page.keyboard.press("Escape");
    }
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    for (const mode of ["dark", "light"]) {
      assert.equal(await page.locator("html").getAttribute("data-theme"), mode);
      const issues = await page.evaluate(async () =>
        (await window.axe.run()).violations.map(({ id, nodes }) => [
          id,
          nodes.map((n) => n.target),
        ]),
      );
      assert.deepEqual(issues, [], route + " accessibility in " + mode);
      const next = mode === "dark" ? "light" : "dark";
      await page
        .getByRole("button", { name: "Switch to " + next + " mode" })
        .click();
    }
    console.log(route, await page.title());
    if (route === "/work/orvana")
      await page.locator("video").evaluate((video) => video.play());
    const email = page.getByRole("dialog", { name: "Email Natasha" });
    const address = "natashapandey2611@gmail.com";
    const contact =
      route === "/" ? "#contact .primary" : ".file > .actions .primary";
    await page.locator(contact).click();
    await email.waitFor();
    assert.equal(await email.locator(".email-address").textContent(), address);
    const destinations = await email
      .locator("a")
      .evaluateAll((links) => links.map((a) => a.href));
    assert.deepEqual(
      destinations.map((url) => new URL(url).hostname),
      ["mail.google.com", "outlook.live.com", ""],
    );
    for (const url of destinations.slice(0, 2)) {
      assert.equal(new URL(url).searchParams.get("to"), address);
    }
    assert.equal(
      destinations[2],
      "mailto:" + address + "?subject=Marketing%20opportunity",
    );
    if (route === "/") {
      assert.deepEqual(
        await page.evaluate(async () =>
          (await window.axe.run("dialog[open]")).violations.map((v) => v.id),
        ),
        [],
      );
      await email.getByRole("button", { name: "Copy email address" }).click();
      await email.getByText("Address copied").waitFor();
    }
    await page.keyboard.press("Escape");
    if (route !== "/") {
      assert.equal(await page.locator("nav a").count(), 4);
      const expectedLinks = {
        "/work/ziply": 3,
        "/work/traction-layer": 1,
        "/work/orvana": 6,
      };
      assert.equal(
        await page.locator(".publications a").count(),
        expectedLinks[route] ?? 0,
      );
      if (route === "/work/grafiti") {
        assert.equal(await page.locator(".gallery q").count(), 2);
        assert.equal(await page.locator(".dossier q").count(), 0);
      }
      if (route === "/work/orvana") {
        assert.equal(await page.locator(".gallery button").count(), 3);
        assert.equal(
          await page.locator("#reel").getAttribute("poster"),
          "/images/orvana-reel.webp",
        );
      }
      if (route === "/work/nykaa") {
        await page.getByRole("button", { name: "View pitch deck" }).click();
        await page.getByRole("button", { name: "Next slide" }).click();
        await page.keyboard.press("Escape");
      }
      if (route === "/work/ziply") {
        await page.getByLabel("Filter work samples").selectOption("Email");
        await page.locator(".gallery button").first().click();
        assert.match(
          await page.locator(".sample-stats").textContent(),
          /31.08%/,
        );
        await page.keyboard.press("Escape");
      }
      continue;
    }
    assert(
      await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href^="#"]')).every((a) =>
          document.getElementById(a.hash.slice(1)),
        ),
      ),
    );
    await page.setViewportSize({ width: 390, height: 700 });
    const click = (name) =>
      page.getByRole("button", { name, exact: true }).click();
    const results = page.locator("#impact a");
    assert.equal(await results.count(), 2);
    assert.match(
      await results.first().textContent(),
      /Grafiti.*217[.]8K.*Reddit views.*433.*Comments/,
    );
    assert.match(
      await results.last().textContent(),
      /Ziply AI.*5×.*LinkedIn audience growth.*~200 → 1,000\+ followers/,
    );
    assert.doesNotMatch(
      await page.locator("body").innerText(),
      /system online|reddit score|3,000\+/i,
    );
    assert.equal(
      await page.locator(".pitch").textContent(),
      "Turning complex ideas into content people remember.",
    );
    await page.getByLabel("Filter work samples").selectOption("All samples");
    assert.equal(await page.locator(".gallery button").count(), 28);
    for (const id of [2, 3, 4, 5]) {
      const path = "/images/orvana-" + id + ".jpeg";
      assert.equal((await page.request.get(path)).status(), 404);
    }
    await page.locator(".gallery img").evaluateAll((images) =>
      Promise.all(
        images.map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      ),
    );
    await page.getByLabel("Filter work samples").selectOption("Reddit");
    await page.getByRole("button", { name: /Grafiti · Curiosity/ }).click();
    await page.waitForSelector("dialog[open] blockquote");
    await click("Next sample");
    assert.match(
      await page.locator(".sample-view").textContent(),
      /biased observations/,
    );
    await page.keyboard.press("Escape");
    await page.getByLabel("Filter work samples").selectOption("Reels");
    await page
      .getByRole("button", { name: /Orvana · End of season sale Reel/ })
      .click();
    await page.locator("dialog[open] video").evaluate((v) => v.play());
    await page.keyboard.press("Escape");
    await page.getByLabel("Filter work samples").selectOption("Featured");
    assert.match(await page.locator("#impact").textContent(), /217[.]8K/);
    assert.equal(await page.locator(".deck-links a").count(), 2);
    assert.match(
      await page.locator("#case-grafiti").textContent(),
      /433 comments/,
    );
    await click("Toggle navigation");
    assert.equal(await page.locator(".boot").count(), 0);
    assert.equal(
      await page
        .locator("#projects > .heading h2")
        .innerText()
        .then((t) => t.toLowerCase()),
      "my project",
    );
    assert.equal(
      await page
        .locator('#strengths, a[href$="#strengths"], .heading .micro')
        .count(),
      0,
    );
    await page.locator("#search").fill("my project");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/#projects");
    await click("Brand Commerce");
    assert.equal(await page.locator("#projects article").count(), 1);
    await click("Concept Campaign");
    assert.equal(
      await page.locator("#case-nykaa a").getAttribute("href"),
      "/work/nykaa",
    );
    await click("All");
    assert.equal(await page.locator(".project-grid article").count(), 5);
    await click("View doodle");
    await page
      .locator("figure img")
      .first()
      .evaluate((img) => img.decode());
    await click("View resume");
    const preview = page.locator("dialog[open]");
    assert.equal(await preview.locator("iframe, embed, object").count(), 0);
    assert.ok(
      await preview
        .getByRole("article", { name: "Résumé preview" })
        .isVisible(),
    );
    const resumeText = await preview.locator("article").textContent();
    assert.match(resumeText, /Natasha Pandey/i);
    assert.equal(
      resumeText.trim(),
      await page.evaluate(
        (html) =>
          new DOMParser()
            .parseFromString(html, "text/html")
            .body.textContent.trim(),
        await readFile("resume/preview.html", "utf8"),
      ),
    );
    assert.deepEqual(
      await page.evaluate(async () =>
        (await window.axe.run("dialog[open]")).violations.map((v) => v.id),
      ),
      [],
    );
    assert.equal(
      await preview.locator("a[download]").getAttribute("href"),
      resumePath,
    );
    assert.equal(
      await preview.locator('a[target="_blank"]').getAttribute("href"),
      resumePath,
    );
    await page.keyboard.press("Escape");
    await click("Open navigation assistant");
    await click("What results has Natasha achieved?");
    await page.waitForSelector(".reply");
    await page.keyboard.press("Escape");
    await page.locator("footer a").first().click();
    await email.waitFor();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Meta+v");
    await page.locator("#search").fill("email");
    await page.keyboard.press("Enter");
    await email.waitFor();
    assert.equal(await page.locator("dialog[open]").count(), 1);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+v");
    await page.locator("#search").focus();
    assert.ok(
      await page.locator("#search").evaluate((input) =>
        input.dispatchEvent(
          new KeyboardEvent("keydown", {
            key: "v",
            ctrlKey: true,
            bubbles: true,
            cancelable: true,
          }),
        ),
      ),
    );

    await page.locator("#search").fill("resume");
    assert.equal(
      await page.locator(".commands a[download]").getAttribute("href"),
      resumePath,
    );
    await page.keyboard.press("Escape");
    assert.deepEqual(await page.locator("#tools button").allTextContents(), [
      "Research",
      "Production",
      "AI",
    ]);
    assert.match(
      await page.locator(".network").innerText(),
      /Audience & search/i,
    );
    await click("Production");
    assert.match(
      await page.locator(".network").innerText(),
      /Design & publishing/i,
    );
    await click("AI");
    assert.match(await page.locator(".network").innerText(), /AI discovery/i);
    await click("B2B");
    assert.match(
      await page.locator("#experience details").nth(1).textContent(),
      /January 2026 – September 2026.*Freelance Marketing.*Orvana Collection/s,
    );
    assert.match(
      await page.locator("#experience details").first().innerText(),
      /March 2026 – December 2026/i,
    );
    await page.click("#case-ziply a");
    await page.waitForURL("**/work/ziply");
  }
  for (const path of [
    "/work-samples/recap.pdf",
    "/work-samples/launch.pdf",
    "/work-samples/ai-request.pdf",
    "/work-samples/secure-llm.pdf",
    "/work-samples/seo-tools.pdf",
    "/icon.svg",
    "/opengraph-image",
    "/images/icon.svg",
    "/work-samples/ai-request.webp",
    "/robots.txt",
    "/sitemap.xml",
    "/nykaa-pitch-deck.pptx",
    "/natasha-pandey-portfolio.pdf",
    "/natasha-pandey-portfolio.pptx",
    "/orvana.mp4",
    resumePath,
    "/work/missing",
  ]) {
    const response = await page.request.get(path);
    assert.equal(response.status(), path === "/work/missing" ? 404 : 200);
  }
  const phone = await browser.newPage({
    baseURL: process.env.TEST_URL || "http://localhost:3000",
    isMobile: true,
    hasTouch: true,
    viewport: { width: 320, height: 568 },
  });
  await phone.goto("/#main");
  await phone.getByRole("button", { name: "Switch to light mode" }).tap();
  await phone.goto("/work/ziply");
  assert.equal(await phone.locator("html").getAttribute("data-theme"), "light");
  await phone.getByRole("button", { name: "Switch to dark mode" }).tap();
  await phone.goto("/#main");
  assert.equal(await phone.locator("html").getAttribute("data-theme"), "dark");
  await phone.getByRole("button", { name: "View resume" }).tap();
  const dialog = phone.locator("dialog[open]");
  await dialog.locator(".resume-sheet").waitFor();
  assert.equal(await dialog.locator("iframe").count(), 0);
  assert.ok(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await dialog.evaluate((el) => (el.scrollTop = el.scrollHeight));
  assert.ok(await dialog.evaluate((el) => el.scrollTop > 0));
  const save = phone.waitForEvent("download");
  await dialog.locator("a[download]").tap();
  const download = await save;
  assert.equal(download.suggestedFilename(), resumePath.slice(1));
  assert.deepEqual(
    await readFile(await download.path()),
    await readFile("public" + resumePath),
  );
  await dialog.getByRole("button", { name: "Close modal" }).tap();
  await phone.locator("#contact .primary").tap();
  await dialog.locator(".email-options").waitFor();
  assert.ok(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await dialog.getByRole("button", { name: "Close modal" }).tap();
  await phone.goto("/#experience");
  await phone.locator("#experience summary").first().tap();
  assert.equal(await phone.locator("#experience details[open]").count(), 1);
  await phone.setViewportSize({ width: 844, height: 390 });
  await phone.getByRole("button", { name: "Toggle navigation" }).tap();
  await phone.waitForSelector("#search");
  assert.equal(
    await phone
      .locator("#search")
      .evaluate((el) => document.activeElement === el),
    false,
  );
  await phone.locator('.commands a[href="/#contact"]').tap();
  await phone.waitForURL("**/#contact");
  await phone.waitForSelector("dialog[open]", { state: "detached" });
  await phone.close();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.waitForSelector(".boot button");
  await page.click(".boot button");
  await page.waitForSelector(".boot", { state: "detached" });
  await page.waitForFunction(
    () => document.querySelector(".spin").getCTM().b !== 0,
  );
  assert.ok(
    await page.evaluate(() =>
      Array.from(document.querySelectorAll(".spin,.reverse-spin")).every(
        (ring) => {
          const { e, f } = ring.getCTM();
          const core = ring.ownerSVGElement.getCTM();
          return Math.hypot(e - core.e, f - core.f) < 1;
        },
      ),
    ),
    "Moving rings must stay concentric",
  );
  await page
    .locator("#experience")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await page.waitForSelector(".machine.offscreen", { state: "attached" });
  assert.equal(
    await page
      .locator(".spin")
      .first()
      .evaluate((el) => getComputedStyle(el).animationPlayState),
    "paused",
  );
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForSelector(".machine:not(.offscreen)");
  await page.click('[aria-label="Pause motion"]');
  await page.waitForSelector("html.paused");
  await page.click('[aria-label="Resume motion"]');
  await page.click('[aria-label="Enable sound"]');
  await page.click('[aria-label="Mute sound"]');
  await page.reload();
  await page.waitForFunction(() =>
    document.querySelector("time")?.textContent.includes(":"),
  );
  assert.equal(await page.locator(".boot").count(), 0);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
