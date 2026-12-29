# Zhi (Alex) Yang 个人频道网站 — Design Specification

## 1. Brand & Aesthetic Direction
- **Site Brand**: **Zhi (Alex) Yang** (*Mining Terms* is a video series within the site, not the site brand).
- **Owner**: Zhi (Alex) Yang — Senior Geotechnical Engineer, Australian open pit & underground gold mining, based in Perth, Western Australia.
- **Positioning**: *"Making mining terms clear to everyone."* / *“让矿山术语人人听得懂。”*
- **Tone**: Technical, calm, authoritative, restrained — modeled on an engineering monograph rather than a promotional landing page.
- **Brand Mark (`assets/images/favicon.svg`)**: Clean geometric host-rock strata layers intersected by an inclined underground stope opening in ore gold (`#E8A317`). Also used as the site SVG favicon.
- **Motion Policy**: Zero flashy animations, zero keyframe pulsing/floating effects; strictly subtle `160ms ease` border/color transitions on interactive states.

---

## 2. Color System & WCAG AA Contrast

All foreground text colors are verified to meet or exceed **WCAG 2.1 AA (≥ 4.5:1)** across every background surface (`#0E1012`, `#14171C`, `#1B1F26`):

| Token | Value | Purpose | Contrast (worst surface `#1B1F26`) |
| :--- | :--- | :--- | :--- |
| `--bg-base` | `#0E1012` | Primary dark basalt canvas | — |
| `--bg-surface` | `#14171C` | Card & control surface | — |
| `--bg-elevated` | `#1B1F26` | Elevated header / hover surface | — |
| `--border-subtle` | `#252B35` | 1px hairline structural dividers | — |
| `--gold` | `#E8A317` | Primary accent, active nav bar, primary CTA | `7.3:1` |
| `--text-primary` | `#F2F4F7` | Headings & primary copy | `14.5:1` |
| `--text-secondary` | `#B4BCC9` | Body descriptions & summaries | `8.5:1` |
| `--text-muted` | `#949EAD` | Metadata, small labels, captions | `5.9:1` |
| `--text-on-gold` | `#0E1012` | Button & badge text on `#E8A317` | `8.4:1` |

- **Keyboard Accessibility**: Skip-to-content link on every page, `2px solid #E8A317` (`3px` offset) `:focus-visible` outline on all interactive elements, and unreleased controls rendered as non-focusable (`tabindex="-1"`, `aria-disabled="true"`).

---

## 3. Typography & Zero-CDN Architecture
- **Font Stack**: Cross-platform system fonts (`Inter`, `Segoe UI`, `PingFang SC`, `Microsoft YaHei`, plus `JetBrains Mono` / `Cascadia Mono` / `Consolas` for abbreviations, episode codes, and technical labels).
- **Zero External Dependencies**: No frameworks, no build tools, no external CDNs (ensuring instant load across Australia, China, and low-bandwidth mine-site connections).

---

## 4. Information Architecture (4 Pages)

1. **Home (`index.html`)**
   - Hero: Identity, role, positioning statement, two entry CTAs, and structured Channel Overview card.
   - 2027 Projects: Equal-height entry cards for *Mining Terms Video Series* and *Bilingual Mining Shorts*.
   - Episode 01 Launch Feature: `EPISODE 01 / Launching 7 January 2027` with schematic (`HR = Area / Perimeter` and conceptual `ERF` local boundary geometry, labeled `Schematic — not to scale`).

2. **Mining Terms (`mining-terms.html`)**
   - Episode list:
     - **EP 01**: *Hydraulic Radius (HR) & Effective Radius Factor (ERF)* — `Launching 7 January 2027`.
     - **EP 02**: *Stability Number (N′)* — `Coming in 2027`.
     - **EP 03+**: Expansion slot (`Coming in 2027`) with commented HTML template for adding future episodes.
   - Searchable 340-term bilingual Glossary (`assets/js/glossary-data.js`):
     - Covers 340 terms across 6 categories (Underground Mining, Rock Mass & Support, Open Pit & Slopes, Geology & Hydrogeology, Drill, Blast & Production, Processing & Tailings), including the original 20 core terms (`HR`, `ERF`, `N′`, `Q-System`, `RMR`, `GSI`, `RQD`, `Stope`, `Hangingwall`, `Footwall`, `Dilution`, `ELOS`, `Cable Bolt`, `Friction Bolt`, `Shotcrete`, `Paste Fill`, `Crown Pillar`, `Rib Pillar`, `Mining-induced Seismicity`, `FoS`).
     - Real-time English / Chinese / abbreviation search, 6 category filters + All, empty-state recovery, linked episode badges, conservative non-prescriptive explanations, and introductory disclaimer (`Introductory explanations for general learning only — does not constitute engineering design guidance.` / `本术语表为入门解释，不构成工程设计指导。`).

3. **Shorts (`shorts.html`)**
   - **English Channel — `Mining Terms Shorts (English)`**: Lists YouTube (`Coming soon` until URL is added).
   - **Chinese Channel — `矿业术语说（中文短视频）`**: Lists YouTube, 小红书, Bilibili (`Coming soon` until URLs are added). Douyin and WeChat Channels are intentionally omitted from the UI and reserved as empty keys in `assets/js/site-config.js`.

4. **About (`about.html`)**
   - Strictly public background only: Senior Geotechnical Engineer, Australian open pit and underground gold mining, based in Perth, Western Australia. Zero company names, mine names, internal details, or personal email.
   - Explicit independent educational notice (personal views only).

---

## 5. Bilingual & Link Hydration Architecture
- **Bilingual (`assets/js/i18n.js`)**: Defaults to English (`en`), toggles cleanly between `EN` and `中文`, syncs `<title>` and `<meta name="description">`, persists preference via `localStorage`, and supports `?lang=en` / `?lang=zh` query links.
- **Zero Dead Links (`assets/js/site-config.js` + `assets/js/main.js`)**: All external links are centralized in `site-config.js`. Empty strings (`""`) render as non-clickable `Coming soon` / `即将上线` (or hide when `data-empty-mode="hide"`). Filling in a real `https://` URL automatically activates live links site-wide.
