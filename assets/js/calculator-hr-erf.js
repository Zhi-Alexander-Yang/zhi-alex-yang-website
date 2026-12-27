/**
 * HR / ERF Interactive Calculator (v1 — Rectangular Exposed Surface)
 *
 * Pure vanilla JS, zero external dependencies.
 * Registers calculator bilingual dictionary keys into window.I18N before main.js runs
 * and listens for language switches via MutationObserver on <html lang="...">.
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Register Calculator Translations into Existing Site i18n Dictionary
     ======================================================================== */
  var CALC_I18N = {
    en: {
      "meta.title.calcHrErf": "Hydraulic Radius (HR) & Effective Radius Factor (ERF) Calculator | Zhi (Alex) Yang",
      "meta.desc.calcHrErf": "Interactive educational calculator comparing Hydraulic Radius (HR), Effective Radius Factor (ERF), and Radius Factor (RF) on a rectangular exposed stope surface with live 5-degree ray casting and ERF heatmap visualization.",

      "calc.intro.kicker": "Interactive Calculator · Stope Geometry",
      "calc.intro.title": "HR / ERF Calculator",
      "calc.intro.lead": "Compare Hydraulic Radius (HR), Effective Radius Factor (ERF), and Radius Factor (RF) on a rectangular exposed surface with live 5° ray casting and spatial ERF mapping.",
      "calc.disclaimer": "Schematic educational tool only — not for design.",
      "calc.workspace.heading": "Interactive HR and ERF Calculator",

      "calc.inputs.header": "Exposed Rectangular Surface",
      "calc.inputs.range": "1–200 m",
      "calc.inputs.presets": "Examples",
      "calc.inputs.presetsAria": "Quick dimension examples",
      "calc.inputs.lengthLabel": "Length (L)",
      "calc.inputs.widthLabel": "Width (W)",
      "calc.inputs.lengthSliderAria": "Length slider in metres",
      "calc.inputs.widthSliderAria": "Width slider in metres",

      "calc.hr.header": "Hydraulic Radius (HR)",
      "calc.hr.label": "Hydraulic Radius (HR)",
      "calc.hr.sub": "Area / Perimeter",
      "calc.metrics.area": "Area (A)",
      "calc.metrics.perimeter": "Perimeter (P)",
      "calc.metrics.aspect": "Aspect Ratio",

      "calc.diagram.titleRays": "Plan View — Ray-Casting ERF",
      "calc.diagram.titleHeatmap": "Plan View — ERF Heatmap",
      "calc.diagram.centerBtn": "Center",
      "calc.diagram.heatmapLabel": "Heatmap",
      "calc.diagram.canvasAria": "Interactive plan view of rectangular exposed surface. Drag the point or use Arrow keys to inspect ERF.",
      "calc.diagram.hint": "Drag the gold point (mouse or touch), tap inside the rectangle, or focus the view and press Arrow keys (hold Shift for fine steps; Home to center).",
      "calc.diagram.scaledNote": "Display compressed (not to scale)",

      "calc.heatmap.legendTitle": "ERF Color Scale (m)",
      "calc.heatmap.legendNote": "Darkest at boundary · Brightest at center",

      "calc.probe.coords": "Coordinates (x, y)",
      "calc.probe.atCenter": "Center",
      "calc.probe.custom": "Custom",
      "calc.probe.erf": "Point ERF (n = 72, Δθ = 5°)",
      "calc.probe.formulaLabel": "Ray-Casting Formula",

      "calc.compare.header": "Radius Factor (RF) vs. Hydraulic Radius (HR)",
      "calc.compare.hrName": "Hydraulic Radius",
      "calc.compare.hrDesc": "Global surface value: Area / Perimeter",
      "calc.compare.rfName": "Center ERF (Radius Factor)",
      "calc.compare.rfDesc": "Maximum ERF at rectangle center (L/2, W/2)",
      "calc.compare.explanation": "Center ERF (Radius Factor, RF) and Hydraulic Radius (HR) are similar in magnitude for compact rectangles, but they are not equal. As aspect ratio increases, the gap becomes more pronounced: for near-square surfaces RF is slightly larger than HR, whereas for long slender surfaces (such as 100 × 20 m) RF becomes smaller than HR because HR approaches W/2 while RF approaches approximately 0.39 W.",

      "calc.guide.kicker": "Concept Guide",
      "calc.guide.title": "Understanding HR, ERF & RF",
      "calc.guide.hrTitle": "Hydraulic Radius (HR) & Diminishing Returns",
      "calc.guide.hrP1": "Hydraulic Radius (HR) measures the overall geometry of a regular exposed surface by dividing its area by its perimeter: HR = L × W / [2(L + W)], expressed in metres.",
      "calc.guide.hrP2": "If the shorter span W is kept fixed and the longer span L is stretched further and further, HR exhibits clear diminishing returns and asymptotically approaches W / 2 — because the nearby abutments along the short span dominate the exposed wall geometry once L is already much longer than W.",
      "calc.guide.erfTitle": "Effective Radius Factor (ERF)",
      "calc.guide.erfP1": "Proposed by Milne, Pakalnis & Lunder (1996), Effective Radius Factor (ERF) evaluates local surface geometry at any chosen point by casting rays at fixed angular steps (here every 5°, n = 72) to the surrounding boundaries: ERF = 0.5 / [(1/n) Σ (1/rθ)].",
      "calc.guide.erfP2": "Because HR condenses an entire face into one Area / Perimeter ratio, it can be misleading on irregular excavations (such as L-shaped walls, cutouts, or faces broken by pillars). Evaluating ERF point by point captures local abutment proximity flexibly across complex shapes. This v1 tool demonstrates the principle on a simple rectangle.",
      "calc.guide.rfTitle": "Radius Factor (RF) as Peak ERF",
      "calc.guide.rfP1": "Radius Factor (RF) is defined as the maximum ERF value across the exposed surface (RF = max ERF), representing the location farthest from surrounding boundary support.",
      "calc.guide.rfP2": "For an unobstructed rectangular surface, symmetry places this peak at the geometric center (L/2, W/2). Moving the point toward an edge midpoint reduces ERF substantially, and approaching a corner — where two boundaries meet — drives ERF sharply lower toward zero.",

      "calc.ep.title": "Mining Terms Video Series — Episode 1",
      "calc.ep.desc": "See the companion ~6-minute English video walkthrough covering HR and ERF concepts on the Mining Terms Series page.",
      "calc.ep.cta": "Watch Episode 1: HR & ERF (launching 7 Jan 2027)",

      "calc.refs.kicker": "References",
      "calc.refs.title": "Key Geotechnical Literature"
    },

    "zh-Hans": {
      "meta.title.calcHrErf": "水力半径（HR）与有效半径系数（ERF）互动计算器 | 杨志 Zhi (Alex) Yang",
      "meta.desc.calcHrErf": "面向教学示意的矩形暴露面水力半径（HR）、有效半径系数（ERF）与半径系数（RF）互动计算器，支持每 5° 射线法实时计算与 ERF 空间热力图可视化。",

      "calc.intro.kicker": "互动计算器 · 采场几何",
      "calc.intro.title": "HR / ERF 互动计算器",
      "calc.intro.lead": "在矩形暴露面上直观对比水力半径（HR）、有效半径系数（ERF）与半径系数（RF），支持每 5° 射线法实时测算与热力图分布查看。",
      "calc.disclaimer": "本工具仅为教学示意，不得用于工程设计。",
      "calc.workspace.heading": "HR 与 ERF 互动计算器",

      "calc.inputs.header": "矩形暴露面尺寸",
      "calc.inputs.range": "1–200 m",
      "calc.inputs.presets": "典型算例",
      "calc.inputs.presetsAria": "快速选择典型尺寸算例",
      "calc.inputs.lengthLabel": "长度 L",
      "calc.inputs.widthLabel": "宽度 W",
      "calc.inputs.lengthSliderAria": "长度滑杆（单位：米）",
      "calc.inputs.widthSliderAria": "宽度滑杆（单位：米）",

      "calc.hr.header": "水力半径（HR）",
      "calc.hr.label": "水力半径（HR）",
      "calc.hr.sub": "面积 / 周长",
      "calc.metrics.area": "面积 (A)",
      "calc.metrics.perimeter": "周长 (P)",
      "calc.metrics.aspect": "长宽比",

      "calc.diagram.titleRays": "俯视图 — 射线法 ERF 示意",
      "calc.diagram.titleHeatmap": "俯视图 — ERF 分布热力图",
      "calc.diagram.centerBtn": "回到中心",
      "calc.diagram.heatmapLabel": "热力图",
      "calc.diagram.canvasAria": "矩形暴露面俯视图，支持拖动测点或使用方向键查看各点 ERF。",
      "calc.diagram.hint": "支持鼠标或触摸拖动金色测点、点击矩形内任意位置，或聚焦图示后用方向键移动（按住 Shift 微调，Home 键回到中心）。",
      "calc.diagram.scaledNote": "极端长宽比已压缩示意（非等比例）",

      "calc.heatmap.legendTitle": "ERF 色标图例（单位：m）",
      "calc.heatmap.legendNote": "边缘最暗 · 中心最亮",

      "calc.probe.coords": "当前点坐标 (x, y)",
      "calc.probe.atCenter": "中心点",
      "calc.probe.custom": "测点",
      "calc.probe.erf": "当前点 ERF（n = 72，每 5°）",
      "calc.probe.formulaLabel": "射线法公式",

      "calc.compare.header": "半径系数（RF）与水力半径（HR）对比",
      "calc.compare.hrName": "水力半径",
      "calc.compare.hrDesc": "暴露面整体几何指标：面积 / 周长",
      "calc.compare.rfName": "中心点 ERF（半径系数）",
      "calc.compare.rfDesc": "矩形中心 (L/2, W/2) 处 ERF 最大值",
      "calc.compare.explanation": "中心点 ERF（即半径系数 RF）与水力半径 HR 在紧凑矩形下数值接近，但两者并不相等。长宽比越大，差异越明显：接近正方形时 RF 略大于 HR；而在细长矩形（如 100 × 20 m）下，RF 反而小于 HR——因为长边不断拉长时 HR 趋近短边的一半（0.50 W），而 RF 趋近约 0.39 W。",

      "calc.guide.kicker": "概念讲解",
      "calc.guide.title": "理解 HR、ERF 与 RF",
      "calc.guide.hrTitle": "水力半径（HR）与收益递减规律",
      "calc.guide.hrP1": "水力半径（Hydraulic Radius, HR）用规则暴露面的面积除以周长来表征整体几何尺度：HR = L × W / [2(L + W)]，单位为米（m）。",
      "calc.guide.hrP2": "当短边 W 固定、长边 L 不断拉长时，HR 呈现明显的“收益递减”并逐渐趋近短边的一半（W / 2）——因为当长边已远大于短边后，两侧较近的短跨边界主导了整体约束效应。",
      "calc.guide.erfTitle": "有效半径系数（ERF）",
      "calc.guide.erfP1": "有效半径系数（Effective Radius Factor, ERF）由 Milne、Pakalnis 与 Lunder（1996）提出：从暴露面内任意一点出发，按固定角度间隔（此处每 5°，共 n = 72 条）向周围边界发射射线，按公式 ERF = 0.5 / [(1/n) Σ (1/rθ)] 计算该点到边界距离的调和平均尺度。",
      "calc.guide.erfP2": "HR 将整块暴露面压缩为一个全局的“面积 / 周长”数值，在 L 形、凹口或含矿柱等不规则形状下容易产生误导；而 ERF 逐点计算周围边界约束，面对复杂几何形态更加灵活。本 v1 工具以矩形为例直观演示其核心原理。",
      "calc.guide.rfTitle": "半径系数（RF）即 ERF 的最大值",
      "calc.guide.rfP1": "半径系数（Radius Factor, RF）定义为整个暴露面上 ERF 的最大值（RF = max ERF），对应受周边边界约束最弱的位置。",
      "calc.guide.rfP2": "对于无内部矿柱的规则矩形，由对称性可知最大值恰好位于几何中心 (L/2, W/2)。将测点移向边缘中点附近时，ERF 会显著下降至约中心的一半量级；越靠近角落，相邻两条边界同时逼近，ERF 急剧减小并趋近于 0。",

      "calc.ep.title": "Mining Terms 矿山术语系列 — 第 01 集",
      "calc.ep.desc": "前往站内「矿山术语系列」页面查看配套约 6 分钟英文视频介绍，深入理解 HR 与 ERF 的工程概念。",
      "calc.ep.cta": "观看第 01 集：HR 与 ERF（2027 年 1 月 7 日上线）",

      "calc.refs.kicker": "参考文献",
      "calc.refs.title": "经典岩土工程文献"
    }
  };

  if (window.I18N) {
    Object.keys(CALC_I18N.en).forEach(function (k) {
      window.I18N.en[k] = CALC_I18N.en[k];
    });
    if (window.I18N["zh-Hans"]) {
      Object.keys(CALC_I18N["zh-Hans"]).forEach(function (k) {
        window.I18N["zh-Hans"][k] = CALC_I18N["zh-Hans"][k];
      });
    }
  }

  /* ========================================================================
     2. Math Engine (Precomputed 72 Rays at 5° Increments, 0° to 355°)
     ======================================================================== */
  var NUM_RAYS = 72;
  var MIN_DIM = 1;
  var MAX_DIM = 200;
  var EPS_RAY = 1e-12;

  var RAY_COS = new Float64Array(NUM_RAYS);
  var RAY_SIN = new Float64Array(NUM_RAYS);
  for (var ri = 0; ri < NUM_RAYS; ri++) {
    var rad = (ri * 5 * Math.PI) / 180;
    RAY_COS[ri] = Math.cos(rad);
    RAY_SIN[ri] = Math.sin(rad);
  }

  function computeHR(L, W) {
    return (L * W) / (2 * (L + W));
  }

  function computeERF(L, W, x, y) {
    var sumInv = 0;
    for (var k = 0; k < NUM_RAYS; k++) {
      var c = RAY_COS[k];
      var s = RAY_SIN[k];
      var tx = Infinity;
      var ty = Infinity;

      if (c > EPS_RAY) {
        tx = (L - x) / c;
      } else if (c < -EPS_RAY) {
        tx = -x / c;
      }

      if (s > EPS_RAY) {
        ty = (W - y) / s;
      } else if (s < -EPS_RAY) {
        ty = -y / s;
      }

      var r = tx < ty ? tx : ty;
      if (r <= EPS_RAY) return 0;
      sumInv += 1 / r;
    }
    return 0.5 / (sumInv / NUM_RAYS);
  }

  function computeRays(L, W, x, y) {
    var rays = new Array(NUM_RAYS);
    var sumInv = 0;
    for (var k = 0; k < NUM_RAYS; k++) {
      var c = RAY_COS[k];
      var s = RAY_SIN[k];
      var tx = Infinity;
      var ty = Infinity;

      if (c > EPS_RAY) {
        tx = (L - x) / c;
      } else if (c < -EPS_RAY) {
        tx = -x / c;
      }

      if (s > EPS_RAY) {
        ty = (W - y) / s;
      } else if (s < -EPS_RAY) {
        ty = -y / s;
      }

      var r = tx < ty ? tx : ty;
      rays[k] = {
        x2: x + r * c,
        y2: y + r * s,
        r: r
      };
      if (r > EPS_RAY) {
        sumInv += 1 / r;
      } else {
        sumInv = Infinity;
      }
    }
    var erfVal = isFinite(sumInv) && sumInv > 0 ? 0.5 / (sumInv / NUM_RAYS) : 0;
    return { rays: rays, erf: erfVal };
  }

  /* ========================================================================
     3. Heatmap Color Ramp & Quadrant-Symmetric Offscreen Cache
     ======================================================================== */
  var COLOR_STOPS = [
    { t: 0.00, r: 17,  g: 21,  b: 28  }, // #11151C (dark edge)
    { t: 0.25, r: 45,  g: 38,  b: 28  }, // #2D261C
    { t: 0.50, r: 110, g: 76,  b: 22  }, // #6E4C16
    { t: 0.75, r: 201, g: 135, b: 21  }, // #C98715
    { t: 0.92, r: 232, g: 163, b: 23  }, // #E8A317 (brand ore gold)
    { t: 1.00, r: 255, g: 224, b: 138 }  // #FFE08A (brightest center)
  ];

  function sampleHeatmapColor(t) {
    var clamped = t <= 0 ? 0 : t >= 1 ? 1 : t;
    for (var i = 0; i < COLOR_STOPS.length - 1; i++) {
      var a = COLOR_STOPS[i];
      var b = COLOR_STOPS[i + 1];
      if (clamped >= a.t && clamped <= b.t) {
        var f = (clamped - a.t) / (b.t - a.t);
        return [
          Math.round(a.r + (b.r - a.r) * f),
          Math.round(a.g + (b.g - a.g) * f),
          Math.round(a.b + (b.b - a.b) * f)
        ];
      }
    }
    var last = COLOR_STOPS[COLOR_STOPS.length - 1];
    return [last.r, last.g, last.b];
  }

  var heatmapCache = {
    key: "",
    canvas: null,
    minVal: 0,
    maxVal: 0
  };

  function getHeatmapBuffer(L, W, rf) {
    var key = L.toFixed(4) + "x" + W.toFixed(4);
    if (heatmapCache.key === key && heatmapCache.canvas) {
      return heatmapCache;
    }

    // Choose crisp balanced resolution; 4-fold symmetry computes only 25% of cells (~1–2 ms)
    var ratio = L / W;
    var cols, rows;
    if (ratio >= 1) {
      cols = Math.min(96, Math.max(56, Math.round(56 * Math.sqrt(ratio))));
      rows = Math.max(36, Math.min(72, Math.round(cols / Math.min(ratio, 3.2))));
    } else {
      rows = Math.min(96, Math.max(56, Math.round(56 * Math.sqrt(1 / ratio))));
      cols = Math.max(36, Math.min(72, Math.round(rows / Math.min(1 / ratio, 3.2))));
    }
    // Keep even dimensions for clean 4-way quadrant mirroring
    if (cols % 2 !== 0) cols += 1;
    if (rows % 2 !== 0) rows += 1;

    var off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    var octx = off.getContext("2d");
    var img = octx.createImageData(cols, rows);
    var data = img.data;

    var halfCols = cols / 2;
    var halfRows = rows / 2;
    var maxErf = rf > 0 ? rf : computeERF(L, W, L / 2, W / 2);
    var minGridErf = Infinity;

    for (var j = 0; j < halfRows; j++) {
      var y = ((j + 0.5) / rows) * W;
      for (var i = 0; i < halfCols; i++) {
        var x = ((i + 0.5) / cols) * L;
        var val = computeERF(L, W, x, y);
        if (val < minGridErf) minGridErf = val;

        var norm = maxErf > 0 ? val / maxErf : 0;
        var rgb = sampleHeatmapColor(norm);

        // Mirror across all 4 quadrants (top-left, top-right, bottom-left, bottom-right)
        var c1 = i;
        var c2 = cols - 1 - i;
        var r1 = j;
        var r2 = rows - 1 - j;

        var idxs = [
          (r1 * cols + c1) * 4,
          (r1 * cols + c2) * 4,
          (r2 * cols + c1) * 4,
          (r2 * cols + c2) * 4
        ];
        for (var q = 0; q < 4; q++) {
          var p = idxs[q];
          data[p] = rgb[0];
          data[p + 1] = rgb[1];
          data[p + 2] = rgb[2];
          data[p + 3] = 255;
        }
      }
    }

    octx.putImageData(img, 0, 0);
    heatmapCache = {
      key: key,
      canvas: off,
      minVal: 0,
      maxVal: maxErf,
      minGridVal: isFinite(minGridErf) ? minGridErf : 0
    };
    return heatmapCache;
  }

  /* ========================================================================
     4. Application State & DOM Controller
     ======================================================================== */
  var state = {
    L: 30,
    W: 20,
    // Relative point coordinates u = x / L, v = y / W (0.5, 0.5 = center)
    u: 0.5,
    v: 0.5,
    heatmap: false,
    dragging: false,
    activePointerId: null,
    // Last computed viewport transform for hit testing
    rectBox: { left: 0, top: 0, width: 1, height: 1, scaledClamp: false },
    // Track current input error states so language toggles refresh error messages
    errors: { L: null, W: null }
  };

  function isZh() {
    return document.documentElement.lang === "zh-Hans";
  }

  function getMarginFraction(dim) {
    // Keep draggable point strictly inside boundary (avoid r_theta = 0)
    var minAbs = Math.max(0.01, Math.min(0.2, 0.01 * dim));
    return Math.min(0.45, minAbs / dim);
  }

  function clampRelative(u, v) {
    var mu = getMarginFraction(state.L);
    var mv = getMarginFraction(state.W);
    return {
      u: Math.max(mu, Math.min(1 - mu, u)),
      v: Math.max(mv, Math.min(1 - mv, v))
    };
  }

  function getPointCoords() {
    return {
      x: state.u * state.L,
      y: state.v * state.W
    };
  }

  function isAtCenter() {
    return Math.abs(state.u - 0.5) < 0.004 && Math.abs(state.v - 0.5) < 0.004;
  }

  function formatErrorMessage(code) {
    if (!code) return "";
    if (isZh()) {
      if (code === "empty") return "输入不能为空，请输入 1 至 200 m 之间的有效数值。";
      if (code === "nan") return "请输入有效数字（1–200 m），不支持非数字字符。";
      if (code === "nonpositive") return "尺寸必须大于 0 m（有效范围：1–200 m）。";
      if (code === "range") return "尺寸超出范围，请输入 1 至 200 m 之间的数值。";
    } else {
      if (code === "empty") return "Value cannot be empty. Enter a number between 1 and 200 m.";
      if (code === "nan") return "Please enter a valid number (1–200 m).";
      if (code === "nonpositive") return "Dimension must be greater than 0 m (valid range: 1–200 m).";
      if (code === "range") return "Dimension must be between 1 and 200 m.";
    }
    return "";
  }

  function validateRawInput(raw) {
    var trimmed = String(raw || "").trim();
    if (trimmed === "") {
      return { valid: false, code: "empty" };
    }
    // Strict numeric regex (rejects strings like "30m" or "12abc" or "NaN")
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
      return { valid: false, code: "nan" };
    }
    var val = Number(trimmed);
    if (!isFinite(val)) {
      return { valid: false, code: "nan" };
    }
    if (val <= 0) {
      return { valid: false, code: "nonpositive" };
    }
    if (val < MIN_DIM || val > MAX_DIM) {
      return { valid: false, code: "range" };
    }
    return { valid: true, value: val };
  }

  function formatDimensionLabel(val) {
    return Math.abs(val - Math.round(val)) < 1e-6 ? String(Math.round(val)) : val.toFixed(1);
  }

  function initCalculator() {
    var inputL = document.getElementById("input-length");
    var inputW = document.getElementById("input-width");
    var sliderL = document.getElementById("slider-length");
    var sliderW = document.getElementById("slider-width");
    var groupL = document.getElementById("group-length");
    var groupW = document.getElementById("group-width");
    var errorL = document.getElementById("error-length");
    var errorW = document.getElementById("error-width");
    var presetBtns = document.querySelectorAll("[data-preset-l]");

    var outHR = document.getElementById("out-hr");
    var outArea = document.getElementById("out-area");
    var outPerimeter = document.getElementById("out-perimeter");
    var outAspect = document.getElementById("out-aspect");

    var outCompareHR = document.getElementById("out-compare-hr");
    var outCompareRF = document.getElementById("out-compare-rf");
    var outDiffPill = document.getElementById("out-diff-pill");
    var outCompareLive = document.getElementById("out-compare-live");
    var barHR = document.getElementById("bar-hr");
    var barRF = document.getElementById("bar-rf");

    var outCoords = document.getElementById("out-coords");
    var outPointERF = document.getElementById("out-point-erf");
    var probePosBadge = document.getElementById("probe-pos-badge");

    var diagramTitle = document.getElementById("diagram-mode-title");
    var diagramScaleNote = document.getElementById("diagram-scale-note");
    var btnCenter = document.getElementById("btn-center-point");
    var heatmapToggle = document.getElementById("heatmap-toggle");
    var heatmapLegend = document.getElementById("heatmap-legend");
    var legendMin = document.getElementById("legend-min");
    var legendMid = document.getElementById("legend-mid");
    var legendMax = document.getElementById("legend-max");

    var canvas = document.getElementById("plan-canvas");
    if (!canvas || !inputL || !inputW) return;
    var ctx = canvas.getContext("2d");

    function renderErrors() {
      if (state.errors.L) {
        groupL.classList.add("has-error");
        inputL.setAttribute("aria-invalid", "true");
        errorL.textContent = formatErrorMessage(state.errors.L);
        errorL.classList.remove("is-hidden");
      } else {
        groupL.classList.remove("has-error");
        inputL.removeAttribute("aria-invalid");
        errorL.textContent = "";
        errorL.classList.add("is-hidden");
      }

      if (state.errors.W) {
        groupW.classList.add("has-error");
        inputW.setAttribute("aria-invalid", "true");
        errorW.textContent = formatErrorMessage(state.errors.W);
        errorW.classList.remove("is-hidden");
      } else {
        groupW.classList.remove("has-error");
        inputW.removeAttribute("aria-invalid");
        errorW.textContent = "";
        errorW.classList.add("is-hidden");
      }
    }

    function updatePresetHighlight() {
      for (var i = 0; i < presetBtns.length; i++) {
        var btn = presetBtns[i];
        var pl = Number(btn.getAttribute("data-preset-l"));
        var pw = Number(btn.getAttribute("data-preset-w"));
        var active = Math.abs(state.L - pl) < 1e-6 && Math.abs(state.W - pw) < 1e-6;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    function updateModeText() {
      var dict = (window.I18N && window.I18N[isZh() ? "zh-Hans" : "en"]) || {};
      var key = state.heatmap ? "calc.diagram.titleHeatmap" : "calc.diagram.titleRays";
      diagramTitle.setAttribute("data-i18n", key);
      if (dict[key]) {
        diagramTitle.textContent = dict[key];
      }
      heatmapToggle.setAttribute("aria-checked", state.heatmap ? "true" : "false");
      heatmapLegend.classList.toggle("is-hidden", !state.heatmap);
    }

    function renderAll() {
      var L = state.L;
      var W = state.W;
      var area = L * W;
      var perimeter = 2 * (L + W);
      var aspect = Math.max(L, W) / Math.min(L, W);
      var hr = computeHR(L, W);
      var rf = computeERF(L, W, L / 2, W / 2);

      var pt = getPointCoords();
      var rayResult = computeRays(L, W, pt.x, pt.y);
      var pointErf = rayResult.erf;

      // HR & Geometry Outputs
      outHR.textContent = hr.toFixed(2) + " m";
      outArea.textContent = area.toFixed(2) + " m²";
      outPerimeter.textContent = perimeter.toFixed(2) + " m";
      outAspect.textContent = aspect.toFixed(2) + " : 1";

      // Probe HUD Outputs
      outCoords.textContent = "x = " + pt.x.toFixed(2) + " m, y = " + pt.y.toFixed(2) + " m";
      outPointERF.textContent = pointErf.toFixed(2) + " m";

      var atCenter = isAtCenter();
      var badgeKey = atCenter ? "calc.probe.atCenter" : "calc.probe.custom";
      probePosBadge.setAttribute("data-i18n", badgeKey);
      var dict = (window.I18N && window.I18N[isZh() ? "zh-Hans" : "en"]) || {};
      if (dict[badgeKey]) {
        probePosBadge.textContent = dict[badgeKey];
      }

      // Comparison Outputs (RF vs HR)
      outCompareHR.textContent = hr.toFixed(2) + " m";
      outCompareRF.textContent = rf.toFixed(2) + " m";

      var maxComp = Math.max(hr, rf, 0.01);
      barHR.style.width = ((hr / maxComp) * 100).toFixed(1) + "%";
      barRF.style.width = ((rf / maxComp) * 100).toFixed(1) + "%";

      var diff = rf - hr;
      var pct = hr > 0 ? (diff / hr) * 100 : 0;
      var sign = diff >= 0 ? "+" : "−";
      var absDiff = Math.abs(diff).toFixed(2);
      var absPct = Math.abs(pct).toFixed(1);

      outDiffPill.textContent = "RF − HR = " + sign + absDiff + " m (" + sign + absPct + "%)";

      if (isZh()) {
        if (Math.abs(diff) < 0.005) {
          outCompareLive.textContent = "当前长宽比 " + aspect.toFixed(2) + " : 1：RF 与 HR 几乎相等。";
        } else if (diff > 0) {
          outCompareLive.textContent = "当前长宽比 " + aspect.toFixed(2) + " : 1：RF 比 HR 高 " + absDiff + " m（+" + absPct + "%）。";
        } else {
          outCompareLive.textContent = "当前长宽比 " + aspect.toFixed(2) + " : 1：RF 比 HR 低 " + absDiff + " m（−" + absPct + "%），高长宽比下 RF 小于 HR。";
        }
      } else {
        if (Math.abs(diff) < 0.005) {
          outCompareLive.textContent = "At aspect ratio " + aspect.toFixed(2) + " : 1, RF and HR are nearly equal.";
        } else if (diff > 0) {
          outCompareLive.textContent = "At aspect ratio " + aspect.toFixed(2) + " : 1, RF exceeds HR by " + absDiff + " m (+" + absPct + "%).";
        } else {
          outCompareLive.textContent = "At aspect ratio " + aspect.toFixed(2) + " : 1, RF is " + absDiff + " m below HR (−" + absPct + "%), which is expected for slender shapes.";
        }
      }

      // Heatmap Legend Values
      legendMin.textContent = (isZh() ? "最小：" : "Min: ") + "0.00 m";
      legendMid.textContent = (rf * 0.5).toFixed(2) + " m";
      legendMax.textContent = (isZh() ? "最大：" : "Max: ") + rf.toFixed(2) + " m (RF)";

      // Accessible live value description on canvas
      canvas.setAttribute(
        "aria-valuetext",
        "x " + pt.x.toFixed(2) + " m, y " + pt.y.toFixed(2) + " m, ERF " + pointErf.toFixed(2) + " m"
      );

      updateModeText();
      updatePresetHighlight();
      renderErrors();
      drawPlanView(L, W, pt, rayResult, rf);
    }

    /* ======================================================================
       5. High-DPI Canvas Renderer (Plan View + Rays / Heatmap + CAD Labels)
       ====================================================================== */
    function drawArrowHead(x, y, angle, size, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-size, -size * 0.44);
      ctx.lineTo(-size, size * 0.44);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawPlanView(L, W, pt, rayResult, rf) {
      var cssW = canvas.clientWidth;
      var cssH = canvas.clientHeight;
      if (cssW <= 0 || cssH <= 0) return;

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.round(cssW * dpr);
      var targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear background
      ctx.fillStyle = "#0B0D10";
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle engineering grid backdrop
      ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
      ctx.lineWidth = 1;
      var gridStep = 28;
      ctx.beginPath();
      for (var gx = gridStep; gx < cssW; gx += gridStep) {
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, cssH);
      }
      for (var gy = gridStep; gy < cssH; gy += gridStep) {
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(cssW, gy + 0.5);
      }
      ctx.stroke();

      // Compute margins for CAD dimension lines & direction labels
      var isNarrow = cssW < 420;
      var padLeft = isNarrow ? 54 : 74;
      var padRight = isNarrow ? 26 : 42;
      var padTop = isNarrow ? 30 : 38;
      var padBottom = isNarrow ? 52 : 62;

      var availW = Math.max(80, cssW - padLeft - padRight);
      var availH = Math.max(80, cssH - padTop - padBottom);

      var scale = Math.min(availW / L, availH / W);
      var drawW = L * scale;
      var drawH = W * scale;
      var scaledClamp = false;

      // Keep extreme aspect ratios (e.g. 200x1) visually usable while flagging it honestly
      var minVisualThickness = 26;
      if (drawH < minVisualThickness) {
        drawH = minVisualThickness;
        scaledClamp = true;
      }
      if (drawW < minVisualThickness) {
        drawW = minVisualThickness;
        scaledClamp = true;
      }

      var rectLeft = padLeft + (availW - drawW) / 2;
      var rectTop = padTop + (availH - drawH) / 2;
      var rectRight = rectLeft + drawW;
      var rectBottom = rectTop + drawH;

      state.rectBox = {
        left: rectLeft,
        top: rectTop,
        width: drawW,
        height: drawH,
        scaledClamp: scaledClamp
      };

      if (diagramScaleNote) {
        if (scaledClamp) {
          var dict = (window.I18N && window.I18N[isZh() ? "zh-Hans" : "en"]) || {};
          diagramScaleNote.textContent = dict["calc.diagram.scaledNote"] || "Display compressed (not to scale)";
          diagramScaleNote.hidden = false;
        } else {
          diagramScaleNote.hidden = true;
        }
      }

      // Coordinate mapping: (0,0) at bottom-left, x right, y up
      function toCanvasX(wx) {
        return rectLeft + (wx / L) * drawW;
      }
      function toCanvasY(wy) {
        return rectBottom - (wy / W) * drawH;
      }

      // Draw rectangle interior (either Heatmap or dark surface fill)
      if (state.heatmap) {
        var hm = getHeatmapBuffer(L, W, rf);
        ctx.save();
        ctx.beginPath();
        ctx.rect(rectLeft, rectTop, drawW, drawH);
        ctx.clip();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(hm.canvas, rectLeft, rectTop, drawW, drawH);
        ctx.restore();
      } else {
        ctx.fillStyle = "#14181F";
        ctx.fillRect(rectLeft, rectTop, drawW, drawH);
      }

      // Subtle dashed centerlines of the exposed surface
      var cx = toCanvasX(L / 2);
      var cy = toCanvasY(W / 2);
      ctx.save();
      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = state.heatmap ? "rgba(14, 16, 18, 0.28)" : "rgba(148, 158, 173, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, rectTop);
      ctx.lineTo(cx, rectBottom);
      ctx.moveTo(rectLeft, cy);
      ctx.lineTo(rectRight, cy);
      ctx.stroke();
      ctx.restore();

      // Draw 72 pale rays when Heatmap is OFF
      var px = toCanvasX(pt.x);
      var py = toCanvasY(pt.y);

      if (!state.heatmap) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(rectLeft, rectTop, drawW, drawH);
        ctx.clip();

        ctx.strokeStyle = "rgba(232, 163, 23, 0.25)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (var k = 0; k < rayResult.rays.length; k++) {
          var ray = rayResult.rays[k];
          ctx.moveTo(px, py);
          ctx.lineTo(toCanvasX(ray.x2), toCanvasY(ray.y2));
        }
        ctx.stroke();

        // Subtle highlight on every 45° ray (0°, 45°, 90°, ...) for visual readability
        ctx.strokeStyle = "rgba(232, 163, 23, 0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (var m = 0; m < rayResult.rays.length; m += 9) {
          var cardRay = rayResult.rays[m];
          ctx.moveTo(px, py);
          ctx.lineTo(toCanvasX(cardRay.x2), toCanvasY(cardRay.y2));
        }
        ctx.stroke();
        ctx.restore();
      }

      // Rectangle boundary outline (exposed face abutments)
      ctx.strokeStyle = state.heatmap ? "#F2F4F7" : "#9AA5B4";
      ctx.lineWidth = 2;
      ctx.strokeRect(rectLeft, rectTop, drawW, drawH);

      // Subtle center marker (+) so user always sees RF peak position when dragging away
      if (!isAtCenter()) {
        ctx.save();
        ctx.strokeStyle = state.heatmap ? "rgba(14, 16, 18, 0.8)" : "rgba(242, 244, 247, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx - 5, cy);
        ctx.lineTo(cx + 5, cy);
        ctx.moveTo(cx, cy - 5);
        ctx.lineTo(cx, cy + 5);
        ctx.stroke();

        ctx.font = "600 10px Consolas, monospace";
        ctx.fillStyle = state.heatmap ? "rgba(14, 16, 18, 0.85)" : "rgba(180, 188, 201, 0.78)";
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText("RF", cx + 7, cy - 3);
        ctx.restore();
      }

      // Draggable Probe Point Marker
      var outerR = state.dragging ? 13 : 10;
      ctx.save();
      // Soft halo
      ctx.beginPath();
      ctx.arc(px, py, outerR + 4, 0, Math.PI * 2);
      ctx.fillStyle = state.heatmap ? "rgba(14, 16, 18, 0.38)" : "rgba(232, 163, 23, 0.2)";
      ctx.fill();

      // Dark high-contrast ring
      ctx.beginPath();
      ctx.arc(px, py, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = "#0E1012";
      ctx.fill();

      // Gold probe body
      ctx.beginPath();
      ctx.arc(px, py, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = "#E8A317";
      ctx.fill();

      // Crisp inner highlight dot
      ctx.beginPath();
      ctx.arc(px, py, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = "#FFF7DF";
      ctx.fill();
      ctx.restore();

      // ====================================================================
      // CAD Dimension Lines & Direction Indicators (L along x, W along y)
      // ====================================================================
      var dimColor = "#949EAD";
      var textColor = "#D5DCE6";
      var fontSize = isNarrow ? 11 : 12;

      ctx.font = "600 " + fontSize + "px Consolas, 'Cascadia Mono', monospace";

      // 1. Bottom Dimension Line: Length L (horizontal, x direction)
      var dimY = rectBottom + 20;
      ctx.strokeStyle = dimColor;
      ctx.lineWidth = 1.2;

      // Extension ticks
      ctx.beginPath();
      ctx.moveTo(rectLeft, rectBottom + 5);
      ctx.lineTo(rectLeft, dimY + 6);
      ctx.moveTo(rectRight, rectBottom + 5);
      ctx.lineTo(rectRight, dimY + 6);
      ctx.moveTo(rectLeft + 5, dimY);
      ctx.lineTo(rectRight - 5, dimY);
      ctx.stroke();

      drawArrowHead(rectLeft, dimY, Math.PI, 6, dimColor);
      drawArrowHead(rectRight, dimY, 0, 6, dimColor);

      var labelL = (isZh() ? "L = " : "L = ") + formatDimensionLabel(L) + " m  (x →)";
      ctx.fillStyle = textColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(labelL, rectLeft + drawW / 2, dimY + 8);

      // 2. Left Dimension Line: Width W (vertical, y direction)
      var dimX = rectLeft - 20;
      ctx.strokeStyle = dimColor;
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.moveTo(rectLeft - 5, rectTop);
      ctx.lineTo(dimX - 6, rectTop);
      ctx.moveTo(rectLeft - 5, rectBottom);
      ctx.lineTo(dimX - 6, rectBottom);
      ctx.moveTo(dimX, rectTop + 5);
      ctx.lineTo(dimX, rectBottom - 5);
      ctx.stroke();

      drawArrowHead(dimX, rectTop, -Math.PI / 2, 6, dimColor);
      drawArrowHead(dimX, rectBottom, Math.PI / 2, 6, dimColor);

      var labelW = "W = " + formatDimensionLabel(W) + " m (y ↑)";
      ctx.save();
      ctx.translate(dimX - 14, rectTop + drawH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = textColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(labelW, 0, 0);
      ctx.restore();

      // 3. Top-right Plan View label + Origin (0,0) tick
      ctx.font = "600 10px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#7D8898";
      ctx.textAlign = "right";
      ctx.textBaseline = "top";
      ctx.fillText(isZh() ? "俯视图 · PLAN VIEW" : "PLAN VIEW", cssW - 14, 11);

      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText("(0, 0)", rectLeft + 4, rectBottom - 4);

      ctx.restore();
    }

    /* ======================================================================
       6. Input Synchronization & Validation Handlers
       ====================================================================== */
    function handleTextDimensionInput(axis, rawValue) {
      var res = validateRawInput(rawValue);
      if (!res.valid) {
        state.errors[axis] = res.code;
        renderErrors();
        return;
      }

      state.errors[axis] = null;
      if (axis === "L") {
        state.L = res.value;
        sliderL.value = String(Math.round(res.value));
      } else {
        state.W = res.value;
        sliderW.value = String(Math.round(res.value));
      }
      var clamped = clampRelative(state.u, state.v);
      state.u = clamped.u;
      state.v = clamped.v;
      renderAll();
    }

    inputL.addEventListener("input", function (ev) {
      handleTextDimensionInput("L", ev.target.value);
    });

    inputW.addEventListener("input", function (ev) {
      handleTextDimensionInput("W", ev.target.value);
    });

    // Support Up/Down arrow stepping inside text boxes for convenience
    function bindInputKeyStep(inputEl, axis) {
      inputEl.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowUp" && ev.key !== "ArrowDown") return;
        ev.preventDefault();
        var step = ev.shiftKey ? 5 : 1;
        var curr = axis === "L" ? state.L : state.W;
        var next = curr + (ev.key === "ArrowUp" ? step : -step);
        next = Math.max(MIN_DIM, Math.min(MAX_DIM, next));
        inputEl.value = formatDimensionLabel(next);
        handleTextDimensionInput(axis, inputEl.value);
      });
    }
    bindInputKeyStep(inputL, "L");
    bindInputKeyStep(inputW, "W");

    sliderL.addEventListener("input", function (ev) {
      var val = Number(ev.target.value);
      if (!isFinite(val)) return;
      state.errors.L = null;
      state.L = val;
      inputL.value = String(val);
      var clamped = clampRelative(state.u, state.v);
      state.u = clamped.u;
      state.v = clamped.v;
      renderAll();
    });

    sliderW.addEventListener("input", function (ev) {
      var val = Number(ev.target.value);
      if (!isFinite(val)) return;
      state.errors.W = null;
      state.W = val;
      inputW.value = String(val);
      var clamped = clampRelative(state.u, state.v);
      state.u = clamped.u;
      state.v = clamped.v;
      renderAll();
    });

    for (var pi = 0; pi < presetBtns.length; pi++) {
      presetBtns[pi].addEventListener("click", function (ev) {
        var btn = ev.currentTarget;
        var pl = Number(btn.getAttribute("data-preset-l"));
        var pw = Number(btn.getAttribute("data-preset-w"));
        state.L = pl;
        state.W = pw;
        state.errors.L = null;
        state.errors.W = null;
        inputL.value = String(pl);
        inputW.value = String(pw);
        sliderL.value = String(pl);
        sliderW.value = String(pw);
        state.u = 0.5;
        state.v = 0.5;
        renderAll();
      });
    }

    /* ======================================================================
       7. Pointer (Mouse + Touch) & Keyboard Dragging on Plan View
       ====================================================================== */
    function updatePointFromClientXY(clientX, clientY) {
      var bounds = canvas.getBoundingClientRect();
      var cx = clientX - bounds.left;
      var cy = clientY - bounds.top;
      var box = state.rectBox;

      var rawU = (cx - box.left) / box.width;
      var rawV = (box.top + box.height - cy) / box.height;
      var clamped = clampRelative(rawU, rawV);
      state.u = clamped.u;
      state.v = clamped.v;
      renderAll();
    }

    canvas.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      ev.preventDefault();
      state.dragging = true;
      state.activePointerId = ev.pointerId;
      canvas.classList.add("is-dragging");
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch (e) {
          // Ignore synthetic events without active pointer
        }
      }
      canvas.focus({ preventScroll: true });
      updatePointFromClientXY(ev.clientX, ev.clientY);
    });

    canvas.addEventListener("pointermove", function (ev) {
      if (!state.dragging) return;
      if (state.activePointerId !== null && ev.pointerId !== state.activePointerId) return;
      ev.preventDefault();
      updatePointFromClientXY(ev.clientX, ev.clientY);
    });

    function endDrag(ev) {
      if (!state.dragging) return;
      if (ev && state.activePointerId !== null && ev.pointerId !== state.activePointerId) return;
      state.dragging = false;
      state.activePointerId = null;
      canvas.classList.remove("is-dragging");
      renderAll();
    }

    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("lostpointercapture", function () {
      state.dragging = false;
      state.activePointerId = null;
      canvas.classList.remove("is-dragging");
      renderAll();
    });

    // Keyboard arrow controls (← ↑ → ↓, Shift = fine step, Home = center)
    canvas.addEventListener("keydown", function (ev) {
      var key = ev.key;
      if (
        key !== "ArrowLeft" &&
        key !== "ArrowRight" &&
        key !== "ArrowUp" &&
        key !== "ArrowDown" &&
        key !== "Home"
      ) {
        return;
      }
      ev.preventDefault();

      if (key === "Home") {
        state.u = 0.5;
        state.v = 0.5;
        renderAll();
        return;
      }

      var stepX = ev.shiftKey ? Math.max(0.1, state.L * 0.005) : Math.max(0.5, state.L * 0.025);
      var stepY = ev.shiftKey ? Math.max(0.1, state.W * 0.005) : Math.max(0.5, state.W * 0.025);
      var pt = getPointCoords();
      var nx = pt.x;
      var ny = pt.y;

      if (key === "ArrowLeft") nx -= stepX;
      if (key === "ArrowRight") nx += stepX;
      if (key === "ArrowUp") ny += stepY;
      if (key === "ArrowDown") ny -= stepY;

      var clamped = clampRelative(nx / state.L, ny / state.W);
      state.u = clamped.u;
      state.v = clamped.v;
      renderAll();
    });

    btnCenter.addEventListener("click", function () {
      state.u = 0.5;
      state.v = 0.5;
      renderAll();
    });

    heatmapToggle.addEventListener("click", function () {
      state.heatmap = !state.heatmap;
      renderAll();
    });

    // Re-render crisply on container resize
    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        renderAll();
      });
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", renderAll);
    }

    // Re-render dynamic text & canvas labels when main.js toggles <html lang="...">
    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(function () {
        renderAll();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    // Initial render (after main.js resolves initial lang on DOMContentLoaded)
    setTimeout(renderAll, 0);
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", initCalculator);
})();
