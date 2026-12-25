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
      .trim();
  }

  function renderGlossary() {
    var grid = document.getElementById("glossary-grid");
    if (!grid || !Array.isArray(window.GLOSSARY_TERMS)) return;

    var dict = getDict(currentLang);
    var terms = window.GLOSSARY_TERMS;
    var q = normalizeSearch(glossaryState.query);
    var cat = glossaryState.category;

    var filtered = terms.filter(function (item) {
      if (cat !== "all" && item.category !== cat) return false;
      if (!q) return true;

      var haystack = [
        item.en,
        item.abbr,
        item.zh,
        item.defEn,
        item.defZh,
        (item.aliases || []).join(" "),
        item.episode || ""
      ]
        .join(" ");
      return normalizeSearch(haystack).indexOf(q) !== -1;
    });

    if (q) {
      filtered.sort(function (a, b) {
        function score(t) {
          var abbr = normalizeSearch(t.abbr);
          var en = normalizeSearch(t.en);
          var zh = normalizeSearch(t.zh);
          if (abbr === q || en === q || zh === q) return 0;
          if (en.indexOf(q) !== -1 || abbr.indexOf(q) !== -1 || zh.indexOf(q) !== -1) return 1;
          return 2;
        }
        return score(a) - score(b);
      });
    }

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
    grid.innerHTML = "";

    if (filtered.length === 0) {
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
    var chips = document.querySelectorAll("[data-filter-cat]");
    var clearBtn = document.getElementById("glossary-clear");

    if (input) {
      input.addEventListener("input", function (ev) {
        glossaryState.query = ev.target.value;
        renderGlossary();
      });
    }

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function (ev) {
        var btn = ev.currentTarget;
        glossaryState.category = btn.getAttribute("data-filter-cat") || "all";
        for (var j = 0; j < chips.length; j++) {
          var isAct = chips[j] === btn;
          chips[j].classList.toggle("is-active", isAct);
          chips[j].setAttribute("aria-pressed", isAct ? "true" : "false");
        }
        renderGlossary();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        glossaryState.query = "";
        glossaryState.category = "all";
        if (input) input.value = "";
        for (var j = 0; j < chips.length; j++) {
          var isAll = chips[j].getAttribute("data-filter-cat") === "all";
          chips[j].classList.toggle("is-active", isAll);
          chips[j].setAttribute("aria-pressed", isAll ? "true" : "false");
        }
        renderGlossary();
        if (input) input.focus();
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
    applyLanguage(resolveInitialLang());
  });
})();
