/* ==========================================================================
   Mining Terms Masterclass — Data-Driven Cheat Sheet Renderer
   Reads data/<episode>.json and renders 6-page 1080 × 1350 px slides.
   Zero external libraries / zero CDN dependencies.
   ========================================================================== */

(function () {
  "use strict";

  const PAGE_W = 1080;
  const PAGE_H = 1350;
  const A4_CSS_W = (210 * 96) / 25.4;
  const A4_CSS_H = (297 * 96) / 25.4;
  const PX_PER_MM = 96 / 25.4;
  const PX_PER_PT = 96 / 72;

  const params = new URLSearchParams(window.location.search);
  const rawFormat = (params.get("format") || document.body.dataset.format || "4x5").trim().toLowerCase();
  const isA4Template = document.body.dataset.format === "a4";

  // Allow ?ep=ep01&format=a4 (or format=4x5) to route cleanly between dedicated templates
  if (rawFormat === "a4" && !isA4Template) {
    window.location.replace("a4.html" + window.location.search + window.location.hash);
    return;
  }
  if (rawFormat === "4x5" && isA4Template) {
    window.location.replace("template.html" + window.location.search + window.location.hash);
    return;
  }

  const rawEp = (params.get("ep") || "ep01").trim();
  const episodeId = /^[a-zA-Z0-9_-]+$/.test(rawEp) ? rawEp : "ep01";
  const singlePageParam = params.get("page");
  const singlePageIndex = singlePageParam ? parseInt(singlePageParam, 10) : null;
  const renderMode = params.get("mode") || "";
  const rawTheme = (params.get("theme") || "").trim().toLowerCase();

  const stageEl = document.getElementById("pagesStage");
  const statusEl = document.getElementById("statusBanner");
  const toolbarEpEl = document.getElementById("toolbarEpisode");
  const toolbarMetaEl = document.getElementById("toolbarMeta");
  const toolbarNavEl = document.getElementById("toolbarPageNav");
  const btnToggleZoom = document.getElementById("btnToggleZoom");
  const btnPrintPdf = document.getElementById("btnPrintPdf");
  const btnToggleTheme = document.getElementById("btnToggleTheme");
  const linkFormat4x5 = document.getElementById("linkFormat4x5");

  let fitWidthEnabled = true;

  if (isA4Template) {
    const initialTheme =
      rawTheme === "dark" || rawTheme === "screen-dark" ? "screen-dark" : "print-light";
    document.documentElement.setAttribute("data-theme", initialTheme);
    if (linkFormat4x5) {
      linkFormat4x5.href = "template.html?ep=" + encodeURIComponent(episodeId);
    }
  }

  if (singlePageIndex !== null && !Number.isNaN(singlePageIndex)) {
    document.body.classList.add("mode-single");
  } else if (renderMode === "render" || renderMode === "print") {
    document.body.classList.add("mode-render");
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function basename(filePath) {
    if (!filePath) return "missing-image";
    const parts = String(filePath).split(/[\\/]/);
    return parts[parts.length - 1] || filePath;
  }

  function createSvgIcon(pathMarkup, className) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);
    svg.innerHTML = pathMarkup;
    return svg;
  }

  /**
   * Builds a fault-tolerant image frame. If the image is missing or fails to
   * load, reveals a framed blueprint placeholder showing the expected filename
   * without throwing errors or collapsing layout height.
   */
  function createMediaFrame(src, extraClass, imageFit, imagePromises) {
    const figure = el("figure", "media-frame" + (extraClass ? " " + extraClass : ""));
    if (imageFit === "cover") {
      figure.classList.add("fit-cover");
    }

    const fileName = basename(src);
    const placeholder = el("div", "media-placeholder");
    placeholder.setAttribute("data-missing-src", src || "");

    placeholder.appendChild(
      createSvgIcon(
        '<rect x="3" y="4" width="18" height="16" rx="2"></rect>' +
          '<circle cx="8.5" cy="9.5" r="1.5"></circle>' +
          '<path d="M21 16l-5.2-5.2a1.2 1.2 0 0 0-1.7 0L6 19"></path>',
        "placeholder-icon"
      )
    );
    placeholder.appendChild(el("div", "placeholder-badge", "Image Placeholder"));
    placeholder.appendChild(el("div", "placeholder-filename", fileName));
    if (src && src !== fileName) {
      placeholder.appendChild(el("div", "placeholder-path", src));
    }

    if (!src) {
      figure.classList.add("is-missing");
      figure.appendChild(placeholder);
      return figure;
    }

    const img = document.createElement("img");
    img.className = "media-img";
    img.alt = fileName;
    img.decoding = "sync";

    const settled = new Promise((resolve) => {
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        if (!ok) {
          figure.classList.add("is-missing");
        }
        resolve({ src, loaded: ok });
      };

      img.addEventListener("load", () => {
        finish(img.naturalWidth > 0 && img.naturalHeight > 0);
      });
      img.addEventListener("error", () => {
        finish(false);
      });

      // Fallback safety timeout so rendering can never hang indefinitely
      window.setTimeout(() => {
        if (!done) {
          finish(img.complete && img.naturalWidth > 0);
        }
      }, 4000);
    });

    img.src = src;
    imagePromises.push(settled);

    figure.appendChild(img);
    figure.appendChild(placeholder);
    return figure;
  }

  function createHeader(eyebrow, pageNum, totalPages) {
    const header = el("header", "cs-header");
    header.appendChild(el("div", "cs-top-rule"));

    const row = el("div", "cs-header-row");
    row.appendChild(el("p", "cs-eyebrow", eyebrow || ""));

    const pager = el("div", "cs-page-num");
    pager.appendChild(el("span", "num-current", String(pageNum)));
    pager.appendChild(document.createTextNode(" / " + String(totalPages)));
    row.appendChild(pager);

    header.appendChild(row);
    return header;
  }

  function createFooter(footerText) {
    const footer = el("footer", "cs-footer");
    footer.appendChild(el("div", "cs-footer-rule"));
    footer.appendChild(el("p", "cs-footer-text", footerText || ""));
    return footer;
  }

  /* ------------------------------------------------------------------------
     Six Page-Type Renderers
     ------------------------------------------------------------------------ */

  function renderCoverBody(page, imagePromises) {
    const body = el("div", "cs-body");

    const hero = el("div", "cover-hero");
    const titleEl = el("h1", "cover-title");
    const lines = Array.isArray(page.titleLines) ? page.titleLines : [];
    lines.forEach((line, idx) => {
      const span = el(
        "span",
        "cover-title-line" + (idx === lines.length - 1 ? " is-accent" : ""),
        line
      );
      titleEl.appendChild(span);
    });
    hero.appendChild(titleEl);

    if (page.subtitle) {
      hero.appendChild(el("p", "cover-subtitle", page.subtitle));
    }
    body.appendChild(hero);

    body.appendChild(createMediaFrame(page.image, "cover-media", page.imageFit, imagePromises));

    const bottom = el("div", "cover-bottom");
    if (Array.isArray(page.chips) && page.chips.length > 0) {
      const chipsList = el("ul", "cover-chips");
      page.chips.forEach((chipText) => {
        chipsList.appendChild(el("li", "cover-chip", chipText));
      });
      bottom.appendChild(chipsList);
    }

    if (page.swipe) {
      const swipeRow = el("div", "cover-swipe-row");
      swipeRow.appendChild(el("span", "cover-swipe", page.swipe));
      bottom.appendChild(swipeRow);
    }
    body.appendChild(bottom);

    return body;
  }

  function renderFormulasBody(page, imagePromises) {
    const body = el("div", "cs-body");
    body.appendChild(el("h1", "cs-title", page.title || ""));

    if (page.intro) {
      body.appendChild(el("p", "formulas-intro", page.intro));
    }

    const stack = el("div", "formulas-stack");
    const boxes = Array.isArray(page.boxes) ? page.boxes : [];

    boxes.forEach((box, idx) => {
      const card = el("section", "formula-box" + (idx > 0 ? " is-secondary" : ""));
      if (box.heading) {
        card.appendChild(el("h2", "formula-heading", box.heading));
      }
      if (box.formula) {
        card.appendChild(el("p", "formula-equation", box.formula));
      }

      const notesList = el("ul", "formula-notes");
      (Array.isArray(box.notes) ? box.notes : []).forEach((note) => {
        notesList.appendChild(el("li", "formula-note", note));
      });

      if (box.image) {
        const split = el("div", "formula-split");
        split.appendChild(notesList);
        split.appendChild(createMediaFrame(box.image, "formula-media", box.imageFit, imagePromises));
        card.appendChild(split);
      } else {
        card.appendChild(notesList);
      }

      stack.appendChild(card);
    });

    body.appendChild(stack);
    return body;
  }

  function renderWorkedExampleBody(page, imagePromises) {
    const body = el("div", "cs-body");
    body.appendChild(el("h1", "cs-title", page.title || ""));

    const imagesRow = el("div", "worked-images");
    const images = Array.isArray(page.images) ? page.images : [];
    images.forEach((src) => {
      imagesRow.appendChild(createMediaFrame(src, "", page.imageFit, imagePromises));
    });
    body.appendChild(imagesRow);

    if (page.mainBox) {
      const mainCard = el("section", "worked-card worked-card-main");
      mainCard.appendChild(el("h2", "worked-card-heading", page.mainBox.heading || ""));
      mainCard.appendChild(el("p", "worked-card-line", page.mainBox.line || ""));
      if (page.mainBox.note) {
        mainCard.appendChild(el("p", "worked-card-note", page.mainBox.note));
      }
      body.appendChild(mainCard);
    }

    if (page.warningBox) {
      const warnCard = el("section", "worked-card worked-card-warn");
      const warnHeading = el("h2", "worked-card-heading");
      warnHeading.appendChild(
        createSvgIcon(
          '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>' +
            '<line x1="12" y1="9" x2="12" y2="13"></line>' +
            '<line x1="12" y1="17" x2="12.01" y2="17"></line>',
          "warn-icon"
        )
      );
      warnHeading.appendChild(document.createTextNode(page.warningBox.heading || ""));
      warnCard.appendChild(warnHeading);
      warnCard.appendChild(el("p", "worked-card-line", page.warningBox.line || ""));
      if (page.warningBox.note) {
        warnCard.appendChild(el("p", "worked-card-note", page.warningBox.note));
      }
      body.appendChild(warnCard);
    }

    return body;
  }

  function renderComparisonBody(page, imagePromises) {
    const body = el("div", "cs-body");
    body.appendChild(el("h1", "cs-title", page.title || ""));

    const stack = el("div", "comparison-stack");

    const sections = [
      {
        image: page.image1,
        caption: page.caption1,
        note: page.note1,
        extraClass: ""
      },
      {
        image: page.image2,
        caption: page.caption2,
        note: page.note2,
        extraClass: "is-second"
      }
    ];

    sections.forEach((sec) => {
      const card = el("section", "comparison-card" + (sec.extraClass ? " " + sec.extraClass : ""));
      card.appendChild(createMediaFrame(sec.image, "comparison-media", page.imageFit, imagePromises));
      if (sec.caption) {
        card.appendChild(el("p", "comparison-caption", sec.caption));
      }
      if (sec.note) {
        card.appendChild(el("p", "comparison-note", sec.note));
      }
      stack.appendChild(card);
    });

    body.appendChild(stack);
    return body;
  }

  function renderPitfallsBody(page) {
    const body = el("div", "cs-body");
    body.appendChild(el("h1", "cs-title", page.title || ""));

    const list = el("ol", "pitfalls-list");
    const items = Array.isArray(page.items) ? page.items : [];
    items.forEach((item, idx) => {
      const li = el("li", "pitfall-card");
      li.appendChild(el("div", "pitfall-num", String(idx + 1)));

      const content = el("div", "pitfall-content");
      content.appendChild(el("h2", "pitfall-title", item.title || ""));
      if (item.note) {
        content.appendChild(el("p", "pitfall-note", item.note));
      }
      li.appendChild(content);
      list.appendChild(li);
    });
    body.appendChild(list);

    if (page.closingNote) {
      const closing = el("aside", "pitfalls-closing");
      closing.appendChild(el("p", "pitfalls-closing-text", page.closingNote));
      body.appendChild(closing);
    }

    return body;
  }

  function renderClosingBody(page, imagePromises) {
    const body = el("div", "cs-body");
    body.appendChild(el("h1", "cs-title", page.title || ""));

    body.appendChild(createMediaFrame(page.image, "closing-media", page.imageFit, imagePromises));

    if (Array.isArray(page.items) && page.items.length > 0) {
      const list = el("ul", "closing-items");
      page.items.forEach((item) => {
        const li = el("li", "closing-item");
        li.appendChild(el("span", "closing-item-title", item.title || ""));
        li.appendChild(el("span", "closing-item-note", item.note || ""));
        list.appendChild(li);
      });
      body.appendChild(list);
    }

    if (page.question) {
      const qBox = el("section", "closing-question");
      qBox.appendChild(el("p", "closing-question-text", page.question));
      body.appendChild(qBox);
    }

    if (page.saveLine) {
      body.appendChild(el("p", "closing-save", page.saveLine));
    }

    if (page.disclaimer) {
      body.appendChild(el("p", "closing-disclaimer", page.disclaimer));
    }

    return body;
  }

  function renderPage(page, pageNum, totalPages, footerText, imagePromises) {
    const type = page.type || "unknown";
    const slot = el("div", "page-slot");
    slot.id = "page-" + pageNum;

    const article = el("article", "cs-page page-" + type);
    article.setAttribute("data-page", String(pageNum));
    article.setAttribute("data-type", type);

    article.appendChild(createHeader(page.eyebrow, pageNum, totalPages));

    let bodyEl;
    switch (type) {
      case "cover":
        bodyEl = renderCoverBody(page, imagePromises);
        break;
      case "formulas":
        bodyEl = renderFormulasBody(page, imagePromises);
        break;
      case "worked-example":
        bodyEl = renderWorkedExampleBody(page, imagePromises);
        break;
      case "comparison":
        bodyEl = renderComparisonBody(page, imagePromises);
        break;
      case "pitfalls":
        bodyEl = renderPitfallsBody(page);
        break;
      case "closing":
        bodyEl = renderClosingBody(page, imagePromises);
        break;
      default:
        bodyEl = el("div", "cs-body");
        bodyEl.appendChild(el("h1", "cs-title", "Unknown page type: " + type));
        break;
    }

    article.appendChild(bodyEl);
    article.appendChild(createFooter(footerText));

    slot.appendChild(article);
    return slot;
  }

  /* ------------------------------------------------------------------------
     A4 Print Edition (2 Pages, Single Source of Truth from data/<ep>.json)
     ------------------------------------------------------------------------ */

  function createA4Header(eyebrow) {
    const header = el("header", "a4-header");
    header.appendChild(el("div", "a4-top-rule"));
    const row = el("div", "a4-header-row");
    row.appendChild(el("p", "a4-eyebrow", eyebrow || ""));
    header.appendChild(row);
    return header;
  }

  function createA4Footer(footerText, pageNum, totalPages) {
    const footer = el("footer", "a4-footer");
    footer.appendChild(el("div", "a4-footer-rule"));

    const row = el("div", "a4-footer-row");
    row.appendChild(el("p", "a4-footer-text", footerText || ""));

    const pager = el("div", "a4-page-num");
    pager.appendChild(document.createTextNode("A4 "));
    pager.appendChild(el("span", "num-current", String(pageNum)));
    pager.appendChild(document.createTextNode(" / " + String(totalPages)));
    row.appendChild(pager);

    footer.appendChild(row);
    return footer;
  }

  function createA4SectionHead(titleText, eyebrowText) {
    const head = el("div", "a4-section-head");
    head.appendChild(el("h2", "a4-section-title", titleText || ""));
    if (eyebrowText) {
      head.appendChild(el("p", "a4-section-eyebrow", eyebrowText));
    }
    return head;
  }

  function pickA4CoreDiagrams(cover, formulas, comparison) {
    const picked = [];
    const seen = new Set();
    const pushIfValid = (src, imageFit) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      picked.push({ src, imageFit: imageFit || "" });
    };

    if (formulas && Array.isArray(formulas.boxes)) {
      formulas.boxes.forEach((box) => {
        if (box && box.image) {
          pushIfValid(box.image, box.imageFit || formulas.imageFit);
        }
      });
    }
    if (comparison && comparison.image1) {
      pushIfValid(comparison.image1, comparison.imageFit);
    }
    if (picked.length < 2 && cover && cover.image) {
      pushIfValid(cover.image, cover.imageFit);
    }
    if (picked.length < 2 && comparison && comparison.image2) {
      pushIfValid(comparison.image2, comparison.imageFit);
    }
    return picked.slice(0, 2);
  }

  function renderA4Page1(sections, footerText, imagePromises) {
    const { cover, formulas, comparison } = sections;
    const slot = el("div", "page-slot");
    slot.id = "page-1";

    const article = el("article", "a4-page a4-page-1");
    article.setAttribute("data-page", "1");
    article.setAttribute("data-type", "a4-quick-ref");

    const inner = el("div", "a4-inner");
    inner.appendChild(createA4Header((cover && cover.eyebrow) || (formulas && formulas.eyebrow) || ""));

    const body = el("div", "a4-body");

    // 1. Cover 3-line title + subtitle (verbatim)
    if (cover) {
      const hero = el("section", "a4-cover-hero");
      const titleEl = el("h1", "a4-cover-title");
      const lines = Array.isArray(cover.titleLines) ? cover.titleLines : [];
      lines.forEach((line, idx) => {
        titleEl.appendChild(
          el(
            "span",
            "a4-cover-title-line" + (idx === lines.length - 1 ? " is-accent" : ""),
            line
          )
        );
      });
      hero.appendChild(titleEl);
      if (cover.subtitle) {
        hero.appendChild(el("p", "a4-cover-subtitle", cover.subtitle));
      }
      body.appendChild(hero);
    }

    // 2. Both formula cards (HR + ERF, full symbol notes verbatim)
    if (formulas) {
      const formulaSection = el("section", "a4-section a4-formulas-section");
      formulaSection.appendChild(createA4SectionHead(formulas.title, formulas.eyebrow));
      if (formulas.intro) {
        formulaSection.appendChild(el("p", "a4-formulas-intro", formulas.intro));
      }

      const stack = el("div", "a4-formulas-stack");
      const boxes = Array.isArray(formulas.boxes) ? formulas.boxes : [];
      boxes.forEach((box, idx) => {
        const card = el("div", "a4-formula-card" + (idx > 0 ? " is-secondary" : ""));
        if (box.heading) {
          card.appendChild(el("h3", "a4-formula-heading", box.heading));
        }
        if (box.formula) {
          card.appendChild(el("p", "a4-formula-equation", box.formula));
        }
        const notesList = el("ul", "a4-formula-notes");
        (Array.isArray(box.notes) ? box.notes : []).forEach((note) => {
          notesList.appendChild(el("li", "a4-formula-note", note));
        });
        card.appendChild(notesList);
        stack.appendChild(card);
      });
      formulaSection.appendChild(stack);
      body.appendChild(formulaSection);
    }

    // 3. Core diagrams (1-2 frames, prioritizing erf-rays & shape)
    const diagrams = pickA4CoreDiagrams(cover, formulas, comparison);
    if (diagrams.length > 0) {
      const grid = el("div", "a4-diagrams-grid" + (diagrams.length === 1 ? " is-single" : ""));
      diagrams.forEach((item) => {
        const card = el("div", "a4-diagram-card");
        card.appendChild(createMediaFrame(item.src, "", item.imageFit, imagePromises));
        grid.appendChild(card);
      });
      body.appendChild(grid);
    }

    // 4. Three summary chips (verbatim)
    if (cover && Array.isArray(cover.chips) && cover.chips.length > 0) {
      const chipsList = el("ul", "a4-chips-list");
      cover.chips.forEach((chipText) => {
        chipsList.appendChild(el("li", "a4-chip", chipText));
      });
      body.appendChild(chipsList);
    }

    inner.appendChild(body);
    inner.appendChild(createA4Footer(footerText, 1, 2));
    article.appendChild(inner);
    slot.appendChild(article);
    return slot;
  }

  function renderA4Page2(sections, footerText) {
    const { cover, worked, comparison, pitfalls, closing } = sections;
    const slot = el("div", "page-slot");
    slot.id = "page-2";

    const article = el("article", "a4-page a4-page-2");
    article.setAttribute("data-page", "2");
    article.setAttribute("data-type", "a4-examples-notes");

    const inner = el("div", "a4-inner");
    inner.appendChild(createA4Header((worked && worked.eyebrow) || (cover && cover.eyebrow) || ""));

    const body = el("div", "a4-body");

    // 1. Worked Example (Page 2 title + mainBox + warningBox)
    if (worked) {
      const workedSection = el("section", "a4-section a4-worked-section");
      workedSection.appendChild(el("h1", "a4-page-title", worked.title || ""));

      const grid = el("div", "a4-worked-grid");

      if (worked.mainBox) {
        const mainCard = el("div", "a4-worked-card a4-worked-card-main");
        mainCard.appendChild(el("h2", "a4-worked-heading", worked.mainBox.heading || ""));
        mainCard.appendChild(el("p", "a4-worked-line", worked.mainBox.line || ""));
        if (worked.mainBox.note) {
          mainCard.appendChild(el("p", "a4-worked-note", worked.mainBox.note));
        }
        grid.appendChild(mainCard);
      }

      if (worked.warningBox) {
        const warnCard = el("div", "a4-worked-card a4-worked-card-warn");
        const warnHeading = el("h2", "a4-worked-heading");
        warnHeading.appendChild(
          createSvgIcon(
            '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>' +
              '<line x1="12" y1="9" x2="12" y2="13"></line>' +
              '<line x1="12" y1="17" x2="12.01" y2="17"></line>',
            "a4-warn-icon"
          )
        );
        warnHeading.appendChild(document.createTextNode(worked.warningBox.heading || ""));
        warnCard.appendChild(warnHeading);
        warnCard.appendChild(el("p", "a4-worked-line", worked.warningBox.line || ""));
        if (worked.warningBox.note) {
          warnCard.appendChild(el("p", "a4-worked-note", worked.warningBox.note));
        }
        grid.appendChild(warnCard);
      }

      workedSection.appendChild(grid);
      body.appendChild(workedSection);
    }

    // 2. Comparison (two key points verbatim)
    if (comparison) {
      const compSection = el("section", "a4-section a4-comparison-section");
      compSection.appendChild(createA4SectionHead(comparison.title, comparison.eyebrow));

      const stack = el("div", "a4-comparison-stack");
      const pairs = [
        { caption: comparison.caption1, note: comparison.note1, extra: "" },
        { caption: comparison.caption2, note: comparison.note2, extra: "is-second" }
      ];
      pairs.forEach((pair) => {
        if (!pair.caption && !pair.note) return;
        const card = el("div", "a4-comparison-card" + (pair.extra ? " " + pair.extra : ""));
        if (pair.caption) {
          card.appendChild(el("p", "a4-comparison-caption", pair.caption));
        }
        if (pair.note) {
          card.appendChild(el("p", "a4-comparison-note", pair.note));
        }
        stack.appendChild(card);
      });

      compSection.appendChild(stack);
      body.appendChild(compSection);
    }

    // 3. Pitfalls (5 numbered traps + closingNote verbatim)
    if (pitfalls) {
      const pitSection = el("section", "a4-section a4-pitfalls-section");
      pitSection.appendChild(createA4SectionHead(pitfalls.title, pitfalls.eyebrow));

      const list = el("ol", "a4-pitfalls-list");
      const items = Array.isArray(pitfalls.items) ? pitfalls.items : [];
      items.forEach((item, idx) => {
        const li = el("li", "a4-pitfall-row");
        li.appendChild(el("div", "a4-pitfall-num", String(idx + 1)));

        const content = el("div", "a4-pitfall-content");
        content.appendChild(el("h3", "a4-pitfall-title", item.title || ""));
        if (item.note) {
          content.appendChild(el("p", "a4-pitfall-note", item.note));
        }
        li.appendChild(content);
        list.appendChild(li);
      });
      pitSection.appendChild(list);

      if (pitfalls.closingNote) {
        const closingBox = el("aside", "a4-pitfalls-closing");
        closingBox.appendChild(el("p", "a4-pitfalls-closing-text", pitfalls.closingNote));
        pitSection.appendChild(closingBox);
      }

      body.appendChild(pitSection);
    }

    // 4. Closing guide (4 action items + question + saveLine + disclaimer verbatim)
    if (closing) {
      const closeSection = el("section", "a4-section a4-closing-section");
      closeSection.appendChild(createA4SectionHead(closing.title, closing.eyebrow));

      if (Array.isArray(closing.items) && closing.items.length > 0) {
        const itemsList = el("ul", "a4-closing-items");
        closing.items.forEach((item) => {
          const li = el("li", "a4-closing-item");
          li.appendChild(el("span", "a4-closing-item-title", item.title || ""));
          li.appendChild(el("span", "a4-closing-item-note", item.note || ""));
          itemsList.appendChild(li);
        });
        closeSection.appendChild(itemsList);
      }

      if (closing.question) {
        const qBox = el("div", "a4-closing-question");
        qBox.appendChild(el("p", "a4-closing-question-text", closing.question));
        closeSection.appendChild(qBox);
      }

      if (closing.saveLine) {
        closeSection.appendChild(el("p", "a4-closing-save", closing.saveLine));
      }

      if (closing.disclaimer) {
        closeSection.appendChild(el("p", "a4-closing-disclaimer", closing.disclaimer));
      }

      body.appendChild(closeSection);
    }

    inner.appendChild(body);
    inner.appendChild(createA4Footer(footerText, 2, 2));
    article.appendChild(inner);
    slot.appendChild(article);
    return slot;
  }

  function renderA4EpisodeData(data) {
    stageEl.innerHTML = "";
    const pages = Array.isArray(data.pages) ? data.pages : [];
    const findByType = (typeName) => pages.find((p) => p && p.type === typeName) || null;
    const sections = {
      cover: findByType("cover"),
      formulas: findByType("formulas"),
      worked: findByType("worked-example"),
      comparison: findByType("comparison"),
      pitfalls: findByType("pitfalls"),
      closing: findByType("closing")
    };
    const footerText = data.footer || "";
    const totalA4Pages = 2;

    document.title =
      "Mining Terms Masterclass — Episode " +
      (data.episode !== undefined ? data.episode : episodeId) +
      " A4 Cheat Sheet";

    if (toolbarEpEl) {
      toolbarEpEl.textContent = episodeId + " (A4 · " + totalA4Pages + " pages)";
    }
    if (toolbarMetaEl) {
      toolbarMetaEl.textContent = "210 × 297 mm · A4 Portrait";
    }
    if (toolbarNavEl) {
      toolbarNavEl.innerHTML = "";
      for (let i = 1; i <= totalA4Pages; i += 1) {
        const link = el("a", "toolbar-nav-link", "A4 " + i);
        link.href = "#page-" + i;
        link.title = "Jump to A4 page " + i;
        toolbarNavEl.appendChild(link);
      }
    }

    const imagePromises = [];
    const buildPage = (pageNum) =>
      pageNum === 1
        ? renderA4Page1(sections, footerText, imagePromises)
        : renderA4Page2(sections, footerText);

    if (singlePageIndex !== null && !Number.isNaN(singlePageIndex)) {
      if (singlePageIndex >= 1 && singlePageIndex <= totalA4Pages) {
        stageEl.appendChild(buildPage(singlePageIndex));
      } else {
        showLoadError(
          "page=" + singlePageIndex,
          new Error("A4 page index out of range (1-" + totalA4Pages + ")")
        );
      }
    } else {
      stageEl.appendChild(buildPage(1));
      stageEl.appendChild(buildPage(2));
    }

    updatePreviewScale();
    syncThemeButtonLabel();

    return Promise.all([
      Promise.all(imagePromises),
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    ]).then(([imageResults]) => ({
      episode: data.episode,
      episodeId,
      format: "a4",
      theme: document.documentElement.getAttribute("data-theme") || "print-light",
      totalPages: totalA4Pages,
      renderedPages: stageEl.querySelectorAll(".a4-page").length,
      images: imageResults
    }));
  }

  /* ------------------------------------------------------------------------
     Preview Scale, Toolbar, and Error Fallback
     ------------------------------------------------------------------------ */

  function syncThemeButtonLabel() {
    if (!btnToggleTheme) return;
    const theme = document.documentElement.getAttribute("data-theme") || "print-light";
    btnToggleTheme.textContent =
      theme === "screen-dark" ? "Theme: Screen Dark" : "Theme: Print Light";
  }

  function updatePreviewScale() {
    if (
      document.body.classList.contains("mode-render") ||
      document.body.classList.contains("mode-single")
    ) {
      document.documentElement.style.setProperty("--preview-scale", "1");
      return;
    }

    if (!fitWidthEnabled) {
      document.documentElement.style.setProperty("--preview-scale", "1");
      if (btnToggleZoom) btnToggleZoom.textContent = "Fit Width";
      return;
    }

    const targetW = isA4Template ? A4_CSS_W : PAGE_W;
    const available = Math.max(320, window.innerWidth - 48);
    const scale = Math.min(1, available / targetW);
    document.documentElement.style.setProperty("--preview-scale", scale.toFixed(4));
    if (btnToggleZoom) btnToggleZoom.textContent = "Actual Size (100%)";
  }

  function showLoadError(dataPath, err) {
    statusEl.hidden = false;
    const isFileProtocol = window.location.protocol === "file:";
    const targetFile = isA4Template ? "a4.html" : "template.html";
    statusEl.innerHTML = "";

    statusEl.appendChild(el("h2", "", "Could not load " + dataPath));
    statusEl.appendChild(
      el(
        "p",
        "",
        isFileProtocol
          ? "Browsers block fetch() when opening " +
              targetFile +
              " directly via file://. Start a local static server from tools/cheatsheet/ (e.g. python3 -m http.server 8765) and open http://localhost:8765/" +
              targetFile +
              "?ep=" +
              episodeId +
              ", or run node render.mjs " +
              episodeId +
              "."
          : "Failed to fetch " + dataPath + " (" + (err && err.message ? err.message : "unknown error") + ")."
      )
    );

    const pickerWrap = el("div", "file-fallback");
    pickerWrap.appendChild(
      el("div", "", "Or load a local episode JSON directly in this browser tab:")
    );
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          statusEl.hidden = true;
          renderEpisodeData(parsed);
        } catch (parseErr) {
          showLoadError(file.name, parseErr);
        }
      };
      reader.readAsText(file);
    });
    pickerWrap.appendChild(input);
    statusEl.appendChild(pickerWrap);
  }

  function renderEpisodeData(data) {
    if (isA4Template) {
      return renderA4EpisodeData(data);
    }

    stageEl.innerHTML = "";
    const pages = Array.isArray(data.pages) ? data.pages : [];
    const totalPages = pages.length;
    const footerText = data.footer || "";

    document.title =
      "Mining Terms Masterclass — Episode " +
      (data.episode !== undefined ? data.episode : episodeId) +
      " Cheat Sheet";

    if (toolbarEpEl) {
      toolbarEpEl.textContent = episodeId + " (" + totalPages + " pages)";
    }
    if (toolbarMetaEl) {
      toolbarMetaEl.textContent = PAGE_W + " × " + PAGE_H + " px · 4:5";
    }

    if (toolbarNavEl) {
      toolbarNavEl.innerHTML = "";
      for (let i = 1; i <= totalPages; i += 1) {
        const link = el("a", "toolbar-nav-link", String(i));
        link.href = "#page-" + i;
        link.title = "Jump to page " + i;
        toolbarNavEl.appendChild(link);
      }
    }

    const imagePromises = [];

    if (singlePageIndex !== null && !Number.isNaN(singlePageIndex)) {
      const idx = singlePageIndex - 1;
      if (idx >= 0 && idx < totalPages) {
        stageEl.appendChild(
          renderPage(pages[idx], singlePageIndex, totalPages, footerText, imagePromises)
        );
      } else {
        showLoadError("page=" + singlePageIndex, new Error("Page index out of range (1-" + totalPages + ")"));
      }
    } else {
      pages.forEach((page, idx) => {
        stageEl.appendChild(renderPage(page, idx + 1, totalPages, footerText, imagePromises));
      });
    }

    updatePreviewScale();

    return Promise.all([
      Promise.all(imagePromises),
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    ]).then(([imageResults]) => ({
      episode: data.episode,
      episodeId,
      totalPages,
      renderedPages: stageEl.querySelectorAll(".cs-page").length,
      images: imageResults
    }));
  }

  /**
   * Layout audit helper usable from render.mjs or DevTools console.
   * Checks every rendered page for vertical/horizontal overflow, footer collisions,
   * and (in A4 mode) >=12mm print margins and typography floors.
   */
  window.__CHEATSHEET_AUDIT__ = function () {
    if (isA4Template) {
      const pages = Array.from(document.querySelectorAll(".a4-page"));
      return pages.map((pageEl) => {
        const pageNum = parseInt(pageEl.getAttribute("data-page") || "0", 10);
        const pageType = pageEl.getAttribute("data-type") || "";
        const innerEl = pageEl.querySelector(".a4-inner");
        const bodyEl = pageEl.querySelector(".a4-body");
        const footerEl = pageEl.querySelector(".a4-footer");
        const headerEl = pageEl.querySelector(".a4-header");

        const pageRect = pageEl.getBoundingClientRect();
        const innerRect = innerEl ? innerEl.getBoundingClientRect() : pageRect;
        const footerRect = footerEl ? footerEl.getBoundingClientRect() : null;
        const scale = pageRect.width ? pageRect.width / A4_CSS_W : 1;

        const marginTopMm = Number(((innerRect.top - pageRect.top) / scale / PX_PER_MM).toFixed(2));
        const marginBottomMm = Number(((pageRect.bottom - innerRect.bottom) / scale / PX_PER_MM).toFixed(2));
        const marginLeftMm = Number(((innerRect.left - pageRect.left) / scale / PX_PER_MM).toFixed(2));
        const marginRightMm = Number(((pageRect.right - innerRect.right) / scale / PX_PER_MM).toFixed(2));

        const pageOverflowX = pageEl.scrollWidth - pageEl.clientWidth;
        const pageOverflowY = pageEl.scrollHeight - pageEl.clientHeight;
        const innerOverflowX = innerEl ? innerEl.scrollWidth - innerEl.clientWidth : 0;
        const innerOverflowY = innerEl ? innerEl.scrollHeight - innerEl.clientHeight : 0;
        const bodyOverflowX = bodyEl ? bodyEl.scrollWidth - bodyEl.clientWidth : 0;
        const bodyOverflowY = bodyEl ? bodyEl.scrollHeight - bodyEl.clientHeight : 0;

        let maxChildOverflowY = 0;
        let maxChildOverflowX = 0;
        if (bodyEl) {
          const descendants = bodyEl.querySelectorAll("*");
          const limitBottom = footerRect ? footerRect.top - 0.5 : innerRect.bottom;
          const limitRight = innerRect.right + 0.5;
          descendants.forEach((node) => {
            const r = node.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) return;
            if (r.bottom - limitBottom > 1) {
              maxChildOverflowY = Math.max(maxChildOverflowY, Math.round((r.bottom - limitBottom) / scale));
            }
            if (r.right - limitRight > 1) {
              maxChildOverflowX = Math.max(maxChildOverflowX, Math.round((r.right - limitRight) / scale));
            }
          });
        }

        // Audit computed font sizes in pt across visible text nodes, formulas, and page title
        let minTextPt = Infinity;
        const walker = document.createTreeWalker(pageEl, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) {
          if (!textNode.nodeValue || !textNode.nodeValue.trim()) continue;
          const parent = textNode.parentElement;
          if (!parent) continue;
          const style = window.getComputedStyle(parent);
          if (style.display === "none" || style.visibility === "hidden") continue;
          const rect = parent.getBoundingClientRect();
          if (rect.width === 0 && rect.height === 0) continue;
          const pt = parseFloat(style.fontSize) / PX_PER_PT;
          if (pt < minTextPt) minTextPt = pt;
        }
        minTextPt = Number.isFinite(minTextPt) ? Number(minTextPt.toFixed(2)) : 0;

        const formulaEls = Array.from(pageEl.querySelectorAll(".a4-formula-equation"));
        let minFormulaPt = null;
        if (formulaEls.length > 0) {
          minFormulaPt = Number(
            Math.min(
              ...formulaEls.map((n) => parseFloat(window.getComputedStyle(n).fontSize) / PX_PER_PT)
            ).toFixed(2)
          );
        }

        const titleEl = pageEl.querySelector(".a4-cover-title, .a4-page-title");
        const titlePt = titleEl
          ? Number((parseFloat(window.getComputedStyle(titleEl).fontSize) / PX_PER_PT).toFixed(2))
          : 0;

        const missingImages = Array.from(pageEl.querySelectorAll(".media-frame.is-missing")).map(
          (f) => f.querySelector(".placeholder-path, .placeholder-filename")?.textContent || ""
        );

        const sizeOk =
          Math.abs(pageEl.offsetWidth - A4_CSS_W) <= 2 &&
          Math.abs(pageEl.offsetHeight - A4_CSS_H) <= 2;
        const marginsOk =
          marginTopMm >= 12 &&
          marginBottomMm >= 12 &&
          marginLeftMm >= 12 &&
          marginRightMm >= 12;
        const fontsOk =
          minTextPt >= 8.95 &&
          (minFormulaPt === null || minFormulaPt >= 13.95) &&
          titlePt >= 19.95;

        return {
          page: pageNum,
          type: pageType,
          format: "a4",
          width: pageEl.offsetWidth,
          height: pageEl.offsetHeight,
          marginsMm: {
            top: marginTopMm,
            right: marginRightMm,
            bottom: marginBottomMm,
            left: marginLeftMm
          },
          minTextPt,
          minFormulaPt,
          titlePt,
          hasHeader: Boolean(headerEl && headerEl.textContent.trim()),
          hasFooter: Boolean(footerEl && footerEl.textContent.trim()),
          footerText: footerEl ? footerEl.querySelector(".a4-footer-text")?.textContent.trim() || "" : "",
          pageNumText: pageEl.querySelector(".a4-page-num")?.textContent.trim() || "",
          pageOverflowX,
          pageOverflowY,
          bodyOverflowX: Math.max(innerOverflowX, bodyOverflowX),
          bodyOverflowY: Math.max(innerOverflowY, bodyOverflowY),
          maxChildOverflowX,
          maxChildOverflowY,
          missingImages,
          ok:
            sizeOk &&
            marginsOk &&
            fontsOk &&
            pageOverflowX <= 0 &&
            pageOverflowY <= 0 &&
            innerOverflowX <= 0 &&
            innerOverflowY <= 0 &&
            bodyOverflowX <= 0 &&
            bodyOverflowY <= 0 &&
            maxChildOverflowX <= 0 &&
            maxChildOverflowY <= 0
        };
      });
    }

    const pages = Array.from(document.querySelectorAll(".cs-page"));
    return pages.map((pageEl) => {
      const pageNum = parseInt(pageEl.getAttribute("data-page") || "0", 10);
      const pageType = pageEl.getAttribute("data-type") || "";
      const bodyEl = pageEl.querySelector(".cs-body");
      const footerEl = pageEl.querySelector(".cs-footer");
      const headerEl = pageEl.querySelector(".cs-header");

      const pageRect = pageEl.getBoundingClientRect();
      const bodyRect = bodyEl ? bodyEl.getBoundingClientRect() : null;
      const footerRect = footerEl ? footerEl.getBoundingClientRect() : null;

      // Measure actual unscaled content overflow via scrollWidth/scrollHeight vs clientWidth/clientHeight
      const pageOverflowX = pageEl.scrollWidth - pageEl.clientWidth;
      const pageOverflowY = pageEl.scrollHeight - pageEl.clientHeight;
      const bodyOverflowX = bodyEl ? bodyEl.scrollWidth - bodyEl.clientWidth : 0;
      const bodyOverflowY = bodyEl ? bodyEl.scrollHeight - bodyEl.clientHeight : 0;

      // Check direct child bottom bounds vs footer top in unscaled coordinates
      let maxChildOverflowY = 0;
      let maxChildOverflowX = 0;
      if (bodyEl) {
        const descendants = bodyEl.querySelectorAll("*");
        const scale = pageRect.width ? pageRect.width / PAGE_W : 1;
        const limitBottom = footerRect ? footerRect.top - 1 : pageRect.bottom;
        const limitRight = pageRect.right + 1;
        descendants.forEach((node) => {
          const r = node.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return;
          if (r.bottom - limitBottom > 1) {
            maxChildOverflowY = Math.max(maxChildOverflowY, Math.round((r.bottom - limitBottom) / scale));
          }
          if (r.right - limitRight > 1) {
            maxChildOverflowX = Math.max(maxChildOverflowX, Math.round((r.right - limitRight) / scale));
          }
        });
      }

      const missingImages = Array.from(pageEl.querySelectorAll(".media-frame.is-missing")).map(
        (f) => f.querySelector(".placeholder-path, .placeholder-filename")?.textContent || ""
      );

      return {
        page: pageNum,
        type: pageType,
        width: pageEl.offsetWidth,
        height: pageEl.offsetHeight,
        hasHeader: Boolean(headerEl && headerEl.textContent.trim()),
        hasFooter: Boolean(footerEl && footerEl.textContent.trim()),
        footerText: footerEl ? footerEl.textContent.trim() : "",
        pageNumText: pageEl.querySelector(".cs-page-num")?.textContent.trim() || "",
        pageOverflowX,
        pageOverflowY,
        bodyOverflowX,
        bodyOverflowY,
        maxChildOverflowX,
        maxChildOverflowY,
        missingImages,
        ok:
          pageEl.offsetWidth === PAGE_W &&
          pageEl.offsetHeight === PAGE_H &&
          pageOverflowX <= 0 &&
          pageOverflowY <= 0 &&
          bodyOverflowX <= 0 &&
          bodyOverflowY <= 0 &&
          maxChildOverflowX <= 0 &&
          maxChildOverflowY <= 0
      };
    });
  };

  if (btnToggleTheme) {
    syncThemeButtonLabel();
    btnToggleTheme.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "print-light";
      const next = current === "screen-dark" ? "print-light" : "screen-dark";
      document.documentElement.setAttribute("data-theme", next);
      syncThemeButtonLabel();
    });
  }

  if (btnToggleZoom) {
    btnToggleZoom.addEventListener("click", () => {
      fitWidthEnabled = !fitWidthEnabled;
      updatePreviewScale();
    });
  }

  if (btnPrintPdf) {
    btnPrintPdf.addEventListener("click", () => {
      window.print();
    });
  }

  window.addEventListener("resize", updatePreviewScale);

  const dataUrl = "data/" + episodeId + ".json";
  window.__CHEATSHEET_READY__ = fetch(dataUrl, { cache: "no-store" })
    .then((res) => {
      if (!res.ok) {
        throw new Error("HTTP " + res.status + " " + res.statusText);
      }
      return res.json();
    })
    .then((data) => renderEpisodeData(data))
    .catch((err) => {
      showLoadError(dataUrl, err);
      return { error: err && err.message ? err.message : String(err) };
    });
})();
