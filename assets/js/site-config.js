/**
 * Centralized external links, YouTube embeds, and Mining Terms episode catalog.
 *
 * Launch-day workflow (no HTML/JS edits required):
 *   1. Paste a YouTube video ID (e.g. "dQw4w9WgXcQ") or any YouTube URL
 *      (youtu.be/..., youtube.com/watch?v=..., youtube.com/embed/...) into
 *      SITE_CONFIG.embeds.ep01 (or ep02, etc.).
 *      - While empty (""): displays the episode schematic and non-clickable
 *        "Launching 7 Jan 2027" buttons with zero dead links.
 *      - Once populated: automatically upgrades that episode card to a 16:9
 *        responsive click-to-load YouTube player AND activates its YouTube
 *        button (unless links.epXXYoutube overrides it with a custom URL).
 *   2. Optionally paste the LinkedIn post URL in links.epXXLinkedin.
 *   3. To add Episode 03, 04, ... simply append one entry to SITE_CONFIG.episodes.
 */
window.SITE_CONFIG = {
  links: {
    // Main long-form profiles
    youtubeMain: "",
    linkedinProfile: "https://www.linkedin.com/in/zhi-yang/",

    // Mining Terms Masterclass — Episode links (leave "" before launch)
    ep01Youtube: "",
    ep01Linkedin: "",
    ep02Youtube: "",
    ep02Linkedin: "",
    ep03Youtube: "",
    ep03Linkedin: "",
    ep04Youtube: "",
    ep04Linkedin: "",
    ep05Youtube: "",
    ep05Linkedin: "",
    ep06Youtube: "",
    ep06Linkedin: "",

    // Shorts — Mining Terms (English, YouTube)
    shortsEnYoutube: "",

    // Shorts — 矿业术语说 (Chinese, YouTube + 小红书 + Bilibili)
    shortsZhYoutube: "",
    shortsZhXiaohongshu: "",
    shortsZhBilibili: "",

    // Reserved Chinese short-video platforms (not displayed in UI yet)
    shortsZhDouyin: "",
    shortsZhWechatChannels: ""
  },

  // Paste a YouTube video ID (e.g. "M7lc1UVf-VE") or full YouTube URL
  // to automatically switch that episode card to a lazy click-to-load 16:9 player.
  embeds: {
    ep01: "",
    ep02: "",
    ep03: "",
    ep04: "",
    ep05: "",
    ep06: ""
  },

  // Mining Terms Masterclass — Config-driven episode lineup (mining-terms.html).
  // Adding EP 03+ only requires adding an object below (no HTML changes needed).
  // Each episode resolves its video via: embeds[key] || episode.embed
  // and its buttons via: links[youtubeLinkKey] || episode.youtubeUrl (with auto-fallback
  // to https://www.youtube.com/watch?v=<ID> when embed is set) and
  // links[linkedinLinkKey] || episode.linkedinUrl.
  episodes: [
    {
      key: "ep01",
      anchor: "ep-01",
      code: { en: "EP 01", "zh-Hans": "第 01 集" },
      duration: { en: "6.5 min", "zh-Hans": "6.5 分钟" },
      language: { en: "English", "zh-Hans": "英文" },
      topic: { en: "Stope Geometry", "zh-Hans": "采场几何" },
      status: { en: "Launching 7 Jan 2027", "zh-Hans": "2027 年 1 月 7 日上线" },
      statusLive: { en: "Available now", "zh-Hans": "现已上线" },
      title: {
        en: "Hydraulic Radius (HR) & Effective Radius Factor (ERF)",
        "zh-Hans": "Hydraulic Radius (HR) & Effective Radius Factor (ERF)"
      },
      summary: {
        en: "A practical walkthrough of how open stope wall geometry is quantified — comparing traditional Hydraulic Radius (Area / Perimeter) with the local abutment-based Effective Radius Factor (ERF) for irregular excavations.",
        "zh-Hans": "通俗梳理空场采场壁面几何的量化方法：对比传统水力半径 HR（面积/周长）与面向不规则采场的有效半径系数 ERF。"
      },
      schematic: "assets/images/ep01-schematic.svg",
      schematicAlt: {
        en: "Schematic (not to scale) comparing Hydraulic Radius (Area / Perimeter) and Effective Radius Factor (ERF) local boundary geometry",
        "zh-Hans": "示意图（非按比例）：对比水力半径（面积/周长）与有效半径系数（ERF）局部边界几何"
      },
      youtubeLinkKey: "ep01Youtube",
      linkedinLinkKey: "ep01Linkedin",
      articleUrl: "articles/what-is-hydraulic-radius/",
      articleLabel: {
        en: "Read Guide: What is HR? →",
        "zh-Hans": "阅读指南：什么是水力半径 →"
      }
    },
    {
      key: "ep02",
      anchor: "ep-02",
      code: { en: "EP 02", "zh-Hans": "第 02 集" },
      duration: { en: "~6 min", "zh-Hans": "约 6 分钟" },
      language: { en: "English", "zh-Hans": "英文" },
      topic: { en: "Empirical Stability", "zh-Hans": "经验稳定性" },
      status: { en: "Coming in 2027", "zh-Hans": "2027 年上线" },
      statusLive: { en: "Available now", "zh-Hans": "现已上线" },
      title: {
        en: "Stability Number (N′)",
        "zh-Hans": "Stability Number (N′) 稳定数"
      },
      summary: {
        en: "How the Modified Stability Number (N′) combines rock mass quality with stress, joint orientation, and gravity factors to assess open stope surface stability.",
        "zh-Hans": "拆解稳定数 N′ 如何结合岩体质量、地应力、节理产状与重力因素，衡量采场暴露面自身的稳定能力。"
      },
      schematic: "assets/images/ep02-schematic.svg",
      schematicAlt: {
        en: "Schematic (not to scale) showing conceptual factors Q prime, A, B, and C feeding into Stability Number N prime",
        "zh-Hans": "示意图（非按比例）：展示 Q′、A、B、C 概念因子如何构成稳定数 N′"
      },
      youtubeLinkKey: "ep02Youtube",
      linkedinLinkKey: "ep02Linkedin"
    }
    /*
    // EP 03+ template — uncomment and fill in to add a new episode without editing HTML:
    ,
    {
      key: "ep03",
      anchor: "ep-03",
      code: { en: "EP 03", "zh-Hans": "第 03 集" },
      duration: { en: "~6 min", "zh-Hans": "约 6 分钟" },
      language: { en: "English", "zh-Hans": "英文" },
      topic: { en: "Dilution Metrics", "zh-Hans": "贫化指标" },
      status: { en: "Coming in 2027", "zh-Hans": "2027 年上线" },
      statusLive: { en: "Available now", "zh-Hans": "现已上线" },
      title: {
        en: "ELOS & Dilution",
        "zh-Hans": "ELOS 与贫化"
      },
      summary: {
        en: "Concise one-sentence summary for Episode 03.",
        "zh-Hans": "第 03 集的一句话中文简介。"
      },
      // Optional schematic SVG path (if omitted before release, a clean dark episode card renders):
      schematic: "",
      // Optional inline video ID/URL & links (or use SITE_CONFIG.embeds.ep03 / links.ep03Youtube):
      embed: "",
      youtubeUrl: "",
      linkedinUrl: ""
    }
    */
  ]
};
