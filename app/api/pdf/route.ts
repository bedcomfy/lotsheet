// Server-side PDF export, with a cache so "Print PDF" feels instant.
//
// A headless Chromium renders the live app page at /?print=1 into a Letter PDF
// (1:1 with the website, identical on every device). Generated PDFs are cached
// by a signature of the sheet + flags, and the client pre-builds the PDF in the
// background after edits — so by the time you click, it's already made and the
// request just returns the stored file.

import { createHash } from "crypto";
import { getSheet, getFlags, getState, getPdfCache, setPdfCache, getPmMileage, getPmSettings } from "../../lib/store";
import { normalizePmFilter } from "../../lib/pmMileage";
import { chicagoDateShort, chicagoMinuteKey } from "../../lib/chicagoTime";
import { pdfSignature } from "../../lib/pdfSignature";
import { GATE_COOKIE, gateToken } from "../../lib/siteGate";
import { DEFAULT_MASTER } from "../../lib/buses";
import {
  editableBusModelRows,
  editableBusTypeRows,
  editableFlagRows,
  normalizeBusTypeConfig,
  normalizeFlagConfig,
} from "../../lib/grid";
import { getSheetDefinitionByPath, isPrintableSheetPath } from "../../sheets/registry";
import type { PaperProfile } from "../../sheets/core/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BUILD = "chromium-html-3";
// Bump when the print layout changes so old cached PDFs are invalidated.
const PDF_VERSION = "54"; // Northwest workbook forms and print profiles

function signature(data: unknown, maint: boolean): string {
  return pdfSignature(data, maint, PDF_VERSION);
}

// The data a sheet's PDF is built from — used for the cache signature so a
// cached PDF is reused until the underlying sheet actually changes.
async function sheetData(path: string, blank: boolean) {
  if (path === "/pm-mileage") {
    const [records, settings, flags, busMaster] = await Promise.all([
      getPmMileage(), getPmSettings(), getFlags(), getState("bus_master"),
    ]);
    return { records, settings, flags, busMaster: busMaster.value || null };
  }
  if (blank) {
    const [busMaster, flagConfig, busTypeConfig] = await Promise.all([
      getState("bus_master"),
      getState("flag_config"),
      getState("bus_type_config"),
    ]);
    // A blank work order keeps the saved order's shape (sheets and line
    // counts), so its snapshot — and cache key — includes that order.
    const value = path === "/workorder" ? (await getState("workorder")).value || null : undefined;
    return {
      blank: true,
      busMaster: busMaster.value || null,
      flagConfig: flagConfig.value || null,
      busTypeConfig: busTypeConfig.value || null,
      ...(value !== undefined ? { value } : {}),
    };
  }
  if (path === "/") {
    const [{ sheet, revision, updatedAt }, flags, flagConfig, busMaster, busTypeConfig] = await Promise.all([
      getSheet(),
      getFlags(),
      getState("flag_config"),
      getState("bus_master"),
      getState("bus_type_config"),
    ]);
    return {
      sheet,
      revision,
      updatedAt,
      flags,
      flagConfig: flagConfig.value || null,
      busMaster: busMaster.value || null,
      busTypeConfig: busTypeConfig.value || null,
    };
  }
  if (path === "/service/print-all") {
    const [
      fuel,
      def,
      farebox,
      meterReadings,
      busErrors,
      flags,
      busMaster,
      flagConfig,
      busTypeConfig,
    ] = await Promise.all([
      getState("fuel"),
      getState("def"),
      getState("farebox"),
      getState("meter-readings"),
      getState("bus-errors"),
      getFlags(),
      getState("bus_master"),
      getState("flag_config"),
      getState("bus_type_config"),
    ]);
    return {
      fuel: fuel.value || null,
      def: def.value || null,
      farebox: farebox.value || null,
      meterReadings: meterReadings.value || null,
      busErrors: busErrors.value || null,
      flags,
      busMaster: busMaster.value || null,
      flagConfig: flagConfig.value || null,
      busTypeConfig: busTypeConfig.value || null,
    };
  }
  // Include the universal flags (R/H/I indicators) AND the bus master (the lane
  // list / types) so either change invalidates the cached PDF.
  const [{ value }, flags, busMaster, flagConfig, busTypeConfig, lotSheet] = await Promise.all([
    getState(path.slice(1)),
    getFlags(),
    getState("bus_master"),
    getState("flag_config"),
    getState("bus_type_config"),
    getSheet(),
  ]);
  return {
    value,
    flags,
    busMaster: busMaster.value || null,
    flagConfig: flagConfig.value || null,
    busTypeConfig: busTypeConfig.value || null,
    sheet: lotSheet.sheet,
    revision: lotSheet.revision,
    sheetUpdatedAt: lotSheet.updatedAt,
  };
}

