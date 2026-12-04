import { expect, test } from "@playwright/test";

// The global boundary (app/global-not-found.tsx): every URL that matches no
// route at all. Asserted with JavaScript disabled, because the whole point of
// the file is that the 404 exists in the SERVER HTML — a Playwright context
// with JS on waits for hydration and would pass against a blank shell.
const UNMATCHED_PATHS = ["/nope", "/blog", "/does-not-exist", "/writing", "/texte", "/escrits",
  "/writing/the-chart-therefore-changes", "/texte/die-darstellung-aendert-sich",
  "/escrits/el-pitjor-negoci-del-mon"];

for (const path of UNMATCHED_PATHS) {
  test(`${path} matches no route and renders the global not-found copy without JavaScript`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    try {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);

      // WCAG 2.1 SC 3.1.1 (Level A): the document must declare its language,
      // in the server HTML, before any script runs.
      expect(await page.evaluate(() => document.documentElement.lang)).toBe("en");

      // WCAG 2.1 SC 2.4.2 Page Titled (Level A), same conformance level.
      // Measured empty here before app/global-not-found.tsx existed: the tab,
      // the history entry, the bookmark and every assistive-technology page
      // announcement fell back to the raw URL (code review CR-01).
      expect(await page.title()).not.toBe("");

      await expect(page.locator("h1")).toHaveText("Not found");
      await expect(page.getByText("That piece doesn't exist here.")).toBeVisible();

      // WR-05: the site root. There is no writing index to send them to.
      const backLink = page.getByRole("link", { name: "← Guillem Gelabert" });
      await expect(backLink).toHaveAttribute("href", "/");

      await expect(backLink).toHaveClass(/link-quiet/);
      await page.evaluate(() => document.fonts.ready);
      const height = await backLink.evaluate((el) => el.getBoundingClientRect().height);
      expect(height).toBeGreaterThanOrEqual(24);
    } finally {
      await context.close();
    }
  });
}

test("the old whataboutisms URL permanently redirects to the root slug", async ({ request }) => {
  const response = await request.get("/writing/what-about-whataboutisms?ref=old", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe("/what-about-whataboutisms?ref=old");
});
