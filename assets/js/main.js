(function () {
  "use strict";

  var STORAGE_KEY = "alex_mining_lang";
  var DEFAULT_LANG = "en";
  var currentLang = DEFAULT_LANG;

  function getDict(lang) {
    return (window.I18N && window.I18N[lang]) || window.I18N.en;
  }

  function resolveInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var queryLang = params.get("lang");
    if (queryLang === "zh" || queryLang === "zh-Hans") return "zh-Hans";
    if (queryLang === "en") return "en";

    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh-Hans") return saved;
    } catch (e) {
      // Ignore storage access errors
    }
    return DEFAULT_LANG;
  }

  function pickLocalized(val, lang) {
    if (typeof val === "string") return val;
    if (val && typeof val === "object") {
      if (Object.prototype.hasOwnProperty.call(val, lang) && val[lang]) return val[lang];
      if (Object.prototype.hasOwnProperty.call(val, "en") && val.en) return val.en;
      if (Object.prototype.hasOwnProperty.call(val, "zh-Hans") && val["zh-Hans"]) return val["zh-Hans"];
    }
    return "";
  }

  /**
   * Extract a validated 11-character YouTube video ID from either a bare ID
   * or any common YouTube URL (watch, youtu.be, embed, shorts, live).
   */
  function parseYouTubeId(input) {
    if (typeof input !== "string") return "";
    var raw = input.trim();
    if (!raw) return "";

    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) {
      return raw;
    }

    var candidate = /^https?:\/\//i.test(raw) ? raw : "https://" + raw.replace(/^\/\//, "");
    try {
      var parsed = new URL(candidate);
      var host = parsed.hostname.toLowerCase().replace(/^www\./, "");

      if (host === "youtu.be") {
        var shortId = parsed.pathname.replace(/^\/+/, "").split("/")[0];
        return /^[A-Za-z0-9_-]{11}$/.test(shortId) ? shortId : "";
      }

      if (
        host === "youtube.com" ||
        host === "m.youtube.com" ||
        host === "music.youtube.com" ||
        host === "youtube-nocookie.com"
      ) {
        var vParam = parsed.searchParams.get("v");
        if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) {
          return vParam;
        }
        var match = parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/);
        if (match) {
          return match[1];
        }
      }
    } catch (e) {
      return "";
    }

    return "";
  }

  function getYouTubeWatchUrl(videoId) {
    return videoId ? "https://www.youtube.com/watch?v=" + encodeURIComponent(videoId) : "";
  }

  function getYouTubeEmbedUrl(videoId) {
    return videoId
      ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?autoplay=1&rel=0"
      : "";
  }

  function resolveEpisodeEmbedId(epKey, episode) {
    var embeds = (window.SITE_CONFIG && window.SITE_CONFIG.embeds) || {};
    var fromEmbeds = epKey && typeof embeds[epKey] === "string" ? embeds[epKey] : "";
    var fromEpisode = episode && typeof episode.embed === "string" ? episode.embed : "";
    return parseYouTubeId(fromEmbeds || fromEpisode);
  }

  function resolveEpisodeLinkUrl(ep, platform, videoId) {
    var links = (window.SITE_CONFIG && window.SITE_CONFIG.links) || {};
    if (platform === "youtube") {
      var ytKey = (ep && ep.youtubeLinkKey) || (ep && ep.key ? ep.key + "Youtube" : "");
      var fromLinks = ytKey && typeof links[ytKey] === "string" ? links[ytKey].trim() : "";
      var fromEp = ep && typeof ep.youtubeUrl === "string" ? ep.youtubeUrl.trim() : "";
      return fromLinks || fromEp || getYouTubeWatchUrl(videoId);
    }
    var liKey = (ep && ep.linkedinLinkKey) || (ep && ep.key ? ep.key + "Linkedin" : "");
    var liFromLinks = liKey && typeof links[liKey] === "string" ? links[liKey].trim() : "";
    var liFromEp = ep && typeof ep.linkedinUrl === "string" ? ep.linkedinUrl.trim() : "";
    return liFromLinks || liFromEp || "";
  }

  function applyLinkButtonState(el, url, activeText, soonText, emptyMode) {
    var platformStatusEl = el.querySelector("[data-platform-status]");
    if (url) {
      el.classList.remove("is-hidden", "is-coming-soon");
      el.removeAttribute("aria-disabled");

      if (el.tagName.toLowerCase() === "a") {
        el.setAttribute("href", url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("tabindex");
      }

      if (platformStatusEl) {
        platformStatusEl.textContent = activeText;
      } else if (activeText) {
        el.textContent = activeText;
      }
    } else {
      if (emptyMode === "hide") {
        el.classList.add("is-hidden");
      } else {
        el.classList.remove("is-hidden");
        el.classList.add("is-coming-soon");
        el.setAttribute("aria-disabled", "true");

        if (el.tagName.toLowerCase() === "a") {
          el.removeAttribute("href");
          el.removeAttribute("target");
          el.removeAttribute("rel");
          el.setAttribute("tabindex", "-1");
        }

        if (platformStatusEl) {
          platformStatusEl.textContent = soonText;
        } else if (soonText) {
          el.textContent = soonText;
        }
      }
    }
  }

  /**
   * Hydrate external link elements from SITE_CONFIG.links.
   * Empty URL ("") -> either hides element (data-empty-mode="hide")
   * or renders as non-clickable launch notice with zero dead links.
   * For epXXYoutube keys, automatically falls back to YouTube watch URL
   * when SITE_CONFIG.embeds[epXX] is populated.
   */
  function hydrateLinks(lang) {
    var dict = getDict(lang);
    var links = (window.SITE_CONFIG && window.SITE_CONFIG.links) || {};
    var nodes = document.querySelectorAll("[data-link-key]");

    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-link-key");
      var url = typeof links[key] === "string" ? links[key].trim() : "";

      if (!url && key) {
        var ytMatch = key.match(/^(ep\d+)Youtube$/i);
        if (ytMatch) {
          var embedId = resolveEpisodeEmbedId(ytMatch[1].toLowerCase(), null);
          if (embedId) {
            url = getYouTubeWatchUrl(embedId);
          }
        }
      }

      var emptyMode = el.getAttribute("data-empty-mode") || "coming-soon";
      var labelActiveKey = el.getAttribute("data-label-active");
      var labelSoonKey = el.getAttribute("data-label-soon");
      var hasPlatformStatus = !!el.querySelector("[data-platform-status]");

      var activeText = hasPlatformStatus
        ? (dict["status.watch"] || "Open link →")
        : (labelActiveKey && dict[labelActiveKey] ? dict[labelActiveKey] : "");
      var platformSoonKey = el.getAttribute("data-status-soon") || "status.comingSoon";
      var soonText = hasPlatformStatus
        ? (dict[platformSoonKey] || dict["status.comingSoon"] || "Launching 7 Jan 2027")
        : (labelSoonKey && dict[labelSoonKey] ? dict[labelSoonKey] : "");

      applyLinkButtonState(el, url, activeText, soonText, emptyMode);
    }
  }

  /* ========================================================================
     Click-to-Load Lazy YouTube Embed Player & Config-Driven Episode Cards
     ======================================================================== */
  var renderedEpisodeRefs = [];

  function createPlayIconSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    var poly = document.createElementNS(ns, "polygon");
    poly.setAttribute("points", "8,5 20,12 8,19");
    svg.appendChild(poly);
    return svg;
  }

  function updateFacadeText(frame, opts, lang) {
    var dict = getDict(lang);
    var titleText = opts.getTitle(lang);
    var durationText = opts.getDuration ? opts.getDuration(lang) : "";
    var codeText = opts.getCode ? opts.getCode(lang) : "";

    var activeIframe = frame.querySelector("iframe.yt-embed-iframe");
    if (activeIframe) {
      activeIframe.title = titleText;
      return;
    }

    var btn = frame.querySelector("button.yt-facade");
    if (!btn) return;

    var ariaPrefix = dict["embed.playAriaPrefix"] || "Play YouTube video: ";
    btn.setAttribute("aria-label", ariaPrefix + titleText);

    var badgeEl = btn.querySelector("[data-facade-badge]");
    if (badgeEl) {
      var ytBadge = dict["embed.youtubeBadge"] || "YOUTUBE · 16:9";
      badgeEl.textContent = codeText ? codeText + " · " + ytBadge : ytBadge;
    }

    var durationEl = btn.querySelector("[data-facade-duration]");
    if (durationEl) {
      durationEl.textContent = durationText;
      durationEl.classList.toggle("is-hidden", !durationText);
    }

    var actionEl = btn.querySelector("[data-facade-action]");
    if (actionEl) {
      actionEl.textContent = dict["embed.clickToPlay"] || "Click to play video";
    }
  }

  function mountLazyYouTubeFacade(frame, videoId, opts, lang) {
    if (!videoId) return;

    // Never destroy an already-loaded iframe on language toggle
    if (frame.querySelector("iframe.yt-embed-iframe")) {
      updateFacadeText(frame, opts, lang);
      return;
    }

    // Update existing facade in-place if already mounted for this video ID
    var existingBtn = frame.querySelector("button.yt-facade");
    if (existingBtn && existingBtn.getAttribute("data-video-id") === videoId) {
      updateFacadeText(frame, opts, lang);
      return;
    }

    frame.innerHTML = "";
    frame.classList.remove("is-embed-active");
    frame.classList.add("is-embed-ready");
    frame.setAttribute("data-youtube-id", videoId);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yt-facade";
    btn.setAttribute("data-video-id", videoId);

    // Lazy YouTube poster thumbnail with graceful fallback (maxres -> hq -> local schematic)
    var poster = document.createElement("img");
    poster.className = "yt-facade-poster";
    poster.width = 1280;
    poster.height = 720;
    poster.alt = "";
    poster.loading = "lazy";
    poster.decoding = "async";
    var fallbackSchematic = opts.fallbackSchematic || "";
    var posterStage = 0;

    poster.addEventListener("load", function () {
      if (posterStage === 0 && poster.naturalWidth > 0 && poster.naturalWidth <= 120) {
        posterStage = 1;
        poster.src = "https://i.ytimg.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg";
      }
    });

    poster.addEventListener("error", function () {
      if (posterStage === 0) {
        posterStage = 1;
        poster.src = "https://i.ytimg.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg";
      } else if (posterStage === 1 && fallbackSchematic) {
        posterStage = 2;
        poster.src = fallbackSchematic;
      } else {
        poster.classList.add("is-hidden");
      }
    });

    poster.src = "https://i.ytimg.com/vi/" + encodeURIComponent(videoId) + "/maxresdefault.jpg";
    btn.appendChild(poster);

    var scrim = document.createElement("span");
    scrim.className = "yt-facade-scrim";
    scrim.setAttribute("aria-hidden", "true");
    btn.appendChild(scrim);

    var topBar = document.createElement("span");
    topBar.className = "yt-facade-top";
    topBar.setAttribute("aria-hidden", "true");

    var chip = document.createElement("span");
    chip.className = "yt-facade-chip";
    var dot = document.createElement("span");
    dot.className = "yt-facade-dot";
    var badgeText = document.createElement("span");
    badgeText.setAttribute("data-facade-badge", "");
    chip.appendChild(dot);
    chip.appendChild(badgeText);
    topBar.appendChild(chip);

    var durationChip = document.createElement("span");
    durationChip.className = "yt-facade-duration";
    durationChip.setAttribute("data-facade-duration", "");
    topBar.appendChild(durationChip);
    btn.appendChild(topBar);

    var playBtn = document.createElement("span");
    playBtn.className = "yt-facade-play";
    playBtn.setAttribute("aria-hidden", "true");
    playBtn.appendChild(createPlayIconSvg());
    btn.appendChild(playBtn);

    var bottomBar = document.createElement("span");
    bottomBar.className = "yt-facade-bar";
    bottomBar.setAttribute("aria-hidden", "true");

    var actionText = document.createElement("span");
    actionText.className = "yt-facade-action";
    actionText.setAttribute("data-facade-action", "");
    var hostTag = document.createElement("span");
    hostTag.className = "yt-facade-host";
    hostTag.textContent = "YouTube";
    bottomBar.appendChild(actionText);
    bottomBar.appendChild(hostTag);
    btn.appendChild(bottomBar);

    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.className = "yt-embed-iframe";
      iframe.src = getYouTubeEmbedUrl(videoId);
      iframe.title = opts.getTitle(currentLang);
      iframe.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      );
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

      frame.innerHTML = "";
      frame.classList.remove("is-embed-ready");
      frame.classList.add("is-embed-active");
      frame.appendChild(iframe);
    });

    frame.appendChild(btn);
    updateFacadeText(frame, opts, lang);
  }

  function buildUpcomingVisual() {
    var wrap = document.createElement("div");
    wrap.className = "episode-upcoming-visual";

    var top = document.createElement("div");
    top.className = "episode-upcoming-top";
    var tag = document.createElement("span");
    tag.className = "episode-upcoming-tag";
    var dur = document.createElement("span");
    dur.className = "episode-upcoming-dur";
    top.appendChild(tag);
    top.appendChild(dur);

    var center = document.createElement("div");
    center.className = "episode-upcoming-center";
    var titleEl = document.createElement("div");
    titleEl.className = "episode-upcoming-title";
    var topicEl = document.createElement("div");
    topicEl.className = "episode-upcoming-topic";
    center.appendChild(titleEl);
    center.appendChild(topicEl);

    var footer = document.createElement("div");
    footer.className = "episode-upcoming-footer";

    wrap.appendChild(top);
    wrap.appendChild(center);
    wrap.appendChild(footer);

    return {
      root: wrap,
      tag: tag,
      dur: dur,
      title: titleEl,
      topic: topicEl,
      footer: footer
    };
  }

  function formatEpisodeMeta(ep, lang) {
    var parts = [];
    var duration = pickLocalized(ep.duration, lang);
    var language = pickLocalized(ep.language, lang);
    var topic = pickLocalized(ep.topic, lang);
    if (duration) parts.push(duration);
    if (language) parts.push(language);
    if (topic) parts.push(topic);
    return parts.join(" · ");
  }

  /**
   * Build config-driven episode cards inside #episode-list (mining-terms.html).
   * Adding EP03+ only requires adding an entry in SITE_CONFIG.episodes.
   */
  function initEpisodes(lang) {
    var container = document.getElementById("episode-list");
    var episodes = window.SITE_CONFIG && window.SITE_CONFIG.episodes;
    if (!container || !Array.isArray(episodes) || episodes.length === 0) return;

    renderedEpisodeRefs = [];
    container.innerHTML = "";
    var frag = document.createDocumentFragment();

    for (var i = 0; i < episodes.length; i++) {
      var ep = episodes[i];
      var videoId = resolveEpisodeEmbedId(ep.key, ep);
      var article = document.createElement("article");
      article.className = "featured-episode";
      article.id = ep.anchor || (ep.key ? ep.key.replace(/^ep/i, "ep-") : "ep-" + (i + 1));

      var media = document.createElement("div");
      media.className = "episode-media";
      media.setAttribute("data-embed-key", ep.key || "");
      media.setAttribute("data-episode-managed", "true");

      var schematicImg = null;
      var upcomingVisual = null;
      var facadeOpts = null;

      if (videoId) {
        (function (episodeObj) {
          facadeOpts = {
            fallbackSchematic: episodeObj.schematic || "",
            getTitle: function (l) {
              var code = pickLocalized(episodeObj.code, l);
              var title = pickLocalized(episodeObj.title, l);
              return code ? code + ": " + title : title;
            },
            getDuration: function (l) {
              return pickLocalized(episodeObj.duration, l);
            },
            getCode: function (l) {
              return pickLocalized(episodeObj.code, l);
            }
          };
        })(ep);
        mountLazyYouTubeFacade(media, videoId, facadeOpts, lang);
      } else if (ep.schematic) {
        schematicImg = document.createElement("img");
        schematicImg.src = ep.schematic;
        schematicImg.width = 1280;
        schematicImg.height = 720;
        schematicImg.decoding = "async";
        if (i === 0) {
          schematicImg.setAttribute("fetchpriority", "high");
        } else {
          schematicImg.loading = "lazy";
        }
        schematicImg.alt = pickLocalized(ep.schematicAlt, lang) || pickLocalized(ep.title, lang);
        media.appendChild(schematicImg);
      } else {
        upcomingVisual = buildUpcomingVisual();
        media.appendChild(upcomingVisual.root);
      }

      var body = document.createElement("div");
      body.className = "episode-body";

      var meta = document.createElement("div");
      meta.className = "episode-meta";

      var badge = document.createElement("span");
      badge.className = "episode-badge";

      var statusPill = document.createElement("span");
      statusPill.className = "episode-date-pill" + (videoId ? " is-live" : "");

      var metaDetail = document.createElement("span");
      metaDetail.className = "episode-meta-detail";

      meta.appendChild(badge);
      meta.appendChild(statusPill);
      meta.appendChild(metaDetail);

      var titleEl = document.createElement("h3");
      titleEl.className = "episode-title";

      var summaryEl = document.createElement("p");
      summaryEl.className = "episode-summary";

      var linksRow = document.createElement("div");
      linksRow.className = "episode-links";

      var ytBtn = document.createElement("a");
      ytBtn.className = "btn btn-primary btn-sm";

      var liBtn = document.createElement("a");
      liBtn.className = "btn btn-secondary btn-sm";

      linksRow.appendChild(ytBtn);
      linksRow.appendChild(liBtn);

      var articleBtn = null;
      if (ep.articleUrl) {
        articleBtn = document.createElement("a");
        articleBtn.className = "btn btn-secondary btn-sm";
        articleBtn.href = ep.articleUrl;
        linksRow.appendChild(articleBtn);
      }

      body.appendChild(meta);
      body.appendChild(titleEl);
      body.appendChild(summaryEl);
      body.appendChild(linksRow);

      article.appendChild(media);
      article.appendChild(body);
      frag.appendChild(article);

      renderedEpisodeRefs.push({
        episode: ep,
        videoId: videoId,
        media: media,
        facadeOpts: facadeOpts,
        schematicImg: schematicImg,
        upcomingVisual: upcomingVisual,
        badge: badge,
        statusPill: statusPill,
        metaDetail: metaDetail,
        titleEl: titleEl,
        summaryEl: summaryEl,
        ytBtn: ytBtn,
        liBtn: liBtn,
        articleBtn: articleBtn
      });
    }

    container.appendChild(frag);
    syncEpisodesLanguage(lang);
  }

  function syncEpisodesLanguage(lang) {
    var dict = getDict(lang);

    for (var i = 0; i < renderedEpisodeRefs.length; i++) {
      var ref = renderedEpisodeRefs[i];
      var ep = ref.episode;
      var codeText = pickLocalized(ep.code, lang);
      var statusText = ref.videoId
        ? (pickLocalized(ep.statusLive, lang) || dict["embed.statusLive"] || "Available now")
        : pickLocalized(ep.status, lang);

      ref.badge.textContent = codeText;
      ref.statusPill.textContent = statusText;
      ref.metaDetail.textContent = formatEpisodeMeta(ep, lang);
      ref.titleEl.textContent = pickLocalized(ep.title, lang);
      ref.summaryEl.textContent = pickLocalized(ep.summary, lang);

      if (ref.schematicImg) {
        ref.schematicImg.alt = pickLocalized(ep.schematicAlt, lang) || pickLocalized(ep.title, lang);
      }

      if (ref.upcomingVisual) {
        var durText = pickLocalized(ep.duration, lang);
        ref.upcomingVisual.tag.textContent = codeText + (statusText ? " · " + statusText : "");
        ref.upcomingVisual.dur.textContent = durText;
        ref.upcomingVisual.dur.classList.toggle("is-hidden", !durText);
        ref.upcomingVisual.title.textContent = pickLocalized(ep.title, lang);
        ref.upcomingVisual.topic.textContent = pickLocalized(ep.topic, lang);
        ref.upcomingVisual.footer.textContent = dict["embed.upcomingFooter"] || "MINING TERMS MASTERCLASS · ZHI (ALEX) YANG";
      }

      if (ref.videoId && ref.facadeOpts) {
        updateFacadeText(ref.media, ref.facadeOpts, lang);
      }

      var ytUrl = resolveEpisodeLinkUrl(ep, "youtube", ref.videoId);
      var liUrl = resolveEpisodeLinkUrl(ep, "linkedin", ref.videoId);
      var ytSoonCustom = ep.soonLabel && ep.soonLabel.youtube ? pickLocalized(ep.soonLabel.youtube, lang) : "";
      var liSoonCustom = ep.soonLabel && ep.soonLabel.linkedin ? pickLocalized(ep.soonLabel.linkedin, lang) : "";

      applyLinkButtonState(
        ref.ytBtn,
        ytUrl,
        dict["btn.youtube"] || "Watch on YouTube",
        ytSoonCustom || dict["btn.youtubeSoon"] || "YouTube · Launching 7 Jan 2027",
        "coming-soon"
      );

      applyLinkButtonState(
        ref.liBtn,
        liUrl,
        dict["btn.linkedin"] || "View on LinkedIn",
        liSoonCustom || dict["btn.linkedinSoon"] || "LinkedIn · Launching 7 Jan 2027",
        "coming-soon"
      );

      if (ref.articleBtn) {
        ref.articleBtn.textContent =
          pickLocalized(ep.articleLabel, lang) ||
          dict["ep01.articleCta"] ||
          "Read Guide →";
      }
    }

    // Automatically advance EP 03+ badge if additional episodes are added to SITE_CONFIG.episodes
    var expBadge = document.getElementById("episode-expansion-badge");
    if (expBadge && renderedEpisodeRefs.length > 0) {
      var nextNum = renderedEpisodeRefs.length + 1;
      var padded = nextNum < 10 ? "0" + nextNum : String(nextNum);
      expBadge.textContent = lang === "zh-Hans"
        ? "第 " + padded + " 集及后续"
        : "EP " + padded + "+";
    }
  }

  /**
   * Optional click-to-load YouTube embed mounting for standalone [data-embed-key]
   * frames outside #episode-list (e.g. Episode 01 feature card on index.html).
   */
  function hydrateEmbeds(lang) {
    var frames = document.querySelectorAll("[data-embed-key]");
    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      if (frame.getAttribute("data-episode-managed") === "true") continue;

      var key = frame.getAttribute("data-embed-key");
      var videoId = resolveEpisodeEmbedId(key, null);
      if (!videoId) continue;

      var fallbackImg = frame.querySelector("img:not(.yt-facade-poster)");
      var fallbackSrc = frame.getAttribute("data-fallback-schematic") || (fallbackImg ? fallbackImg.getAttribute("src") : "");
      if (fallbackSrc) {
        frame.setAttribute("data-fallback-schematic", fallbackSrc);
      }

      var baseTitle = frame.getAttribute("data-embed-title") || "Mining Terms Masterclass";
      var matchedEp = null;
      var episodes = (window.SITE_CONFIG && window.SITE_CONFIG.episodes) || [];
      for (var e = 0; e < episodes.length; e++) {
        if (episodes[e].key === key) {
          matchedEp = episodes[e];
          break;
        }
      }

      (function (episodeObj, staticTitle, schematicSrc) {
        mountLazyYouTubeFacade(
          frame,
          videoId,
          {
            fallbackSchematic: schematicSrc,
            getTitle: function (l) {
              if (episodeObj) {
                var code = pickLocalized(episodeObj.code, l);
                var title = pickLocalized(episodeObj.title, l);
                return code ? code + ": " + title : title;
              }
              return staticTitle;
            },
            getDuration: function (l) {
              return episodeObj ? pickLocalized(episodeObj.duration, l) : "";
            },
            getCode: function (l) {
              return episodeObj ? pickLocalized(episodeObj.code, l) : "";
            }
          },
          lang
        );
      })(matchedEp, baseTitle, fallbackSrc);
    }
  }

  /* ========================================================================
     Glossary Search & Category Filter (Mining Terms Page)
     ======================================================================== */
  var glossaryState = {
    query: "",
    category: "all"
  };

  function normalizeSearch(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[’'`′]/g, "'")
      .replace(/[‐‑‒–—\-/]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function updateCategoryCounts() {
    if (!Array.isArray(window.GLOSSARY_TERMS)) return;
    var counts = { all: window.GLOSSARY_TERMS.length };
    for (var i = 0; i < window.GLOSSARY_TERMS.length; i++) {
      var cat = window.GLOSSARY_TERMS[i].category;
      counts[cat] = (counts[cat] || 0) + 1;
    }
    var badges = document.querySelectorAll("[data-cat-count]");
    for (var j = 0; j < badges.length; j++) {
      var key = badges[j].getAttribute("data-cat-count");
      badges[j].textContent = String(counts[key] || 0);
    }
  }

  var glossaryIndexSource = null;
  var glossaryIndexEntries = null;

  function getGlossarySearchIndex(terms) {
    if (glossaryIndexSource === terms && glossaryIndexEntries) {
      return glossaryIndexEntries;
    }
    var entries = new Array(terms.length);
    for (var i = 0; i < terms.length; i++) {
      var item = terms[i];
      var abbr = normalizeSearch(item.abbr);
      var en = normalizeSearch(item.en);
      var zh = normalizeSearch(item.zh);
      var aliases = (item.aliases || []).map(normalizeSearch);
      var defs = normalizeSearch([item.defEn, item.defZh, item.exEn || "", item.exZh || "", item.episode || ""].join(" "));
      var haystack = normalizeSearch([
        item.en,
        item.abbr,
        item.zh,
        (item.aliases || []).join(" "),
        item.defEn,
        item.defZh,
        item.exEn || "",
        item.exZh || "",
        item.episode || ""
      ].join(" "));
      entries[i] = {
        abbr: abbr,
        en: en,
        zh: zh,
        aliases: aliases,
        defs: defs,
        haystack: haystack
      };
    }
    glossaryIndexSource = terms;
    glossaryIndexEntries = entries;
    return entries;
  }

  function matchesGlossaryEntry(entry, q, tokens) {
    var haystack = entry.haystack;
    if (haystack.indexOf(q) !== -1) return true;

    if (tokens.length > 1) {
      for (var i = 0; i < tokens.length; i++) {
        if (haystack.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    }
    return false;
  }

  function scoreGlossaryEntry(entry, q) {
    var abbr = entry.abbr;
    var en = entry.en;
    var zh = entry.zh;
    var aliases = entry.aliases;

    if (abbr === q || en === q || zh === q) return 0;
    for (var i = 0; i < aliases.length; i++) {
      if (aliases[i] === q) return 0;
    }

    if (
      (abbr && abbr.indexOf(q) === 0) ||
      en.indexOf(q) === 0 ||
      zh.indexOf(q) === 0
    ) {
      return 1;
    }
    for (var j = 0; j < aliases.length; j++) {
      if (aliases[j].indexOf(q) === 0) return 1;
    }

    if (
      en.indexOf(q) !== -1 ||
      (abbr && abbr.indexOf(q) !== -1) ||
      zh.indexOf(q) !== -1
    ) {
      return 2;
    }
    for (var k = 0; k < aliases.length; k++) {
      if (aliases[k].indexOf(q) !== -1) return 2;
    }

    if (entry.defs.indexOf(q) !== -1) return 3;

    return 4;
  }

  function renderGlossary() {
    var grid = document.getElementById("glossary-grid");
    if (!grid || !Array.isArray(window.GLOSSARY_TERMS)) return;

    var dict = getDict(currentLang);
    var terms = window.GLOSSARY_TERMS;
    var searchIndex = getGlossarySearchIndex(terms);
    var rawQuery = (glossaryState.query || "").trim();
    var q = normalizeSearch(glossaryState.query);
    var tokens = q ? q.split(" ") : [];
    var cat = glossaryState.category;

    // Sync clear/reset control visibility
    var searchClearBtn = document.getElementById("glossary-search-clear");
    if (searchClearBtn) {
      searchClearBtn.classList.toggle("is-hidden", glossaryState.query.length === 0);
    }
    var resetBtn = document.getElementById("glossary-reset");
    if (resetBtn) {
      resetBtn.classList.toggle("is-hidden", rawQuery.length === 0 && cat === "all");
    }

    var indexed = [];
    for (var idx = 0; idx < terms.length; idx++) {
      var item = terms[idx];
      if (cat !== "all" && item.category !== cat) continue;
      if (q && !matchesGlossaryEntry(searchIndex[idx], q, tokens)) continue;
      indexed.push({
        item: item,
        order: idx,
        score: q ? scoreGlossaryEntry(searchIndex[idx], q) : 0
      });
    }

    if (q) {
      indexed.sort(function (a, b) {
        var diff = a.score - b.score;
        return diff !== 0 ? diff : a.order - b.order;
      });
    }

    var filtered = indexed.map(function (entry) {
      return entry.item;
    });

    // Update count indicator
    var countEl = document.getElementById("glossary-count");
    if (countEl) {
      if (currentLang === "zh-Hans") {
        countEl.textContent = "显示 " + filtered.length + " / " + terms.length + " 条术语";
      } else {
        countEl.textContent = "Showing " + filtered.length + " of " + terms.length + " terms";
      }
    }

    var emptyEl = document.getElementById("glossary-empty");
    var emptyDescEl = document.getElementById("glossary-empty-desc");
    grid.innerHTML = "";

    if (filtered.length === 0) {
      if (emptyDescEl) {
        if (rawQuery) {
          if (currentLang === "zh-Hans") {
            emptyDescEl.textContent = "未找到与“" + rawQuery + "”匹配的术语，请尝试其他英文、中文、缩写或别名，或重置分类筛选。";
          } else {
            emptyDescEl.textContent = "No terms matched “" + rawQuery + "”. Try another English term, Chinese term, abbreviation, alias, or reset the category filter.";
          }
        } else {
          emptyDescEl.textContent = dict["glossary.emptyDesc"] || "";
        }
      }
      if (emptyEl) emptyEl.classList.remove("is-hidden");
      return;
    }
    if (emptyEl) emptyEl.classList.add("is-hidden");

    var frag = document.createDocumentFragment();
    for (var i = 0; i < filtered.length; i++) {
      var t = filtered[i];
      var card = document.createElement("article");
      card.className = "term-card";
      if (t.id) {
        card.id = "term-" + t.id;
      }

      var top = document.createElement("div");
      top.className = "term-top";

      var titleWrap = document.createElement("div");
      var headingRow = document.createElement("div");
      headingRow.className = "term-heading";

      var h3 = document.createElement("h3");
      h3.className = "term-en";
      h3.textContent = t.en;
      headingRow.appendChild(h3);

      if (t.abbr) {
        var abbr = document.createElement("span");
        abbr.className = "term-abbr";
        abbr.textContent = t.abbr;
        headingRow.appendChild(abbr);
      }

      titleWrap.appendChild(headingRow);

      var zhSpan = document.createElement("span");
      zhSpan.className = "term-zh";
      zhSpan.textContent = t.zh;
      titleWrap.appendChild(zhSpan);

      top.appendChild(titleWrap);

      if (t.episode && t.episodeAnchor) {
        var epLink = document.createElement("a");
        epLink.className = "term-ep-link";
        epLink.href = t.episodeAnchor;
        epLink.textContent = t.episode;
        epLink.setAttribute(
          "aria-label",
          (currentLang === "zh-Hans" ? t.zh : t.en) + " — " + t.episode
        );
        top.appendChild(epLink);
      }

      var def = document.createElement("p");
      def.className = "term-def";
      def.textContent = currentLang === "zh-Hans" ? t.defZh : t.defEn;

      var footer = document.createElement("div");
      footer.className = "term-footer";

      var catLabel = document.createElement("span");
      catLabel.className = "term-cat";
      catLabel.textContent = dict["glossary.cat." + t.category] || t.category;
      footer.appendChild(catLabel);

      var bodyWrap = document.createElement("div");
      bodyWrap.appendChild(top);
      bodyWrap.appendChild(def);

      var exampleText = currentLang === "zh-Hans" ? t.exZh : t.exEn;
      if (exampleText) {
        var example = document.createElement("p");
        example.className = "term-example";
        var exampleLabel = document.createElement("span");
        exampleLabel.className = "term-example-label";
        exampleLabel.textContent = currentLang === "zh-Hans" ? "例句：" : "Example: ";
        example.appendChild(exampleLabel);
        example.appendChild(document.createTextNode(exampleText));
        bodyWrap.appendChild(example);
      }

      card.appendChild(bodyWrap);
      card.appendChild(footer);
      frag.appendChild(card);
    }

    grid.appendChild(frag);
  }

  function initGlossaryControls() {
    var input = document.getElementById("glossary-search");
    var searchClearBtn = document.getElementById("glossary-search-clear");
    var resetBtn = document.getElementById("glossary-reset");
    var chips = document.querySelectorAll("[data-filter-cat]");
    var clearBtn = document.getElementById("glossary-clear");

    updateCategoryCounts();

    function selectCategory(cat) {
      glossaryState.category = cat || "all";
      for (var j = 0; j < chips.length; j++) {
        var isAct = chips[j].getAttribute("data-filter-cat") === glossaryState.category;
        chips[j].classList.toggle("is-active", isAct);
        chips[j].setAttribute("aria-pressed", isAct ? "true" : "false");
      }
      renderGlossary();
    }

    function resetAllFilters() {
      glossaryState.query = "";
      if (input) input.value = "";
      selectCategory("all");
      if (input) input.focus();
    }

    if (input) {
      input.addEventListener("input", function (ev) {
        glossaryState.query = ev.target.value;
        renderGlossary();
      });

      input.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && glossaryState.query.length > 0) {
          ev.preventDefault();
          glossaryState.query = "";
          input.value = "";
          renderGlossary();
        }
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener("click", function () {
        glossaryState.query = "";
        if (input) {
          input.value = "";
          input.focus();
        }
        renderGlossary();
      });
    }

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function (ev) {
        selectCategory(ev.currentTarget.getAttribute("data-filter-cat"));
      });

      chips[i].addEventListener("keydown", function (ev) {
        var list = Array.prototype.slice.call(chips);
        var currentIdx = list.indexOf(ev.currentTarget);
        if (currentIdx === -1) return;

        var nextIdx = -1;
        if (ev.key === "ArrowRight") {
          nextIdx = (currentIdx + 1) % list.length;
        } else if (ev.key === "ArrowLeft") {
          nextIdx = (currentIdx - 1 + list.length) % list.length;
        } else if (ev.key === "Home") {
          nextIdx = 0;
        } else if (ev.key === "End") {
          nextIdx = list.length - 1;
        }

        if (nextIdx !== -1) {
          ev.preventDefault();
          list[nextIdx].focus();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetAllFilters);
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", resetAllFilters);
    }

    // Pressing "/" focuses glossary search when not typing in another field or using mobile menu
    if (input) {
      document.addEventListener("keydown", function (ev) {
        if (ev.key !== "/" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
        if (document.body.classList.contains("is-drawer-open")) return;
        var active = document.activeElement;
        var tag = active ? active.tagName.toLowerCase() : "";
        if (tag === "input" || tag === "textarea" || tag === "select" || (active && active.isContentEditable)) {
          return;
        }
        ev.preventDefault();
        input.focus();
      });
    }
  }

  function syncMenuToggleLabel(lang) {
    var toggle = document.getElementById("menu-toggle");
    if (!toggle) return;
    var dict = getDict(lang || currentLang);
    var expanded = toggle.getAttribute("aria-expanded") === "true";
    var label = expanded
      ? (dict["a11y.menuClose"] || "Close navigation menu")
      : (dict["a11y.menuOpen"] || "Open navigation menu");
    toggle.setAttribute("aria-label", label);
  }

  /* ========================================================================
     Language Application (Text, Placeholders, Alt, Aria, Title, Meta, Links)
     ======================================================================== */
  /* ========================================================================
     Mining Terms in a Minute Schedule (Shorts Page)
     ======================================================================== */
  var shortsState = {
    page: "1", // "1" (Day 01-07) | "2" (Day 08-14) | "all" (Day 01-14)
    launchCollapsed: false,
    reserveCollapsed: false
  };

  function isValidHttpUrl(value) {
    return typeof value === "string" && /^https?:\/\//i.test(value.trim());
  }

  function formatDayCode(dayNum) {
    return "Day " + (dayNum < 10 ? "0" + dayNum : String(dayNum));
  }

  function collectValidShortLinks(item, lang) {
    var result = [];
    var links = item && item.links && typeof item.links === "object" ? item.links : {};
    var isZh = lang === "zh-Hans";

    var orderedDefs = isZh
      ? [
          { key: "zhYoutube", label: "YouTube (中文)" },
          { key: "zhXiaohongshu", label: "小红书" },
          { key: "zhBilibili", label: "Bilibili" },
          { key: "zh", label: "矿业术语说" },
          { key: "enYoutube", label: "YouTube (EN)" },
          { key: "en", label: "Mining Terms" }
        ]
      : [
          { key: "enYoutube", label: "YouTube (EN)" },
          { key: "en", label: "Mining Terms" },
          { key: "zhYoutube", label: "YouTube (中文)" },
          { key: "zhXiaohongshu", label: "小红书" },
          { key: "zhBilibili", label: "Bilibili" },
          { key: "zh", label: "矿业术语说" }
        ];

    for (var i = 0; i < orderedDefs.length; i++) {
      var def = orderedDefs[i];
      var candidate = links[def.key];
      if (isValidHttpUrl(candidate)) {
        result.push({ label: def.label, href: candidate.trim() });
      }
    }

    if (result.length === 0 && item && isValidHttpUrl(item.url)) {
      result.push({
        label: isZh ? "前往观看" : "Watch",
        href: item.url.trim()
      });
    }

    return result;
  }

  function syncCollapseButton(toggleId, bodyId, isCollapsed, dict) {
    var btn = document.getElementById(toggleId);
    var body = document.getElementById(bodyId);
    if (!btn || !body) return;

    var panel = btn.closest ? btn.closest(".schedule-panel") : null;
    btn.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
    body.classList.toggle("is-hidden", isCollapsed);
    if (panel) {
      panel.classList.toggle("is-collapsed", isCollapsed);
    }

    var labelEl = btn.querySelector("[data-collapse-label]");
    if (labelEl) {
      labelEl.textContent = isCollapsed
        ? dict["shorts.schedule.expand"] || "Expand"
        : dict["shorts.schedule.collapse"] || "Collapse";
    }
  }

  function renderShortsSchedule() {
    var launchListEl = document.getElementById("shorts-launch-list");
    var reserveGridEl = document.getElementById("shorts-reserve-grid");
    var data = window.SHORTS_SCHEDULE;
    if (!data || (!launchListEl && !reserveGridEl)) return;

    var dict = getDict(currentLang);
    var isZh = currentLang === "zh-Hans";
    var meta = data.meta || {};
    var launchItems = Array.isArray(data.launchBatch) ? data.launchBatch : [];
    var reserveItems = Array.isArray(data.reserveBatches) ? data.reserveBatches : [];
    var totalShorts = meta.totalShorts || 267;

    // Sync top summary metrics from data
    var totalEl = document.getElementById("stat-total-shorts");
    if (totalEl) totalEl.textContent = String(totalShorts);
    var launchCountEl = document.getElementById("stat-launch-count");
    if (launchCountEl) launchCountEl.textContent = String(launchItems.length || meta.launchBatchCount || 14);
    var reserveCountEl = document.getElementById("stat-reserve-count");
    if (reserveCountEl) {
      var reserveSum = 0;
      for (var r = 0; r < reserveItems.length; r++) {
        reserveSum += Number(reserveItems[r].count) || 0;
      }
      reserveCountEl.textContent = String(reserveSum || meta.reserveCount || 253);
    }

    // Sync collapsible panel states and button labels in active language
    syncCollapseButton("launch-batch-toggle", "launch-batch-body", shortsState.launchCollapsed, dict);
    syncCollapseButton("reserve-batch-toggle", "reserve-batch-body", shortsState.reserveCollapsed, dict);

    // Sync desktop column headers (primary language follows EN/中文 toggle)
    var primaryColEl = document.getElementById("schedule-col-primary");
    var secondaryColEl = document.getElementById("schedule-col-secondary");
    if (primaryColEl && secondaryColEl) {
      primaryColEl.textContent = isZh
        ? dict["shorts.col.zh"] || "中文标题"
        : dict["shorts.col.en"] || "ENGLISH TITLE";
      secondaryColEl.textContent = isZh
        ? dict["shorts.col.en"] || "英文标题"
        : dict["shorts.col.zh"] || "中文标题";
    }

    // Render Launch Batch (Day 01-14) with pagination
    if (launchListEl) {
      var pageSize = 7;
      var visibleItems = launchItems;
      var startIdx = 0;
      var endIdx = launchItems.length;

      if (shortsState.page === "1") {
        startIdx = 0;
        endIdx = Math.min(pageSize, launchItems.length);
        visibleItems = launchItems.slice(startIdx, endIdx);
      } else if (shortsState.page === "2") {
        startIdx = pageSize;
        endIdx = Math.min(pageSize * 2, launchItems.length);
        visibleItems = launchItems.slice(startIdx, endIdx);
      }

      // Sync pagination tabs and prev/next buttons
      var pageTabs = document.querySelectorAll("[data-schedule-page]");
      for (var t = 0; t < pageTabs.length; t++) {
        var isActiveTab = pageTabs[t].getAttribute("data-schedule-page") === shortsState.page;
        pageTabs[t].classList.toggle("is-active", isActiveTab);
        pageTabs[t].setAttribute("aria-pressed", isActiveTab ? "true" : "false");
      }

      var prevBtn = document.getElementById("schedule-prev");
      var nextBtn = document.getElementById("schedule-next");
      if (prevBtn) prevBtn.disabled = shortsState.page !== "2";
      if (nextBtn) nextBtn.disabled = shortsState.page !== "1";

      var rangeEl = document.getElementById("schedule-range-label");
      if (rangeEl && launchItems.length > 0) {
        var firstDay = visibleItems.length ? visibleItems[0].day : 1;
        var lastDay = visibleItems.length ? visibleItems[visibleItems.length - 1].day : launchItems.length;
        var padFirst = firstDay < 10 ? "0" + firstDay : String(firstDay);
        var padLast = lastDay < 10 ? "0" + lastDay : String(lastDay);
        rangeEl.textContent = isZh
          ? "显示第 " + padFirst + "–" + padLast + " 条（共 " + launchItems.length + " 条）"
          : "Showing Day " + padFirst + "–" + padLast + " of " + launchItems.length;
      }

      launchListEl.innerHTML = "";
      var launchFrag = document.createDocumentFragment();

      for (var i = 0; i < visibleItems.length; i++) {
        var item = visibleItems[i];
        var dayCode = formatDayCode(item.day);
        var activeLinks = collectValidShortLinks(item, currentLang);
        var hasLinks = activeLinks.length > 0;

        var row = document.createElement("article");
        row.className = "schedule-row" + (hasLinks || item.status === "published" ? " is-published" : "");
        row.setAttribute("role", "listitem");

        // Day badge
        var dayWrap = document.createElement("div");
        dayWrap.className = "schedule-day-wrap";
        var dayBadge = document.createElement("span");
        dayBadge.className = "schedule-day-badge";
        dayBadge.textContent = dayCode;
        dayWrap.appendChild(dayBadge);

        // Side-by-side bilingual titles (primary language tracks active EN/中文 mode)
        var titlesWrap = document.createElement("div");
        titlesWrap.className = "schedule-titles";

        var primaryCell = document.createElement("div");
        primaryCell.className = "schedule-title-cell is-primary";
        var primaryTag = document.createElement("span");
        primaryTag.className = "schedule-lang-tag";
        primaryTag.textContent = isZh ? "中文" : "EN";
        var primaryText = document.createElement("span");
        primaryText.className = "schedule-title-text";
        primaryText.textContent = isZh ? (item.titleZh || dayCode) : (item.titleEn || dayCode);
        primaryCell.appendChild(primaryTag);
        primaryCell.appendChild(primaryText);

        var secondaryCell = document.createElement("div");
        secondaryCell.className = "schedule-title-cell is-secondary";
        var secondaryTag = document.createElement("span");
        secondaryTag.className = "schedule-lang-tag";
        secondaryTag.textContent = isZh ? "EN" : "中文";
        var secondaryText = document.createElement("span");
        secondaryText.className = "schedule-title-text";
        secondaryText.textContent = isZh ? (item.titleEn || dayCode) : (item.titleZh || dayCode);
        secondaryCell.appendChild(secondaryTag);
        secondaryCell.appendChild(secondaryText);

        titlesWrap.appendChild(primaryCell);
        titlesWrap.appendChild(secondaryCell);

        // Status / clickable links (zero dead links when empty)
        var actionWrap = document.createElement("div");
        actionWrap.className = "schedule-action";

        if (hasLinks) {
          for (var l = 0; l < activeLinks.length; l++) {
            var a = document.createElement("a");
            a.className = "schedule-link-btn";
            a.href = activeLinks[l].href;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = activeLinks[l].label + " ↗";
            actionWrap.appendChild(a);
          }
        } else {
          var statusPill = document.createElement("span");
          statusPill.className = "schedule-status is-launch";
          statusPill.textContent = dict["shorts.status.launchDate"] || "Launching 7 Jan 2027";
          actionWrap.appendChild(statusPill);
        }

        row.appendChild(dayWrap);
        row.appendChild(titlesWrap);
        row.appendChild(actionWrap);
        launchFrag.appendChild(row);
      }

      launchListEl.appendChild(launchFrag);
    }

    // Render Reserve Batches Overview (Day 15-267)
    if (reserveGridEl) {
      reserveGridEl.innerHTML = "";
      var reserveFrag = document.createDocumentFragment();

      for (var b = 0; b < reserveItems.length; b++) {
        var batch = reserveItems[b];
        var batchLinks = collectValidShortLinks(batch, currentLang);
        var pct = Math.max(5, Math.min(100, Math.round(((Number(batch.count) || 0) / totalShorts) * 100)));

        var card = document.createElement("article");
        card.className = "reserve-card";

        var bodyDiv = document.createElement("div");

        var topRow = document.createElement("div");
        topRow.className = "reserve-top";

        var rangeSpan = document.createElement("span");
        rangeSpan.className = "reserve-range";
        rangeSpan.textContent = isZh ? (batch.codeZh || batch.codeEn) : batch.codeEn;

        var countSpan = document.createElement("span");
        countSpan.className = "reserve-count";
        countSpan.textContent = isZh
          ? String(batch.count) + " 条"
          : String(batch.count) + " shorts";

        topRow.appendChild(rangeSpan);
        topRow.appendChild(countSpan);

        var labelH4 = document.createElement("h4");
        labelH4.className = "reserve-batch-label";
        labelH4.textContent = isZh ? batch.batchLabelZh : batch.batchLabelEn;

        var barTrack = document.createElement("div");
        barTrack.className = "reserve-bar-track";
        barTrack.setAttribute("aria-hidden", "true");
        var barFill = document.createElement("div");
        barFill.className = "reserve-bar-fill";
        barFill.style.width = pct + "%";
        barTrack.appendChild(barFill);

        var topicP = document.createElement("p");
        topicP.className = "reserve-topic";
        topicP.textContent = isZh ? batch.topicZh : batch.topicEn;

        var tags = isZh ? batch.tagsZh : batch.tagsEn;
        var tagRow = document.createElement("div");
        tagRow.className = "tag-row reserve-tags";
        if (Array.isArray(tags)) {
          for (var g = 0; g < tags.length; g++) {
            var tagEl = document.createElement("span");
            tagEl.className = "tag";
            tagEl.textContent = tags[g];
            tagRow.appendChild(tagEl);
          }
        }

        bodyDiv.appendChild(topRow);
        bodyDiv.appendChild(labelH4);
        bodyDiv.appendChild(barTrack);
        bodyDiv.appendChild(topicP);
        bodyDiv.appendChild(tagRow);

        var footer = document.createElement("div");
        footer.className = "reserve-footer";

        var cadenceSpan = document.createElement("span");
        cadenceSpan.className = "reserve-cadence";
        cadenceSpan.textContent = isZh ? batch.cadenceZh : batch.cadenceEn;
        footer.appendChild(cadenceSpan);

        if (batchLinks.length > 0) {
          var linksWrap = document.createElement("div");
          linksWrap.className = "schedule-action";
          for (var bl = 0; bl < batchLinks.length; bl++) {
            var ba = document.createElement("a");
            ba.className = "schedule-link-btn";
            ba.href = batchLinks[bl].href;
            ba.target = "_blank";
            ba.rel = "noopener noreferrer";
            ba.textContent = batchLinks[bl].label + " ↗";
            linksWrap.appendChild(ba);
          }
          footer.appendChild(linksWrap);
        } else {
          var soonSpan = document.createElement("span");
          soonSpan.className = "schedule-status";
          soonSpan.textContent = dict["shorts.status.comingSoon"] || "Coming soon";
          footer.appendChild(soonSpan);
        }

        card.appendChild(bodyDiv);
        card.appendChild(footer);
        reserveFrag.appendChild(card);
      }

      reserveGridEl.appendChild(reserveFrag);
    }
  }

  function initShortsScheduleControls() {
    var launchListEl = document.getElementById("shorts-launch-list");
    var reserveGridEl = document.getElementById("shorts-reserve-grid");
    if (!launchListEl && !reserveGridEl) return;

    var pageTabs = document.querySelectorAll("[data-schedule-page]");
    for (var i = 0; i < pageTabs.length; i++) {
      pageTabs[i].addEventListener("click", function (ev) {
        shortsState.page = ev.currentTarget.getAttribute("data-schedule-page") || "1";
        renderShortsSchedule();
      });
    }

    var prevBtn = document.getElementById("schedule-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        if (shortsState.page === "2") {
          shortsState.page = "1";
          renderShortsSchedule();
        }
      });
    }

    var nextBtn = document.getElementById("schedule-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (shortsState.page === "1") {
          shortsState.page = "2";
          renderShortsSchedule();
        }
      });
    }

    var launchToggle = document.getElementById("launch-batch-toggle");
    if (launchToggle) {
      launchToggle.addEventListener("click", function () {
        shortsState.launchCollapsed = !shortsState.launchCollapsed;
        renderShortsSchedule();
      });
    }

    var reserveToggle = document.getElementById("reserve-batch-toggle");
    if (reserveToggle) {
      reserveToggle.addEventListener("click", function () {
        shortsState.reserveCollapsed = !shortsState.reserveCollapsed;
        renderShortsSchedule();
      });
    }
  }

  /* ========================================================================
     Homepage Launch Countdown (2027-01-07 09:00 Australia/Perth, AWST UTC+8)
     ======================================================================== */
  // Australia/Perth observes AWST (UTC+08:00) year-round with no DST.
  var DEFAULT_LAUNCH_TARGET_MS = Date.UTC(2027, 0, 7, 1, 0, 0);
  var launchTimerId = null;

  function getLaunchTargetMs(sectionEl) {
    if (sectionEl) {
      var attr = sectionEl.getAttribute("data-launch-target");
      if (attr) {
        var parsed = Date.parse(attr);
        if (!isNaN(parsed)) return parsed;
      }
    }
    return DEFAULT_LAUNCH_TARGET_MS;
  }

  function padTwoDigits(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function buildLaunchWatchEntries(dict) {
    var links = (window.SITE_CONFIG && window.SITE_CONFIG.links) || {};
    var entries = [];

    // 1. Episode 01 YouTube (falls back to embeds.ep01 watch URL, then youtubeMain channel)
    var ep01YtUrl = isValidHttpUrl(links.ep01Youtube) ? links.ep01Youtube.trim() : "";
    if (!ep01YtUrl) {
      var ep01EmbedId = resolveEpisodeEmbedId("ep01", null);
      if (ep01EmbedId) {
        ep01YtUrl = getYouTubeWatchUrl(ep01EmbedId);
      }
    }
    if (ep01YtUrl) {
      entries.push({
        url: ep01YtUrl,
        label: dict["launch.watch.ep01Youtube"] || "Watch EP 01 on YouTube ↗",
        primary: true
      });
    } else if (isValidHttpUrl(links.youtubeMain)) {
      entries.push({
        url: links.youtubeMain.trim(),
        label: dict["launch.watch.youtubeMain"] || "Watch on YouTube ↗",
        primary: true
      });
    } else {
      entries.push({
        url: "",
        label: dict["launch.watch.ep01YoutubePending"] || "EP 01 · YouTube · Link updating",
        primary: false
      });
    }

    // 2. Episode 01 LinkedIn
    if (isValidHttpUrl(links.ep01Linkedin)) {
      entries.push({
        url: links.ep01Linkedin.trim(),
        label: dict["launch.watch.ep01Linkedin"] || "Watch EP 01 on LinkedIn ↗",
        primary: false
      });
    } else {
      entries.push({
        url: "",
        label: dict["launch.watch.ep01LinkedinPending"] || "EP 01 · LinkedIn · Link updating",
        primary: false
      });
    }

    // 3. Mining Terms in a Minute — English YouTube Channel
    if (isValidHttpUrl(links.shortsEnYoutube)) {
      entries.push({
        url: links.shortsEnYoutube.trim(),
        label: dict["launch.watch.shortsEnYoutube"] || "Mining Terms (EN) · YouTube ↗",
        primary: false
      });
    } else {
      entries.push({
        url: "",
        label: dict["launch.watch.shortsEnPending"] || "Mining Terms (EN) · Link updating",
        primary: false
      });
    }

    // 4. Mining Terms in a Minute — Chinese Channel (YouTube -> 小红书 -> Bilibili)
    if (isValidHttpUrl(links.shortsZhYoutube)) {
      entries.push({
        url: links.shortsZhYoutube.trim(),
        label: dict["launch.watch.shortsZhYoutube"] || "矿业术语说 · YouTube ↗",
        primary: false
      });
    } else if (isValidHttpUrl(links.shortsZhXiaohongshu)) {
      entries.push({
        url: links.shortsZhXiaohongshu.trim(),
        label: dict["launch.watch.shortsZhXiaohongshu"] || "矿业术语说 · 小红书 ↗",
        primary: false
      });
    } else if (isValidHttpUrl(links.shortsZhBilibili)) {
      entries.push({
        url: links.shortsZhBilibili.trim(),
        label: dict["launch.watch.shortsZhBilibili"] || "矿业术语说 · Bilibili ↗",
        primary: false
      });
    } else {
      entries.push({
        url: "",
        label: dict["launch.watch.shortsZhPending"] || "矿业术语说 · Link updating",
        primary: false
      });
    }

    return entries;
  }

  function renderLaunchWatchLinks(container, dict) {
    if (!container) return;
    var entries = buildLaunchWatchEntries(dict);
    container.innerHTML = "";
    var frag = document.createDocumentFragment();

    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (entry.url) {
        var link = document.createElement("a");
        link.className = "btn " + (entry.primary ? "btn-primary" : "btn-secondary") + " btn-sm launch-watch-btn";
        link.href = entry.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = entry.label;
        frag.appendChild(link);
      } else {
        var statusTag = document.createElement("span");
        statusTag.className = "btn btn-sm is-coming-soon launch-watch-tag";
        statusTag.setAttribute("aria-disabled", "true");
        statusTag.textContent = entry.label;
        frag.appendChild(statusTag);
      }
    }

    container.appendChild(frag);
  }

  function renderLaunchCountdown(lang) {
    var section = document.getElementById("launch-countdown");
    if (!section) return false;

    var activeLang = lang || currentLang;
    var dict = getDict(activeLang);
    var card = document.getElementById("launch-card");
    var statusTextEl = document.getElementById("launch-status-text");
    var timestampEl = document.getElementById("launch-timestamp");
    var headingEl = document.getElementById("launch-heading");
    var leadEl = document.getElementById("launch-lead");
    var countdownPanel = document.getElementById("launch-countdown-panel");
    var livePanel = document.getElementById("launch-live-panel");
    var watchLinksEl = document.getElementById("launch-watch-links");

    var targetMs = getLaunchTargetMs(section);
    var remainingMs = targetMs - Date.now();
    var isLive = remainingMs <= 0;

    if (card) {
      card.classList.toggle("is-live", isLive);
    }

    if (isLive) {
      if (launchTimerId !== null) {
        window.clearInterval(launchTimerId);
        launchTimerId = null;
      }

      if (statusTextEl) statusTextEl.textContent = dict["launch.status.live"] || "NOW LIVE";
      if (timestampEl) timestampEl.textContent = dict["launch.target.live"] || "LAUNCHED 7 JAN 2027 · 09:00 AWST";
      if (headingEl) headingEl.textContent = dict["launch.title.live"] || "Now Live · Mining Terms Masterclass Episode 1 + Mining Terms in a Minute";
      if (leadEl) leadEl.textContent = dict["launch.lead.live"] || "";

      if (countdownPanel) {
        countdownPanel.classList.add("is-hidden");
        countdownPanel.hidden = true;
      }
      if (livePanel) {
        livePanel.classList.remove("is-hidden");
        livePanel.hidden = false;
      }

      renderLaunchWatchLinks(watchLinksEl, dict);
      return true;
    }

    if (statusTextEl) statusTextEl.textContent = dict["launch.status.countdown"] || "LAUNCH COUNTDOWN";
    if (timestampEl) timestampEl.textContent = dict["launch.target.countdown"] || "7 JAN 2027 · 09:00 AWST (PERTH)";
    if (headingEl) headingEl.textContent = dict["launch.title.countdown"] || "Premiere · 7 January 2027";
    if (leadEl) leadEl.textContent = dict["launch.lead.countdown"] || "";

    if (countdownPanel) {
      countdownPanel.classList.remove("is-hidden");
      countdownPanel.hidden = false;
    }
    if (livePanel) {
      livePanel.classList.add("is-hidden");
      livePanel.hidden = true;
    }

    var totalSeconds = Math.ceil(remainingMs / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    var daysEl = document.getElementById("countdown-days");
    var hoursEl = document.getElementById("countdown-hours");
    var minsEl = document.getElementById("countdown-minutes");
    var secsEl = document.getElementById("countdown-seconds");

    if (daysEl) daysEl.textContent = padTwoDigits(days);
    if (hoursEl) hoursEl.textContent = padTwoDigits(hours);
    if (minsEl) minsEl.textContent = padTwoDigits(minutes);
    if (secsEl) secsEl.textContent = padTwoDigits(seconds);

    var daysLabelEl = document.getElementById("countdown-days-label");
    var hoursLabelEl = document.getElementById("countdown-hours-label");
    var minsLabelEl = document.getElementById("countdown-minutes-label");
    var secsLabelEl = document.getElementById("countdown-seconds-label");

    if (daysLabelEl) {
      daysLabelEl.textContent = days === 1
        ? (dict["launch.unit.day"] || "Day")
        : (dict["launch.unit.days"] || "Days");
    }
    if (hoursLabelEl) {
      hoursLabelEl.textContent = hours === 1
        ? (dict["launch.unit.hour"] || "Hour")
        : (dict["launch.unit.hours"] || "Hours");
    }
    if (minsLabelEl) {
      minsLabelEl.textContent = minutes === 1
        ? (dict["launch.unit.minute"] || "Min")
        : (dict["launch.unit.minutes"] || "Mins");
    }
    if (secsLabelEl) {
      secsLabelEl.textContent = seconds === 1
        ? (dict["launch.unit.second"] || "Sec")
        : (dict["launch.unit.seconds"] || "Secs");
    }

    return false;
  }

  function initLaunchCountdown() {
    var section = document.getElementById("launch-countdown");
    if (!section) return;

    var alreadyLive = renderLaunchCountdown(currentLang);
    if (alreadyLive) return;

    if (launchTimerId !== null) {
      window.clearInterval(launchTimerId);
    }

    launchTimerId = window.setInterval(function () {
      renderLaunchCountdown(currentLang);
    }, 1000);

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        renderLaunchCountdown(currentLang);
      }
    });
  }

  /* ========================================================================
     Language Application (Text, Placeholders, Title, Meta Description, Links)
     ======================================================================== */

  function applyLanguage(lang) {
    currentLang = lang;
    var dict = getDict(lang);
    document.documentElement.lang = lang;

    // Text content nodes
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    }

    // Input placeholders
    var phNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var p = 0; p < phNodes.length; p++) {
      var phKey = phNodes[p].getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dict, phKey)) {
        phNodes[p].setAttribute("placeholder", dict[phKey]);
      }
    }

    // Image alt attributes
    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var m = 0; m < altNodes.length; m++) {
      var altKey = altNodes[m].getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, altKey)) {
        altNodes[m].setAttribute("alt", dict[altKey]);
      }
    }

    // Aria labels
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < ariaNodes.length; a++) {
      var ariaKey = ariaNodes[a].getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, ariaKey)) {
        ariaNodes[a].setAttribute("aria-label", dict[ariaKey]);
      }
    }

    // Sync menu toggle open/close label in active language
    syncMenuToggleLabel(lang);

    // Sync document <title> and <meta name="description">
    var titleKey = document.body.getAttribute("data-title-key");
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", dict[titleKey]);
      var twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute("content", dict[titleKey]);
    }
    var descKey = document.body.getAttribute("data-desc-key");
    if (descKey && dict[descKey]) {
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", dict[descKey]);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", dict[descKey]);
      var twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute("content", dict[descKey]);
    }
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute("content", lang === "zh-Hans" ? "zh_CN" : "en_AU");
    }
    var ogLocaleAlt = document.querySelector('meta[property="og:locale:alternate"]');
    if (ogLocaleAlt) {
      ogLocaleAlt.setAttribute("content", lang === "zh-Hans" ? "en_AU" : "zh_CN");
    }

    // Update switcher button state
    var buttons = document.querySelectorAll("[data-lang-set]");
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var active = btn.getAttribute("data-lang-set") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }

    // Re-hydrate dynamic link labels, episode cards, embeds, glossary & launch countdown in active language
    hydrateLinks(lang);
    syncEpisodesLanguage(lang);
    hydrateEmbeds(lang);
    renderGlossary();
    renderShortsSchedule();
    renderLaunchCountdown(lang);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function initMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    var header = document.querySelector(".site-header");
    var links = Array.prototype.slice.call(drawer.querySelectorAll("a[href]"));

    // Create translucent backdrop behind the fixed drawer for tap-outside dismissal
    var backdrop = document.createElement("div");
    backdrop.className = "mobile-drawer-backdrop";
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    if (drawer.parentNode) {
      drawer.parentNode.insertBefore(backdrop, drawer);
    }

    // Ensure initial closed state is explicit in DOM
    drawer.hidden = true;
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");

    function isOpen() {
      return drawer.classList.contains("is-open");
    }

    function setOpen(open, options) {
      var opts = options || {};
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.classList.toggle("is-open", open);
      drawer.hidden = !open;
      backdrop.hidden = !open;
      document.body.classList.toggle("is-drawer-open", open);
      syncMenuToggleLabel(currentLang);

      if (open && opts.focusFirst && links.length > 0) {
        links[0].focus();
      } else if (!open && opts.returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function (ev) {
      var opening = !isOpen();
      var fromKeyboard = ev.detail === 0;
      setOpen(opening, { focusFirst: opening && fromKeyboard });
    });

    backdrop.addEventListener("click", function () {
      if (isOpen()) setOpen(false);
    });

    // Close drawer when selecting a navigation link
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        if (isOpen()) setOpen(false);
      });
    }

    // Close drawer when clicking outside header and drawer
    document.addEventListener("click", function (ev) {
      if (!isOpen()) return;
      var target = ev.target;
      if (drawer.contains(target) || (header && header.contains(target))) return;
      setOpen(false);
    });

    // Keyboard navigation: Escape closes, Tab/Shift+Tab loops across toggle + links, Arrow keys step links
    document.addEventListener("keydown", function (ev) {
      if (!isOpen()) return;

      if (ev.key === "Escape") {
        ev.preventDefault();
        setOpen(false, { returnFocus: true });
        return;
      }

      if (ev.key === "Tab" && links.length > 0) {
        var focusables = [toggle].concat(links);
        var idx = focusables.indexOf(document.activeElement);
        if (ev.shiftKey) {
          if (idx <= 0) {
            ev.preventDefault();
            focusables[focusables.length - 1].focus();
          }
        } else {
          if (idx === -1 || idx === focusables.length - 1) {
            ev.preventDefault();
            focusables[0].focus();
          }
        }
        return;
      }

      var linkIdx = links.indexOf(document.activeElement);
      if (linkIdx !== -1 && links.length > 0) {
        var nextIdx = -1;
        if (ev.key === "ArrowDown") {
          nextIdx = (linkIdx + 1) % links.length;
        } else if (ev.key === "ArrowUp") {
          nextIdx = (linkIdx - 1 + links.length) % links.length;
        } else if (ev.key === "Home") {
          nextIdx = 0;
        } else if (ev.key === "End") {
          nextIdx = links.length - 1;
        }
        if (nextIdx !== -1) {
          ev.preventDefault();
          links[nextIdx].focus();
        }
      }
    });

    // Automatically close drawer if viewport expands past mobile breakpoint
    if (window.matchMedia) {
      var mq = window.matchMedia("(min-width: 769px)");
      var handleMqChange = function (e) {
        if (e.matches && isOpen()) {
          setOpen(false);
        }
      };
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", handleMqChange);
      } else if (typeof mq.addListener === "function") {
        mq.addListener(handleMqChange);
      }
    }
  }

  function initLangSwitcher() {
    var buttons = document.querySelectorAll("[data-lang-set]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (ev) {
        var targetLang = ev.currentTarget.getAttribute("data-lang-set");
        applyLanguage(targetLang);
      });
    }
  }

  function highlightGlossaryHash(shouldScroll) {
    var grid = document.getElementById("glossary-grid");
    if (!grid) return;

    var prev = grid.querySelectorAll(".term-card.is-target-term");
    for (var i = 0; i < prev.length; i++) {
      prev[i].classList.remove("is-target-term");
    }

    var hash = window.location.hash;
    if (hash && hash.indexOf("#term-") === 0) {
      var targetEl = document.getElementById(hash.slice(1));
      if (targetEl && grid.contains(targetEl)) {
        targetEl.classList.add("is-target-term");
        if (shouldScroll && typeof targetEl.scrollIntoView === "function") {
          targetEl.scrollIntoView({ behavior: "auto", block: "center" });
        }
      }
    }
  }

  function initHomeGlossarySearch() {
    var form = document.getElementById("home-glossary-search-form");
    var input = document.getElementById("home-glossary-search");
    if (!form || !input) return;

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = (input.value || "").trim();
      var target = q
        ? "mining-terms.html?q=" + encodeURIComponent(q) + "#glossary"
        : "mining-terms.html#glossary";
      window.location.href = target;
    });
  }

  function syncLiveSiteMetrics() {
    var epCount = window.SITE_CONFIG && Array.isArray(window.SITE_CONFIG.episodes)
      ? window.SITE_CONFIG.episodes.length
      : null;
    if (epCount !== null) {
      var epNodes = document.querySelectorAll('[data-live-count="episodes"]');
      for (var i = 0; i < epNodes.length; i++) {
        epNodes[i].textContent = String(epCount);
      }
    }

    if (Array.isArray(window.GLOSSARY_TERMS)) {
      var termNodes = document.querySelectorAll('[data-live-count="terms"]');
      for (var j = 0; j < termNodes.length; j++) {
        termNodes[j].textContent = String(window.GLOSSARY_TERMS.length);
      }
    }

    if (window.SHORTS_SCHEDULE && window.SHORTS_SCHEDULE.meta && window.SHORTS_SCHEDULE.meta.totalShorts) {
      var shortNodes = document.querySelectorAll('[data-live-count="shorts"]');
      for (var s = 0; s < shortNodes.length; s++) {
        shortNodes[s].textContent = String(window.SHORTS_SCHEDULE.meta.totalShorts);
      }
    }

    var renderedTools = document.querySelectorAll("[data-tool-card]");
    if (renderedTools.length > 0) {
      var toolNodes = document.querySelectorAll('[data-live-count="tools"]');
      for (var t = 0; t < toolNodes.length; t++) {
        toolNodes[t].textContent = String(renderedTools.length);
      }
    }

    var renderedGuides = document.querySelectorAll("[data-guide-card]");
    if (renderedGuides.length > 0) {
      var guideNodes = document.querySelectorAll('[data-live-count="guides"]');
      for (var g = 0; g < guideNodes.length; g++) {
        guideNodes[g].textContent = String(renderedGuides.length);
      }
    }
  }

  function initGlossaryDeepLink() {
    var grid = document.getElementById("glossary-grid");
    if (!grid) return;

    var params = new URLSearchParams(window.location.search);
    var qParam = params.get("q");
    if (qParam) {
      var input = document.getElementById("glossary-search");
      glossaryState.query = qParam;
      if (input) input.value = qParam;
      renderGlossary();
      if (!window.location.hash || window.location.hash === "#glossary") {
        var glossarySec = document.getElementById("glossary");
        if (glossarySec && typeof glossarySec.scrollIntoView === "function") {
          glossarySec.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }
    }

    highlightGlossaryHash(true);
    window.addEventListener("hashchange", function () {
      highlightGlossaryHash(true);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var initialLang = resolveInitialLang();
    initEpisodes(initialLang);
    hydrateEmbeds(initialLang);
    initMobileMenu();
    initLangSwitcher();
    initGlossaryControls();
    initShortsScheduleControls();
    initHomeGlossarySearch();
    syncLiveSiteMetrics();
    applyLanguage(initialLang);
    initLaunchCountdown();
    initGlossaryDeepLink();
  });
})();
