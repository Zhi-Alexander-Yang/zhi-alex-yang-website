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

  /**
   * Hydrate external link elements from SITE_CONFIG.links.
   * Empty URL ("") -> either hides element (data-empty-mode="hide")
   * or renders as non-clickable "Coming soon" with zero dead links.
   */
  function hydrateLinks(lang) {
    var dict = getDict(lang);
    var links = (window.SITE_CONFIG && window.SITE_CONFIG.links) || {};
    var nodes = document.querySelectorAll("[data-link-key]");

    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-link-key");
      var url = typeof links[key] === "string" ? links[key].trim() : "";
      var emptyMode = el.getAttribute("data-empty-mode") || "coming-soon";
      var labelActiveKey = el.getAttribute("data-label-active");
      var labelSoonKey = el.getAttribute("data-label-soon");
      var platformStatusEl = el.querySelector("[data-platform-status]");
      var platformSoonKey = el.getAttribute("data-status-soon") || "status.comingSoon";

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
          platformStatusEl.textContent = dict["status.watch"] || "Open link →";
        } else if (labelActiveKey && dict[labelActiveKey]) {
          el.textContent = dict[labelActiveKey];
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
            platformStatusEl.textContent = dict[platformSoonKey] || dict["status.comingSoon"] || "Coming soon";
          } else if (labelSoonKey && dict[labelSoonKey]) {
            el.textContent = dict[labelSoonKey];
          }
        }
      }
    }
  }

  /**
   * Optional YouTube embed mounting when SITE_CONFIG.embeds[key] is populated.
   */
  function hydrateEmbeds() {
    var embeds = (window.SITE_CONFIG && window.SITE_CONFIG.embeds) || {};
    var frames = document.querySelectorAll("[data-embed-key]");
    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      var key = frame.getAttribute("data-embed-key");
      var src = typeof embeds[key] === "string" ? embeds[key].trim() : "";
      if (src && !frame.querySelector("iframe")) {
        var iframe = document.createElement("iframe");
        iframe.src = src;
        iframe.title = frame.getAttribute("data-embed-title") || "Embedded video";
        iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
        iframe.setAttribute("allowfullscreen", "");
        iframe.loading = "lazy";
        frame.innerHTML = "";
        frame.appendChild(iframe);
      }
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

  function matchesGlossaryQuery(item, q, tokens) {
    var haystack = normalizeSearch([
      item.en,
      item.abbr,
      item.zh,
      (item.aliases || []).join(" "),
      item.defEn,
      item.defZh,
      item.episode || ""
    ].join(" "));

    if (haystack.indexOf(q) !== -1) return true;

    if (tokens.length > 1) {
      for (var i = 0; i < tokens.length; i++) {
        if (haystack.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    }
    return false;
  }

  function scoreGlossaryMatch(item, q) {
    var abbr = normalizeSearch(item.abbr);
    var en = normalizeSearch(item.en);
    var zh = normalizeSearch(item.zh);
    var aliases = (item.aliases || []).map(normalizeSearch);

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

    var defs = normalizeSearch([item.defEn, item.defZh, item.episode || ""].join(" "));
    if (defs.indexOf(q) !== -1) return 3;

    return 4;
  }

  function renderGlossary() {
    var grid = document.getElementById("glossary-grid");
    if (!grid || !Array.isArray(window.GLOSSARY_TERMS)) return;

    var dict = getDict(currentLang);
    var terms = window.GLOSSARY_TERMS;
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
      if (q && !matchesGlossaryQuery(item, q, tokens)) continue;
      indexed.push({ item: item, order: idx });
    }

    if (q) {
      indexed.sort(function (a, b) {
        var diff = scoreGlossaryMatch(a.item, q) - scoreGlossaryMatch(b.item, q);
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
        epLink.setAttribute("aria-label", t.en + " — " + t.episode);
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

    // Pressing "/" focuses glossary search when not typing in another field
    if (input) {
      document.addEventListener("keydown", function (ev) {
        if (ev.key !== "/" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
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

  /* ========================================================================
     Bilingual Shorts Schedule (Shorts Page)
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

    // Aria labels
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < ariaNodes.length; a++) {
      var ariaKey = ariaNodes[a].getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, ariaKey)) {
        ariaNodes[a].setAttribute("aria-label", dict[ariaKey]);
      }
    }

    // Sync document <title> and <meta name="description">
    var titleKey = document.body.getAttribute("data-title-key");
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }
    var descKey = document.body.getAttribute("data-desc-key");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (descKey && dict[descKey] && metaDesc) {
      metaDesc.setAttribute("content", dict[descKey]);
    }

    // Update switcher button state
    var buttons = document.querySelectorAll("[data-lang-set]");
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var active = btn.getAttribute("data-lang-set") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }

    // Re-hydrate dynamic link labels, glossary cards, and Shorts schedule in active language
    hydrateLinks(lang);
    renderGlossary();
    renderShortsSchedule();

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

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", expanded ? "false" : "true");
      drawer.classList.toggle("is-open", !expanded);
    });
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

  document.addEventListener("DOMContentLoaded", function () {
    hydrateEmbeds();
    initMobileMenu();
    initLangSwitcher();
    initGlossaryControls();
    initShortsScheduleControls();
    applyLanguage(resolveInitialLang());
  });
})();
