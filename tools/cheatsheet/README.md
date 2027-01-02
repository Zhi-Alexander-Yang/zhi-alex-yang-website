# Mining Terms Masterclass — Cheat Sheet Render Pipeline

Data-driven HTML/CSS dual-format renderer for the **Mining Terms Masterclass** English Cheat Sheets. From a **single episode JSON** (`data/<episode>.json`), one command generates both:

1. **4:5 Carousel / Social Edition (`1080 × 1350 px`, 6 pages)** — dark-navy slide deck (`<ep>-cheatsheet-4x5.pdf` + `page1.png` … `page6.png`).
2. **A4 Print Edition (`210 × 297 mm` / `595.28 × 841.89 pt`, 2 pages)** — ink-saving light print layout (`<ep>-cheatsheet-a4.pdf` + `a4-page1.png`, `a4-page2.png` at `2480 × 3508 px` @ 300 dpi).

Key guarantees:
- **Zero external CDNs, zero external font downloads, zero `npm install` dependencies.**
- **Single source of truth:** both 4:5 and A4 read the exact same `data/<episode>.json` verbatim — no duplicate copy to maintain.
- **Fault-tolerant artwork:** missing images render clean framed blueprint placeholders showing the expected filename without errors or collapsed layouts.

---

## Directory Structure

```text
tools/cheatsheet/
├── template.html          # 4:5 (6-page) browser-previewable & print-ready HTML entry
├── cheatsheet.css         # 4:5 (1080×1350 px) layout, dark-navy palette, print rules
├── a4.html                # A4 (2-page) print-ready HTML entry (default: print-light)
├── cheatsheet-a4.css      # A4 (210×297 mm) layout, >=13 mm margins, light/dark themes
├── cheatsheet.js          # Shared JSON loader + 4:5 and A4 renderers + layout audit
├── render.mjs             # Zero-dependency Node CLI renderer (headless Chrome/Chromium)
├── README.md              # This guide
├── data/
│   └── ep01.json          # Episode 1 copy & image paths (single source of truth)
├── assets/
│   └── ep01/              # Episode 1 diagram images (dropped here by Winnie)
└── out/
    └── ep01/              # Dual-format rendered outputs:
                           #   ep01-cheatsheet-4x5.pdf + page1.png … page6.png
                           #   ep01-cheatsheet-a4.pdf  + a4-page1.png, a4-page2.png
```

---

## Quick Start (Dual-Format Rendering)

Run from `tools/cheatsheet/` (or anywhere using the relative path to `render.mjs`):

```bash
cd tools/cheatsheet
node render.mjs ep01
```

Outputs generated under `tools/cheatsheet/out/ep01/`:

| Format | Files | Spec |
| :--- | :--- | :--- |
| **4:5 Slides** | `ep01-cheatsheet-4x5.pdf`, `page1.png` … `page6.png` | 6 pages · `1080 × 1350 px` (`810 × 1012.5 pt`) · dark navy |
| **A4 Print** | `ep01-cheatsheet-a4.pdf`, `a4-page1.png`, `a4-page2.png` | 2 pages · ISO A4 portrait (`210 × 297 mm` / `595.28 × 841.89 pt`, `2480 × 3508 px` @ 300 dpi) · ink-saving `print-light` |

### Optional CLI Flags

```bash
# Render only one format
node render.mjs ep01 --format 4x5
node render.mjs ep01 --format a4

# Render A4 with the optional dark screen palette instead of print-light
node render.mjs ep01 --format a4 --theme screen-dark

# Specify a custom Chrome/Chromium binary
node render.mjs ep01 --chrome "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# or
CHROME_PATH=/usr/bin/chromium node render.mjs ep01
```

> **Node version note:** On Node 22+, `render.mjs` drives headless Chrome over the Chrome DevTools Protocol (CDP) via built-in `WebSocket` and automatically runs a layout & print audit (overflow, `>=12 mm` A4 margins, and `>=9 pt` body / `>=14 pt` formula / `>=20 pt` title checks). On older Node 18/20 runtimes without global `WebSocket`, it falls back automatically to Chrome headless CLI flags (`--print-to-pdf` and `--screenshot`).

---

## A4 Print Edition Structure & Theme Switching

### Two-Page Content Layout

Both pages pull text verbatim from `data/<episode>.json` and carry a gold top rule + eyebrow header and a gold bottom rule + `Mining Terms Masterclass · Zhi (Alex) Yang · zhialexyang.com` + page counter (`A4 1 / 2`, `A4 2 / 2`):

