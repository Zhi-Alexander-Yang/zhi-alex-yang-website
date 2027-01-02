#!/usr/bin/env node
/**
 * Mining Terms Masterclass — Dual-Format Cheat Sheet Batch Renderer
 *
 * Renders an episode JSON (data/<episode>.json) into out/<episode>/:
 *   4:5 Slides (6 pages, 1080×1350 px):
 *     <episode>-cheatsheet-4x5.pdf
 *     page1.png ... pageN.png          (1080×1350 px)
 *   A4 Print Edition (2 pages, 210×297 mm / 595.28×841.89 pt, print-light):
 *     <episode>-cheatsheet-a4.pdf
 *     a4-page1.png, a4-page2.png       (2480×3508 px @ 300 dpi)
 *
 * Zero npm dependencies, zero external CDNs. Uses local headless Chrome/Chromium.
 *
 * Usage:
 *   node render.mjs ep01
 *   node render.mjs ep01 --format a4
 *   node render.mjs ep01 --theme screen-dark
 *   node render.mjs ep01 --chrome /path/to/chrome
 *   node render.mjs ep01 --serve [port]
 */

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PAGE_W = 1080;
const PAGE_H = 1350;
const CSS_DPI = 96;

// ISO A4 portrait geometry (210 × 297 mm = 595.28 × 841.89 pt; 2480 × 3508 px @ 300 dpi)
const A4_MM_W = 210;
const A4_MM_H = 297;
const A4_IN_W = A4_MM_W / 25.4;
const A4_IN_H = A4_MM_H / 25.4;
const A4_PNG_W = 2480;
const A4_PNG_H = 3508;
const A4_PNG_SCALE = 300 / CSS_DPI; // 3.125
const A4_CLIP_W = A4_PNG_W / A4_PNG_SCALE; // 793.6 CSS px (vs 793.70 px for 210 mm)
const A4_CLIP_H = A4_PNG_H / A4_PNG_SCALE; // 1122.56 CSS px (vs 1122.52 px for 297 mm)
const A4_VIEWPORT_W = Math.ceil((A4_MM_W * CSS_DPI) / 25.4); // 794
const A4_VIEWPORT_H = Math.ceil((A4_MM_H * CSS_DPI) / 25.4); // 1123
const A4_TOTAL_PAGES = 2;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon"
};

function printUsage() {
  console.log(
    [
      "Usage:",
      "  node render.mjs <episode> [--format both|4x5|a4] [--theme print-light|screen-dark] [--chrome <path>] [--serve [port]]",
      "",
      "Examples:",
      "  node render.mjs ep01",
      "  node render.mjs ep01 --format a4",
      "  node render.mjs ep01 --theme screen-dark",
      "  CHROME_PATH=/usr/bin/chromium node render.mjs ep01",
      "  node render.mjs ep01 --serve 8765"
    ].join("\n")
  );
}

function parseArgs(argv) {
  let episode = "";
  let chromeArg = "";
  let format = "both";
  let theme = "print-light";
  let serve = false;
  let servePort = 8765;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      printUsage();
      process.exit(0);
    } else if (arg === "--chrome" && argv[i + 1]) {
      chromeArg = argv[++i];
    } else if (arg.startsWith("--chrome=")) {
      chromeArg = arg.slice("--chrome=".length);
    } else if (arg === "--format" && argv[i + 1]) {
      format = argv[++i].toLowerCase();
    } else if (arg.startsWith("--format=")) {
      format = arg.slice("--format=".length).toLowerCase();
    } else if (arg === "--theme" && argv[i + 1]) {
      theme = argv[++i].toLowerCase();
    } else if (arg.startsWith("--theme=")) {
      theme = arg.slice("--theme=".length).toLowerCase();
    } else if (arg === "--serve") {
      serve = true;
      if (argv[i + 1] && /^\d+$/.test(argv[i + 1])) {
        servePort = parseInt(argv[++i], 10);
      }
    } else if (!arg.startsWith("-") && !episode) {
      episode = arg;
    }
  }

  if (!episode) {
    episode = "ep01";
  }

  if (!["both", "4x5", "a4"].includes(format)) {
    console.error(`Invalid --format "${format}". Expected: both, 4x5, or a4.`);
    process.exit(1);
  }

  if (theme === "dark") theme = "screen-dark";
  if (theme === "light") theme = "print-light";
  if (!["print-light", "screen-dark"].includes(theme)) {
    console.error(`Invalid --theme "${theme}". Expected: print-light or screen-dark.`);
    process.exit(1);
  }

  // Normalize e.g. "data/ep01.json" or "ep01.json" -> "ep01"
  episode = path.basename(episode).replace(/\.json$/i, "");
  if (!/^[a-zA-Z0-9_-]+$/.test(episode)) {
    console.error(`Invalid episode name "${episode}". Use letters, digits, "_" or "-".`);
    process.exit(1);
  }

  return { episode, chromeArg, format, theme, serve, servePort };
}

