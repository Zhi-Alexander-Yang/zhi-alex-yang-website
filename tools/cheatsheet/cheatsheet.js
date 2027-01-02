/* ==========================================================================
   Mining Terms Masterclass — Data-Driven Cheat Sheet Renderer
   Reads data/<episode>.json and renders 6-page 1080 × 1350 px slides.
   Zero external libraries / zero CDN dependencies.
   ========================================================================== */

(function () {
  "use strict";

  const PAGE_W = 1080;
  const PAGE_H = 1350;

  const params = new URLSearchParams(window.location.search);
  const rawEp = (params.get("ep") || "ep01").trim();
  const episodeId = /^[a-zA-Z0-9_-]+$/.test(rawEp) ? rawEp : "ep01";
  const singlePageParam = params.get("page");
  const singlePageIndex = singlePageParam ? parseInt(singlePageParam, 10) : null;
  const renderMode = params.get("mode") || "";

  const stageEl = document.getElementById("pagesStage");
  const statusEl = document.getElementById("statusBanner");
  const toolbarEpEl = document.getElementById("toolbarEpisode");
  const toolbarMetaEl = document.getElementById("toolbarMeta");
  const toolbarNavEl = document.getElementById("toolbarPageNav");
  const btnToggleZoom = document.getElementById("btnToggleZoom");
  const btnPrintPdf = document.getElementById("btnPrintPdf");

  let fitWidthEnabled = true;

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
     Preview Scale, Toolbar, and Error Fallback
     ------------------------------------------------------------------------ */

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

    const available = Math.max(320, window.innerWidth - 48);
    const scale = Math.min(1, available / PAGE_W);
    document.documentElement.style.setProperty("--preview-scale", scale.toFixed(4));
    if (btnToggleZoom) btnToggleZoom.textContent = "Actual Size (100%)";
  }

  function showLoadError(dataPath, err) {
    statusEl.hidden = false;
    const isFileProtocol = window.location.protocol === "file:";
    statusEl.innerHTML = "";

    statusEl.appendChild(el("h2", "", "Could not load " + dataPath));
    statusEl.appendChild(
      el(
        "p",
        "",
        isFileProtocol
          ? "Browsers block fetch() when opening template.html directly via file://. Start a local static server from tools/cheatsheet/ (e.g. python3 -m http.server 8765) and open http://localhost:8765/template.html?ep=" +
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
   * Checks every rendered page for vertical/horizontal overflow and footer collisions.
   */
  window.__CHEATSHEET_AUDIT__ = function () {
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
