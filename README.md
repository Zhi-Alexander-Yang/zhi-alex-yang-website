# Zhi (Alex) Yang 个人频道网站

A pure static, zero-dependency, bilingual (English / 中文) personal channel website for **Zhi (Alex) Yang** (Senior Geotechnical Engineer in Australian open pit and underground gold mining, based in Perth, Western Australia) — featuring the *Mining Terms Video Series* and *Bilingual Mining Shorts*.

Built with plain HTML, CSS, and JavaScript (no frameworks, no build step, no external CDNs) for fast loading and free static hosting on **GitHub Pages** or **Cloudflare Pages**.

---

## 1. Project Structure

```text
3_MiningTerms_Website/
├── index.html                      # Home page
├── mining-terms.html               # Mining Terms Series (EP 01, EP 02, EP 03+) + 220-term searchable glossary
├── shorts.html                     # Bilingual Shorts (Mining Terms Shorts (English) / 矿业术语说（中文短视频）)
├── about.html                      # Public background & independent educational notice
├── 404.html                        # Bilingual custom 404 page
├── robots.txt                      # Search crawler directives
├── .gitignore                      # Excludes _preview/, capture-all.mjs, *.zip
├── design-spec.md                  # Confirmed visual & architectural specification
├── README.md                       # This guide
├── _preview/                       # Local review screenshots (excluded via .gitignore before deploy)
└── assets/
    ├── css/
    │   └── styles.css              # Shared design tokens, responsive layout, WCAG AA palette
    ├── images/
    │   ├── favicon.svg             # Geological strata / stope brand mark & favicon
    │   ├── og-cover.png            # Open Graph / Twitter Card image (1200×630 PNG)
    │   ├── og-cover.svg            # Editable vector source for og-cover.png
    │   ├── ep01-schematic.svg      # EP 01 HR & ERF schematic (not to scale)
    │   └── ep02-schematic.svg      # EP 02 Stability Number N′ schematic (not to scale)
    └── js/
        ├── site-config.js          # Centralized external URLs & YouTube embed URLs
        ├── glossary-data.js        # 220 bilingual glossary entries (easy to append)
        ├── i18n.js                 # Full-site EN / 中文 translation dictionary
        └── main.js                 # Language toggle, link hydration, glossary search/filter, mobile nav
```

---

## 2. Local Preview

### Option A: Open directly in a browser
Double-click `index.html` to open it directly in Chrome, Edge, Safari, or Firefox. All internal links and assets use relative paths.

### Option B: Run a lightweight local HTTP server (recommended)
From the project folder (`C:\1_antigravity\3_MiningTerms_Website`):

```powershell
# Using Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

To test direct Chinese language entry via URL query parameter:
- `http://localhost:8000/index.html?lang=zh`
- `http://localhost:8000/mining-terms.html?lang=zh`

---

## 3. Updating Real Links & Video Embeds

Open **`assets/js/site-config.js`**. Every external link, YouTube embed, and Mining Terms episode entry is controlled from this single file:

```js
window.SITE_CONFIG = {
  links: {
    youtubeMain: "",          // Main YouTube channel URL
    linkedinProfile: "",      // LinkedIn profile URL
    ep01Youtube: "",          // Optional override for Episode 01 YouTube watch URL
    ep01Linkedin: "",         // Episode 01 LinkedIn post URL
    ep02Youtube: "",          // Optional override for Episode 02 YouTube watch URL
    ep02Linkedin: "",         // Episode 02 LinkedIn post URL
    shortsEnYoutube: "",      // Mining Terms Shorts (English) YouTube URL
    shortsZhYoutube: "",      // 矿业术语说（中文短视频）YouTube URL
    shortsZhXiaohongshu: "",  // 矿业术语说（中文短视频）小红书 URL
    shortsZhBilibili: "",     // 矿业术语说（中文短视频）Bilibili URL

    // Reserved fields (not shown in shorts.html yet)
    shortsZhDouyin: "",
    shortsZhWechatChannels: ""
  },
  embeds: {
    ep01: "",                 // Paste a YouTube video ID (e.g. "VIDEO_ID") or any YouTube URL
    ep02: ""                  // (youtu.be/..., youtube.com/watch?v=..., youtube.com/embed/...)
  },
  episodes: [
    // Config-driven Mining Terms episode cards (EP 01, EP 02, and future EP 03+)
  ]
};
```

