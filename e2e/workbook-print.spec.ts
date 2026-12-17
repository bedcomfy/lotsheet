import { expect, test } from "@playwright/test";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

// Print the ordinary editing routes, without ?print=1 or the server PDF
// endpoint. Chromium runs the beforeprint lifecycle and the print stylesheet.
test("native print selects the workbook paper and excludes application controls", async ({ page }) => {
  test.setTimeout(120_000);
  await page.route("**/api/pdf?**", route => route.fulfill({ json: {} }));
  await page.route("**/api/state/*", route => route.fulfill({ json: { value: null } }));
  await page.route("**/api/sheet", route => route.fulfill({ json: { sheet: null, revision: 0 } }));
  await page.route("**/api/flags", route => route.fulfill({ json: { flags: {} } }));

  for (const [path, label] of [
    ["/service?tab=fuel", "PNW FUEL SHEET"],
    ["/service?tab=def", "PNW DEF SHEET"],
    ["/other?tab=monthly-cleaning", "MONTHLY BUS CLEANING"],
    ["/other?tab=custom-sheet", "N / R"],
    ["/service?tab=meters", "Daily Consumption Readings"],
    ["/service?tab=errors", "DESCRIPTIONS OF ERROR"],
    ["/other", "Interior Bus Cleaning"],
    ["/", "PNW LOT SHEET"],
    ["/turnover", "SHIFT TURNOVER"],
    ["/workorder", "Oracle eAM Work Order"],
  ]) {
    await page.goto(path);
    await page.locator("#print-ready").waitFor({ state: "attached" });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await getDocument({
      data: new Uint8Array(await page.pdf({ preferCSSPageSize: true })),
      useSystemFonts: true,
    }).promise;
    try {
      expect(pdf.numPages, path).toBe(1);
      const sheet = await pdf.getPage(1);
      expect(sheet.view, path).toEqual([0, 0, 612, path === "/turnover" ? 1008 : 792]);
      const text = (await sheet.getTextContent()).items
        .map(item => "str" in item ? item.str : "").join(" ").replace(/\s+/g, " ");
      expect(text, path).toContain(label);
      expect(text, path).not.toMatch(/Revised|Print PDF|Setup Lane|Clear sheet|Print blank|Edit Flags/);
      if (path.endsWith("custom-sheet")) expect(text).not.toContain("DATE:");
      if (path === "/turnover") expect(text).toContain("10)");
    } finally {
      await pdf.destroy();
    }
  }
});

test("the blank lot form leaves a clean date box for handwriting", async ({ page }) => {
  await page.goto("/?print=1&blank=1");
  await page.locator("#print-ready").waitFor({ state: "attached" });
  await expect(page.locator(".head__date")).toHaveText("DATE:");
  await expect(page.locator(".head__date input")).toHaveCount(0);
  await expect(page.locator(".back-sheet")).toHaveCount(0);
});
