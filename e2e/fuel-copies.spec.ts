import { expect, test, type Page } from "@playwright/test";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { mkdir, writeFile } from "node:fs/promises";

async function pdfContent(bytes: Buffer) {
  const pdf = await getDocument({ data: new Uint8Array(bytes), useSystemFonts: true }).promise;
  expect(pdf.numPages).toBe(1);
  const page = await pdf.getPage(1);
  expect(page.view).toEqual([0, 0, 612, 792]);
  const text = (await page.getTextContent()).items.map((item) => "str" in item ? item.str : "").join(" ");
  await pdf.destroy();
  return text;
}

async function grid(page: Page, id: string) {
  return page.locator(`[data-sheet-id="${id}"]`).evaluate((paper) => {
    const origin = paper.getBoundingClientRect();
    const box = (element: Element) => {
      const rect = element.getBoundingClientRect();
      return [rect.x - origin.x, rect.y - origin.y, rect.width, rect.height].map((value) => Math.round(value * 100) / 100);
    };
    const rows = [...paper.querySelectorAll("tbody > tr")];
    return {
      paper: [origin.width, origin.height],
      table: box(paper.querySelector("table")!),
      cells: rows.slice(1).flatMap((row) => [...row.children].map(box)),
      buses: [0, 3, 6, 9].flatMap(column => rows.slice(2).flatMap(row => {
        const cell = row.children[column];
        const bus = cell.getAttribute("data-bus") || cell.querySelector(".fuelt__busnum")?.textContent;
        return bus ? [bus] : [];
      })),
      bodyText: rows.slice(1).map((row) => row.textContent),
    };
  });
}

async function centeredCustomHeader(page: Page) {
  const bounds = await page.locator('[data-sheet-id="custom-sheet"]').evaluate((paper) => {
    const page = paper.getBoundingClientRect();
    const title = paper.querySelector('[data-sheet-title]')!.getBoundingClientRect();
    const titleElement = paper.querySelector<HTMLElement>('[data-sheet-title]')!;

    const table = paper.querySelector('table')!.getBoundingClientRect();
    return {
      centerOffset: Math.abs((title.left + title.right) / 2 - (page.left + page.right) / 2),
      hasDate: !!paper.querySelector("[data-sheet-date]"),
      rightInset: table.right - title.right,
      titleAlign: getComputedStyle(paper.querySelector('[data-sheet-title]')!).textAlign,
      wrapping: getComputedStyle(titleElement).whiteSpace,
      overflow: titleElement.scrollWidth - titleElement.clientWidth,
      titleWidth: title.width,
    };
  });
  expect(bounds.centerOffset).toBeLessThan(1);
  expect(bounds.titleAlign).toBe("center");
  expect(bounds.hasDate).toBe(false);
  expect(bounds.rightInset).toBeGreaterThanOrEqual(0);
  expect(bounds.rightInset).toBeLessThan(90);
  expect(bounds.wrapping).toBe("nowrap");
  expect(bounds.overflow).toBeLessThanOrEqual(1);
  expect(bounds.titleWidth).toBeGreaterThan(480);
}

