# Mining Terms Masterclass — Cheat Sheet Render Pipeline

Data-driven HTML/CSS → 6-page PDF + 6 × `1080 × 1350 px` (4:5) PNG rendering tool for the **Mining Terms Masterclass** English Cheat Sheets.

- Zero external CDNs, zero external font downloads, zero `npm install` dependencies.
- All episode copy and image references live in `data/<episode>.json`.
- Missing images gracefully render framed blueprint placeholders showing the expected filename — no errors and no collapsed layouts.

---

## Directory Structure

```text
tools/cheatsheet/
├── template.html          # Browser-previewable & print-ready HTML entry point
├── cheatsheet.css         # 1080×1350 (4:5) layout, palette, print rules, placeholders
├── cheatsheet.js          # Reads data/<episode>.json and renders all 6 page types
├── render.mjs             # Zero-dependency Node CLI renderer (headless Chrome/Chromium)
├── README.md              # This guide
├── data/
│   └── ep01.json          # Episode 1 copy & image paths
├── assets/
│   └── ep01/              # Episode 1 diagram images (dropped here by Winnie)
└── out/
    └── ep01/              # Rendered outputs: cheatsheet-ep01.pdf + page1.png … page6.png
```

---

## Quick Start (Local Rendering)

Run from `tools/cheatsheet/` (or anywhere using the relative path to `render.mjs`):

```bash
cd tools/cheatsheet
node render.mjs ep01
```

Outputs generated under `tools/cheatsheet/out/ep01/`:
- `cheatsheet-ep01.pdf` — 6-page PDF with exact `1080 × 1350 px` (4:5) page aspect ratio
- `page1.png` … `page6.png` — 6 individual `1080 × 1350 px` PNG slides

### Custom Chrome/Chromium Path

`render.mjs` automatically searches common Linux, macOS, and Windows paths for Google Chrome, Chromium, Microsoft Edge, or Brave. To specify a binary manually:

```bash
node render.mjs ep01 --chrome "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# or
CHROME_PATH=/usr/bin/chromium node render.mjs ep01
```

> **Node version note:** On Node 22+, `render.mjs` drives headless Chrome over the Chrome DevTools Protocol (CDP) via built-in `WebSocket` and automatically runs a per-page layout overflow audit. On older Node 18/20 runtimes without global `WebSocket`, it falls back automatically to Chrome headless CLI flags (`--print-to-pdf` and `--screenshot`).

---

## Fallback When Chrome Is Not Installed (Manual Browser Preview & Print)

If no local headless Chrome/Chromium binary is available on your machine:

1. Start the built-in local preview server (no Chrome required):
   ```bash
   cd tools/cheatsheet
   node render.mjs ep01 --serve
   ```
   *(Or use any static server such as `python3 -m http.server 8765` inside `tools/cheatsheet/`.)*
2. Open `http://127.0.0.1:8765/template.html?ep=ep01` in any desktop browser (Chrome, Edge, Safari, Firefox).
3. Inspect all 6 pages using the top preview bar (automatically hidden when printing), then click **Print / Save 6-Page PDF** (or `Ctrl/Cmd + P`):
   - **Destination:** Save as PDF
   - **Margins:** None
   - **Background graphics:** Enabled
   - **Headers and footers:** Disabled
   - `@page { size: 1080px 1350px; margin: 0; }` produces a 6-page 4:5 PDF matching the exact template ratio.

> **Direct `file://` tip:** If `template.html` is double-clicked directly via `file://`, browser CORS rules block `fetch("data/ep01.json")`. In that case, `template.html` displays a local file picker so you can select `data/ep01.json` directly, or start the local server as shown above.

### Query Parameters Supported by `template.html`

- `template.html?ep=ep01` — Full 6-page interactive browser preview with toolbar and fit-to-width scaling.
- `template.html?ep=ep01&mode=print` — Flush unscaled 6-page document with toolbar hidden (used for PDF capture).
- `template.html?ep=ep01&page=3` — Renders only page 3 at exact `1080 × 1350 px` with zero chrome (used for single-page PNG capture).

---