function findChrome(explicitPath) {
  const candidates = [];

  if (explicitPath) candidates.push(explicitPath);
  if (process.env.CHROME_PATH) candidates.push(process.env.CHROME_PATH);
  if (process.env.CHROMIUM_PATH) candidates.push(process.env.CHROMIUM_PATH);

  const platform = process.platform;
  if (platform === "linux") {
    candidates.push(
      "google-chrome",
      "google-chrome-stable",
      "chromium",
      "chromium-browser",
      "/usr/bin/google-chrome",
      "/usr/bin/google-chrome-stable",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
      "/snap/bin/chromium"
    );
  } else if (platform === "darwin") {
    candidates.push(
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
      "google-chrome",
      "chromium"
    );
  } else if (platform === "win32") {
    const localAppData = process.env.LOCALAPPDATA || "";
    candidates.push(
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
      path.join(localAppData, "Google\\Chrome\\Application\\chrome.exe"),
      "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
      "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
      "chrome.exe",
      "msedge.exe"
    );
  }

  for (const candidate of candidates) {
    if (!candidate) continue;
    if (candidate.includes(path.sep) || candidate.includes("/")) {
      if (fs.existsSync(candidate)) {
        return candidate;
      }
    } else {
      const locator = platform === "win32" ? "where" : "which";
      const res = spawnSync(locator, [candidate], { encoding: "utf8" });
      if (res.status === 0 && res.stdout) {
        const first = res.stdout.trim().split(/\r?\n/)[0];
        if (first && fs.existsSync(first)) {
          return first;
        }
      }
    }
  }

  return null;
}