test("workbook forms share geometry and include hybrids only on Monthly and Custom", async ({ page, context }) => {
  test.setTimeout(120_000);
  const api = context.request;
  const savedFuel = { date: "11/10/26", ns: "", start: "", end: "", entries: { "6392": { gals: "44.2", serv: "FX" } } };
  const savedMonthly = { version: 1, month: "2026-11", entries: { "6392": { date: "11/09", serv: "123456" }, "25538": { date: "11/01", serv: "654321" } } };
  expect((await api.put("/api/state/fuel", { data: { value: savedFuel } })).ok()).toBe(true);
  expect((await api.put("/api/state/monthly-cleaning", { data: { value: savedMonthly } })).ok()).toBe(true);
  // Existing saved cell values stay compatible, but the handwriting form
  // never displays them or exposes inputs for them.
  expect((await api.put("/api/state/custom-sheet", { data: { value: {
    header: "Old heading", date: "11/10/26", entries: { "6392": { gals: "12.5", serv: "AB" } },
  } } })).ok()).toBe(true);

  for (const media of ["screen", "print"] as const) {
    await page.emulateMedia({ media });
    await page.goto("/fuel?print=1&blank=1");
    await page.locator("#print-ready").waitFor({ state: "attached" });
    const original = await grid(page, "fuel");
    for (const id of ["def", "custom-sheet", "monthly-cleaning"]) {
      await page.goto(`/${id}?print=1&blank=1`);
      await page.locator("#print-ready").waitFor({ state: "attached" });
      const copy = await grid(page, id);
      expect(copy.paper, `${media} ${id} page size`).toEqual(original.paper);
      expect(copy.table, `${media} ${id} table bounds`).toEqual(original.table);
      expect(copy.cells, `${media} ${id} cell bounds`).toEqual(original.cells);
      expect(original.buses).toHaveLength(117);
      const hybrids = Array.from({ length: 10 }, (_, i) => String(25538 + i));
      const expected = [...original.buses];
      if (id !== "def") expected.splice(expected.indexOf("6701"), 0, ...hybrids);
      expect(copy.buses, `${media} ${id} bus order`).toEqual(expected);
      if (id === "custom-sheet") {
        expect(copy.bodyText.at(-1)).toContain("Total: 127");
        await centeredCustomHeader(page);
      }
    }
  }
  await page.emulateMedia({ media: "screen" });
  await page.goto("/other?tab=custom-sheet");
  await expect(page.getByRole("radio", { name: "Custom Sheet", exact: true })).toBeChecked();
  const header = page.getByRole("textbox", { name: "Sheet header", exact: true });
  await header.fill("November Equipment Checks");
  await expect(page.getByLabel("Custom Sheet date", { exact: true })).toHaveCount(0);
  const paper = page.locator('[data-sheet-id="custom-sheet"]');
  await expect(paper.locator("input, textarea, [contenteditable=true]")).toHaveCount(0);
  await expect(paper.getByText("OK", { exact: true })).toHaveCount(4);
  await expect(paper.getByText("N / R", { exact: true })).toHaveCount(4);
  await expect(paper.getByText("12.5", { exact: true })).toHaveCount(0);
  await expect.poll(async () => (await (await api.get("/api/state/custom-sheet")).json()).value).toMatchObject({
    header: "November Equipment Checks", date: "11/10/26", entries: { "6392": { gals: "12.5", serv: "AB" } },
  });
  await page.reload();
  await expect(header).toHaveValue("November Equipment Checks");
  await expect(paper.locator("[data-sheet-date]")).toHaveCount(0);
  await centeredCustomHeader(page);

  await page.getByRole("radio", { name: "Monthly Bus Cleaning", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Bus 6392 cleaning date" })).toHaveValue("11/09");
  await expect(page.getByRole("textbox", { name: "Bus 6392 servicer" })).toHaveValue("123456");
  await page.getByRole("textbox", { name: "Bus 6392 cleaning date" }).fill("11/10");
  await expect.poll(async () => (await (await api.get("/api/state/monthly-cleaning")).json()).value.entries["6392"].date).toBe("11/10");
  expect((await (await api.get("/api/state/monthly-cleaning")).json()).value.entries["25538"]).toEqual(savedMonthly.entries["25538"]);
  expect((await (await api.get("/api/state/fuel")).json()).value).toEqual(savedFuel);

  await mkdir("test-results/fuel-copies", { recursive: true });
  for (const id of ["fuel", "custom-sheet", "monthly-cleaning"]) {
    for (const blank of [false, true]) {
      const response = await api.get("/api/pdf", { params: { path: `/${id}`, maint: "1", ...(blank ? { blank: "1" } : {}) }, timeout: 90_000 });
      expect(response.ok()).toBe(true);
      const bytes = await response.body();
      const text = await pdfContent(bytes);
      if (id === "custom-sheet") {
        expect(text).not.toContain("12.5");
        expect(text).not.toContain("AB");
        expect(text).not.toContain("GALS");
        expect(text).not.toContain("SERV");
        expect(text).toContain("OK");
        expect(text).toContain("N / R");
        if (blank) {
          expect(text).not.toContain("November Equipment Checks");
          expect(text).not.toContain("PNW FUEL SHEET");
          expect(text).not.toContain("11/12/26");
        } else {
          expect(text).toContain("November Equipment Checks");
          expect(text).not.toContain("DATE:");
        }
      }
      if (id === "monthly-cleaning" && !blank) {
        expect(text).toContain("November 2026");
        expect(text).toContain("11/10");
        expect(text).toContain("123456");
      }
      await writeFile(`test-results/fuel-copies/${id}-${blank ? "blank" : "current"}.pdf`, bytes);
    }
  }

  for (const [bus, flags] of [["6392", ["inspection"]], ["6393", ["retorque"]], ["6394", ["hold", "cards"]]] as const) {
    expect((await api.post("/api/flags", { data: { bus, flags } })).ok()).toBe(true);
  }
  await page.goto("/other?tab=custom-sheet");
  for (const bus of ["6392", "6393", "6394"]) {
    await expect(paper.locator(`[data-bus="${bus}"]`)).toHaveText(bus);
    await expect(paper.locator(`[data-bus="${bus}"]`)).not.toHaveCSS("background-color", "rgb(255, 224, 102)");
  }
  const flaggedPdf = await api.get("/api/pdf?path=/custom-sheet", { timeout: 90_000 });
  expect(flaggedPdf.ok()).toBe(true);
  await writeFile("test-results/fuel-copies/custom-no-flags.pdf", await flaggedPdf.body());
  expect((await (await api.get("/api/flags")).json()).flags["6392"].flags).toEqual(["inspection"]);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(header).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await page.screenshot({ path: "test-results/fuel-copies/custom-phone.png", fullPage: true });
  await page.getByRole("button", { name: "Print options", exact: true }).click();
  const popupPromise = page.waitForEvent("popup");
  const responsePromise = context.waitForEvent("response", {
    predicate: (response) => response.url().includes("/api/pdf?") && response.url().includes("custom-sheet") && response.url().includes("blank=1"),
    timeout: 90_000,
  });
  await page.getByRole("menuitem", { name: "Print blank form", exact: true }).click();
  const popup = await popupPromise;
  expect((await responsePromise).ok()).toBe(true);
  await expect(popup.locator("iframe")).toHaveAttribute("src", /blank=1/);
  await popup.close();
  expect((await (await api.get("/api/state/custom-sheet")).json()).value.header).toBe("November Equipment Checks");
});

test("long custom headings fit one line without moving the bus grid", async ({ page, context }) => {
  const header = "Northwest garage special equipment checks and follow-up work for the November service review";
  await context.request.put("/api/state/custom-sheet", { data: { value: { header: "November Equipment Checks" } } });
  await page.goto("/custom-sheet");
  await expect(page.getByRole("textbox", { name: "Sheet header", exact: true })).toHaveValue("November Equipment Checks");
  const baseline = new Map<string, Awaited<ReturnType<typeof grid>>>();
  for (const media of ["screen", "print"] as const) {
    await page.emulateMedia({ media });
    baseline.set(media, await grid(page, "custom-sheet"));
  }
  await page.emulateMedia({ media: "screen" });
  await page.getByRole("textbox", { name: "Sheet header", exact: true }).fill(header);
  await expect.poll(async () => (await (await context.request.get("/api/state/custom-sheet")).json()).value.header).toBe(header);
  for (const media of ["screen", "print"] as const) {
    await page.emulateMedia({ media });
    await centeredCustomHeader(page);
    expect((await grid(page, "custom-sheet")).cells).toEqual(baseline.get(media)!.cells);
  }
  await page.emulateMedia({ media: "screen" });
  const response = await context.request.get("/api/pdf", { params: { path: "/custom-sheet" }, timeout: 90_000 });
  expect(response.ok()).toBe(true);
  const bytes = await response.body();
  expect((await pdfContent(bytes)).replace(/\s+/g, " ")).toContain(header);
  await writeFile("test-results/fuel-copies/custom-long-header.pdf", bytes);
  await page.getByRole("button", { name: "Switch to dark mode", exact: true }).click();
  await page.screenshot({ path: "test-results/fuel-copies/custom-dark.png", fullPage: true });
});

