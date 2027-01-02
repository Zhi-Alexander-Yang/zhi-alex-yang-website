/**
 * True Dip / Apparent Dip & True Thickness Converter (Quick Tool)
 *
 * Pure vanilla JavaScript, zero external dependencies.
 * Registers bilingual (EN / zh-Hans) strings into window.I18N before main.js runs
 * and listens for language switches via MutationObserver on <html lang="...">.
 *
 * Public structural geology formulas only:
 *   Module 1 (Forward): tan(alpha) = tan(delta) * sin(beta)
 *   Module 1 (Reverse): tan(delta) = tan(alpha) / sin(beta)  [beta = 0 guarded; small beta warned]
 *   Module 2: True Thickness T = Intercept Length L * sin(gamma)
 *
 * Site-wide geological convention:
 *   Cross-section orebody dips LEFT (Hangingwall upper-left, Footwall lower-right).
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Register Bilingual Dictionary into window.I18N
     ======================================================================== */
  var CALC_I18N = {
    en: {
      "meta.title.calcTrueDip": "True Dip / Apparent Dip & True Thickness Converter | Zhi (Alex) Yang",
      "meta.desc.calcTrueDip": "Interactive structural geology quick-reference tool for mining and geotechnical engineers — convert between true dip and apparent dip, back-calculate true dip with small-angle sensitivity warnings, and compute true orebody thickness from drillhole intercepts.",

      "td.intro.kicker": "Quick Tool · Structural Geology Geometry",
      "td.intro.title": "True Dip / Apparent Dip & True Thickness Converter",
      "td.intro.lead": "Convert between true dip and apparent dip on oblique cross-sections, check small-angle error sensitivity when back-calculating true dip, and convert drillhole intercept length to true orebody thickness with live plan-view and cross-section schematics.",

      "td.disclaimer.aria": "Educational quick-reference disclaimer",
      "td.disclaimer.primary": "Educational & quick-reference schematic tool only — NOT for engineering design or geological resource modeling.",
      "td.disclaimer.detail": "Uses publicly available structural geology trigonometry only (zero site or company parameters). Verify critical dips, strikes, and orebody thicknesses against original drillhole survey and structural logging data.",

      "td.nav.aria": "Jump to calculator module",
      "td.nav.m1": "True Dip ↔ Apparent Dip",
      "td.nav.m2": "Drillhole True Thickness",
      "td.nav.m3": "Definitions & References",
      "td.btn.reset": "Reset Default Examples",

      "td.m1.kicker": "Module 01 · Planar Structural Geometry",
      "td.m1.title": "True Dip ↔ Apparent Dip",
      "td.m1.modeAria": "Dip calculation direction",
      "td.m1.modeFwd": "True Dip → Apparent Dip",
      "td.m1.modeRev": "Apparent Dip → True Dip",
      "td.m1.takeaway": "An oblique cross-section always flattens a dipping plane: apparent dip (α) never exceeds true dip (δ). When section angle β = 90° (perpendicular to strike), α = δ; when β = 0° (parallel to strike), α = 0°.",
      "td.m1.inputsHeader": "Angle Inputs",
      "td.m1.trueDipLabel": "True Dip (δ)",
      "td.m1.trueDipHint": "Maximum dip perpendicular to strike (0° – 90°)",
      "td.m1.trueDipSliderAria": "True Dip angle slider",
      "td.m1.appDipLabel": "Apparent Dip (α)",
      "td.m1.appDipHint": "Dip angle observed on oblique section (0° – 90°)",
      "td.m1.appDipSliderAria": "Apparent Dip angle slider",
      "td.m1.betaLabel": "Section-to-Strike Angle (β)",
      "td.m1.betaHint": "Angle between section line and strike (0° = along strike, 90° = perpendicular)",
      "td.m1.betaSliderAria": "Section-to-strike angle beta slider",
      "td.m1.resultsHeader": "Calculated Result",
      "td.m1.outAppLabel": "Apparent Dip (α)",
      "td.m1.outTrueLabel": "Back-Calculated True Dip (δ)",
      "td.m1.outDiffLabel": "Dip Flattening (δ − α)",
      "td.m1.planTitle": "Plan View · Looking Down",
      "td.m1.planAria": "Schematic plan view looking down showing strike line, true dip direction pointing left, true-dip section A-A prime, oblique section B-B prime, and strike-to-section angle beta",
      "td.m1.secTitle": "Cross-Section · Looking Along Strike",
      "td.m1.secAria": "Schematic cross-section looking along strike showing left-dipping orebody with upper-left hangingwall and lower-right footwall, comparing true dip delta and shallower apparent dip alpha",

      "td.diag.notToScale": "Schematic — Not to Scale",

      "td.m2.kicker": "Module 02 · Drillhole Intercept Geometry",
      "td.m2.title": "True Thickness from Drillhole Intercept",
      "td.m2.takeaway": "An oblique drillhole always exaggerates orebody thickness: true thickness (T) equals downhole intercept length (L) multiplied by sin(γ), where γ is the acute angle between the drillhole axis and the orebody plane.",
      "td.m2.inputsHeader": "Intercept Inputs",
      "td.m2.lenLabel": "Drillhole Intercept Length (L)",
      "td.m2.lenHint": "Downhole mineralized length along core axis (m)",
      "td.m2.lenSliderAria": "Drillhole intercept length slider",
      "td.m2.gammaLabel": "Drillhole-to-Orebody Angle (γ)",
      "td.m2.gammaHint": "Angle between drillhole axis and orebody plane (0° – 90°)",
      "td.m2.gammaSliderAria": "Intersection angle gamma slider",
      "td.m2.resultsHeader": "True Thickness Readout",
      "td.m2.outTrueLabel": "True Thickness (T)",
      "td.m2.outRatioLabel": "Apparent Ratio (L / T)",
      "td.m2.outRatioSub": "Exaggeration factor",
      "td.m2.eqSym": "True Thickness T = Intercept Length L × sin(γ)",
      "td.m2.coreNote": "Core-logging check: when contacts are planar and parallel to the orebody walls, γ equals the acute core-to-contact angle (α-angle) measured between the core axis and the vein contact.",
      "td.m2.diagTitle": "Cross-Section · Perpendicular to Strike",
      "td.m2.diagAria": "Schematic cross-section perpendicular to strike showing left-dipping orebody with upper-left hangingwall and lower-right footwall, oblique drillhole intercept length L intersecting at angle gamma, and perpendicular true thickness T",

      "td.conv.kicker": "Formulas & Angle Conventions",
      "td.conv.title": "Definitions, Boundary Cases & References",
      "td.conv.d1Term": "True Dip (δ) & Strike",
      "td.conv.d1Desc": "Strike is the horizontal line formed by the intersection of a geological plane with a horizontal surface. True dip (δ) is the steepest inclination downwards from horizontal, always measured in a vertical plane perpendicular to strike (0° = horizontal, 90° = vertical).",
      "td.conv.d2Term": "Apparent Dip (α) & Angle β",
      "td.conv.d2Desc": "Apparent dip (α) is the inclination angle seen on any vertical section not perpendicular to strike. Angle β is the acute horizontal angle between the section direction and strike: at β = 90°, sin(90°) = 1 so α = δ; at β = 0°, sin(0°) = 0 so α = 0°.",
      "td.conv.d3Term": "True Thickness (T) & Angle γ",
      "td.conv.d3Desc": "True thickness (T) is the shortest perpendicular distance between hangingwall and footwall contacts. Angle γ is the acute angle between the drillhole axis and the orebody plane (assuming planar, parallel contacts across the intercept).",
      "td.refs.title": "Public Structural Geology References",

      "td.related.kicker": "More Tools & References",
      "td.related.ucTitle": "Mining Unit Converter",
      "td.related.ucDesc": "Quick Tool · Grade, length, mass, MPa/psi, density & contained metal",
      "td.related.elosTitle": "ELOS & Dilution Calculator",
      "td.related.elosDesc": "Episode 3 · Hangingwall overbreak, orebody width & grade dilution",
      "td.related.hubTitle": "All Geotechnical Calculators",
      "td.related.hubDesc": "HR / ERF, Stability Number N′, ELOS, Q / RMR & Backfill",
      "td.related.glossaryTitle": "Bilingual Mining & Geotech Glossary",
      "td.related.glossaryDesc": "Search plain English & Simplified Chinese mining definitions"
    },
    "zh-Hans": {
      "meta.title.calcTrueDip": "真倾角 / 视倾角与真厚度换算 | 杨志 Zhi (Alex) Yang",
      "meta.desc.calcTrueDip": "构造地质与矿山勘探常用速查工具：真倾角与视倾角正反换算（含小 β 角误差敏感性警示）、钻孔见矿长度换算矿体真厚度，并配动态平面图与剖面示意图。",

      "td.intro.kicker": "快速工具 · 构造地质几何换算",
      "td.intro.title": "真倾角 / 视倾角与真厚度换算",
      "td.intro.lead": "实时换算斜交剖面上的真倾角与视倾角，反算真倾角时自动预警小夹角 β 带来的角度误差放大效应，并支持由钻孔见矿长度速算矿体真厚度，附带动态平面图与剖面示意图。",

      "td.disclaimer.aria": "教学与速查免责声明",
      "td.disclaimer.primary": "仅作教学与速查示意，非工程设计或地质资源建模依据。",
      "td.disclaimer.detail": "本页仅采用公开通用构造地质三角公式，不涉及任何公司或矿山特定参数；关键倾角、走向与矿体厚度数值请务必以原始钻孔测斜与地质编录数据复核。",

      "td.nav.aria": "跳转到计算模块",
      "td.nav.m1": "真倾角 ↔ 视倾角",
      "td.nav.m2": "钻孔真厚度",
      "td.nav.m3": "角度约定与参考文献",
      "td.btn.reset": "恢复默认算例",

      "td.m1.kicker": "模块 01 · 平面构造几何",
      "td.m1.title": "真倾角 ↔ 视倾角换算",
      "td.m1.modeAria": "倾角换算方向",
      "td.m1.modeFwd": "真倾角 → 视倾角",
      "td.m1.modeRev": "视倾角 → 反算真倾角",
      "td.m1.takeaway": "斜交剖面必然使倾斜平面显得更缓：视倾角（α）始终不大于真倾角（δ）。当剖面垂直走向（β = 90°）时，视倾角等于真倾角；当剖面平行走向（β = 0°）时，视倾角为 0°。",
      "td.m1.inputsHeader": "角度参数输入",
      "td.m1.trueDipLabel": "真倾角（δ）",
      "td.m1.trueDipHint": "垂直走向剖面上的最大倾角（0° – 90°）",
      "td.m1.trueDipSliderAria": "真倾角滑杆",
      "td.m1.appDipLabel": "视倾角（α）",
      "td.m1.appDipHint": "斜交剖面上观察到的倾斜角度（0° – 90°）",
      "td.m1.appDipSliderAria": "视倾角滑杆",
      "td.m1.betaLabel": "剖面方向与走向夹角（β）",
      "td.m1.betaHint": "0° = 沿走向平行；90° = 垂直走向（主剖面）",
      "td.m1.betaSliderAria": "剖面与走向夹角滑杆",
      "td.m1.resultsHeader": "实时计算结果",
      "td.m1.outAppLabel": "视倾角（α）",
      "td.m1.outTrueLabel": "反算真倾角（δ）",
      "td.m1.outDiffLabel": "倾角变缓差值（δ − α）",
      "td.m1.planTitle": "平面图 · 俯视视角",
      "td.m1.planAria": "俯视平面示意图：展示走向线、向左的真倾斜方向、垂直走向主剖面 A-A′、斜交剖面 B-B′ 及夹角 β",
      "td.m1.secTitle": "剖面图 · 沿走向视向",
      "td.m1.secAria": "沿走向剖面示意图：展示向左倾斜的矿体（上盘位于左上、下盘位于右下），对比真倾角 δ 与更缓的视倾角 α",

      "td.diag.notToScale": "示意图 — 非按比例",

      "td.m2.kicker": "模块 02 · 钻孔见矿几何",
      "td.m2.title": "钻孔见矿长度 → 矿体真厚度",
      "td.m2.takeaway": "斜穿矿体的钻孔总会拉长见矿厚度：真厚度（T）等于见矿长度（L）乘以 sin(γ)，其中 γ 为钻孔轴线与矿体平面的锐夹角。",
      "td.m2.inputsHeader": "见矿参数输入",
      "td.m2.lenLabel": "见矿长度（L）",
      "td.m2.lenHint": "沿钻孔岩芯轴线测得的矿化段长度（m）",
      "td.m2.lenSliderAria": "见矿长度滑杆",
      "td.m2.gammaLabel": "钻孔与矿体平面夹角（γ）",
      "td.m2.gammaHint": "钻孔轴线与矿体界面的夹角（0° – 90°）",
      "td.m2.gammaSliderAria": "钻孔与矿体夹角滑杆",
      "td.m2.resultsHeader": "真厚度计算结果",
      "td.m2.outTrueLabel": "矿体真厚度（T）",
      "td.m2.outRatioLabel": "视厚度放大倍数（L / T）",
      "td.m2.outRatioSub": "见矿长度相对真厚度倍数",
      "td.m2.eqSym": "真厚度 T = 见矿长度 L × sin(γ)",
      "td.m2.coreNote": "岩芯编录提示：当矿体上下盘界线平直且平行时，γ 即等同于岩芯轴线与矿脉接触面之间的锐夹角（α 角）。",
      "td.m2.diagTitle": "剖面图 · 垂直走向视角",
      "td.m2.diagAria": "垂直走向剖面示意图：展示向左倾斜的矿体（上盘左上、下盘右下）、以夹角 γ 斜穿矿体的钻孔见矿长度 L 与垂直于矿体界线的真厚度 T",

      "td.conv.kicker": "公式与角度约定",
      "td.conv.title": "术语定义、边界条件与参考文献",
      "td.conv.d1Term": "真倾角（δ）与走向（Strike）",
      "td.conv.d1Desc": "走向为倾斜地质界面与水平面的交线方向。真倾角（δ）是在垂直于走向的铅直剖面内、自水平面向下量测的最大倾斜角（0° 为水平，90° 为直立）。",
      "td.conv.d2Term": "视倾角（α）与夹角 β",
      "td.conv.d2Desc": "视倾角（α）是在任意斜交铅直剖面内看到的矿体倾角。β 为剖面方向与走向线之间的水平锐夹角：β = 90° 时 sin(90°) = 1，视倾角等于真倾角；β = 0° 时 sin(0°) = 0，沿走向视倾角为 0°。",
      "td.conv.d3Term": "真厚度（T）与夹角 γ",
      "td.conv.d3Desc": "真厚度（T）为矿体上盘界面与下盘界面之间的最短垂直距离。γ 为钻孔轴线与矿体平面之间的锐夹角（假设见矿段内矿体界面平直且近似平行）。",
      "td.refs.title": "公开构造地质学参考教材",

      "td.related.kicker": "更多工具与学习资源",
      "td.related.ucTitle": "矿业单位换算",
      "td.related.ucDesc": "快速工具 · 品位、长度、质量、MPa/psi、容重与金属量速算",
      "td.related.elosTitle": "ELOS 与贫化率计算器",
      "td.related.elosDesc": "第 03 集 · 上盘超挖厚度、矿体宽度与出矿品位贫化",
      "td.related.hubTitle": "全部矿山与岩土互动计算器",
      "td.related.hubDesc": "HR / ERF、稳定数 N′、ELOS、Q / RMR 与充填计算器",
      "td.related.glossaryTitle": "矿山与岩土双语术语表",
      "td.related.glossaryDesc": "实时检索中英文矿业与岩土工程常用术语定义"
    }
  };

  if (window.I18N) {
    if (!window.I18N.en["nav.calculators"]) {
      window.I18N.en["nav.calculators"] = "Calculators";
    }
    if (window.I18N["zh-Hans"] && !window.I18N["zh-Hans"]["nav.calculators"]) {
      window.I18N["zh-Hans"]["nav.calculators"] = "计算器";
    }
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
     2. Math, Validation & SVG Utilities
     ======================================================================== */
  var DEG2RAD = Math.PI / 180;
  var RAD2DEG = 180 / Math.PI;
  var SVG_NS = "http://www.w3.org/2000/svg";

  var DEFAULTS = {
    mode: "forward",
    trueDip: 60,
    appDip: 40.9,
    beta: 30,
    intercept: 10,
    gamma: 60
  };

  var LIMITS = {
    trueDip: { min: 0, max: 90, sliderMin: 0, sliderMax: 90 },
    appDip: { min: 0, max: 90, sliderMin: 0, sliderMax: 90 },
    beta: { min: 0, max: 90, sliderMin: 0, sliderMax: 90 },
    intercept: { min: 0.01, max: 10000, sliderMin: 1, sliderMax: 100 },
    gamma: { min: 0, max: 90, sliderMin: 0, sliderMax: 90 }
  };

  function isZh() {
    return document.documentElement.getAttribute("lang") === "zh-Hans";
  }

  function svgEl(tag, attrs, text) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    if (text !== undefined && text !== null) {
      el.textContent = String(text);
    }
    return el;
  }

  function fmt(val, dec) {
    if (!isFinite(val)) return "—";
    return Number(val.toFixed(dec)).toFixed(dec);
  }

  function fmtTrim(val, maxDec) {
    if (!isFinite(val)) return "—";
    return Number(val.toFixed(maxDec)).toFixed(maxDec).replace(/\.?0+$/, "");
  }

  function clampSlider(val, lim) {
    return Math.max(lim.sliderMin, Math.min(lim.sliderMax, val));
  }

  function validateAngleOrPos(raw, lim, isAngle) {
    var str = String(raw == null ? "" : raw).trim();
    if (str === "") {
      return { valid: false, code: "empty" };
    }
    var val = Number(str);
    if (!isFinite(val) || isNaN(val)) {
      return { valid: false, code: "nan" };
    }
    if (val < lim.min || val > lim.max) {
      return { valid: false, code: isAngle ? "angleRange" : "lenRange", min: lim.min, max: lim.max };
    }
    return { valid: true, value: val };
  }

  function getErrMsg(err) {
    var zh = isZh();
    if (!err) return "";
    if (err.code === "empty") {
      return zh ? "请输入有效数值。" : "Please enter a value.";
    }
    if (err.code === "angleRange") {
      return zh
        ? "角度必须在 0° 至 90° 之间。"
        : "Angle must be between 0° and 90°.";
    }
    if (err.code === "lenRange") {
      return zh
        ? "见矿长度需在 " + err.min + " m 至 " + err.max + " m 之间。"
        : "Intercept length must be between " + err.min + " m and " + err.max + " m.";
    }
    return zh ? "请输入有效数字。" : "Enter a valid number.";
  }

  /**
   * Compute Module 1 (True Dip <-> Apparent Dip) with full edge-case handling
   */
  function computeDip(state) {
    var beta = state.beta;
    var sinB = Math.sin(beta * DEG2RAD);

    if (state.mode === "forward") {
      var delta = state.trueDip;
      var alpha;
      var tanD = delta >= 90 ? Infinity : Math.tan(delta * DEG2RAD);
      var special = null;

      if (beta === 0) {
        alpha = 0;
        special = delta >= 90 ? "verticalAlongStrike" : "alongStrike";
      } else if (delta === 0) {
        alpha = 0;
        special = "horizontal";
      } else if (delta >= 90) {
        alpha = 90;
        special = "vertical";
      } else if (beta >= 90) {
        alpha = delta;
        special = "perpendicular";
      } else {
        alpha = Math.atan(tanD * sinB) * RAD2DEG;
      }

      return {
        valid: true,
        trueDip: delta,
        appDip: alpha,
        beta: beta,
        sinB: sinB,
        tanProd: isFinite(tanD) ? tanD * sinB : Infinity,
        diff: Math.max(0, delta - alpha),
        divZero: false,
        smallBeta: false,
        sensitivityDeg: null,
        special: special
      };
    }

    // Reverse mode: Apparent Dip -> True Dip
    var app = state.appDip;
    if (beta <= 0) {
      return {
        valid: false,
        trueDip: null,
        appDip: app,
        beta: 0,
        sinB: 0,
        tanQuot: null,
        diff: null,
        divZero: true,
        smallBeta: false,
        sensitivityDeg: null,
        special: "divZero"
      };
    }

    var trueCalc;
    var tanA = app >= 90 ? Infinity : Math.tan(app * DEG2RAD);
    var revSpecial = null;

    if (app === 0) {
      trueCalc = 0;
      revSpecial = "horizontal";
    } else if (app >= 90) {
      trueCalc = 90;
      revSpecial = "vertical";
    } else if (beta >= 90) {
      trueCalc = app;
      revSpecial = "perpendicular";
    } else {
      trueCalc = Math.atan(tanA / sinB) * RAD2DEG;
    }

    // Sensitivity check for small beta (0 < beta <= 15 deg)
    var smallBeta = beta > 0 && beta <= 15;
    var sensitivityDeg = null;
    if (smallBeta && app > 0 && app < 90) {
      var step = beta > 1.5 ? 1 : Math.max(0.2, beta * 0.4);
      var bLow = Math.max(0.1, beta - step);
      var bHigh = Math.min(90, beta + step);
      var dLow = Math.atan(tanA / Math.sin(bLow * DEG2RAD)) * RAD2DEG;
      var dHigh = Math.atan(tanA / Math.sin(bHigh * DEG2RAD)) * RAD2DEG;
      sensitivityDeg = {
        step: step,
        swing: Math.abs(dLow - dHigh) / 2,
        dLow: dLow,
        dHigh: dHigh
      };
    }

    return {
      valid: true,
      trueDip: trueCalc,
      appDip: app,
      beta: beta,
      sinB: sinB,
      tanQuot: isFinite(tanA) ? tanA / sinB : Infinity,
      diff: Math.max(0, trueCalc - app),
      divZero: false,
      smallBeta: smallBeta,
      sensitivityDeg: sensitivityDeg,
      special: revSpecial
    };
  }

  /**
   * Compute Module 2 (True Thickness = L * sin(gamma))
   */
  function computeThickness(state) {
    var L = state.intercept;
    var gamma = state.gamma;
    var sinG = Math.sin(gamma * DEG2RAD);
    var T = L * sinG;
    var ratio = sinG > 1e-9 ? 1 / sinG : Infinity;
    return {
      L: L,
      gamma: gamma,
      sinG: sinG,
      T: T,
      ratio: ratio,
      isZero: gamma === 0,
      isLowAngle: gamma > 0 && gamma <= 15,
      isPerp: gamma >= 90
    };
  }

  /* ========================================================================
     3. SVG Diagram Renderers
     ======================================================================== */

  /**
   * Module 1 SVG A: Plan View (Looking Down)
   * Strike runs N-S (vertical). True dip points LEFT (West), matching Cross-Section.
   * Section A-A' runs E-W (horizontal, beta = 90 deg).
   * Oblique Section B-B' rotates counter-clockwise from North strike by angle beta.
   */
  function renderPlanViewSvg(svg, res) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var zh = isZh();
    var W = 680;
    var H = 310;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    // Canvas
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header Bar
    svg.appendChild(svgEl("text", {
      x: 18, y: 22, fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700, "letter-spacing": "0.5"
    }, zh ? "平面图 · 俯视视角（LOOKING DOWN）" : "PLAN VIEW · LOOKING DOWN"));

    svg.appendChild(svgEl("text", {
      x: W - 18, y: 22, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 600
    }, zh ? "示意图 — 非按比例" : "SCHEMATIC — NOT TO SCALE"));

    svg.appendChild(svgEl("line", { x1: 18, y1: 31, x2: W - 18, y2: 31, stroke: "#1F2631", "stroke-width": 1 }));

    var cx = 340;
    var cy = 158;

    // Subtle Hangingwall (LEFT / down-dip) and Footwall (RIGHT / up-dip) tint bands
    svg.appendChild(svgEl("rect", {
      x: 18, y: 40, width: cx - 18, height: 214,
      fill: "rgba(91, 164, 207, 0.04)"
    }));
    svg.appendChild(svgEl("rect", {
      x: cx, y: 40, width: W - 18 - cx, height: 214,
      fill: "rgba(232, 163, 23, 0.03)"
    }));

    // Compass rose (top-left)
    var compX = 52;
    var compY = 74;
    svg.appendChild(svgEl("circle", { cx: compX, cy: compY, r: 22, fill: "#111418", stroke: "#2B3342", "stroke-width": 1.1 }));
    svg.appendChild(svgEl("line", { x1: compX, y1: compY + 13, x2: compX, y2: compY - 13, stroke: "#CBD5E1", "stroke-width": 1.5 }));
    svg.appendChild(svgEl("polygon", { points: compX + "," + (compY - 16) + " " + (compX - 4) + "," + (compY - 8) + " " + (compX + 4) + "," + (compY - 8), fill: "#E8A317" }));
    svg.appendChild(svgEl("line", { x1: compX - 13, y1: compY, x2: compX + 13, y2: compY, stroke: "#616D80", "stroke-width": 1.1 }));
    svg.appendChild(svgEl("text", {
      x: compX, y: compY - 26, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "北 N" : "N"));

    // Side labels (Hangingwall down-dip left / Footwall up-dip right)
    svg.appendChild(svgEl("rect", {
      x: 22, y: 112, width: zh ? 124 : 138, height: 34, rx: 3,
      fill: "#14171C", stroke: "#2B3342", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: 30, y: 127, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "上盘侧（下倾）" : "HANGINGWALL SIDE"));
    svg.appendChild(svgEl("text", {
      x: 30, y: 140, fill: "#949EAD",
      "font-family": "Segoe UI, sans-serif", "font-size": 9.8
    }, zh ? "矿体向左侧倾斜" : "Down-dip (Left)"));

    svg.appendChild(svgEl("rect", {
      x: zh ? 534 : 522, y: 112, width: zh ? 124 : 136, height: 34, rx: 3,
      fill: "#14171C", stroke: "#2B3342", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: zh ? 542 : 530, y: 127, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "下盘侧（上仰）" : "FOOTWALL SIDE"));
    svg.appendChild(svgEl("text", {
      x: zh ? 542 : 530, y: 140, fill: "#949EAD",
      "font-family": "Segoe UI, sans-serif", "font-size": 9.8
    }, zh ? "上仰侧" : "Up-dip (Right)"));

    // Strike Line (vertical through center)
    svg.appendChild(svgEl("line", {
      x1: cx, y1: 54, x2: cx, y2: 248,
      stroke: "#E2E8F0", "stroke-width": 2.2
    }));
    // Strike label at top
    svg.appendChild(svgEl("text", {
      x: cx + 8, y: 54, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.8, "font-weight": 700
    }, zh ? "走向线（STRIKE）" : "STRIKE LINE"));

    // True Dip Section A–A' (horizontal, perpendicular to strike, beta = 90°)
    var ax1 = 186;
    var ax2 = 494;
    svg.appendChild(svgEl("line", {
      x1: ax1, y1: cy, x2: ax2, y2: cy,
      stroke: "#E8A317", "stroke-width": 2, "stroke-dasharray": "7 4"
    }));

    // Standard geology dip-direction tick pointing LEFT along A-A'
    svg.appendChild(svgEl("line", {
      x1: cx, y1: cy, x2: cx - 32, y2: cy,
      stroke: "#E8A317", "stroke-width": 2.6
    }));
    svg.appendChild(svgEl("polygon", {
      points: (cx - 38) + "," + cy + " " + (cx - 28) + "," + (cy - 5) + " " + (cx - 28) + "," + (cy + 5),
      fill: "#E8A317"
    }));

    // Right-angle box marking 90° between Strike and A-A' (lower-right quadrant)
    svg.appendChild(svgEl("polyline", {
      points: (cx + 12) + "," + cy + " " + (cx + 12) + "," + (cy + 12) + " " + cx + "," + (cy + 12),
      fill: "none", stroke: "#E8A317", "stroke-width": 1.1, opacity: "0.75"
    }));

    // A and A' endpoint markers with upward viewing-direction arrows ("Looking North along strike")
    svg.appendChild(svgEl("circle", { cx: ax1, cy: cy, r: 10, fill: "#14171C", stroke: "#E8A317", "stroke-width": 1.5 }));
    svg.appendChild(svgEl("text", {
      x: ax1, y: cy + 3.8, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, "A"));
    // View-direction arrow on A
    svg.appendChild(svgEl("line", { x1: ax1, y1: cy - 11, x2: ax1, y2: cy - 23, stroke: "#E8A317", "stroke-width": 1.4 }));
    svg.appendChild(svgEl("polygon", { points: ax1 + "," + (cy - 26) + " " + (ax1 - 3.5) + "," + (cy - 19) + " " + (ax1 + 3.5) + "," + (cy - 19), fill: "#E8A317" }));

    svg.appendChild(svgEl("circle", { cx: ax2, cy: cy, r: 10, fill: "#14171C", stroke: "#E8A317", "stroke-width": 1.5 }));
    svg.appendChild(svgEl("text", {
      x: ax2, y: cy + 3.8, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, "A′"));
    // View-direction arrow on A'
    svg.appendChild(svgEl("line", { x1: ax2, y1: cy - 11, x2: ax2, y2: cy - 23, stroke: "#E8A317", "stroke-width": 1.4 }));
    svg.appendChild(svgEl("polygon", { points: ax2 + "," + (cy - 26) + " " + (ax2 - 3.5) + "," + (cy - 19) + " " + (ax2 + 3.5) + "," + (cy - 19), fill: "#E8A317" }));

    // A-A' section caption in dedicated open right-side lane (zero line crossing)
    svg.appendChild(svgEl("text", {
      x: 522, y: 176, fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10, "font-weight": 700
    }, zh ? "主剖面 A–A′" : "SECTION A–A′"));
    svg.appendChild(svgEl("text", {
      x: 522, y: 191, fill: "#B4BCC9",
      "font-family": "Segoe UI, sans-serif", "font-size": 9.8
    }, zh ? "垂直走向（β = 90°）" : "True-dip (β = 90°)"));
    svg.appendChild(svgEl("text", {
      x: 522, y: 205, fill: "#949EAD",
      "font-family": "Segoe UI, sans-serif", "font-size": 9.5
    }, zh ? "箭头方向：向北沿走向看" : "Arrows: look N along strike"));

    // Oblique Section Line B–B' at angle beta from Strike (upper-left to lower-right)
    var betaRad = res.beta * DEG2RAD;
    var bLen = 94;
    var dx = -Math.sin(betaRad);
    var dy = -Math.cos(betaRad);
    var bx1 = cx + dx * bLen;
    var by1 = cy + dy * bLen;
    var bx2 = cx - dx * bLen;
    var by2 = cy - dy * bLen;

    // Angle beta sector + arc in upper-left quadrant between North strike and B ray
    if (res.beta > 0.5) {
      var arcR = 52;
      var sx = cx;
      var sy = cy - arcR;
      var ex = cx + dx * arcR;
      var ey = cy + dy * arcR;
      // Sector fill
      var sectorPath = "M " + cx + "," + cy +
        " L " + sx.toFixed(1) + "," + sy.toFixed(1) +
        " A " + arcR + "," + arcR + " 0 0 0 " + ex.toFixed(1) + "," + ey.toFixed(1) + " Z";
      svg.appendChild(svgEl("path", {
        d: sectorPath,
        fill: "rgba(91, 164, 207, 0.22)",
        stroke: "none"
      }));
      // Arc stroke
      var arcPath = "M " + sx.toFixed(1) + "," + sy.toFixed(1) +
        " A " + arcR + "," + arcR + " 0 0 0 " + ex.toFixed(1) + "," + ey.toFixed(1);
      svg.appendChild(svgEl("path", {
        d: arcPath,
        fill: "none",
        stroke: "#93D0F5",
        "stroke-width": 2
      }));

      // Dedicated collision-proof callout pill for angle beta in upper-left open lane
      var midRad = (res.beta / 2) * DEG2RAD;
      var arcMidX = cx - Math.sin(midRad) * arcR;
      var arcMidY = cy - Math.cos(midRad) * arcR;
      var pillX = 148;
      var pillY = 48;
      var pillW = 86;
      var pillH = 24;
      svg.appendChild(svgEl("polyline", {
        points: (pillX + pillW) + "," + (pillY + 12) + " " + (pillX + pillW + 16) + "," + (pillY + 12) + " " + arcMidX.toFixed(1) + "," + arcMidY.toFixed(1),
        fill: "none", stroke: "#93D0F5", "stroke-width": 1.2, "stroke-dasharray": "3 2"
      }));
      svg.appendChild(svgEl("circle", { cx: arcMidX.toFixed(1), cy: arcMidY.toFixed(1), r: 2.8, fill: "#93D0F5" }));
      svg.appendChild(svgEl("rect", {
        x: pillX, y: pillY, width: pillW, height: pillH, rx: 3,
        fill: "#14171C", stroke: "#5BA4CF", "stroke-width": 1.2
      }));
      svg.appendChild(svgEl("text", {
        x: pillX + pillW / 2, y: pillY + 15.8, "text-anchor": "middle", fill: "#93D0F5",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
      }, "β = " + fmtTrim(res.beta, 1) + "°"));
    } else {
      svg.appendChild(svgEl("rect", {
        x: 138, y: 48, width: zh ? 122 : 132, height: 24, rx: 3,
        fill: "#14171C", stroke: "#E05A5A", "stroke-width": 1.2
      }));
      svg.appendChild(svgEl("text", {
        x: 138 + (zh ? 61 : 66), y: 63.8, "text-anchor": "middle", fill: "#FCA5A5",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
      }, zh ? "β = 0°（沿走向）" : "β = 0° (Along strike)"));
    }

    // Draw oblique section line B–B'
    svg.appendChild(svgEl("line", {
      x1: bx1.toFixed(1), y1: by1.toFixed(1),
      x2: bx2.toFixed(1), y2: by2.toFixed(1),
      stroke: "#5BA4CF", "stroke-width": 2.6
    }));

    // Endpoint circles B and B'
    svg.appendChild(svgEl("circle", { cx: bx1.toFixed(1), cy: by1.toFixed(1), r: 10, fill: "#14171C", stroke: "#5BA4CF", "stroke-width": 1.6 }));
    svg.appendChild(svgEl("text", {
      x: bx1.toFixed(1), y: (by1 + 3.8).toFixed(1), "text-anchor": "middle", fill: "#93D0F5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, "B"));

    svg.appendChild(svgEl("circle", { cx: bx2.toFixed(1), cy: by2.toFixed(1), r: 10, fill: "#14171C", stroke: "#5BA4CF", "stroke-width": 1.6 }));
    svg.appendChild(svgEl("text", {
      x: bx2.toFixed(1), y: (by2 + 3.8).toFixed(1), "text-anchor": "middle", fill: "#93D0F5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, "B′"));

    // Center intersection point
    svg.appendChild(svgEl("circle", { cx: cx, cy: cy, r: 4, fill: "#F2F4F7", stroke: "#0B0D10", "stroke-width": 1.5 }));

    // Bottom Compact Legend Bar
    svg.appendChild(svgEl("rect", {
      x: 18, y: 262, width: W - 36, height: 34, rx: 4,
      fill: "#111418", stroke: "#252B35", "stroke-width": 1
    }));

    var legendItems = zh
      ? [
          { type: "line", stroke: "#E2E8F0", label: "走向线（Strike）" },
          { type: "dash", stroke: "#E8A317", label: "真倾角剖面 A–A′（向北看）" },
          { type: "line", stroke: "#5BA4CF", label: "斜交剖面 B–B′（夹角 β）" }
        ]
      : [
          { type: "line", stroke: "#E2E8F0", label: "Strike Line" },
          { type: "dash", stroke: "#E8A317", label: "True-Dip Section A–A′ (Look N)" },
          { type: "line", stroke: "#5BA4CF", label: "Oblique Section B–B′ (Angle β)" }
        ];

    var xPos = [32, 212, 466];
    for (var i = 0; i < legendItems.length; i++) {
      var item = legendItems[i];
      var lx2 = xPos[i];
      var ly2 = 279;
      svg.appendChild(svgEl("line", {
        x1: lx2, y1: ly2, x2: lx2 + 18, y2: ly2,
        stroke: item.stroke, "stroke-width": 2.3,
        "stroke-dasharray": item.type === "dash" ? "5 3" : ""
      }));
      svg.appendChild(svgEl("text", {
        x: lx2 + 24, y: ly2 + 4, fill: "#D5DCE6",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.2
      }, item.label));
    }
  }

  /**
   * Module 1 SVG B: Cross-Section View (True Dip vs. Apparent Dip)
   * Site-wide convention: Orebody dips LEFT (upper-right -> lower-left),
   * Hangingwall upper-left, Footwall lower-right.
   */
  function renderCrossSectionSvg(svg, res) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var zh = isZh();
    var W = 680;
    var H = 350;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    // Defs with rock-domain clipPath
    var defs = svgEl("defs");
    var clip = svgEl("clipPath", { id: "td-rock-clip" });
    clip.appendChild(svgEl("rect", { x: 112, y: 74, width: 456, height: 214 }));
    defs.appendChild(clip);
    svg.appendChild(defs);

    // Canvas
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header Bar
    svg.appendChild(svgEl("text", {
      x: 18, y: 22, fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700, "letter-spacing": "0.5"
    }, zh ? "剖面图 · 沿走向视向（真倾角 δ vs. 视倾角 α）" : "CROSS-SECTION · LOOKING ALONG STRIKE (δ VS. α)"));

    svg.appendChild(svgEl("text", {
      x: W - 18, y: 22, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 600
    }, zh ? "示意图 — 非按比例" : "SCHEMATIC — NOT TO SCALE"));

    svg.appendChild(svgEl("line", { x1: 18, y1: 31, x2: W - 18, y2: 31, stroke: "#1F2631", "stroke-width": 1 }));

    // Subtle host-rock strata texture ticks
    var strataY = [108, 146, 184, 222, 260];
    for (var si = 0; si < strataY.length; si++) {
      svg.appendChild(svgEl("line", { x1: 24, y1: strataY[si], x2: 102, y2: strataY[si], stroke: "#1A202B", "stroke-width": 1 }));
      svg.appendChild(svgEl("line", { x1: 578, y1: strataY[si], x2: 656, y2: strataY[si], stroke: "#1A202B", "stroke-width": 1 }));
    }

    // Horizontal reference datum
    var px = 448;
    var py = 74;
    svg.appendChild(svgEl("line", {
      x1: 118, y1: py, x2: 566, y2: py,
      stroke: "#4A5568", "stroke-width": 1.3, "stroke-dasharray": "4 4"
    }));
    svg.appendChild(svgEl("text", {
      x: 566, y: py - 8, "text-anchor": "end", fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 9.8
    }, zh ? "水平基准线（0°）" : "HORIZONTAL DATUM (0°)"));

    // Hangingwall (upper-left) & Footwall (lower-right) zone badges
    svg.appendChild(svgEl("rect", {
      x: 18, y: 44, width: zh ? 142 : 152, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: 26, y: 60, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "上盘 HANGINGWALL" : "HANGINGWALL (HW)"));

    svg.appendChild(svgEl("rect", {
      x: zh ? 526 : 532, y: 256, width: zh ? 136 : 130, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: zh ? 534 : 540, y: 272, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "下盘 FOOTWALL" : "FOOTWALL (FW)"));

    // Dip direction reminder (left margin)
    svg.appendChild(svgEl("text", {
      x: 22, y: 272, fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10, "font-weight": 700
    }, zh ? "↙ 矿体向左倾" : "↙ OREBODY DIPS LEFT"));

    // Guard when division-by-zero in Reverse mode
    if (!res.valid) {
      svg.appendChild(svgEl("rect", {
        x: 170, y: 146, width: 340, height: 66, rx: 6,
        fill: "rgba(224, 90, 90, 0.14)", stroke: "#E05A5A", "stroke-width": 1.4
      }));
      svg.appendChild(svgEl("text", {
        x: 340, y: 174, "text-anchor": "middle", fill: "#FEE2E2",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 12, "font-weight": 700
      }, zh ? "β = 0°：分母 sin(β) = 0，无法反算真倾角" : "β = 0°: sin(β) = 0 — Cannot Back-Calculate δ"));
      svg.appendChild(svgEl("text", {
        x: 340, y: 196, "text-anchor": "middle", fill: "#FCA5A5",
        "font-family": "Segoe UI, sans-serif", "font-size": 11
      }, zh ? "请增大剖面与走向夹角 β（> 0°）后查看对比剖面" : "Increase section-to-strike angle β (> 0°) to view dip section"));
      return;
    }

    var deltaRad = res.trueDip * DEG2RAD;
    var appRad = res.appDip * DEG2RAD;
    var rayLen = 360;

    // Clipped Rock Domain Group
    var rockG = svgEl("g", { "clip-path": "url(#td-rock-clip)" });

    // True Dip Orebody Band (dipping LEFT: u = (-cos d, +sin d), normal to FW = (+sin d, +cos d))
    var uxD = -Math.cos(deltaRad);
    var uyD = Math.sin(deltaRad);
    var nxD = Math.sin(deltaRad);
    var nyD = Math.cos(deltaRad);
    var bandThick = 34;

    var p1x = px;
    var p1y = py;
    var p2x = px + uxD * rayLen;
    var p2y = py + uyD * rayLen;
    var p3x = p2x + nxD * bandThick;
    var p3y = p2y + nyD * bandThick;
    var p4x = p1x + nxD * bandThick;
    var p4y = p1y + nyD * bandThick;

    // Fill orebody band
    rockG.appendChild(svgEl("polygon", {
      points: [p1x, p1y, p2x, p2y, p3x, p3y, p4x, p4y].map(function (n) { return n.toFixed(1); }).join(" "),
      fill: "rgba(232, 163, 23, 0.22)",
      stroke: "rgba(232, 163, 23, 0.55)",
      "stroke-width": 1.2
    }));

    // True Dip Hangingwall contact line (bold gold)
    rockG.appendChild(svgEl("line", {
      x1: p1x.toFixed(1), y1: p1y.toFixed(1),
      x2: p2x.toFixed(1), y2: p2y.toFixed(1),
      stroke: "#E8A317", "stroke-width": 2.8
    }));

    // Apparent Dip trace line (bold sky-blue dashed, shallower or equal)
    var uxA = -Math.cos(appRad);
    var uyA = Math.sin(appRad);
    var axEnd = px + uxA * rayLen;
    var ayEnd = py + uyA * rayLen;

    rockG.appendChild(svgEl("line", {
      x1: px.toFixed(1), y1: py.toFixed(1),
      x2: axEnd.toFixed(1), y2: ayEnd.toFixed(1),
      stroke: "#5BA4CF", "stroke-width": 2.8, "stroke-dasharray": "9 5"
    }));

    // True Dip angle arc (gold, r = 104, sweeping counter-clockwise from 9 o'clock downwards)
    if (res.trueDip > 1) {
      var rD = 104;
      var dxStart = px - rD;
      var dyStart = py;
      var dxEnd = px + uxD * rD;
      var dyEnd = py + uyD * rD;
      rockG.appendChild(svgEl("path", {
        d: "M " + dxStart.toFixed(1) + "," + dyStart.toFixed(1) +
           " A " + rD + "," + rD + " 0 0 0 " + dxEnd.toFixed(1) + "," + dyEnd.toFixed(1),
        fill: "none", stroke: "#E8A317", "stroke-width": 2
      }));
    }

    // Apparent Dip angle arc (blue, r = 64)
    if (res.appDip > 1) {
      var rA = 64;
      var axStart = px - rA;
      var ayStart = py;
      var axArcEnd = px + uxA * rA;
      var ayArcEnd = py + uyA * rA;
      rockG.appendChild(svgEl("path", {
        d: "M " + axStart.toFixed(1) + "," + ayStart.toFixed(1) +
           " A " + rA + "," + rA + " 0 0 0 " + axArcEnd.toFixed(1) + "," + ayArcEnd.toFixed(1),
        fill: "none", stroke: "#93D0F5", "stroke-width": 2
      }));
    }

    svg.appendChild(rockG);

    // Pivot dot on datum
    svg.appendChild(svgEl("circle", { cx: px, cy: py, r: 4.5, fill: "#F2F4F7", stroke: "#0B0D10", "stroke-width": 1.6 }));

    // Angle labels positioned cleanly inside non-overlapping zones
    if (res.trueDip > 6) {
      var dMid = (res.trueDip * 0.65) * DEG2RAD;
      var dLblX = px - Math.cos(dMid) * 124;
      var dLblY = py + Math.sin(dMid) * 124;
      svg.appendChild(svgEl("text", {
        x: dLblX.toFixed(1), y: dLblY.toFixed(1), "text-anchor": "end", fill: "#E8A317",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11.5, "font-weight": 700
      }, "δ = " + fmt(res.trueDip, 1) + "°"));
    }

    if (res.appDip > 6) {
      var aMid = (res.appDip * 0.5) * DEG2RAD;
      var aLblX = px - Math.cos(aMid) * 78;
      var aLblY = py + Math.sin(aMid) * 78;
      // Avoid crowding near delta label when delta and alpha are very close
      if (Math.abs(res.trueDip - res.appDip) < 10) {
        aLblX = px - Math.cos(aMid) * 46;
        aLblY = py + Math.sin(aMid) * 46 + 12;
      }
      svg.appendChild(svgEl("text", {
        x: aLblX.toFixed(1), y: aLblY.toFixed(1), "text-anchor": "end", fill: "#93D0F5",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11.2, "font-weight": 700
      }, "α = " + fmt(res.appDip, 1) + "°"));
    }

    // Bottom Compact Legend Bar
    svg.appendChild(svgEl("rect", {
      x: 18, y: 298, width: W - 36, height: 38, rx: 4,
      fill: "#111418", stroke: "#252B35", "stroke-width": 1
    }));

    // Legend item 1: True dip
    svg.appendChild(svgEl("rect", { x: 30, y: 311, width: 14, height: 12, rx: 2, fill: "rgba(232,163,23,0.28)", stroke: "#E8A317", "stroke-width": 1.4 }));
    svg.appendChild(svgEl("text", {
      x: 50, y: 321, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 600
    }, (zh ? "真倾角矿体（A–A′）δ = " : "True Dip (A–A′) δ = ") + fmt(res.trueDip, 1) + "°"));

    // Legend item 2: Apparent dip
    svg.appendChild(svgEl("line", { x1: 282, y1: 317, x2: 304, y2: 317, stroke: "#5BA4CF", "stroke-width": 2.6, "stroke-dasharray": "6 3" }));
    svg.appendChild(svgEl("text", {
      x: 312, y: 321, fill: "#93D0F5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 600
    }, (zh ? "视倾角轨迹（B–B′）α = " : "Apparent Dip (B–B′) α = ") + fmt(res.appDip, 1) + "°"));

    // Legend item 3: Delta diff
    svg.appendChild(svgEl("text", {
      x: W - 30, y: 321, "text-anchor": "end", fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.2
    }, (zh ? "差值 Δ = " : "Δ = ") + fmt(res.diff, 1) + "°"));
  }

  /**
   * Module 2 SVG: Drillhole Intercept vs. True Thickness Cross-Section
   * Fixed 60° left-dipping orebody (Hangingwall upper-left, Footwall lower-right),
   * dynamic drillhole line intersecting at exact angle gamma to the orebody plane.
   */
  function renderThicknessSvg(svg, res) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var zh = isZh();
    var W = 680;
    var H = 340;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    // Clip path for rock section domain
    var defs = svgEl("defs");
    var clip = svgEl("clipPath", { id: "td-thick-clip" });
    clip.appendChild(svgEl("rect", { x: 18, y: 40, width: W - 36, height: 244 }));
    defs.appendChild(clip);
    svg.appendChild(defs);

    // Canvas
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header Bar
    svg.appendChild(svgEl("text", {
      x: 18, y: 22, fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700, "letter-spacing": "0.5"
    }, zh ? "垂直走向剖面图 · 钻孔见矿长度（L）与真厚度（T）" : "CROSS-SECTION · PERPENDICULAR TO STRIKE (L VS. T)"));

    svg.appendChild(svgEl("text", {
      x: W - 18, y: 22, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 600
    }, zh ? "示意图 — 非按比例" : "SCHEMATIC — NOT TO SCALE"));

    svg.appendChild(svgEl("line", { x1: 18, y1: 31, x2: W - 18, y2: 31, stroke: "#1F2631", "stroke-width": 1 }));

    // Left-dipping orebody geometry (60 deg dip left: u = down-left, n = down-right into FW)
    var phi = 60 * DEG2RAD;
    var ux = -Math.cos(phi); // -0.5
    var uy = Math.sin(phi);  // +0.866
    var nx = Math.sin(phi);  // +0.866
    var ny = Math.cos(phi);  // +0.5

    var cx = 344;
    var cy = 166;
    var halfW = 42; // visual perpendicular half-thickness (84 px total)
    var slabSpan = 220;

    // Clipped group
    var g = svgEl("g", { "clip-path": "url(#td-thick-clip)" });

    // Subtle host-rock strata lines
    var strataY = [76, 118, 160, 202, 244];
    for (var i = 0; i < strataY.length; i++) {
      g.appendChild(svgEl("line", { x1: 24, y1: strataY[i], x2: 180, y2: strataY[i], stroke: "#1A202B", "stroke-width": 1 }));
      g.appendChild(svgEl("line", { x1: 500, y1: strataY[i], x2: 656, y2: strataY[i], stroke: "#1A202B", "stroke-width": 1 }));
    }

    // Orebody polygon corners
    var hwTopX = cx - halfW * nx - slabSpan * ux;
    var hwTopY = cy - halfW * ny - slabSpan * uy;
    var hwBotX = cx - halfW * nx + slabSpan * ux;
    var hwBotY = cy - halfW * ny + slabSpan * uy;
    var fwBotX = cx + halfW * nx + slabSpan * ux;
    var fwBotY = cy + halfW * ny + slabSpan * uy;
    var fwTopX = cx + halfW * nx - slabSpan * ux;
    var fwTopY = cy + halfW * ny - slabSpan * uy;

    g.appendChild(svgEl("polygon", {
      points: [hwTopX, hwTopY, hwBotX, hwBotY, fwBotX, fwBotY, fwTopX, fwTopY]
        .map(function (n) { return n.toFixed(1); }).join(" "),
      fill: "rgba(232, 163, 23, 0.18)",
      stroke: "none"
    }));

    // HW and FW contact boundaries
    g.appendChild(svgEl("line", {
      x1: hwTopX.toFixed(1), y1: hwTopY.toFixed(1),
      x2: hwBotX.toFixed(1), y2: hwBotY.toFixed(1),
      stroke: "#E8A317", "stroke-width": 2.2
    }));
    g.appendChild(svgEl("line", {
      x1: fwTopX.toFixed(1), y1: fwTopY.toFixed(1),
      x2: fwBotX.toFixed(1), y2: fwBotY.toFixed(1),
      stroke: "#E8A317", "stroke-width": 2.2
    }));

    // True Thickness perpendicular dimension bar shifted slightly up-dip (tOffset = -56 along u)
    var tOff = -56;
    var tx1 = cx + tOff * ux - halfW * nx;
    var ty1 = cy + tOff * uy - halfW * ny;
    var tx2 = cx + tOff * ux + halfW * nx;
    var ty2 = cy + tOff * uy + halfW * ny;

    g.appendChild(svgEl("line", {
      x1: tx1.toFixed(1), y1: ty1.toFixed(1),
      x2: tx2.toFixed(1), y2: ty2.toFixed(1),
      stroke: "#E8A317", "stroke-width": 2.4
    }));

    // Perpendicular arrowheads & right-angle mark at HW contact
    var ah = 7;
    g.appendChild(svgEl("polygon", {
      points: tx1.toFixed(1) + "," + ty1.toFixed(1) + " " +
        (tx1 + ah * nx + 4 * ux).toFixed(1) + "," + (ty1 + ah * ny + 4 * uy).toFixed(1) + " " +
        (tx1 + ah * nx - 4 * ux).toFixed(1) + "," + (ty1 + ah * ny - 4 * uy).toFixed(1),
      fill: "#E8A317"
    }));
    g.appendChild(svgEl("polygon", {
      points: tx2.toFixed(1) + "," + ty2.toFixed(1) + " " +
        (tx2 - ah * nx + 4 * ux).toFixed(1) + "," + (ty2 - ah * ny + 4 * uy).toFixed(1) + " " +
        (tx2 - ah * nx - 4 * ux).toFixed(1) + "," + (ty2 - ah * ny - 4 * uy).toFixed(1),
      fill: "#E8A317"
    }));

    // Right-angle square on HW contact
    var sq = 9;
    g.appendChild(svgEl("polyline", {
      points: (tx1 + sq * nx).toFixed(1) + "," + (ty1 + sq * ny).toFixed(1) + " " +
        (tx1 + sq * nx + sq * ux).toFixed(1) + "," + (ty1 + sq * ny + sq * uy).toFixed(1) + " " +
        (tx1 + sq * ux).toFixed(1) + "," + (ty1 + sq * uy).toFixed(1),
      fill: "none", stroke: "#E8A317", "stroke-width": 1.2
    }));

    // Drillhole geometry: d = cos(gamma)*u + sin(gamma)*n (angle gamma to orebody plane)
    var gRad = res.gamma * DEG2RAD;
    var dx = Math.cos(gRad) * ux + Math.sin(gRad) * nx;
    var dy = Math.cos(gRad) * uy + Math.sin(gRad) * ny;

    // Anchor drillhole through a slightly lower point along orebody centerline so T and L stay clearly separated
    var dhCx = cx + 28 * ux;
    var dhCy = cy + 28 * uy;

    if (res.gamma <= 0.5) {
      // Drillhole parallel to orebody plane inside HW side
      var pStartX = dhCx - 140 * ux - 14 * nx;
      var pStartY = dhCy - 140 * uy - 14 * ny;
      var pEndX = dhCx + 140 * ux - 14 * nx;
      var pEndY = dhCy + 140 * uy - 14 * ny;
      g.appendChild(svgEl("line", {
        x1: pStartX.toFixed(1), y1: pStartY.toFixed(1),
        x2: pEndX.toFixed(1), y2: pEndY.toFixed(1),
        stroke: "#5BA4CF", "stroke-width": 2.8, "stroke-dasharray": "7 4"
      }));
    } else {
      var halfInterceptPx = halfW / Math.sin(gRad);
      var cappedHalf = Math.min(halfInterceptPx, 240);
      var hwX = dhCx - cappedHalf * dx;
      var hwY = dhCy - cappedHalf * dy;
      var fwX = dhCx + cappedHalf * dx;
      var fwY = dhCy + cappedHalf * dy;

      // Full drillhole path (dashed in host rock before HW & after FW)
      var preX = hwX - 160 * dx;
      var preY = hwY - 160 * dy;
      var postX = fwX + 120 * dx;
      var postY = fwY + 120 * dy;

      g.appendChild(svgEl("line", {
        x1: preX.toFixed(1), y1: preY.toFixed(1),
        x2: postX.toFixed(1), y2: postY.toFixed(1),
        stroke: "#5BA4CF", "stroke-width": 1.6, "stroke-dasharray": "5 4", opacity: "0.75"
      }));

      // Highlighted intercept segment L inside orebody
      g.appendChild(svgEl("line", {
        x1: hwX.toFixed(1), y1: hwY.toFixed(1),
        x2: fwX.toFixed(1), y2: fwY.toFixed(1),
        stroke: "#38BDF8", "stroke-width": 3.8, "stroke-linecap": "round"
      }));

      // Pierce point dots
      g.appendChild(svgEl("circle", { cx: hwX.toFixed(1), cy: hwY.toFixed(1), r: 4.2, fill: "#38BDF8", stroke: "#0B0D10", "stroke-width": 1.4 }));
      g.appendChild(svgEl("circle", { cx: fwX.toFixed(1), cy: fwY.toFixed(1), r: 4.2, fill: "#38BDF8", stroke: "#0B0D10", "stroke-width": 1.4 }));

      // Angle gamma arc at HW pierce point between HW contact (+u) and drillhole (+d)
      if (res.gamma >= 4 && hwY > 48 && hwY < 268) {
        var rG = 36;
        var a1x = hwX + rG * ux;
        var a1y = hwY + rG * uy;
        var a2x = hwX + rG * dx;
        var a2y = hwY + rG * dy;
        // Cross product of u and d in SVG coords (+x right, +y down):
        // ux*dy - uy*dx = sin(gamma)*(ux*ny - uy*nx) = sin(gamma)*(-cos^2 - sin^2) = -sin(gamma) < 0 -> counter-clockwise (sweep = 0)
        g.appendChild(svgEl("path", {
          d: "M " + a1x.toFixed(1) + "," + a1y.toFixed(1) +
             " A " + rG + "," + rG + " 0 0 0 " + a2x.toFixed(1) + "," + a2y.toFixed(1),
          fill: "none", stroke: "#93D0F5", "stroke-width": 1.9
        }));
      }
    }

    svg.appendChild(g);

    // Non-overlapping Labels & Callouts
    // Hangingwall (upper-left)
    svg.appendChild(svgEl("rect", {
      x: 18, y: 46, width: zh ? 142 : 152, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: 26, y: 62, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "上盘 HANGINGWALL" : "HANGINGWALL (HW)"));

    // Footwall (lower-right)
    svg.appendChild(svgEl("rect", {
      x: zh ? 526 : 532, y: 248, width: zh ? 136 : 130, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: zh ? 534 : 540, y: 264, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "下盘 FOOTWALL" : "FOOTWALL (FW)"));

    // Callout Right-Upper: True Thickness T
    svg.appendChild(svgEl("polyline", {
      points: "488,88 430,88 394,108",
      fill: "none", stroke: "#E8A317", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("circle", { cx: 394, cy: 108, r: 3, fill: "#E8A317" }));
    svg.appendChild(svgEl("text", {
      x: 496, y: 85, fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, (zh ? "真厚度 T = " : "TRUE THICKNESS T = ") + fmt(res.T, 2) + " m"));
    svg.appendChild(svgEl("text", {
      x: 496, y: 100, fill: "#949EAD",
      "font-family": "Segoe UI, sans-serif", "font-size": 10.2
    }, zh ? "垂直于矿体上下盘界线" : "Perpendicular to contacts"));

    // Callout Left-Mid: Drillhole Intercept L & angle gamma
    svg.appendChild(svgEl("text", {
      x: 22, y: 158, fill: "#93D0F5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, (zh ? "见矿长度 L = " : "INTERCEPT L = ") + fmtTrim(res.L, 1) + " m"));
    svg.appendChild(svgEl("text", {
      x: 22, y: 174, fill: "#B4BCC9",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5
    }, (zh ? "钻孔与矿体夹角 γ = " : "Angle γ = ") + fmtTrim(res.gamma, 1) + "°"));

    // Dip direction label (lower-left)
    svg.appendChild(svgEl("text", {
      x: 22, y: 264, fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10, "font-weight": 700
    }, zh ? "↙ 矿体向左倾" : "↙ OREBODY DIPS LEFT"));

    // Bottom Legend Bar
    svg.appendChild(svgEl("rect", {
      x: 18, y: 290, width: W - 36, height: 36, rx: 4,
      fill: "#111418", stroke: "#252B35", "stroke-width": 1
    }));

    svg.appendChild(svgEl("rect", { x: 30, y: 302, width: 13, height: 12, rx: 2, fill: "rgba(232,163,23,0.22)", stroke: "#E8A317", "stroke-width": 1.3 }));
    svg.appendChild(svgEl("text", {
      x: 49, y: 312, fill: "#D5DCE6",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.3
    }, zh ? "矿体与真厚度 T（金色）" : "Orebody & True Thickness T"));

    svg.appendChild(svgEl("line", { x1: 278, y1: 308, x2: 300, y2: 308, stroke: "#38BDF8", "stroke-width": 3.2 }));
    svg.appendChild(svgEl("text", {
      x: 308, y: 312, fill: "#93D0F5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.3
    }, zh ? "钻孔见矿长度 L（蓝色）" : "Drillhole Intercept L"));

    svg.appendChild(svgEl("text", {
      x: W - 30, y: 312, "text-anchor": "end", fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.2
    }, res.isZero
      ? (zh ? "L / T = 平行矿体" : "L / T = Parallel")
      : ("L / T = " + fmt(res.ratio, 2) + "×")));
  }

  /* ========================================================================
     4. Controller Initialization & Reactive Sync
     ======================================================================== */
  function initTrueDipCalculator() {
    var svgPlan = document.getElementById("svg-plan-view");
    var svgCross = document.getElementById("svg-cross-section");
    var svgThick = document.getElementById("svg-true-thickness");
    if (!svgPlan || !svgCross || !svgThick) return;

    var state = {
      mode: DEFAULTS.mode,
      trueDip: DEFAULTS.trueDip,
      appDip: DEFAULTS.appDip,
      beta: DEFAULTS.beta,
      intercept: DEFAULTS.intercept,
      gamma: DEFAULTS.gamma,
      errors: {}
    };

    var controls = {
      trueDip: {
        input: document.getElementById("input-true-dip"),
        slider: document.getElementById("slider-true-dip"),
        group: document.getElementById("group-true-dip"),
        err: document.getElementById("error-true-dip"),
        isAngle: true
      },
      appDip: {
        input: document.getElementById("input-app-dip"),
        slider: document.getElementById("slider-app-dip"),
        group: document.getElementById("group-app-dip"),
        err: document.getElementById("error-app-dip"),
        isAngle: true
      },
      beta: {
        input: document.getElementById("input-beta"),
        slider: document.getElementById("slider-beta"),
        group: document.getElementById("group-beta"),
        err: document.getElementById("error-beta"),
        isAngle: true
      },
      intercept: {
        input: document.getElementById("input-intercept"),
        slider: document.getElementById("slider-intercept"),
        group: document.getElementById("group-intercept"),
        err: document.getElementById("error-intercept"),
        isAngle: false
      },
      gamma: {
        input: document.getElementById("input-gamma"),
        slider: document.getElementById("slider-gamma"),
        group: document.getElementById("group-gamma"),
        err: document.getElementById("error-gamma"),
        isAngle: true
      }
    };

    var btnFwd = document.getElementById("mode-forward");
    var btnRev = document.getElementById("mode-reverse");
    var btnResetAll = document.getElementById("btn-reset-all");

    var m1FormulaBadge = document.getElementById("m1-formula-badge");
    var m1AlertBox = document.getElementById("m1-alert-box");
    var m1StatusPill = document.getElementById("m1-status-pill");
    var labelM1Primary = document.getElementById("label-m1-primary");
    var valM1Primary = document.getElementById("val-m1-primary");
    var subM1Primary = document.getElementById("sub-m1-primary");
    var valM1Secondary = document.getElementById("val-m1-secondary");
    var subM1Secondary = document.getElementById("sub-m1-secondary");
    var m1FormulaSym = document.getElementById("m1-formula-sym");
    var m1FormulaLive = document.getElementById("m1-formula-live");
    var m1ContextNote = document.getElementById("m1-context-note");
    var planBetaPill = document.getElementById("plan-beta-pill");
    var secAnglesPill = document.getElementById("sec-angles-pill");
    var m1DiagCallout = document.getElementById("m1-diag-callout");

    var m2AlertBox = document.getElementById("m2-alert-box");
    var m2FactorPill = document.getElementById("m2-factor-pill");
    var valM2True = document.getElementById("val-m2-true");
    var subM2True = document.getElementById("sub-m2-true");
    var valM2Ratio = document.getElementById("val-m2-ratio");
    var m2FormulaLive = document.getElementById("m2-formula-live");
    var thickDiagPill = document.getElementById("thick-diag-pill");
    var m2DiagCallout = document.getElementById("m2-diag-callout");

    function syncControlDisplay(key, val) {
      var ctrl = controls[key];
      var lim = LIMITS[key];
      if (!ctrl || !lim) return;
      ctrl.input.value = fmtTrim(val, 2);
      ctrl.slider.value = String(clampSlider(val, lim));
    }

    function renderErrors() {
      Object.keys(controls).forEach(function (key) {
        var ctrl = controls[key];
        var err = state.errors[key];
        if (!ctrl || !ctrl.group || !ctrl.err) return;
        if (err) {
          ctrl.group.classList.add("has-error");
          ctrl.err.textContent = getErrMsg(err);
          ctrl.err.classList.remove("is-hidden");
        } else {
          ctrl.group.classList.remove("has-error");
          ctrl.err.textContent = "";
          ctrl.err.classList.add("is-hidden");
        }
      });
    }

    function setMode(nextMode) {
      if (nextMode !== "forward" && nextMode !== "reverse") return;
      // Smoothly seed opposite mode with current valid calculated dip
      var prevRes = computeDip(state);
      if (nextMode === "reverse" && state.mode === "forward" && prevRes.valid) {
        state.appDip = Number(prevRes.appDip.toFixed(1));
        syncControlDisplay("appDip", state.appDip);
      } else if (nextMode === "forward" && state.mode === "reverse" && prevRes.valid) {
        state.trueDip = Number(prevRes.trueDip.toFixed(1));
        syncControlDisplay("trueDip", state.trueDip);
      }

      state.mode = nextMode;
      state.errors.trueDip = null;
      state.errors.appDip = null;

      var isFwd = nextMode === "forward";
      btnFwd.classList.toggle("is-active", isFwd);
      btnFwd.setAttribute("aria-pressed", isFwd ? "true" : "false");
      btnRev.classList.toggle("is-active", !isFwd);
      btnRev.setAttribute("aria-pressed", !isFwd ? "true" : "false");

      controls.trueDip.group.classList.toggle("is-hidden", !isFwd);
      controls.appDip.group.classList.toggle("is-hidden", isFwd);

      renderAll();
    }

    function renderModule1() {
      var zh = isZh();
      var res = computeDip(state);
      var isFwd = state.mode === "forward";

      m1FormulaBadge.textContent = isFwd
        ? "tan(α) = tan(δ) · sin(β)"
        : "tan(δ) = tan(α) / sin(β)";

      m1FormulaSym.textContent = isFwd
        ? (zh ? "tan(视倾角 α) = tan(真倾角 δ) × sin(β)" : "tan(α) = tan(δ) × sin(β) → α = arctan(tan(δ) × sin(β))")
        : (zh ? "tan(真倾角 δ) = tan(视倾角 α) ÷ sin(β)" : "tan(δ) = tan(α) / sin(β) → δ = arctan(tan(α) / sin(β))");

      labelM1Primary.textContent = isFwd
        ? (zh ? "视倾角（α）" : "Apparent Dip (α)")
        : (zh ? "反算真倾角（δ）" : "Back-Calculated True Dip (δ)");

      planBetaPill.textContent = "β = " + fmt(res.beta, 1) + "°";

      // Reset alert box
      m1AlertBox.classList.add("is-hidden");
      m1AlertBox.classList.remove("is-danger");
      m1AlertBox.textContent = "";

      if (res.divZero) {
        valM1Primary.textContent = "—";
        subM1Primary.textContent = zh ? "β = 0° 拦截除零" : "Division by zero blocked";
        valM1Secondary.textContent = "—";
        subM1Secondary.textContent = "sin(0°) = 0.000";
        m1StatusPill.textContent = zh ? "分母为零" : "β = 0° Blocked";
        m1FormulaLive.textContent = zh
          ? "β = 0° → sin(β) = 0，无法计算 tan(α) ÷ 0"
          : "β = 0° → sin(0°) = 0 (cannot divide by zero)";
        m1AlertBox.classList.remove("is-hidden");
        m1AlertBox.classList.add("is-danger");
        m1AlertBox.textContent = zh
          ? "除零拦截：β = 0° 表示剖面与矿体走向完全平行（sin 0° = 0），无法从视倾角反算真倾角。请将 β 调至大于 0°。"
          : "Division-by-zero blocked: β = 0° means the section is parallel to strike (sin 0° = 0), so true dip cannot be back-calculated from an apparent dip. Increase β above 0°.";
        m1ContextNote.textContent = zh
          ? "沿走向剖面上任何倾角的倾斜平面都呈现水平迹线（视倾角为 0°），因此无法反向唯一还原真倾角。"
          : "Along a strike-parallel section (β = 0°), any inclined plane traces horizontally (α = 0°), so its true dip cannot be uniquely recovered.";
        secAnglesPill.textContent = zh ? "等待 β > 0°" : "Requires β > 0°";
        m1DiagCallout.textContent = zh
          ? "将 β 调至大于 0° 后即可绘制真倾角与视倾角对比剖面。"
          : "Set β > 0° to plot the back-calculated true dip against the observed apparent dip.";
      } else {
        var primaryVal = isFwd ? res.appDip : res.trueDip;
        valM1Primary.textContent = fmt(primaryVal, 1) + "°";
        subM1Primary.textContent = (zh ? "精确值 " : "Exact ") + fmt(primaryVal, 2) + "°";
        valM1Secondary.textContent = fmt(res.diff, 1) + "°";
        subM1Secondary.textContent = "sin(" + fmtTrim(res.beta, 1) + "°) = " + fmt(res.sinB, 3);
        m1StatusPill.textContent = "δ = " + fmt(res.trueDip, 1) + "° · α = " + fmt(res.appDip, 1) + "°";
        secAnglesPill.textContent = "δ = " + fmt(res.trueDip, 1) + "° · α = " + fmt(res.appDip, 1) + "°";

        if (isFwd) {
          if (res.special === "verticalAlongStrike") {
            m1FormulaLive.textContent = zh
              ? "δ = 90° 且 β = 0°（剖面与直立矿体走向平行）→ 水平迹线 0.0°"
              : "δ = 90° & β = 0° (section parallel to vertical plane) → 0.0° trace";
          } else if (res.special === "vertical") {
            m1FormulaLive.textContent = zh
              ? "δ = 90° 且 β > 0° → 直立平面在任意非走向剖面中仍呈 90.0°"
              : "δ = 90° with β > 0° → vertical plane stays vertical (α = 90.0°)";
          } else {
            m1FormulaLive.textContent =
              "tan(α) = tan(" + fmt(res.trueDip, 1) + "°) × sin(" + fmt(res.beta, 1) + "°) = " +
              fmt(res.tanProd, 4) + " → α = " + fmt(res.appDip, 1) + "°";
          }
        } else {
          if (res.special === "vertical") {
            m1FormulaLive.textContent = zh
              ? "α = 90° 且 β > 0° → 真倾角 δ = 90.0°（直立矿体）"
              : "α = 90° with β > 0° → True Dip δ = 90.0° (vertical plane)";
          } else {
            m1FormulaLive.textContent =
              "tan(δ) = tan(" + fmt(res.appDip, 1) + "°) ÷ sin(" + fmt(res.beta, 1) + "°) = " +
              fmt(res.tanQuot, 4) + " → δ = " + fmt(res.trueDip, 1) + "°";
          }
        }

        // Small beta warning in Reverse mode
        if (!isFwd && res.smallBeta) {
          m1AlertBox.classList.remove("is-hidden");
          if (res.beta <= 10) m1AlertBox.classList.add("is-danger");
          var sensText = "";
          if (res.sensitivityDeg) {
            sensText = zh
              ? "（当前参数下，β 仅偏差 ±" + fmtTrim(res.sensitivityDeg.step, 1) + "° 就会导致反算真倾角波动约 ±" + fmt(res.sensitivityDeg.swing, 1) + "°。）"
              : " (At current inputs, a ±" + fmtTrim(res.sensitivityDeg.step, 1) + "° error in β shifts back-calculated true dip by ±" + fmt(res.sensitivityDeg.swing, 1) + "°.)";
          }
          m1AlertBox.textContent = zh
            ? "小夹角高敏感警告：当前 β = " + fmtTrim(res.beta, 1) + "° 过小，sin(β) 接近零，反算真倾角对走向与剖面角度测量误差极其敏感" + sensText + "建议尽量采用接近垂直走向的剖面复核。"
            : "Small-β sensitivity warning: at β = " + fmtTrim(res.beta, 1) + "°, sin(β) is small so back-calculated true dip is highly sensitive to angle measurement error" + sensText + " Verify on a section closer to perpendicular to strike.";
        }

        // Contextual interpretation note
        if (res.special === "perpendicular") {
          m1ContextNote.textContent = zh
            ? "β = 90°：剖面与走向正交（主横剖面），此时观察到的倾角即为真倾角（α = δ）。"
            : "β = 90°: Section is perpendicular to strike (true cross-section), so apparent dip equals true dip (α = δ).";
        } else if (res.special === "alongStrike") {
          m1ContextNote.textContent = zh
            ? "β = 0°：剖面沿矿体走向展布，矿体与剖面的交线呈水平状，因此视倾角 α = 0°。"
            : "β = 0°: Section runs parallel to strike, so the plane intersects the section horizontally (α = 0°).";
        } else if (res.special === "verticalAlongStrike") {
          m1ContextNote.textContent = zh
            ? "直立矿体（δ = 90°）且剖面平行走向（β = 0°）：两者互相平行，不存在唯一的斜交视倾角迹线。"
            : "Vertical plane (δ = 90°) with a strike-parallel section (β = 0°): the section parallels the plane with no unique oblique trace.";
        } else if (res.special === "horizontal") {
          m1ContextNote.textContent = zh
            ? "水平矿体（0°）在任意方向剖面中均保持 0°。"
            : "A horizontal plane (0°) remains horizontal (0°) in every cross-section direction.";
        } else {
          m1ContextNote.textContent = zh
            ? "在 β = " + fmt(res.beta, 1) + "° 的斜交剖面上，矿体看起来比真倾角平缓 " + fmt(res.diff, 1) + "°（由 " + fmt(res.trueDip, 1) + "° 变缓至 " + fmt(res.appDip, 1) + "°）。"
            : "On an oblique section at β = " + fmt(res.beta, 1) + "° to strike, the orebody appears " + fmt(res.diff, 1) + "° shallower than its true dip (" + fmt(res.trueDip, 1) + "° → " + fmt(res.appDip, 1) + "°).";
        }

        m1DiagCallout.textContent = zh
          ? "剖面按全站统一约定绘制（矿体向左倾、上盘左上、下盘右下）：金色矿体显示真倾角 δ = " + fmt(res.trueDip, 1) + "°，蓝色虚线显示斜交剖面上的视倾角 α = " + fmt(res.appDip, 1) + "°。"
          : "Consistent with site cross-sections (orebody dips left, hangingwall upper-left, footwall lower-right): gold band shows true dip δ = " + fmt(res.trueDip, 1) + "°, blue dashed trace shows shallower apparent dip α = " + fmt(res.appDip, 1) + "°.";
      }

      renderPlanViewSvg(svgPlan, res);
      renderCrossSectionSvg(svgCross, res);
    }

    function renderModule2() {
      var zh = isZh();
      var res = computeThickness(state);

      m2FactorPill.textContent = "sin(" + fmtTrim(res.gamma, 1) + "°) = " + fmt(res.sinG, 3);
      valM2True.textContent = fmt(res.T, 2) + " m";
      subM2True.textContent = (zh ? "占见矿长度的 " : "") + fmt(res.sinG * 100, 1) + (zh ? "%" : "% of intercept L");

      valM2Ratio.textContent = res.isZero ? "∞" : (fmt(res.ratio, 2) + "×");
      m2FormulaLive.textContent =
        "T = " + fmtTrim(res.L, 2) + " m × sin(" + fmt(res.gamma, 1) + "°) = " + fmt(res.T, 2) + " m";
      thickDiagPill.textContent =
        "L = " + fmtTrim(res.L, 1) + " m · γ = " + fmt(res.gamma, 1) + "° → T = " + fmt(res.T, 2) + " m";

      m2AlertBox.classList.add("is-hidden");
      m2AlertBox.classList.remove("is-danger");
      m2AlertBox.textContent = "";

      if (res.isZero) {
        m2AlertBox.classList.remove("is-hidden");
        m2AlertBox.classList.add("is-danger");
        m2AlertBox.textContent = zh
          ? "γ = 0° 表示钻孔与矿体平面完全平行（沿脉钻进），并未横穿矿体真厚度，真厚度计算结果为 0.00 m。"
          : "γ = 0° means the drillhole runs parallel to the orebody plane and does not traverse across true width (T = 0.00 m).";
      } else if (res.isLowAngle) {
        m2AlertBox.classList.remove("is-hidden");
        if (res.gamma <= 10) m2AlertBox.classList.add("is-danger");
        m2AlertBox.textContent = zh
          ? "低角度穿矿提示：γ = " + fmtTrim(res.gamma, 1) + "° 时见矿长度将真厚度放大了 " + fmt(res.ratio, 2) + " 倍，微小的孔斜或界面倾角误差都会显著影响真厚度估算。"
          : "Low-angle intercept alert: at γ = " + fmtTrim(res.gamma, 1) + "°, intercept length exaggerates true thickness by " + fmt(res.ratio, 2) + "×. Small orientation errors strongly affect the true thickness estimate.";
      }

      if (res.isZero) {
        m2DiagCallout.textContent = zh
          ? "钻孔沿矿体走向/倾向平行穿行（γ = 0°），无法给出有效真厚度。"
          : "Drillhole parallels the orebody plane (γ = 0°), providing no true-thickness traverse.";
      } else if (res.isPerp) {
        m2DiagCallout.textContent = zh
          ? "钻孔垂直穿过矿体（γ = 90°），见矿长度 L = " + fmtTrim(res.L, 1) + " m 即等于真厚度 T = " + fmt(res.T, 2) + " m。"
          : "Drillhole intersects perpendicular to the orebody (γ = 90°), so intercept length L = " + fmtTrim(res.L, 1) + " m equals true thickness T = " + fmt(res.T, 2) + " m.";
      } else {
        m2DiagCallout.textContent = zh
          ? "钻孔以 γ = " + fmt(res.gamma, 1) + "° 斜穿向左倾斜的矿体：" + fmtTrim(res.L, 1) + " m 见矿长度折算真厚度为 " + fmt(res.T, 2) + " m（见矿长度约为真厚度的 " + fmt(res.ratio, 2) + " 倍）。"
          : "Drillhole intersects the left-dipping orebody at γ = " + fmt(res.gamma, 1) + "°: a " + fmtTrim(res.L, 1) + " m intercept converts to " + fmt(res.T, 2) + " m true thickness (intercept is " + fmt(res.ratio, 2) + "× true thickness).";
      }

      renderThicknessSvg(svgThick, res);
    }

    function renderAll() {
      renderErrors();
      renderModule1();
      renderModule2();
    }

    // Bind sliders & numeric inputs
    Object.keys(controls).forEach(function (key) {
      var ctrl = controls[key];
      var lim = LIMITS[key];

      ctrl.input.addEventListener("input", function (ev) {
        var check = validateAngleOrPos(ev.target.value, lim, ctrl.isAngle);
        if (!check.valid) {
          state.errors[key] = check;
          renderErrors();
          return;
        }
        state.errors[key] = null;
        state[key] = check.value;
        ctrl.slider.value = String(clampSlider(check.value, lim));
        renderAll();
      });

      ctrl.slider.addEventListener("input", function (ev) {
        var val = Number(ev.target.value);
        if (!isFinite(val)) return;
        state.errors[key] = null;
        state[key] = val;
        ctrl.input.value = fmtTrim(val, 2);
        renderAll();
      });
    });

    btnFwd.addEventListener("click", function () { setMode("forward"); });
    btnRev.addEventListener("click", function () { setMode("reverse"); });

    btnResetAll.addEventListener("click", function () {
      state.mode = DEFAULTS.mode;
      state.trueDip = DEFAULTS.trueDip;
      state.appDip = DEFAULTS.appDip;
      state.beta = DEFAULTS.beta;
      state.intercept = DEFAULTS.intercept;
      state.gamma = DEFAULTS.gamma;
      state.errors = {};

      syncControlDisplay("trueDip", state.trueDip);
      syncControlDisplay("appDip", state.appDip);
      syncControlDisplay("beta", state.beta);
      syncControlDisplay("intercept", state.intercept);
      syncControlDisplay("gamma", state.gamma);

      btnFwd.classList.add("is-active");
      btnFwd.setAttribute("aria-pressed", "true");
      btnRev.classList.remove("is-active");
      btnRev.setAttribute("aria-pressed", "false");
      controls.trueDip.group.classList.remove("is-hidden");
      controls.appDip.group.classList.add("is-hidden");

      renderAll();
    });

    // Re-render SVG diagrams & dynamic copy whenever main.js toggles <html lang="...">
    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(function () {
        renderAll();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    // Initial render
    syncControlDisplay("trueDip", state.trueDip);
    syncControlDisplay("appDip", state.appDip);
    syncControlDisplay("beta", state.beta);
    syncControlDisplay("intercept", state.intercept);
    syncControlDisplay("gamma", state.gamma);
    setTimeout(renderAll, 0);
  }

  document.addEventListener("DOMContentLoaded", initTrueDipCalculator);
})();
