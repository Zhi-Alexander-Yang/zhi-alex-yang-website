/**
 * Centralized external links & video embed configuration.
 *
 * Leave any URL as an empty string ("") while unreleased:
 *   - Buttons / platform rows / footer items automatically display as
 *     non-clickable "Coming soon" (or hide if data-empty-mode="hide").
 *   - Once you paste a real https:// URL here, they automatically become
 *     live links across the entire site without editing HTML files.
 */
window.SITE_CONFIG = {
  links: {
    // Main long-form profiles
    youtubeMain: "",
    linkedinProfile: "https://www.linkedin.com/in/zhi-yang/",

    // Mining Terms Video Series — Episode links
    ep01Youtube: "",
    ep01Linkedin: "",
    ep02Youtube: "",
    ep02Linkedin: "",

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

  // Optional: Paste a YouTube embed URL (e.g. "https://www.youtube.com/embed/VIDEO_ID")
  // to automatically replace the static schematic image with a live 16:9 player.
  embeds: {
    ep01: "",
    ep02: ""
  }
};