- **When a URL / embed is empty (`""`)**: episode cards display the 16:9 static schematic and non-clickable **`Launching 7 Jan 2027`** / **`2027年1月7日上线`** buttons (zero dead links).
- **On launch day (single-link workflow)**: paste the YouTube video ID or full YouTube URL into `embeds.ep01` (e.g. `"https://youtu.be/YOUR_VIDEO_ID"` or `"YOUR_VIDEO_ID"`). Both `mining-terms.html` and `index.html` automatically switch to a 16:9 responsive **click-to-load YouTube player** (zero `<iframe>` loaded until clicked) and automatically activate the episode's **Watch on YouTube** button (`https://www.youtube.com/watch?v=YOUR_VIDEO_ID`).
- **LinkedIn / custom overrides**: paste a real `https://...` URL into `links.ep01Linkedin` (or `links.ep01Youtube` if you want a custom URL instead of the auto-derived watch link) to activate that button immediately.

---

## 4. How to Add a New Episode (e.g. EP 03)

No edits to `mining-terms.html` or `assets/js/main.js` are required. Simply open **`assets/js/site-config.js`** and append one object to `SITE_CONFIG.episodes` (a commented template for `ep03` is already included):

```js
{
  key: "ep03",
  anchor: "ep-03",
  code: { en: "EP 03", "zh-Hans": "第 03 集" },
  duration: { en: "~6 min", "zh-Hans": "约 6 分钟" },
  language: { en: "English", "zh-Hans": "英文" },
  topic: { en: "Rock Mass Classification", "zh-Hans": "岩体质量分级" },
  status: { en: "Coming in 2027", "zh-Hans": "2027 年上线" },
  statusLive: { en: "Available now", "zh-Hans": "现已上线" },
  title: {
    en: "Q-System & RMR",
    "zh-Hans": "Q 系统与 RMR 岩体分级"
  },
  summary: {
    en: "One-sentence summary of Episode 03.",
    "zh-Hans": "第 03 集的一句话中文简介。"
  },
  schematic: "",         // Optional: "assets/images/ep03-schematic.svg"
  embed: "",             // Paste YouTube ID or URL on launch day (or use SITE_CONFIG.embeds.ep03)
  youtubeUrl: "",        // Optional override (auto-derived from embed when empty)
  linkedinUrl: ""        // Optional LinkedIn post URL
}
```

Save `site-config.js` and refresh `mining-terms.html` — the new card, bilingual EN/中文 text, lazy 16:9 YouTube player (once `embed` is populated), and the upcoming expansion badge (`EP 04+`) update automatically.

---

## 5. How to Add a New Glossary Term

Open **`assets/js/glossary-data.js`** and append a new object inside the `window.GLOSSARY_TERMS = [ ... ];` array:

```js
{
  id: "your-term-id",
  en: "English Term Name",
  abbr: "ABBR",               // Leave "" if there is no common abbreviation
  aliases: ["alt spelling"],  // Optional extra search keywords
  zh: "中文译名",
  category: "stability",      // One of: "stability" | "rockmass" | "support" | "geometry"
  episode: "EP 03",           // Optional: omit if no dedicated episode yet
  episodeAnchor: "#ep-03",    // Optional: anchor link to episode card above
  defEn: "Concise, introductory one-sentence English explanation.",
  defZh: "简洁、通俗的一句话中文入门解释。"
}
```

Save the file and refresh `mining-terms.html` — search, category filtering, bilingual switching, and the total term counter update automatically.

---

## 6. Deploying for Free (Later, When Ready)

### Pre- & Post-Deployment Checklist
- **Exclude `_preview/`**: `.gitignore` already ignores `_preview/`, `capture-all.mjs`, and `*.zip` for Git-based deployments. If using Cloudflare Pages Direct Upload, remove `_preview/` before uploading so preview screenshots are not published publicly.
- **Absolute `og:image` & `twitter:image` URLs**: All HTML pages currently point `<meta property="og:image">` and `<meta name="twitter:image">` to `https://zhi-alexander-yang.github.io/zhi-alex-yang-website/assets/images/og-cover.png`. If you later bind a custom domain, update that base URL across `index.html`, `mining-terms.html`, `shorts.html`, `about.html`, and `404.html`.

### Option 1: GitHub Pages
1. Create a new GitHub repository (e.g. `zhi-alex-yang-website`) and push the contents of this folder to the `main` branch.
2. Open the repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Wait ~1 minute for GitHub to publish your site at `https://<username>.github.io/zhi-alex-yang-website/` (or configure a custom domain in the same panel).

### Option 2: Cloudflare Pages
1. Push this folder to a GitHub repository (e.g. `zhi-alex-yang-website`) — or use Cloudflare Pages **Direct Upload** to drag and drop the folder (without `_preview/`).
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and configure:
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/` (or `.`)
4. Click **Save and Deploy**. Cloudflare publishes automatically on every `git push` and provides free HTTPS + custom domain binding.