function startStaticServer(rootDir, port = 0) {
  return new Promise((resolve, reject) => {
    const resolvedRoot = path.resolve(rootDir);
    const server = http.createServer((req, res) => {
      try {
        const urlObj = new URL(req.url || "/", "http://127.0.0.1");
        let reqPath = decodeURIComponent(urlObj.pathname);
        const fmt = (urlObj.searchParams.get("format") || "").trim().toLowerCase();

        if (reqPath === "/") {
          reqPath = fmt === "a4" ? "/a4.html" : "/template.html";
        } else if (reqPath === "/template.html" && fmt === "a4") {
          res.writeHead(302, { Location: "/a4.html" + urlObj.search });
          res.end();
          return;
        } else if (reqPath === "/a4.html" && fmt === "4x5") {
          res.writeHead(302, { Location: "/template.html" + urlObj.search });
          res.end();
          return;
        }

        const absPath = path.resolve(resolvedRoot, "." + reqPath);
        if (!absPath.startsWith(resolvedRoot + path.sep) && absPath !== resolvedRoot) {
          res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Forbidden");
          return;
        }

        if (!fs.existsSync(absPath) || fs.statSync(absPath).isDirectory()) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Not Found");
          return;
        }

        const ext = path.extname(absPath).toLowerCase();
        const mime = MIME_TYPES[ext] || "application/octet-stream";
        res.writeHead(200, {
          "Content-Type": mime,
          "Cache-Control": "no-store"
        });
        fs.createReadStream(absPath).pipe(res);
      } catch (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Internal Server Error: " + err.message);
      }
    });

    server.on("error", reject);
    server.listen(port, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

/* ==========================================================================
   Minimal Zero-Dependency Chrome DevTools Protocol (CDP) Client
   ========================================================================== */

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;

      const onOpen = () => {
        ws.removeEventListener("error", onError);
        resolve();
      };
      const onError = (ev) => {
        reject(new Error("WebSocket error: " + (ev.message || "connection failed")));
      };

      ws.addEventListener("open", onOpen, { once: true });
      ws.addEventListener("error", onError, { once: true });

      ws.addEventListener("message", (ev) => {
        let msg;
        try {
          msg = JSON.parse(typeof ev.data === "string" ? ev.data : Buffer.from(ev.data).toString("utf8"));
        } catch {
          return;
        }
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) {
            rej(new Error(`CDP error (${msg.error.code}): ${msg.error.message}`));
          } else {
            res(msg.result || {});
          }
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const fn of this.listeners.get(msg.method)) {
            fn(msg.params || {});
          }
        }
      });

      ws.addEventListener("close", () => {
        for (const [, { reject: rej }] of this.pending) {
          rej(new Error("CDP WebSocket closed unexpectedly"));
        }
        this.pending.clear();
      });
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  onceEvent(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error(`Timed out waiting for CDP event: ${method}`));
      }, timeoutMs);

      const handler = (params) => {
        cleanup();
        resolve(params);
      };

      const cleanup = () => {
        clearTimeout(timer);
        const set = this.listeners.get(method);
        if (set) set.delete(handler);
      };

      if (!this.listeners.has(method)) {
        this.listeners.set(method, new Set());
      }
      this.listeners.get(method).add(handler);
    });
  }

  close() {
    if (this.ws && this.ws.readyState <= 1) {
      this.ws.close();
    }
  }
}

function launchChromeForCdp(chromePath, userDataDir) {
  return new Promise((resolve, reject) => {
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-default-apps",
      "--no-first-run",
      "--hide-scrollbars",
      "--mute-audio",
      "--force-device-scale-factor=1",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "about:blank"
    ];

    const proc = spawn(chromePath, args, {
      stdio: ["ignore", "pipe", "pipe"]
    });

    let stderrBuf = "";
    let resolved = false;

    const timer = setTimeout(() => {
      if (!resolved) {
        proc.kill("SIGKILL");
        reject(new Error("Timed out launching headless Chrome. stderr:\n" + stderrBuf));
      }
    }, 15000);

    proc.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString("utf8");
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:(\d+)\/[^\s]+)/);
      if (match && !resolved) {
        resolved = true;
        clearTimeout(timer);
        resolve({ proc, debugPort: parseInt(match[2], 10), browserWsUrl: match[1] });
      }
    });

    proc.on("error", (err) => {
      if (!resolved) {
        resolved = true;
        clearTimeout(timer);
        reject(err);
      }
    });

    proc.on("exit", (code) => {
      if (!resolved) {
        resolved = true;
        clearTimeout(timer);
        reject(new Error(`Chrome exited early (code ${code}). stderr:\n${stderrBuf}`));
      }
    });
  });
}

async function waitForPageTargetWsUrl(debugPort) {
  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const page = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // Retry until DevTools HTTP endpoint is ready
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("Could not find Chrome page target for CDP rendering.");
}

async function navigateAndAwaitReady(cdp, url) {
  const loadPromise = cdp.onceEvent("Page.loadEventFired", 20000);
  await cdp.send("Page.navigate", { url });
  await loadPromise;

  const evalRes = await cdp.send("Runtime.evaluate", {
    expression: "Promise.resolve(window.__CHEATSHEET_READY__)",
    awaitPromise: true,
    returnByValue: true
  });

  if (evalRes.exceptionDetails) {
    throw new Error("Page script exception: " + JSON.stringify(evalRes.exceptionDetails));
  }

  // Allow two animation frames for final layout & paint stability
  await cdp.send("Runtime.evaluate", {
    expression: "new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))",
    awaitPromise: true
  });

  return evalRes.result ? evalRes.result.value : null;
}