- **Page 1 — Quick Reference (`a4-quick-ref`):**
  - 3-line cover title (`titleLines`, third line accented in brand gold) + subtitle
  - Both formula boxes (`HR` and `ERF`) with compact dark-navy/gold equation strips (`16 pt`) and complete symbol notes (`>=9.5 pt`)
  - 1–2 core diagrams (`erf-rays.jpg`, `shape.jpg` prioritized automatically from `formulas.boxes[].image` and `comparison.image1`)
  - 3 summary `chips` in a bottom highlight strip
- **Page 2 — Worked Example & Field Notes (`a4-examples-notes`):**
  - Worked example title (`20 pt`) + `mainBox` (teal accent) + `warningBox` (coral-red warning accent)
  - Shape & ERF comparison (`caption1/note1` and `caption2/note2`)
  - Numbered `1`–`5` traps list (`pitfalls.items`) + gold `closingNote` callout
  - Closing guide: 4 action items (`2×2` grid) + discussion `question` box + `saveLine` + `disclaimer`

### Print-Friendly Specs & Ink-Saving Theme Toggle

- **Safe white margins:** `13 mm` top/bottom and `14 mm` left/right (`>= 12 mm` everywhere via `@page { size: A4 portrait; margin: 13mm 14mm; }`), with zero background bleed to the paper edge.
- **Typography floors:** body text `>= 9 pt`, formula equations `16 pt` (`>= 14 pt`), page titles `20 pt`–`27 pt` (`>= 20 pt`).
- **Ink-saving default (`print-light`):** white page background (`#FFFFFF`), light neutral panels (`#F5F7FA`) with deep navy text (`#081828`), and brand dark navy + gold reserved for borders, rules, badges, and the compact formula bars.
- **Single-place theme switch:** All light/dark colors live in CSS custom properties at the top of `cheatsheet-a4.css` (`html[data-theme="print-light"]` vs `html[data-theme="screen-dark"]`):
  - **In HTML:** change `<html lang="en" data-theme="print-light">` in `a4.html` to `data-theme="screen-dark"`.
  - **In browser preview:** click the **Theme: Print Light / Screen Dark** toolbar button or append `?theme=dark` (e.g. `a4.html?ep=ep01&theme=dark`).
  - **In CLI render:** pass `--theme screen-dark` (e.g. `node render.mjs ep01 --theme screen-dark`).

---

## Fallback When Chrome Is Not Installed (Manual Browser Preview & Print)

If no local headless Chrome/Chromium binary is available on your machine:

1. Start the built-in local preview server (no Chrome required):
   ```bash
   cd tools/cheatsheet
   node render.mjs ep01 --serve
   ```
   *(Or use any static server such as `python3 -m http.server 8765` inside `tools/cheatsheet/`.)*

2. **Preview & export 4:5 (6-page slides):**
   - Open `http://127.0.0.1:8765/template.html?ep=ep01` in any desktop browser (Chrome, Edge, Safari, Firefox).
   - Click **Print / Save 6-Page PDF** (or `Ctrl/Cmd + P`):
     - **Destination:** Save as PDF
     - **Margins:** None
     - **Background graphics:** Enabled
     - **Headers and footers:** Disabled
     - `@page { size: 810pt 1012.5pt; margin: 0; }` produces a 6-page 4:5 PDF matching the exact template ratio.

3. **Preview & export A4 (2-page print sheet):**
   - Open `http://127.0.0.1:8765/template.html?ep=ep01&format=a4` (or `http://127.0.0.1:8765/a4.html?ep=ep01`).
   - Click **Print / Save 2-Page A4 PDF** (or `Ctrl/Cmd + P`):
     - **Destination:** Save as PDF (or your A4 printer)
     - **Paper size:** A4 (Portrait)
     - **Margins:** Default — **do NOT select None / borderless**; use the page's built-in `@page` margins (`13 mm × 14 mm`)
     - **Background graphics:** Enabled (required so light panels, accent borders, and the compact dark formula bars print accurately)
     - **Headers and footers:** Disabled

> **Direct `file://` tip:** If `template.html` or `a4.html` is double-clicked directly via `file://`, browser CORS rules block `fetch("data/ep01.json")`. Both templates display a local JSON file picker fallback, or you can use `node render.mjs ep01 --serve`.

### Supported Query Parameters

| URL Example | Behavior |
| :--- | :--- |
| `template.html?ep=ep01` | Interactive 6-page 4:5 browser preview with toolbar and fit-to-width scaling |
| `template.html?ep=ep01&format=a4` | Routes directly to the 2-page A4 print preview (`a4.html?ep=ep01&format=a4`) |
| `a4.html?ep=ep01` | Interactive 2-page A4 browser preview (default `print-light` theme) |
| `a4.html?ep=ep01&theme=dark` | Interactive 2-page A4 preview using the optional `screen-dark` theme |
| `template.html?ep=ep01&mode=print` / `a4.html?ep=ep01&mode=print` | Flush unscaled multi-page view with toolbar hidden (used for PDF capture) |
| `template.html?ep=ep01&page=3` / `a4.html?ep=ep01&page=2` | Single-page capture mode with zero chrome (used for PNG export) |