## How to Add a New Episode (Weekly Workflow)

1. **Copy the episode data file:**
   ```bash
   cp data/ep01.json data/ep02.json
   ```
2. **Edit `data/ep02.json`:**
   - Update `"episode": 2` and all page text (`eyebrow`, `title`, formulas, worked example, comparison, pitfalls, closing).
   - Update image paths from `assets/ep01/...` to `assets/ep02/...`.
3. **Create the episode image directory and drop in diagrams:**
   ```bash
   mkdir -p assets/ep02
   ```
   Place the episode images inside `assets/ep02/` using the exact paths referenced in `data/ep02.json`.
4. **Render the new episode:**
   ```bash
   node render.mjs ep02
   ```
   Outputs will be written to `out/ep02/cheatsheet-ep02.pdf` and `out/ep02/page1.png` … `page6.png`.

### Supported Page Types (`pages[].type`)

| Type | Layout Structure |
| :--- | :--- |
| `cover` | 3-line bold title (`titleLines`), `subtitle`, hero `image`, 3 highlight `chips`, `swipe` pill |
| `formulas` | `title`, `intro`, 2 formula `boxes` (formula + bulleted `notes`; optional `image` splits cleanly alongside notes) |
| `worked-example` | `title`, 2 side-by-side `images`, teal `mainBox`, coral-red `warningBox` |
| `comparison` | `title`, 2 stacked image + caption + note cards (`image1/caption1/note1`, `image2/caption2/note2`) |
| `pitfalls` | `title`, numbered `1`–`5` cards (`items[]`), gold bottom takeaway box (`closingNote`) |
| `closing` | `title`, hero `image`, 4 action rows (`items[]`), gold `question` box, `saveLine`, `disclaimer` |

---

## Image Path & Asset Conventions

- Paths in `data/<episode>.json` are relative to `tools/cheatsheet/` — e.g. `assets/ep01/cover.jpg`.
- Expected filenames for Episode 1 (`assets/ep01/`):
  - `cover.jpg` (Page 1 — Cover hero)
  - `erf-rays.jpg` (Page 2 — ERF formula diagram)
  - `hr-calc.jpg` (Page 3 — Left worked-example diagram)
  - `drive.jpg` (Page 3 — Right connected-drive diagram)
  - `shape.jpg` (Page 4 — Top shape comparison diagram)
  - `erf-map.jpg` (Page 4 — Bottom ERF contour / pillar diagram)
  - `faces.jpg` (Page 6 — Closing visual)
- **Aspect ratio & fitting:** Images default to `object-fit: contain` inside bordered `#06121F` frames so diagrams are never stretched and edge annotations/labels are never cropped. If a specific photo should fill its frame edge-to-edge, add `"imageFit": "cover"` on that page or formula box in JSON.
- **Missing-image tolerance:** Any missing file renders a dashed blueprint placeholder displaying the expected filename and relative path without errors or layout shift. Once Winnie drops the real `.jpg` files into `assets/ep01/`, simply re-run `node render.mjs ep01` to overwrite `out/ep01/` with the final artwork.

---

## Typography & Fonts

To ensure fast, deterministic offline rendering with **zero external CDN or font file dependencies**, `cheatsheet.css` uses cross-platform system font stacks:

- **Body & Headings (`--font-sans`):** `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Liberation Sans", "Helvetica Neue", "DejaVu Sans", Arial, sans-serif`
- **Page Numbers & Placeholders (`--font-mono`):** `"SFMono-Regular", "Cascadia Mono", "Consolas", "Liberation Mono", "DejaVu Sans Mono", ui-monospace, monospace`

**Notes across platforms:**
- On **macOS**, Chrome uses **SF Pro** (`-apple-system`) or **Inter** (if installed locally).
- On **Windows**, Chrome uses **Segoe UI** or **Inter** (if installed locally).
- On **Linux** (including CI/devboxes), Chrome uses **Liberation Sans** (metrically clean sans-serif) or **Inter** if installed locally.
- For consistent production exports, installing **Inter** locally on the rendering machine is optional and works automatically without changing any CSS.
