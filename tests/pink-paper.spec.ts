import { expect, test } from "@playwright/test";

// theme: pink-paper (components/pink-paper.tsx). The Hempton post in all
// three locales is set as a newspaper front page: salmon paper, a section
// line in the top bar, a display-serif headline, and justified columns
// opening with the lead photo. The standfirst still feeds the meta description.
const POSTS = [
  { url: "/the-worst-business-in-the-world", kicker: "Artificial intelligence" },
  { url: "/das-schlechteste-geschaeft-der-welt", kicker: "Künstliche Intelligenz" },
  { url: "/el-pitjor-negoci-del-mon", kicker: "Intel·ligència artificial" },
];

for (const { url, kicker } of POSTS) {
  test(`${url} renders through the pink-paper theme`, async ({ page }) => {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const facts = await page.evaluate(() => {
      const headline = document.querySelector(".pp-headline");
      const p = document.querySelector(".pp .prose-site p");
      return {
        h1s: document.querySelectorAll("h1").length,
        headlineIsH1: headline?.tagName === "H1",
        headlineFont: headline ? getComputedStyle(headline).fontFamily : "",
        bodyFont: p ? getComputedStyle(p).fontFamily : "",
        bodyBg: getComputedStyle(document.body).backgroundColor,
        kicker: document.querySelector(".pp-kicker")?.textContent ?? "",
        standfirsts: document.querySelectorAll(".pp-standfirst, main .text-standfirst").length,
        languageLinks: document.querySelectorAll(".pp-meta a[hreflang]").length,
        lead: document.querySelector<HTMLImageElement>(".pp-figure img")?.getAttribute("src") ?? "",
        leadAlt: document.querySelector<HTMLImageElement>(".pp-figure img")?.alt ?? "",
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
      };
    });
    expect(facts.h1s).toBe(1);
    expect(facts.headlineIsH1).toBe(true);
    expect(facts.headlineFont).toMatch(/Source Serif 4/);
    expect(facts.bodyFont).toMatch(/Georgia/);
    expect(facts.bodyBg).toBe("rgb(255, 241, 229)");
    expect(facts.kicker).toBe(kicker);
    expect(facts.standfirsts).toBe(0);
    expect(facts.languageLinks).toBe(2);
    expect(facts.description).toContain("Hempton");
    // The byline opens the first paragraph, in bold, and only that one.
    const firstParagraph = page.locator(".pp .prose-site p").first();
    await expect(firstParagraph.locator("strong.pp-byline")).toHaveText(/^Guillem Gelabert, .*2026 —$/);
    await expect(firstParagraph.locator("strong.pp-byline")).toHaveCSS("font-weight", "700");
    await expect(page.locator(".pp-byline")).toHaveCount(1);
    expect(facts.lead).toBe("/work/hempton-dream.webp");
    expect(facts.leadAlt).toContain("DeepDream");
    await expect(page.locator(".pp-main blockquote")).toHaveCount(0);
  });
}