async function renderViaCdp(chromePath, baseUrl, episode, totalPages, outDir, options) {
  const { format, theme } = options;
  const do4x5 = format === "both" || format === "4x5";
  const doA4 = format === "both" || format === "a4";

  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), "cheatsheet-chrome-"));
  let chromeProc = null;
  let cdp = null;

  const results = {
    slides4x5: null,
    a4: null
  };

  try {
    const launched = await launchChromeForCdp(chromePath, tmpProfile);
    chromeProc = launched.proc;

    const pageWsUrl = await waitForPageTargetWsUrl(launched.debugPort);
    cdp = new CdpClient(pageWsUrl);
    await cdp.connect();

    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    // ----------------------------------------------------------------------
    // 1. 4:5 Slides (6-page PDF + 6 × 1080×1350 PNG)
    // ----------------------------------------------------------------------
    if (do4x5) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: PAGE_W,
        height: PAGE_H,
        deviceScaleFactor: 1,
        mobile: false
      });

      const pdfUrl = `${baseUrl}/template.html?ep=${encodeURIComponent(episode)}&mode=print`;
      const readyInfo = await navigateAndAwaitReady(cdp, pdfUrl);
      if (readyInfo && readyInfo.error) {
        throw new Error(`4:5 template failed to load ${episode}: ${readyInfo.error}`);
      }

      const auditEval = await cdp.send("Runtime.evaluate", {
        expression: "window.__CHEATSHEET_AUDIT__ ? window.__CHEATSHEET_AUDIT__() : []",
        returnByValue: true
      });
      const audit = (auditEval.result && auditEval.result.value) || [];

      const pdfRes = await cdp.send("Page.printToPDF", {
        landscape: false,
        displayHeaderFooter: false,
        printBackground: true,
        preferCSSPageSize: true,
        paperWidth: PAGE_W / CSS_DPI,
        paperHeight: PAGE_H / CSS_DPI,
        marginTop: 0,
        marginBottom: 0,
        marginLeft: 0,
        marginRight: 0,
        scale: 1
      });

      const pdfPath = path.join(outDir, `${episode}-cheatsheet-4x5.pdf`);
      fs.writeFileSync(pdfPath, Buffer.from(pdfRes.data, "base64"));

      const pngPaths = [];
      for (let p = 1; p <= totalPages; p += 1) {
        const pageUrl = `${baseUrl}/template.html?ep=${encodeURIComponent(episode)}&page=${p}`;
        await navigateAndAwaitReady(cdp, pageUrl);
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: PAGE_W,
          height: PAGE_H,
          deviceScaleFactor: 1,
          mobile: false
        });

        const shot = await cdp.send("Page.captureScreenshot", {
          format: "png",
          fromSurface: true,
          clip: {
            x: 0,
            y: 0,
            width: PAGE_W,
            height: PAGE_H,
            scale: 1
          }
        });

        const pngPath = path.join(outDir, `page${p}.png`);
        fs.writeFileSync(pngPath, Buffer.from(shot.data, "base64"));
        pngPaths.push(pngPath);
      }

      results.slides4x5 = { pdfPath, pngPaths, audit };
    }

    // ----------------------------------------------------------------------
    // 2. A4 Print Edition (2-page A4 PDF + 2 × 2480×3508 PNG @ 300 dpi)
    // ----------------------------------------------------------------------
    if (doA4) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: A4_VIEWPORT_W,
        height: A4_VIEWPORT_H,
        deviceScaleFactor: 1,
        mobile: false
      });

      const a4PdfUrl = `${baseUrl}/a4.html?ep=${encodeURIComponent(episode)}&mode=print&theme=${encodeURIComponent(theme)}`;
      const a4Ready = await navigateAndAwaitReady(cdp, a4PdfUrl);
      if (a4Ready && a4Ready.error) {
        throw new Error(`A4 template failed to load ${episode}: ${a4Ready.error}`);
      }

      const a4AuditEval = await cdp.send("Runtime.evaluate", {
        expression: "window.__CHEATSHEET_AUDIT__ ? window.__CHEATSHEET_AUDIT__() : []",
        returnByValue: true
      });
      const a4Audit = (a4AuditEval.result && a4AuditEval.result.value) || [];

      const a4PdfRes = await cdp.send("Page.printToPDF", {
        landscape: false,
        displayHeaderFooter: false,
        printBackground: true,
        preferCSSPageSize: true,
        paperWidth: A4_IN_W,
        paperHeight: A4_IN_H,
        marginTop: 0,
        marginBottom: 0,
        marginLeft: 0,
        marginRight: 0,
        scale: 1
      });

      const a4PdfPath = path.join(outDir, `${episode}-cheatsheet-a4.pdf`);
      fs.writeFileSync(a4PdfPath, Buffer.from(a4PdfRes.data, "base64"));

      const a4PngPaths = [];
      for (let p = 1; p <= A4_TOTAL_PAGES; p += 1) {
        const a4PageUrl = `${baseUrl}/a4.html?ep=${encodeURIComponent(episode)}&page=${p}&theme=${encodeURIComponent(theme)}`;
        await navigateAndAwaitReady(cdp, a4PageUrl);
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: A4_VIEWPORT_W,
          height: A4_VIEWPORT_H,
          deviceScaleFactor: 1,
          mobile: false
        });

        const shot = await cdp.send("Page.captureScreenshot", {
          format: "png",
          fromSurface: true,
          clip: {
            x: 0,
            y: 0,
            width: A4_CLIP_W,
            height: A4_CLIP_H,
            scale: A4_PNG_SCALE
          }
        });

        const pngPath = path.join(outDir, `a4-page${p}.png`);
        fs.writeFileSync(pngPath, Buffer.from(shot.data, "base64"));
        a4PngPaths.push(pngPath);
      }

      results.a4 = { pdfPath: a4PdfPath, pngPaths: a4PngPaths, audit: a4Audit };
    }

    return results;
  } finally {
    if (cdp) cdp.close();
    if (chromeProc && !chromeProc.killed) {
      chromeProc.kill("SIGTERM");
      await new Promise((r) => setTimeout(r, 200));
      if (!chromeProc.killed) {
        chromeProc.kill("SIGKILL");
      }
    }
    fs.rmSync(tmpProfile, { recursive: true, force: true });
  }
}