function printSnapshotResponses(path: string, snapshot: unknown): Map<string, unknown> {
  const data = (snapshot || {}) as Record<string, any>;
  const responses = new Map<string, unknown>();

  if (data.flags) responses.set("/api/flags", { flags: data.flags });
  if (data.busMaster) responses.set("/api/buses", { master: data.busMaster });
  else responses.set("/api/buses", { master: DEFAULT_MASTER });

  const flagConfig = normalizeFlagConfig(data.flagConfig);
  responses.set("/api/admin/flag-config", {
    config: flagConfig,
    flags: editableFlagRows(flagConfig),
    updatedAt: null,
  });
  const busTypeConfig = normalizeBusTypeConfig(data.busTypeConfig);
  responses.set("/api/admin/bus-type-config", {
    config: busTypeConfig,
    types: editableBusTypeRows(busTypeConfig),
    models: editableBusModelRows(busTypeConfig),
    updatedAt: null,
  });

  if (path === "/pm-mileage") {
    responses.set("/api/pm-mileage", { records: data.records, settings: data.settings });
  } else if (path === "/") {
    responses.set("/api/sheet", {
      sheet: data.sheet || null,
      revision: Number(data.revision || 0),
      updatedAt: data.updatedAt || null,
    });
  } else if (path === "/service/print-all") {
    responses.set("/api/state/fuel", { value: data.fuel || null, updatedAt: null });
    responses.set("/api/state/def", { value: data.def || null, updatedAt: null });
    responses.set("/api/state/farebox", { value: data.farebox || null, updatedAt: null });
    responses.set("/api/state/meter-readings", {
      value: data.meterReadings || null,
      updatedAt: null,
    });
    responses.set("/api/state/bus-errors", {
      value: data.busErrors || null,
      updatedAt: null,
    });
  } else if (path !== "/service/print-blank") {
    const key = path.slice(1);
    responses.set(`/api/state/${key}`, { value: data.value || null, updatedAt: null });
    if (path === "/turnover" && data.sheet) {
      responses.set("/api/sheet", {
        sheet: data.sheet,
        revision: Number(data.revision || 0),
        updatedAt: data.sheetUpdatedAt || null,
      });
    }
  }
  return responses;
}

const PDF_HEADERS = {
  "Content-Type": "application/pdf",
  "Content-Disposition": 'inline; filename="lot-sheet.pdf"',
  "Cache-Control": "no-store",
};

// Local dev sets CHROME_EXECUTABLE_PATH to a normal Chrome; production uses the
// bundled @sparticuz/chromium build. The puppeteer/chromium objects are typed
// loosely (any) — this is runtime glue around external headless-Chrome libs.
async function launchBrowser(): Promise<any> {
  const puppeteer: any = (await import("puppeteer-core")).default;

  const localPath = process.env.CHROME_EXECUTABLE_PATH;
  if (localPath) {
    return puppeteer.launch({
      headless: true,
      executablePath: localPath,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  }

  // Force the AL2023 path so @sparticuz/chromium extracts its bundled shared
  // libraries (libnss3, etc.) — Vercel runs on Lambda but doesn't set the env
  // var the package checks. Must be set before importing it.
  process.env.AWS_EXECUTION_ENV = "AWS_Lambda_nodejs20.x";
  const chromium: any = (await import("@sparticuz/chromium")).default;
  chromium.setGraphicsMode = false;
  return puppeteer.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: chromium.headless,
    defaultViewport: chromium.defaultViewport,
  });
}

// A single long-lived browser, reused across requests. Launching a browser per
// PDF is slow AND, on Windows, makes concurrent renders fight over the same temp
// profile directory (EBUSY). One shared browser with a fresh PAGE per render
// fixes both, and warm requests skip the launch entirely. If it ever disconnects
// (crash, or a cold serverless container), the next call relaunches it.
let _browser: any = null;
let _browserPromise: Promise<any> | null = null;

async function getBrowser(): Promise<any> {
  if (_browser && _browser.connected !== false) return _browser;
  if (!_browserPromise) {
    _browserPromise = launchBrowser()
      .then((b) => {
        _browser = b;
        b.on?.("disconnected", () => {
          _browser = null;
          _browserPromise = null;
        });
        return b;
      })
      .catch((e) => {
        _browserPromise = null;
        throw e;
      });
  }
  return _browserPromise;
}