---

## How to Add a New Episode (Weekly Dual-Format Workflow)

Because both 4:5 and A4 read from the **same** episode JSON, adding a new episode automatically stays synchronized across both formats:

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
4. **Render both 4:5 and A4 together in one command:**
   ```bash
   node render.mjs ep02
   ```
   All outputs are written to `out/ep02/`:
   - `ep02-cheatsheet-4x5.pdf` + `page1.png` … `page6.png`
   - `ep02-cheatsheet-a4.pdf` + `a4-page1.png`, `a4-page2.png`

### Supported Page Types (`pages[].type`)

| Type | 4:5 Layout Structure | A4 Mapping |
| :--- | :--- | :--- |
| `cover` | 3-line bold title (`titleLines`), `subtitle`, hero `image`, 3 highlight `chips`, `swipe` pill | Page 1 header, cover hero, and bottom 3-chip strip |
| `formulas` | `title`, `intro`, 2 formula `boxes` (formula + bulleted `notes`; optional `image`) | Page 1 two formula cards + primary diagram (`boxes[].image`) |
| `worked-example` | `title`, 2 side-by-side `images`, teal `mainBox`, coral-red `warningBox` | Page 2 top title + stacked `mainBox` & `warningBox` |
| `comparison` | `title`, 2 stacked image + caption + note cards (`image1/caption1/note1`, `image2/caption2/note2`) | Page 1 secondary diagram (`image1`) + Page 2 two comparison points |
| `pitfalls` | `title`, numbered `1`–`5` cards (`items[]`), gold bottom takeaway box (`closingNote`) | Page 2 numbered `1`–`5` list + gold `closingNote` callout |
| `closing` | `title`, hero `image`, 4 action rows (`items[]`), gold `question` box, `saveLine`, `disclaimer` | Page 2 `2×2` action grid + `question` + `saveLine` + `disclaimer` |

---

## Image Path & Asset Conventions

- Paths in `data/<episode>.json` are relative to `tools/cheatsheet/` — e.g. `assets/ep01/cover.jpg`.
- Expected filenames for Episode 1 (`assets/ep01/`):
  - `cover.jpg` (4:5 Page 1 — Cover hero)
  - `erf-rays.jpg` (4:5 Page 2 & A4 Page 1 — ERF formula diagram)
  - `hr-calc.jpg` (4:5 Page 3 — Left worked-example diagram)
  - `drive.jpg` (4:5 Page 3 — Right connected-drive diagram)
  - `shape.jpg` (4:5 Page 4 & A4 Page 1 — Shape comparison diagram)
  - `erf-map.jpg` (4:5 Page 4 — ERF contour / pillar diagram)
  - `faces.jpg` (4:5 Page 6 — Closing visual)
- **Aspect ratio & fitting:** Images default to `object-fit: contain` inside bordered frames so diagrams are never stretched and edge annotations/labels are never cropped. If a specific photo should fill its frame edge-to-edge, add `"imageFit": "cover"` on that page or formula box in JSON.
- **Missing-image tolerance:** Any missing file renders a dashed blueprint placeholder displaying the expected filename and relative path without errors or layout shift (dark blueprint in 4:5, light ink-saving blueprint in A4 `print-light`). Once Winnie drops the real `.jpg` files into `assets/ep01/`, simply re-run `node render.mjs ep01` to regenerate both 4:5 and A4 outputs with the final artwork.

---

## Typography & Fonts

To ensure fast, deterministic offline rendering with **zero external CDN or font file dependencies**, both `cheatsheet.css` and `cheatsheet-a4.css` use cross-platform system font stacks:

- **Body & Headings (`--font-sans`):** `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Liberation Sans", "Helvetica Neue", "DejaVu Sans", Arial, sans-serif`
- **Page Numbers & Placeholders (`--font-mono`):** `"SFMono-Regular", "Cascadia Mono", "Consolas", "Liberation Mono", "DejaVu Sans Mono", ui-monospace, monospace`

**Notes across platforms:**
- On **macOS**, Chrome uses **SF Pro** (`-apple-system`) or **Inter** (if installed locally).
- On **Windows**, Chrome uses **Segoe UI** or **Inter** (if installed locally).
- On **Linux** (including CI/devboxes), Chrome uses **Liberation Sans** (metrically clean sans-serif) or **Inter** if installed locally.
- For consistent production exports, installing **Inter** locally on the rendering machine is optional and works automatically without changing any CSS.