/* ==========================================================================
   CLI Fallback (for older Node versions without built-in global WebSocket)
   ========================================================================== */

function runChromeCli(chromePath, args) {
  const res = spawnSync(chromePath, args, { encoding: "utf8", timeout: 30000 });
  if (res.status !== 0) {
    throw new Error(
      `Chrome CLI failed (status ${res.status}):\n${res.stderr || res.stdout || "no output"}`
    );
  }
}

function renderViaCliFallback(chromePath, baseUrl, episode, totalPages, outDir, options) {
  const { format, theme } = options;
  const do4x5 = format === "both" || format === "4x5";
  const doA4 = format === "both" || format === "a4";

  const baseFlags = [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--virtual-time-budget=5000"
  ];

  const results = { slides4x5: null, a4: null };

  if (do4x5) {
    const pdfPath = path.join(outDir, `${episode}-cheatsheet-4x5.pdf`);
    const pdfUrl = `${baseUrl}/template.html?ep=${encodeURIComponent(episode)}&mode=print`;
    runChromeCli(chromePath, [
      ...baseFlags,
      "--force-device-scale-factor=1",
      "--no-pdf-header-footer",
      `--print-to-pdf=${pdfPath}`,
      pdfUrl
    ]);

    const pngPaths = [];
    for (let p = 1; p <= totalPages; p += 1) {
      const pngPath = path.join(outDir, `page${p}.png`);
      const pageUrl = `${baseUrl}/template.html?ep=${encodeURIComponent(episode)}&page=${p}`;
      runChromeCli(chromePath, [
        ...baseFlags,
        "--force-device-scale-factor=1",
        `--window-size=${PAGE_W},${PAGE_H}`,
        `--screenshot=${pngPath}`,
        pageUrl
      ]);
      pngPaths.push(pngPath);
    }

    results.slides4x5 = { pdfPath, pngPaths, audit: [] };
  }

  if (doA4) {
    const a4PdfPath = path.join(outDir, `${episode}-cheatsheet-a4.pdf`);
    const a4PdfUrl = `${baseUrl}/a4.html?ep=${encodeURIComponent(episode)}&mode=print&theme=${encodeURIComponent(theme)}`;
    runChromeCli(chromePath, [
      ...baseFlags,
      "--force-device-scale-factor=1",
      "--no-pdf-header-footer",
      `--print-to-pdf=${a4PdfPath}`,
      a4PdfUrl
    ]);

    const a4PngPaths = [];
    for (let p = 1; p <= A4_TOTAL_PAGES; p += 1) {
      const pngPath = path.join(outDir, `a4-page${p}.png`);
      const pageUrl = `${baseUrl}/a4.html?ep=${encodeURIComponent(episode)}&page=${p}&theme=${encodeURIComponent(theme)}`;
      runChromeCli(chromePath, [
        ...baseFlags,
        `--force-device-scale-factor=${A4_PNG_SCALE}`,
        `--window-size=${A4_VIEWPORT_W},${A4_VIEWPORT_H}`,
        `--screenshot=${pngPath}`,
        pageUrl
      ]);
      a4PngPaths.push(pngPath);
    }

    results.a4 = { pdfPath: a4PdfPath, pngPaths: a4PngPaths, audit: [] };
  }

  return results;
}