for (const { width, height, columns } of [
  { width: 1440, height: 900, columns: "3" },
  { width: 1440, height: 1200, columns: "3" },
  { width: 1440, height: 1800, columns: "2" },
  { width: 800, height: 900, columns: "2" },
  { width: 375, height: 900, columns: "auto" },
]) {
  test(`at ${width}×${height} the story starts below the photo with column-count ${columns}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(POSTS[0].url);
    if (columns !== "auto") {
      await expect(page.locator(".pp .prose-site")).toHaveCSS("column-fill", "auto");
    }
    const layout = await page.evaluate(() => {
      const body = document.querySelector(".pp .prose-site")!;
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      const bodyRect = body.getBoundingClientRect();
      const firstColumn = Array.from(body.children)
        .flatMap(child => Array.from(child.getClientRects()))
        .filter(rect => Math.abs(rect.left - bodyRect.left) < 1);
      return {
        columns: getComputedStyle(body).columnCount,
        align: getComputedStyle(body).textAlign,
        hyphens: getComputedStyle(body).hyphens,
        body: bodyRect,
        firstColumnBottom: Math.max(...firstColumn.map(rect => rect.bottom)),
        lineHeight: parseFloat(getComputedStyle(body).lineHeight),
        paragraphOffsets: Array.from(body.querySelectorAll(":scope > p"))
          .flatMap(p => Array.from(p.getClientRects()))
          .map(rect => rect.top - bodyRect.top),
        photo: box(".pp-figure"),
        update: box("aside.pp-box"),
        first: box(".pp-byline"),
        last: Array.from(body.querySelectorAll("p")).at(-1)!.getBoundingClientRect(),
      };
    });
    expect(layout.columns).toBe(columns);
    expect(layout.hyphens).toBe("auto");
    expect(layout.photo.left).toBeCloseTo(layout.body.left);
    expect(layout.first.left).toBeCloseTo(layout.photo.left);
    expect(layout.first.top - layout.photo.bottom).toBeGreaterThanOrEqual(0);
    expect(layout.first.top - layout.photo.bottom).toBeLessThan(24);
    if (columns !== "auto") {
      expect(layout.align).toBe("justify");
      expect(layout.last.left).toBeGreaterThan(layout.photo.right);
      const allowedGap = layout.update.left > layout.photo.right ? layout.update.height : layout.lineHeight * 2;
      expect(layout.body.bottom - layout.firstColumnBottom).toBeLessThanOrEqual(allowedGap);
      expect(layout.body.height).toBeGreaterThanOrEqual(height * .9);
      for (const offset of layout.paragraphOffsets) {
        const nearestLine = Math.round(offset / layout.lineHeight) * layout.lineHeight;
        expect(Math.abs(offset - nearestLine)).toBeLessThan(1);
      }
    }
  });
}

test("the pink-paper theme does not scroll sideways at 375px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  for (const { url } of POSTS) {
    await page.goto(url);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, url).toBe(0);
  }
});

for (const { url } of POSTS) {
  test(`${url} renders the steps and cost definitions`, async ({ page }) => {
    await page.goto(url);
    const sidebar = page.locator("aside.pp-sidebar");
    const english = url === POSTS[0].url;
    const steps = english ? page.locator(".pp-lede .pp-mechanism") : sidebar.locator(".pp-box-steps");
    await expect(steps.locator("ol > li")).toHaveCount(8);
    const box = sidebar.locator(".pp-box-costs");
    await expect(box).toHaveCount(english ? 0 : 1);
    if (!english) {
      await expect(box.locator(".pp-formula-term")).toHaveCount(3);
      await expect(box.locator(".pp-formula-sign")).toHaveText(["=", "+"]);
    }
    const glossary = page.locator(".pp-sheet > .pp-box-glossary");
    const definitions = (english ? glossary : box).locator(".pp-terms");
    await expect(definitions).toHaveCount(1);
    await expect(definitions.locator("dt")).toHaveCount(english ? 10 : 3);
    if (english) {
      await expect(page.locator(".pp-figure figcaption").getByRole("link", {
        name: "John Hempton after following the DeepDream tutorial",
      })).toHaveAttribute(
        "href",
        "https://www.tensorflow.org/tutorials/generative/deepdream",
      );
      await expect(glossary.locator("dt").filter({ hasText: /^Average/ })).toHaveText([
        "Average total cost",
        "Average fixed cost",
        "Average variable cost",
      ]);
      await expect(glossary.getByText("Capital expenditure (CAPEX)", { exact: true })).toBeVisible();
      await expect(glossary.getByText("Marginal cost", { exact: true })).toBeVisible();
      await expect(glossary.locator("dt").filter({ hasText: /^(Market share|Depreciation)$/ })).toHaveCount(0);
    }
    await expect(definitions.locator("strong")).toHaveCount(english ? 1 : 2);
    await expect(definitions.locator("strong").first()).toContainText(/capex/i);
    if (!english) await expect(definitions.locator("strong").last()).toContainText(/marginal|Grenzkosten/i);
  });
}

test("article terms jump to their glossary entries and external links have icons", async ({ page }) => {
  await page.goto(POSTS[0].url);
  const article = page.locator(".pp-lede");
  const references = article.locator('a[href^="#glossary-"]');
  await expect(references).toHaveCount(9);
  for (const reference of await references.all()) {
    await expect(reference).toHaveCSS("text-decoration-line", "underline");
    await expect(reference).toHaveCSS("text-decoration-style", "dotted");
    const href = await reference.getAttribute("href");
    await expect(page.locator(`.pp-box-glossary dt${href}`)).toHaveCSS("text-decoration-line", "none");
  }
  const icons = article.locator('a[href^="https://"] .pp-external-icon[aria-hidden="true"]');
  await expect(icons).toHaveCount(4);
  await expect(references.locator(".pp-external-icon")).toHaveCount(0);

  await article.getByRole("link", { name: "inference", exact: true }).click();
  await expect(page).toHaveURL(/#glossary-inference$/);
  await expect(page.locator("#glossary-inference")).toBeInViewport();
});

test("the English mechanism flows with the article and the glossary follows it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(POSTS[0].url);
  await expect(page.locator(".pp-lede").getByRole("heading", { name: "The mechanism" })).toBeVisible();
  await expect(page.locator(".pp-sidebar")).toHaveCount(0);
  const [main, glossary] = await Promise.all([
    page.locator(".pp-main").boundingBox(),
    page.locator(".pp-box-glossary").boundingBox(),
  ]);
  expect(glossary!.y).toBeGreaterThan(main!.y + main!.height);
  expect(glossary!.width).toBeCloseTo(main!.width);
});

test("the mechanism's steps keep their numbers", async ({ page }) => {
  await page.goto(POSTS[0].url);
  await expect(page.locator(".pp-mechanism ol")).toHaveCSS("list-style-type", "decimal");
});

test("the English post writes A.I. with points, never bare AI", async ({ page }) => {
  await page.goto(POSTS[0].url);
  const text = (await page.locator(".pp-main").textContent()) ?? "";
  expect(text).toContain("A.I.");
  expect(text).not.toMatch(/\bAI\b/);
});

test("a post without the theme does not take the salmon paper", async ({ page }) => {
  await page.goto("/what-are-embeddings");
  await expect(page.locator(".pp")).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("background-color", "rgb(255, 241, 229)");
});

test("there is no Inside column", async ({ page }) => {
  await page.goto(POSTS[0].url);
  await expect(page.locator(".pp-side, .pp-inside")).toHaveCount(0);
});
