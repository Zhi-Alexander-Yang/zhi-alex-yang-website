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
            platformStatusEl.textContent = dict["status.comingSoon"] || "Coming soon";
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

    // Re-hydrate dynamic link labels & glossary cards in active language
    hydrateLinks(lang);
    renderGlossary();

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

  document.addEventListener("DOMContentLoaded", function () {
    hydrateEmbeds();
    initMobileMenu();
    initLangSwitcher();
    initGlossaryControls();
    applyLanguage(resolveInitialLang());
  });
})();