/* ==========================================================================
   Main Entry Point
   ========================================================================== */

function printAuditSection(label, auditRows) {
  if (!auditRows || auditRows.length === 0) return false;
  console.log("");
  console.log(`Layout audit (${label}):`);
  let anyFailed = false;
  for (const row of auditRows) {
    const status = row.ok ? "PASS" : "FAIL";
    if (!row.ok) anyFailed = true;
    const missingNote =
      row.missingImages.length > 0
        ? ` | placeholders: ${row.missingImages.join(", ")}`
        : " | all images loaded";
    if (row.format === "a4") {
      const m = row.marginsMm;
      const formulaNote = row.minFormulaPt !== null ? ` formula>=${row.minFormulaPt}pt` : "";
      console.log(
        `  A4 Page ${row.page} (${row.type}): ${status} [${row.width}x${row.height}px, margins=${m.top}/${m.right}/${m.bottom}/${m.left}mm, fonts: title=${row.titlePt}pt${formulaNote} min=${row.minTextPt}pt, overflowX=${row.pageOverflowX}/${row.bodyOverflowX}/${row.maxChildOverflowX}, overflowY=${row.pageOverflowY}/${row.bodyOverflowY}/${row.maxChildOverflowY}, footer="${row.pageNumText}"]${missingNote}`
      );
    } else {
      console.log(
        `  Page ${row.page} (${row.type}): ${status} [${row.width}x${row.height}, overflowX=${row.pageOverflowX}/${row.bodyOverflowX}/${row.maxChildOverflowX}, overflowY=${row.pageOverflowY}/${row.bodyOverflowY}/${row.maxChildOverflowY}]${missingNote}`
      );
    }
  }
  return anyFailed;
}