function resetBrowser(): void {
  const b = _browser;
  _browser = null;
  _browserPromise = null;
  try {
    b?.close?.();
  } catch {}
}

async function renderPdf(
  req: Request,
  maint: boolean,
  path: string,
  fz: number | null,
  blank: boolean,
  variant: string,
  paper: PaperProfile,
  snapshot: unknown,
  overrides: { timeOverride?: string; dateOverride?: string; pmFilter?: string; pmQuery?: string }
): Promise<Buffer> {
  // Vercel's own deployment URL is fixed at deploy time. Never forward
  // function credentials to an origin chosen by the incoming Host header.
  const deployment = process.env.VERCEL === "1" ? process.env.VERCEL_URL : undefined;
  if (process.env.VERCEL === "1" && !deployment) throw new Error("Missing print deployment URL");
  const origin = deployment ? new URL(`https://${deployment}`).origin : new URL(req.url).origin;
  const identity = deployment ? req.headers.get("x-vercel-oidc-token") : null;
  const pageUrl =
    `${origin}${path}?print=1&maint=${maint ? "1" : "0"}` +
    (fz ? `&fz=${fz}` : "") +
    (blank ? "&blank=1" : "") +
    (variant ? `&variant=${variant}` : "") +
    (overrides.timeOverride ? `&timeOverride=${encodeURIComponent(overrides.timeOverride)}` : "") +
    (overrides.dateOverride ? `&dateOverride=${encodeURIComponent(overrides.dateOverride)}` : "") +
    (path === "/pm-mileage" ? `&pmFilter=${overrides.pmFilter || "all"}&pmQuery=${encodeURIComponent(overrides.pmQuery || "")}` : "");

  // On a cold start the chromium binary is still being extracted to /tmp when we
  // try to spawn it, which fails with "spawn ETXTBSY" (text file busy). Retry a
  // couple of times with a short backoff so a cold print doesn't just error out.
  let lastErr: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    let page: any;
    try {
      const browser = await getBrowser();
      // The serverless Chromium build runs in single-process mode. It can
      // open separate pages but crashes when creating a second context.
      page = await browser.newPage();
      const snapshotResponses = printSnapshotResponses(path, snapshot);
      await page.setRequestInterception(true);
      page.on("request", (request: any) => {
        const target = new URL(request.url());
        if (target.origin !== origin || request.method() !== "GET") {
          return request.abort();
        }
        if (snapshotResponses.has(target.pathname)) {
          return request.respond({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify(snapshotResponses.get(target.pathname)),
          });
        }
        // Authenticate only this renderer and its same-deployment assets.
        // Neither the user's session nor a persistent share link is needed.
        return identity ? request.continue({
          headers: { ...request.headers(), "x-vercel-trusted-oidc-idp-token": identity },
        }) : request.continue();
      });
      // The site gate (proxy.ts) would otherwise hand this headless browser the
      // decoy page. Give it the same unlock cookie a crew browser holds.
      await page.setCookie({ name: GATE_COOKIE, value: await gateToken(), url: pageUrl });
      // Don't wait for full network idle — a sheet may keep a background request
      // alive. The page exposes #print-ready once its data is loaded, which is the
      // real "safe to snapshot" signal.
      const response = await page.goto(pageUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
      if (!response?.ok() || new URL(page.url()).origin !== origin) {
        throw new Error(`Print page unavailable (${response?.status() ?? "no response"})`);
      }
      await page.waitForSelector("#print-ready", { timeout: 20000 });
      // The SheetKit readiness contract includes fonts and decoded images. A
      // mounted DOM alone is not enough: otherwise a cold logo/font can produce
      // a visually incomplete PDF that is then cached.
      await page
        .evaluate(async () => {
          await (document as any).fonts?.ready;
          const images = Array.from(document.images);
          await Promise.all(
            images.map(async (image) => {
              if (!image.complete) {
                await new Promise<void>((resolve) => {
                  image.addEventListener("load", () => resolve(), { once: true });
                  image.addEventListener("error", () => resolve(), { once: true });
                });
              }
              await image.decode?.().catch(() => {});
            })
          );
        })
        .catch(() => {});
      const pdf = await page.pdf({
        width: `${paper.widthIn}in`,
        height: `${paper.heightIn}in`,
        printBackground: true,
        preferCSSPageSize: true,
      });
      return Buffer.from(pdf);
    } catch (err: any) {
      lastErr = err;
      const msg = String(err?.message || err);
      const transient = /ETXTBSY|spawn|Failed to launch|Target closed|Protocol error|disconnected|Session closed/i.test(msg);
      // A crashed/disconnected browser must be torn down so the next attempt
      // relaunches a fresh one instead of reusing the dead handle.
      if (transient) resetBrowser();
      if (!transient || attempt === 2) throw err;
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
    } finally {
      try {
        await page?.close();
      } catch {}
    }
  }
  throw lastErr;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const maint = url.searchParams.get("maint") === "1";
  const blank = url.searchParams.get("blank") === "1";
  const prewarm = url.searchParams.get("prewarm") === "1";
  const overrides = {
    timeOverride: url.searchParams.get("timeOverride") || undefined,
    dateOverride: url.searchParams.get("dateOverride") || undefined,
    ...(url.searchParams.get("path") === "/pm-mileage" ? {
      pmFilter: normalizePmFilter(url.searchParams.get("pmFilter")),
      pmQuery: url.searchParams.get("pmQuery") || "",
    } : {}),
  };
  let path = url.searchParams.get("path") || "/";
  if (!isPrintableSheetPath(path)) path = "/";
  const definition = getSheetDefinitionByPath(path) || getSheetDefinitionByPath("/")!;
  // Optional render variant: "ns" prints an N-circled copy + an S-circled copy
  // (DEF and Farebox lane sheets).
  const variant = url.searchParams.get("variant") === "ns" ? "ns" : "";
  // Optional font size (fuel/def) so the printout matches the chosen on-screen size.
  const fzRaw = parseInt(url.searchParams.get("fz") || "", 10);
  const fz = Number.isNaN(fzRaw) ? null : Math.max(8, Math.min(16, fzRaw));

  const name = path === "/" ? "lot-sheet" : path.replace(/\W+/g, "");
  const headers = { ...PDF_HEADERS, "Content-Disposition": `inline; filename="${name}.pdf"` };

  try {
    // Every sheet is cached by a signature of its data (+ font), so a later
    // "Print PDF" (or a background prewarm after edits) returns instantly.
    const snapshot = await sheetData(path, blank);
    const sig = signature({
      sheet: definition.id,
      dataVersion: definition.dataVersion,
      renderVersion: definition.renderVersion,
      paper: {
        id: definition.paper.id,
        version: definition.paper.version,
        widthIn: definition.paper.widthIn,
        heightIn: definition.paper.heightIn,
      },
      d: snapshot,
      fz,
      blank,
      variant,
      overrides,
      // Only the Lot Sheet prints the clock (when its time isn't overridden);
      // every other sheet prints at most today's date, so its cache lives all
      // day instead of expiring every minute.
      printMinute: blank
        ? null
        : definition.id === "lot" && !overrides.timeOverride
          ? chicagoMinuteKey()
          : chicagoDateShort(),
    }, maint);
    const cached = await getPdfCache(path, maint);
    if (cached && cached.signature === sig && cached.data) {
      if (prewarm) return Response.json({ ok: true, cached: true });
      return new Response(Buffer.from(cached.data, "base64") as unknown as BodyInit, { status: 200, headers });
    }

    // Cache miss — generate (the slow path) and store for next time.
    const pdf = await renderPdf(req, maint, path, fz, blank, variant, definition.paper, snapshot, overrides);
    await setPdfCache(path, maint, sig, pdf.toString("base64"));
    if (prewarm) return Response.json({ ok: true, cached: false });
    return new Response(pdf as unknown as BodyInit, { status: 200, headers });
  } catch (err: any) {
    const diagnosticId = createHash("sha1")
      .update(`${Date.now()}:${path}:${String(err?.message || err)}`)
      .digest("hex")
      .slice(0, 10);
    let diag = "";
    try {
      const fs = await import("node:fs");
      diag =
        ` | node=${process.version}` +
        ` awsenv=${process.env.AWS_EXECUTION_ENV || "-"}` +
        ` ld=${process.env.LD_LIBRARY_PATH || "-"}` +
        ` al2023nss=${fs.existsSync("/tmp/al2023/lib/libnss3.so")}`;
    } catch {}
    console.error(`[pdf:${diagnosticId}]`, {
      build: BUILD,
      sheet: definition.id,
      path,
      paper: definition.paper.id,
      error: String(err?.message || err),
    });
    return new Response(`PDF generation failed [${diagnosticId}]: ${err?.message || err}${diag}`, {
      status: 500,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
