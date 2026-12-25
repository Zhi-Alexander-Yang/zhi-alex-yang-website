# Zhi (Alex) Yang 个人频道网站

A pure static, zero-dependency, bilingual (English / 中文) personal channel website for **Zhi (Alex) Yang** — featuring the *Mining Terms Video Series* and *Bilingual Mining Shorts*.

Built with plain HTML, CSS, and JavaScript (no frameworks, no build step, no external CDNs) for fast loading and free static hosting on **GitHub Pages** or **Cloudflare Pages**.

---

## 1. Project Structure

```text
3_MiningTerms_Website/
├── index.html                      # Home page
├── mining-terms.html               # Mining Terms Series (EP 01, EP 02, EP 03+) + 20-term searchable glossary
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
        ├── glossary-data.js        # 20 bilingual glossary entries (easy to append)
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

Open **`assets/js/site-config.js`**. Every external link and embed across all 4 pages is controlled from this single file:

```js
window.SITE_CONFIG = {
  links: {
    youtubeMain: "",          // Main YouTube channel URL
    linkedinProfile: "",      // LinkedIn profile URL
    ep01Youtube: "",          // Episode 01 YouTube watch URL
    ep01Linkedin: "",         // Episode 01 LinkedIn post URL
    ep02Youtube: "",          // Episode 02 YouTube watch URL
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
    ep01: "",                 // Optional: "https://www.youtube.com/embed/VIDEO_ID"
    ep02: ""                  // Optional: "https://www.youtube.com/embed/VIDEO_ID"
  }
};
```

- **When a URL is empty (`""`)**: buttons, platform rows, and footer items automatically render as non-clickable **`Coming soon`** / **`即将上线`** (no dead links).
- **When you fill in a real `https://...` URL**: the corresponding button or platform row automatically becomes an active clickable link (`target="_blank" rel="noopener noreferrer"`).
- **When you fill in `embeds.ep01`** (for example `"https://www.youtube.com/embed/YOUR_VIDEO_ID"`): the 16:9 schematic image on both the Home page and Mining Terms page automatically upgrades to a live YouTube `<iframe>` player.

---

## 4. How to Add a New Episode (e.g. EP 03)

1. **Add links & optional embed** in `assets/js/site-config.js`:
   ```js
   ep03Youtube: "https://youtu.be/...",
   ep03Linkedin: "https://www.linkedin.com/posts/...",
   // inside embeds:
   ep03: "https://www.youtube.com/embed/..."
   ```
2. **Add bilingual text keys** in `assets/js/i18n.js` under both `en` and `"zh-Hans"`:
   ```js
   "ep03.badge": "EP 03",
   "ep03.status": "2027",
   "ep03.meta": "~5 min · English · Topic",
   "ep03.title": "Your Episode 03 Title",
   "ep03.desc": "One-sentence summary of Episode 03."
   ```
3. **Add the episode card** in `mining-terms.html` right above the `.episode-expansion` block by duplicating the `<article id="ep-02" class="featured-episode">` block and updating:
   - `id="ep-03"`
   - `data-embed-key="ep03"` and thumbnail image path (if not using a YouTube embed)
   - `data-link-key="ep03Youtube"` and `data-link-key="ep03Linkedin"`
   - `data-i18n="ep03.*"` attributes
4. *(Optional)* To highlight the newest episode on `index.html`, update the Episode 01 feature section's `data-embed-key`, `data-link-key`, and text keys (or point `latest.*` in `i18n.js` to the latest release).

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
- **Upgrade `og:image` & `twitter:image` to absolute URLs**: Social platforms (LinkedIn, X/Twitter, WeChat) require absolute `https://` URLs to display link previews reliably. After deploying and confirming your live URL or custom domain, replace `assets/images/og-cover.png` in `<meta property="og:image">` and `<meta name="twitter:image">` across `index.html`, `mining-terms.html`, `shorts.html`, `about.html`, and `404.html` with `https://<your-live-domain>/assets/images/og-cover.png`.

### Option 1: GitHub Pages
1. Create a new GitHub repository (e.g. `zhi-alex-yang-website`) and push the contents of this folder to the `main` branch.
2. Open the repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Wait ~1 minute for GitHub to publish your site at `https://Zhi-Alexander-Yang.github.io/zhi-alex-yang-website/` (or configure a custom domain in the same panel).

### Option 2: Cloudflare Pages
1. Push this folder to a GitHub repository (e.g. `zhi-alex-yang-website`) — or use Cloudflare Pages **Direct Upload** to drag and drop the folder (without `_preview/`).
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and configure:
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/` (or `.`)
4. Click **Save and Deploy**. Cloudflare publishes automatically on every `git push` and provides free HTTPS + custom domain binding.