async function main() {
  const { episode, chromeArg, format, theme, serve, servePort } = parseArgs(process.argv.slice(2));

  const dataPath = path.join(SCRIPT_DIR, "data", `${episode}.json`);
  if (!fs.existsSync(dataPath)) {
    console.error(`Episode data file not found: ${dataPath}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  } catch (err) {
    console.error(`Failed to parse ${dataPath}: ${err.message}`);
    process.exit(1);
  }

  const totalPages = Array.isArray(data.pages) ? data.pages.length : 0;
  if (totalPages === 0) {
    console.error(`No pages found in ${dataPath}.`);
    process.exit(1);
  }

  if (serve) {
    const { port } = await startStaticServer(SCRIPT_DIR, servePort);
    const encEp = encodeURIComponent(episode);
    console.log(`Preview server running for ${episode}:`);
    console.log(`  4:5 Slides (${totalPages} pages): http://127.0.0.1:${port}/template.html?ep=${encEp}`);
    console.log(`  A4 Print  (2 pages): http://127.0.0.1:${port}/a4.html?ep=${encEp}`);
    console.log(`  A4 Alias  (URL param): http://127.0.0.1:${port}/template.html?ep=${encEp}&format=a4`);
    if (theme !== "print-light") {
      console.log(`  A4 Dark   (optional):  http://127.0.0.1:${port}/a4.html?ep=${encEp}&theme=${encodeURIComponent(theme)}`);
    }
    console.log("Open either URL in any browser to inspect pages or Print -> Save as PDF.");
    console.log("Press Ctrl+C to stop.");
    return;
  }

  const chromePath = findChrome(chromeArg);
  if (!chromePath) {
    console.error("Error: No local Chrome / Chromium / Edge executable found.");
    console.error("");
    console.error("Options:");
    console.error("  1. Install Google Chrome or Chromium, or pass --chrome /path/to/chrome");
    console.error("     (or set CHROME_PATH=/path/to/chrome).");
    console.error("  2. Preview and export PDF manually in any browser:");
    console.error(`       node render.mjs ${episode} --serve`);
    console.error(`     4:5: http://127.0.0.1:8765/template.html?ep=${episode} (Margins: None, Background graphics: On)`);
    console.error(`     A4:  http://127.0.0.1:8765/template.html?ep=${episode}&format=a4 (Paper: A4, Margins: Default / built-in @page margins, Background graphics: On)`);
    process.exit(1);
  }

  const outDir = path.join(SCRIPT_DIR, "out", episode);
  fs.mkdirSync(outDir, { recursive: true });

  const { server, port } = await startStaticServer(SCRIPT_DIR, 0);
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    console.log(`Rendering ${episode} [format=${format}, a4-theme=${theme}] using: ${chromePath}`);
    const useCdp = typeof globalThis.WebSocket === "function";
    const result = useCdp
      ? await renderViaCdp(chromePath, baseUrl, episode, totalPages, outDir, { format, theme })
      : renderViaCliFallback(chromePath, baseUrl, episode, totalPages, outDir, { format, theme });

    console.log("");
    console.log("Output files:");
    if (result.slides4x5) {
      console.log(
        `  [4:5] PDF: ${path.relative(SCRIPT_DIR, result.slides4x5.pdfPath)} (${fs.statSync(result.slides4x5.pdfPath).size} bytes)`
      );
      for (const p of result.slides4x5.pngPaths) {
        console.log(`  [4:5] PNG: ${path.relative(SCRIPT_DIR, p)} (${fs.statSync(p).size} bytes)`);
      }
    }
    if (result.a4) {
      console.log(
        `  [A4]  PDF: ${path.relative(SCRIPT_DIR, result.a4.pdfPath)} (${fs.statSync(result.a4.pdfPath).size} bytes)`
      );
      for (const p of result.a4.pngPaths) {
        console.log(`  [A4]  PNG: ${path.relative(SCRIPT_DIR, p)} (${fs.statSync(p).size} bytes)`);
      }
    }

    let anyFailed = false;
    if (result.slides4x5) {
      if (printAuditSection("4:5 Slides", result.slides4x5.audit)) anyFailed = true;
    }
    if (result.a4) {
      if (printAuditSection("A4 Print", result.a4.audit)) anyFailed = true;
    }
    if (anyFailed) {
      console.error("\nWarning: One or more pages failed layout/print audit!");
      process.exitCode = 2;
    }
  } finally {
    server.close();
  }
}

main().catch((err) => {
  console.error("Render failed:", err.message || err);
  process.exit(1);
});
