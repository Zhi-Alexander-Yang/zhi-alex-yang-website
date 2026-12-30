/**
 * Stability Number (N′) Interactive Calculator
 * Mathews (1981) / Potvin (1988): N′ = Q′ × A × B × C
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
      "meta.title.calcN": "Stability Number (N′) Calculator — Q′ × A × B × C | Zhi (Alex) Yang",
      "meta.desc.calcN": "Interactive educational Stability Number (N′) calculator using the Mathews (1981) / Potvin (1988) method (N′ = Q′ × A × B × C) with live A, B, C factor curves and a schematic Potvin stability graph.",

      "sn.intro.kicker": "Interactive Calculator · Empirical Stability",
      "sn.factorStripAria": "Factor multiplication breakdown",
      "sn.a.chartAria": "Stress factor A curve versus strength to stress ratio",
      "sn.b.chartAria": "Joint orientation factor B curve versus angle beta",
      "sn.c.chartAria": "Gravity factor C curve versus surface dip angle",
      "sn.potvin.chartAria": "Schematic Potvin stability graph plotting Stability Number N prime on a log axis versus Hydraulic Radius HR",
      "sn.potvin.hrSliderAria": "Hydraulic Radius slider in metres",
      "sn.intro.title": "Stability Number (N′) Calculator",
      "sn.intro.lead": "Explore the Mathews (1981) / Potvin (1988) Modified Stability Number N′ = Q′ × A × B × C — adjust rock quality, stress ratio, joint orientation, and surface dip to see each factor and plot the result against Hydraulic Radius (HR) on a schematic Potvin stability graph.",
      "sn.disclaimer": "Schematic educational tool only — not for design.",
      "sn.workspace.heading": "Interactive Stability Number N′ Calculator",

      "sn.result.header": "Modified Stability Number (N′) · Mathews (1981) / Potvin (1988)",
      "sn.result.resetBtn": "Reset EP 02 Default",
      "sn.result.nLabel": "Stability Number (N′)",
      "sn.result.caveat": "Empirical zone classification for non-entry open stopes only — not a guarantee of stability or safe entry.",

      "sn.bar.q": "Rock Quality",
      "sn.bar.a": "Stress",
      "sn.bar.b": "Joints",
      "sn.bar.c": "Gravity",
      "sn.bar.n": "Stability No.",

      "sn.q.title": "Rock Mass Quality",
      "sn.q.formulaNote": "Jw = 1, SRF = 1",
      "sn.q.rqdSub": "Core ≥ 10 cm (%)",
      "sn.q.jnSub": "Joint set number",
      "sn.q.jrSub": "Joint roughness",
      "sn.q.jaSub": "Joint alteration",
      "sn.q.rqdSliderAria": "RQD percentage slider",
      "sn.q.jnSliderAria": "Jn joint set number slider",
      "sn.q.jrSliderAria": "Jr joint roughness slider",
      "sn.q.jaSliderAria": "Ja joint alteration slider",
      "sn.q.rqdFloorActive": "Q-system convention applied: RQD < 10 is evaluated as 10 in Q′.",
      "sn.q.explain": "The prime (′) sets the full Q-system water (Jw) and stress (SRF) terms to 1 — induced stress is instead captured by Factor A. RQD is a percentage (90 = 90% of core recovered in intact pieces ≥ 10 cm); per Q-system convention, RQD values below 10 are calculated as 10.",

      "sn.a.title": "Rock Stress Factor",
      "sn.a.label": "Strength-to-Stress Ratio (σc / σ1)",
      "sn.a.sub": "Intact rock strength / post-mining induced stress along surface",
      "sn.a.sliderAria": "Strength to stress ratio slider",
      "sn.a.highStress": "High-stress zone (σc/σ1 ≤ 2): A = 0.1 — outside typical empirical calibration range.",
      "sn.a.explain": "Compares intact rock strength (σc) to the maximum post-mining compressive stress (σ1) parallel to the exposed wall. Ratios ≥ 10 give no stress reduction (A = 1.0); lower ratios reduce A linearly down to 0.1.",

      "sn.b.title": "Joint Orientation Factor",
      "sn.b.schematicTag": "Schematic reading (Potvin B chart)",
      "sn.b.label": "Wall–Joint Angle (β)",
      "sn.b.sub": "True angle between exposed surface and critical joint set",
      "sn.b.sliderAria": "Joint orientation angle beta slider in degrees",
      "sn.b.explain": "Joints parallel to the wall (0°) are prone to slabbing, shallow angles near ~20° (10°–30°) are worst (B = 0.20), and joints intersecting perpendicularly (90°) are most favourable (B = 1.00). Interpolated linearly between anchor points as a schematic reading of the Potvin (1988) B chart.",

      "sn.c.title": "Gravity Factor",
      "sn.c.modeTag": "Gravity fall / slabbing mode",
      "sn.c.label": "Exposed Surface Dip (dip)",
      "sn.c.sub": "0° = flat back (roof) · 90° = vertical wall",
      "sn.c.sliderAria": "Surface dip angle slider in degrees",
      "sn.c.explain": "Gravity fall / slabbing mode (Potvin 1988): flat backs (0° → C = 2) face direct overhead gravity pull, 60° walls give C = 5, and vertical walls (90° → C = 8) are most favourable against gravity fall.",

      "sn.potvin.title": "Schematic Potvin Stability Graph",
      "sn.potvin.badge": "Schematic · Log N′ vs. HR",
      "sn.potvin.zoneLabel": "Graph Zone",
      "sn.potvin.svgAria": "Schematic Potvin stability graph plotting Stability Number N prime on a log axis versus Hydraulic Radius HR",
      "sn.potvin.axisX": "X-axis (HR): larger HR = larger exposed surface",
      "sn.potvin.axisY": "Y-axis (N′): higher N′ = better rock mass condition",

      "sn.hr.label": "Hydraulic Radius (HR)",
      "sn.hr.sub": "Exposed stope surface Area / Perimeter (0.5–20 m)",
      "sn.hr.sliderAria": "Hydraulic Radius slider in metres",
      "sn.hr.crosslinkPre": "HR is calculated from exposed wall length and width in the",
      "sn.hr.crosslinkAnchor": "HR / ERF Calculator (/calculators/hr-erf/) →",

      "sn.guide.kicker": "Interpretation & Safety",
      "sn.guide.title": "Understanding N′ and Its Limits",
      "sn.guide.c1Title": "Empirical Rating, Not a Guarantee",
      "sn.guide.c1Body": "N′ is an empirical index calibrated from historical open stope observations — never a guarantee of ground performance. It does not directly include blast damage, major faults or discrete structures, wall undercutting, groundwater pressure, or time-dependent stand-up effects.",
      "sn.guide.c2Title": "Stable on the Graph ≠ Safe to Walk Under",
      "sn.guide.c2Body": "The Potvin stability graph is developed for non-entry open stopes where personnel do not enter the excavation. Plotting in the stable zone on this empirical chart never means an opening is safe to walk under or work beneath.",
      "sn.guide.c3Title": "Schematic Zones & Unsupported Assumption",
      "sn.guide.c3Body": "The plotted boundaries divide the schematic graph into stable, transition, and caved (without cable bolts) zones. Practical stope design requires site-specific structural mapping, stress modelling, support design, and calibration against actual mine reconciliation.",

      "sn.ep.title": "Mining Terms Video Series — Episode 2",
      "sn.ep.desc": "Explore the companion English video breakdown of Stability Number (N′) on the Mining Terms Series page, or calculate exposed wall geometry in the HR / ERF Calculator.",
      "sn.ep.cta": "Watch Episode 2: Stability Number N′",
      "sn.ep.hrCta": "Open HR / ERF Calculator →",

      "sn.refs.kicker": "References",
      "sn.refs.title": "Key Geotechnical Literature"
    },

    "zh-Hans": {
      "meta.title.calcN": "稳定数（N′）互动计算器 — Q′ × A × B × C | 杨志 Zhi (Alex) Yang",
      "meta.desc.calcN": "基于 Mathews (1981) 与 Potvin (1988) 公开教材公式（N′ = Q′ × A × B × C）的稳定数 N′ 教学互动计算器，含岩体质量 Q′、应力系数 A、节理方位系数 B、重力系数 C 曲线与示意 Potvin 稳定图。",

      "sn.intro.kicker": "互动计算器 · 经验稳定性",
      "sn.factorStripAria": "系数连乘分解",
      "sn.a.chartAria": "应力系数 A 随强度应力比变化曲线",
      "sn.b.chartAria": "节理产状系数 B 随角度 β 变化曲线",
      "sn.c.chartAria": "重力系数 C 随暴露面倾角变化曲线",
      "sn.potvin.chartAria": "Potvin 稳定图示意：稳定数 N′（对数轴）与水力半径 HR 关系",
      "sn.potvin.hrSliderAria": "水力半径滑块（米）",
      "sn.intro.title": "稳定数（N′）互动计算器",
      "sn.intro.lead": "基于 Mathews（1981）/ Potvin（1988）公开教材公式 N′ = Q′ × A × B × C，实时调节岩体质量、应力比、节理方位角与壁面倾角，并在示意 Potvin 稳定图上对照水力半径（HR）观察分区变化。",
      "sn.disclaimer": "本工具仅为教学示意，不得用于工程设计。",
      "sn.workspace.heading": "稳定数 N′ 互动计算器",

      "sn.result.header": "修正稳定数（N′）· Mathews (1981) / Potvin (1988)",
      "sn.result.resetBtn": "恢复第 02 集默认值",
      "sn.result.nLabel": "稳定数（N′）",
      "sn.result.caveat": "仅反映无人进入空场采场的经验图分区，不代表稳定性保证或人员安全进入条件。",

      "sn.bar.q": "岩体质量",
      "sn.bar.a": "应力系数",
      "sn.bar.b": "节理方位",
      "sn.bar.c": "重力系数",
      "sn.bar.n": "稳定数",

      "sn.q.title": "岩体质量",
      "sn.q.formulaNote": "水项 Jw = 1，应力项 SRF = 1",
      "sn.q.rqdSub": "≥10 cm 完整岩芯占比 (%)",
      "sn.q.jnSub": "节理组数",
      "sn.q.jrSub": "节理粗糙度",
      "sn.q.jaSub": "节理蚀变程度",
      "sn.q.rqdSliderAria": "RQD 百分比滑杆",
      "sn.q.jnSliderAria": "节理组数 Jn 滑杆",
      "sn.q.jrSliderAria": "节理粗糙度 Jr 滑杆",
      "sn.q.jaSliderAria": "节理蚀变程度 Ja 滑杆",
      "sn.q.rqdFloorActive": "已按 Q 系统惯例处理：RQD 小于 10 时按 10 参与 Q′ 计算。",
      "sn.q.explain": "撇号（′）表示将完整 Q 系统的水项（Jw）和应力项（SRF）取 1，采后应力改由应力系数 A 单独计入。RQD 为百分比（90 = 90% 岩芯为 ≥10 cm 完整段）；按 Q 系统惯例，RQD 小于 10 时以 10 计算。",

      "sn.a.title": "应力系数",
      "sn.a.label": "强度与诱发应力比（σc / σ1）",
      "sn.a.sub": "完整岩石强度 / 采后沿壁面诱发压应力",
      "sn.a.sliderAria": "岩石强度与诱发应力比滑杆",
      "sn.a.highStress": "高应力区提示（σc/σ1 ≤ 2）：A 取 0.1，已超出常规经验标定范围。",
      "sn.a.explain": "反映完整岩石单轴抗压强度（σc）与开挖后沿暴露壁面最大诱发压应力（σ1）之比：比值 ≥ 10 时 A = 1.0；比值在 2–10 之间线性折减；≤ 2 时取 0.1。",

      "sn.b.title": "节理方位系数",
      "sn.b.schematicTag": "Potvin B 图示意读数（schematic reading）",
      "sn.b.label": "壁面与关键节理组夹角（β）",
      "sn.b.sub": "暴露壁面与主要节理面的真实夹角（0–90°）",
      "sn.b.sliderAria": "壁面与关键节理组夹角 β 滑杆（度）",
      "sn.b.explain": "平行壁面的节理（0°）易剥落片帮，约 20°（10°–30°）最不利（B = 0.20），垂直穿入壁面（90°）最有利（B = 1.00）。曲线按锚点分段线性插值，为 Potvin（1988）B 图的示意读数。",

      "sn.c.title": "重力系数",
      "sn.c.modeTag": "重力冒落 / 片帮口径（gravity fall / slabbing）",
      "sn.c.label": "暴露壁面倾角（dip）",
      "sn.c.sub": "0° = 水平顶板 · 90° = 垂直侧壁",
      "sn.c.sliderAria": "壁面倾角 dip 滑杆（度）",
      "sn.c.explain": "采用重力冒落 / 片帮口径（C = 8 − 6cos(dip)）：水平顶板（0°→2）直接受重力下拉最不利，60° 倾角对应 5，垂直壁面（90°→8）对重力冒落最有利。",

      "sn.potvin.title": "Potvin 稳定图（示意图）",
      "sn.potvin.badge": "示意图 · 对数 N′ vs. HR",
      "sn.potvin.zoneLabel": "图中分区",
      "sn.potvin.svgAria": "示意 Potvin 稳定图，横轴为水力半径 HR，纵轴为稳定数 N′ 对数刻度",
      "sn.potvin.axisX": "横轴 HR：HR 越大，暴露面越大",
      "sn.potvin.axisY": "纵轴 N′：N′ 越大，岩体条件越好",

      "sn.hr.label": "水力半径（HR）",
      "sn.hr.sub": "暴露采场壁面的面积 / 周长（0.5–20 m）",
      "sn.hr.sliderAria": "水力半径 HR 滑杆（米）",
      "sn.hr.crosslinkPre": "水力半径 HR 可根据采场长宽在站内计算：",
      "sn.hr.crosslinkAnchor": "HR / ERF 计算器（/calculators/hr-erf/）→",

      "sn.guide.kicker": "解读与安全边界",
      "sn.guide.title": "理解 N′ 的适用边界与安全提示",
      "sn.guide.c1Title": "N′ 是经验值，不是安全保证",
      "sn.guide.c1Body": "N′ 是基于历史空场案例标定的经验指标，绝不是稳定性保证。公式本身未直接包含爆破损伤、大断层或独立结构面、壁面欠挖、地下水压力以及时间效应。",
      "sn.guide.c2Title": "图中稳定 ≠ 可进入其下作业",
      "sn.guide.c2Body": "Potvin 稳定图面向无人进入的空场采场（non-entry stopes）。数据点落在稳定区（stable on the graph）绝不等于人员可以安全走到其下方或进入作业。",
      "sn.guide.c3Title": "示意分区与无锚索前提",
      "sn.guide.c3Body": "图中示意边界划分为稳定区、过渡区与无锚索垮落区（caved without cable bolts）。实际矿山采场设计必须结合现场结构面编录、地应力分析、支护设计与实测复盘标定。",

      "sn.ep.title": "Mining Terms 矿山术语系列 — 第 02 集",
      "sn.ep.desc": "前往站内「矿山术语系列」页面查看第 02 集稳定数（N′）配套英文视频介绍，或打开 HR / ERF 计算器测算采场暴露面几何尺度。",
      "sn.ep.cta": "观看第 02 集：Stability Number N′",
      "sn.ep.hrCta": "打开 HR / ERF 计算器 →",

      "sn.refs.kicker": "参考文献",
      "sn.refs.title": "经典岩土工程文献"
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
     2. Engineering Constants & Exact Mathematical Model
     ======================================================================== */
  var DEFAULTS = {
    rqd: 90,
    jn: 9,
    jr: 2,
    ja: 2,
    ratio: 10,
    beta: 0,
    dip: 60,
    hr: 6.0
  };

  var B_ANCHORS = [
    [0, 0.30],
    [10, 0.20],
    [30, 0.20],
    [60, 0.80],
    [90, 1.00]
  ];

  // Exact Potvin (1988) schematic zone boundary coordinates (HR, N')
  var BOUNDARY_ST = [
    [1.20, 0.1],
    [1.58, 0.2],
    [2.03, 0.5],
    [2.46, 1],
    [3.07, 2],
    [4.29, 5],
    [5.63, 10],
    [7.41, 20],
    [10.53, 50],
    [13.52, 100],
    [17.07, 200],
    [20.33, 350]
  ];

  var BOUNDARY_TC = [
    [3.40, 0.1],
    [3.59, 0.2],
    [4.09, 0.5],
    [4.59, 1],
    [5.27, 2],
    [6.70, 5],
    [8.32, 10],
    [10.48, 20],
    [14.16, 50],
    [17.58, 100],
    [21.65, 200]
  ];

  var FIELD_SPECS = {
    rqd:   { min: 0,    max: 100,  strictMin: false, sliderMin: 0,   sliderMax: 100, step: 1 },
    jn:    { min: 0,    max: 1000, strictMin: true,  sliderMin: 0.5, sliderMax: 20,  step: 0.5 },
    jr:    { min: 0,    max: 1000, strictMin: true,  sliderMin: 0.5, sliderMax: 4,   step: 0.5 },
    ja:    { min: 0,    max: 1000, strictMin: true,  sliderMin: 0.5, sliderMax: 20,  step: 0.25 },
    ratio: { min: 0,    max: 1000, strictMin: true,  sliderMin: 0.5, sliderMax: 15,  step: 0.1 },
    beta:  { min: 0,    max: 90,   strictMin: false, sliderMin: 0,   sliderMax: 90,  step: 1 },
    dip:   { min: 0,    max: 90,   strictMin: false, sliderMin: 0,   sliderMax: 90,  step: 1 },
    hr:    { min: 0.5,  max: 20,   strictMin: false, sliderMin: 0.5, sliderMax: 20,  step: 0.1 }
  };

  function computeQPrime(rqd, jn, jr, ja) {
    var rqdEff = rqd < 10 ? 10 : rqd;
    return (rqdEff / jn) * (jr / ja);
  }

  function computeA(ratio) {
    if (ratio >= 10) return 1.0;
    if (ratio <= 2) return 0.1;
    return 0.1125 * ratio - 0.125;
  }

  function computeB(beta) {
    if (beta <= B_ANCHORS[0][0]) return B_ANCHORS[0][1];
    var last = B_ANCHORS.length - 1;
    if (beta >= B_ANCHORS[last][0]) return B_ANCHORS[last][1];
    for (var i = 0; i < last; i++) {
      var x0 = B_ANCHORS[i][0];
      var y0 = B_ANCHORS[i][1];
      var x1 = B_ANCHORS[i + 1][0];
      var y1 = B_ANCHORS[i + 1][1];
      if (beta >= x0 && beta <= x1) {
        return y0 + ((y1 - y0) * (beta - x0)) / (x1 - x0);
      }
    }
    return B_ANCHORS[last][1];
  }

  function computeC(dip) {
    return 8 - 6 * Math.cos((dip * Math.PI) / 180);
  }

  function interpBoundaryN(points, hr) {
    var idx = 0;
    var lastIdx = points.length - 2;
    if (hr <= points[0][0]) {
      idx = 0;
    } else if (hr >= points[points.length - 1][0]) {
      idx = lastIdx;
    } else {
      for (var i = 0; i <= lastIdx; i++) {
        if (hr >= points[i][0] && hr <= points[i + 1][0]) {
          idx = i;
          break;
        }
      }
    }
    var x0 = points[idx][0];
    var y0 = Math.log(points[idx][1]) / Math.LN10;
    var x1 = points[idx + 1][0];
    var y1 = Math.log(points[idx + 1][1]) / Math.LN10;
    var t = (hr - x0) / (x1 - x0);
    return Math.pow(10, y0 + t * (y1 - y0));
  }

  function classifyZone(hr, nPrime) {
    var nST = interpBoundaryN(BOUNDARY_ST, hr);
    var nTC = interpBoundaryN(BOUNDARY_TC, hr);
    if (nPrime >= nST) return "stable";
    if (nPrime >= nTC) return "transition";
    return "caved";
  }

  /* ========================================================================
     3. Formatting & Validation Helpers (Zero NaN Guarantee)
     ======================================================================== */
  function isZh() {
    return document.documentElement.lang === "zh-Hans";
  }

  function roundFixed(val, decimals) {
    if (!isFinite(val)) return "—";
    var factor = Math.pow(10, decimals);
    var rounded = Math.round((val + 1e-12) * factor) / factor;
    if (Object.is && Object.is(rounded, -0)) rounded = 0;
    return rounded.toFixed(decimals);
  }

  function formatNPrime(val) {
    if (!isFinite(val) || val <= 0) return "—";
    if (val < 1) {
      return val < 0.005 ? roundFixed(val, 3) : roundFixed(val, 2);
    }
    return roundFixed(val, 1);
  }

  function formatQPrime(val) {
    if (!isFinite(val) || val <= 0) return "—";
    return val < 1 ? roundFixed(val, 2) : roundFixed(val, 1);
  }

  function formatFactor(val) {
    if (!isFinite(val)) return "—";
    return roundFixed(val, 2);
  }

  function formatInputNum(val) {
    if (!isFinite(val)) return "";
    return String(Number(val.toFixed(4)));
  }

  function validateField(key, raw) {
    var spec = FIELD_SPECS[key];
    var trimmed = String(raw || "").trim();
    if (trimmed === "") {
      return { valid: false, code: "empty" };
    }
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
      return { valid: false, code: "nan" };
    }
    var num = Number(trimmed);
    if (!isFinite(num)) {
      return { valid: false, code: "nan" };
    }
    if (spec.strictMin ? num <= spec.min : num < spec.min) {
      return { valid: false, code: spec.strictMin ? "positive" : "range" };
    }
    if (num > spec.max) {
      return { valid: false, code: "range" };
    }
    return { valid: true, value: num };
  }

  function getErrorMessage(key, code) {
    var zh = isZh();
    var spec = FIELD_SPECS[key];
    if (code === "empty" || code === "nan") {
      return zh ? "请输入有效数字。" : "Please enter a valid number.";
    }
    if (code === "positive") {
      return zh
        ? "请输入大于 0 的正数（≤ " + spec.max + "）。"
        : "Enter a positive number (> 0 and ≤ " + spec.max + ").";
    }
    if (key === "rqd") {
      return zh ? "RQD 需在 0–100 % 之间。" : "RQD must be between 0 and 100%.";
    }
    if (key === "beta") {
      return zh ? "夹角 β 需在 0–90° 之间。" : "Angle β must be between 0° and 90°.";
    }
    if (key === "dip") {
      return zh ? "倾角 dip 需在 0–90° 之间。" : "Dip angle must be between 0° and 90°.";
    }
    if (key === "hr") {
      return zh ? "水力半径 HR 需在 0.5–20 m 之间。" : "Hydraulic Radius (HR) must be between 0.5 and 20 m.";
    }
    return zh
      ? "数值需在 " + spec.min + "–" + spec.max + " 范围内。"
      : "Value must be between " + spec.min + " and " + spec.max + ".";
  }

  /* ========================================================================
     4. SVG Helpers & Mini-Chart Renderers (A, B, C)
     ======================================================================== */
  var SVG_NS = "http://www.w3.org/2000/svg";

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

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function drawMiniCallout(svg, px, py, label, plot, preferLeft) {
    var pillW = Math.max(72, label.length * 6.8 + 14);
    var pillH = 20;
    var bx = preferLeft ? (px - pillW - 10) : (px + 10);
    var by = py - pillH - 8;

    if (bx + pillW > plot.right - 2) {
      bx = px - pillW - 10;
    }
    if (bx < plot.left + 2) {
      bx = px + 10;
    }
    if (bx + pillW > plot.right - 2) {
      bx = plot.right - pillW - 2;
    }
    if (by < plot.top + 2) {
      by = py + 10;
    }
    if (by + pillH > plot.bottom - 2) {
      by = plot.bottom - pillH - 2;
    }

    svg.appendChild(svgEl("rect", {
      x: bx.toFixed(1),
      y: by.toFixed(1),
      width: pillW.toFixed(1),
      height: pillH,
      rx: 3,
      fill: "#14171C",
      stroke: "#E8A317",
      "stroke-width": 1
    }));

    svg.appendChild(svgEl("text", {
      x: (bx + pillW / 2).toFixed(1),
      y: (by + 13.5).toFixed(1),
      "text-anchor": "middle",
      fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5,
      "font-weight": 700
    }, label));
  }

  function renderMiniChartA(svg, ratio, A) {
    clearNode(svg);
    var plot = { left: 42, right: 386, top: 14, bottom: 106 };
    var w = plot.right - plot.left;
    var h = plot.bottom - plot.top;
    var maxX = 15;
    var maxY = 1.15;

    function mx(v) { return plot.left + (v / maxX) * w; }
    function my(v) { return plot.bottom - (v / maxY) * h; }

    // High stress shaded zone (0 to 2)
    svg.appendChild(svgEl("rect", {
      x: mx(0),
      y: plot.top,
      width: mx(2) - mx(0),
      height: h,
      fill: "rgba(224, 90, 90, 0.14)"
    }));

    // Gridlines Y
    [0.1, 0.5, 1.0].forEach(function (yv) {
      var yy = my(yv);
      svg.appendChild(svgEl("line", {
        x1: plot.left, y1: yy, x2: plot.right, y2: yy,
        stroke: "#1E242E", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: plot.left - 6, y: yy + 3.5, "text-anchor": "end",
        fill: "#8A95A6", "font-family": "Consolas, monospace", "font-size": 10
      }, yv.toFixed(1)));
    });

    // Gridlines X
    [0, 2, 5, 10, 15].forEach(function (xv) {
      var xx = mx(xv);
      svg.appendChild(svgEl("line", {
        x1: xx, y1: plot.top, x2: xx, y2: plot.bottom,
        stroke: xv === 2 ? "rgba(248, 113, 113, 0.4)" : "#1E242E",
        "stroke-width": 1,
        "stroke-dasharray": xv === 2 || xv === 10 ? "3,3" : "none"
      }));
      svg.appendChild(svgEl("text", {
        x: xx, y: plot.bottom + 14, "text-anchor": "middle",
        fill: xv === 2 ? "#FCA5A5" : "#8A95A6",
        "font-family": "Consolas, monospace", "font-size": 10
      }, String(xv)));
    });

    // Axes frame
    svg.appendChild(svgEl("rect", {
      x: plot.left, y: plot.top, width: w, height: h,
      fill: "none", stroke: "#2D3542", "stroke-width": 1
    }));

    // Subtle area fill & curve
    var curvePts = [[0, 0.1], [2, 0.1], [10, 1.0], [15, 1.0]];
    var polyPts = curvePts.map(function (p) { return mx(p[0]).toFixed(1) + "," + my(p[1]).toFixed(1); }).join(" ");
    var areaPts = mx(0).toFixed(1) + "," + plot.bottom + " " + polyPts + " " + mx(15).toFixed(1) + "," + plot.bottom;

    svg.appendChild(svgEl("polygon", { points: areaPts, fill: "rgba(232, 163, 23, 0.08)" }));
    svg.appendChild(svgEl("polyline", {
      points: polyPts, fill: "none", stroke: "#9FB0C7", "stroke-width": 2.2, "stroke-linejoin": "round"
    }));

    // High stress label inside band
    svg.appendChild(svgEl("text", {
      x: (mx(0) + mx(2)) / 2, y: plot.top + 13, "text-anchor": "middle",
      fill: "#FCA5A5", "font-family": "Consolas, monospace", "font-size": 9, "font-weight": 700
    }, "≤2"));

    // Current point
    var clampedX = Math.min(Math.max(ratio, 0), maxX);
    var px = mx(clampedX);
    var py = my(A);

    svg.appendChild(svgEl("line", {
      x1: px, y1: py, x2: px, y2: plot.bottom,
      stroke: "rgba(232, 163, 23, 0.55)", "stroke-width": 1, "stroke-dasharray": "3,2"
    }));
    svg.appendChild(svgEl("line", {
      x1: plot.left, y1: py, x2: px, y2: py,
      stroke: "rgba(232, 163, 23, 0.55)", "stroke-width": 1, "stroke-dasharray": "3,2"
    }));
    svg.appendChild(svgEl("circle", { cx: px, cy: py, r: 8.5, fill: "rgba(232, 163, 23, 0.22)" }));
    svg.appendChild(svgEl("circle", {
      cx: px, cy: py, r: 4.8, fill: "#E8A317", stroke: "#0B0D10", "stroke-width": 1.6
    }));

    var ratioTxt = ratio > maxX ? formatInputNum(ratio) + "→" : formatInputNum(ratio);
    drawMiniCallout(svg, px, py, ratioTxt + " · A=" + formatFactor(A), plot);

    // Axis titles
    svg.appendChild(svgEl("text", {
      x: plot.left + w / 2, y: 133, "text-anchor": "middle",
      fill: "#949EAD", "font-family": "Consolas, monospace", "font-size": 10.5
    }, "σc / σ1"));
    svg.appendChild(svgEl("text", {
      x: 13, y: plot.top + h / 2 + 4, "text-anchor": "middle",
      fill: "#949EAD", "font-family": "Consolas, monospace", "font-size": 11, "font-weight": 700
    }, "A"));
  }

  function renderMiniChartB(svg, beta, B) {
    clearNode(svg);
    var plot = { left: 42, right: 386, top: 14, bottom: 106 };
    var w = plot.right - plot.left;
    var h = plot.bottom - plot.top;
    var maxX = 90;
    var maxY = 1.15;

    function mx(v) { return plot.left + (v / maxX) * w; }
    function my(v) { return plot.bottom - (v / maxY) * h; }

    // Highlight unfavourable 10°-30° zone
    svg.appendChild(svgEl("rect", {
      x: mx(10), y: plot.top, width: mx(30) - mx(10), height: h,
      fill: "rgba(232, 163, 23, 0.08)"
    }));

    // Y gridlines
    [0.2, 0.5, 0.8, 1.0].forEach(function (yv) {
      var yy = my(yv);
      svg.appendChild(svgEl("line", {
        x1: plot.left, y1: yy, x2: plot.right, y2: yy,
        stroke: "#1E242E", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: plot.left - 6, y: yy + 3.5, "text-anchor": "end",
        fill: "#8A95A6", "font-family": "Consolas, monospace", "font-size": 10
      }, yv.toFixed(1)));
    });

    // X gridlines at anchor angles
    [0, 10, 30, 60, 90].forEach(function (xv) {
      var xx = mx(xv);
      svg.appendChild(svgEl("line", {
        x1: xx, y1: plot.top, x2: xx, y2: plot.bottom,
        stroke: "#1E242E", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: xx, y: plot.bottom + 14, "text-anchor": "middle",
        fill: "#8A95A6", "font-family": "Consolas, monospace", "font-size": 10
      }, xv + "°"));
    });

    svg.appendChild(svgEl("rect", {
      x: plot.left, y: plot.top, width: w, height: h,
      fill: "none", stroke: "#2D3542", "stroke-width": 1
    }));

    var polyPts = B_ANCHORS.map(function (p) { return mx(p[0]).toFixed(1) + "," + my(p[1]).toFixed(1); }).join(" ");
    var areaPts = mx(0).toFixed(1) + "," + plot.bottom + " " + polyPts + " " + mx(90).toFixed(1) + "," + plot.bottom;

    svg.appendChild(svgEl("polygon", { points: areaPts, fill: "rgba(232, 163, 23, 0.08)" }));
    svg.appendChild(svgEl("polyline", {
      points: polyPts, fill: "none", stroke: "#9FB0C7", "stroke-width": 2.2, "stroke-linejoin": "round"
    }));

    // Anchor vertices
    B_ANCHORS.forEach(function (p) {
      svg.appendChild(svgEl("circle", {
        cx: mx(p[0]), cy: my(p[1]), r: 2.8, fill: "#14171C", stroke: "#9FB0C7", "stroke-width": 1.4
      }));
    });

    // Current point
    var px = mx(beta);
    var py = my(B);
    svg.appendChild(svgEl("line", {
      x1: px, y1: py, x2: px, y2: plot.bottom,
      stroke: "rgba(232, 163, 23, 0.55)", "stroke-width": 1, "stroke-dasharray": "3,2"
    }));
    svg.appendChild(svgEl("line", {
      x1: plot.left, y1: py, x2: px, y2: py,
      stroke: "rgba(232, 163, 23, 0.55)", "stroke-width": 1, "stroke-dasharray": "3,2"
    }));
    svg.appendChild(svgEl("circle", { cx: px, cy: py, r: 8.5, fill: "rgba(232, 163, 23, 0.22)" }));
    svg.appendChild(svgEl("circle", {
      cx: px, cy: py, r: 4.8, fill: "#E8A317", stroke: "#0B0D10", "stroke-width": 1.6
    }));

    drawMiniCallout(svg, px, py, formatInputNum(beta) + "° · B=" + formatFactor(B), plot);

    svg.appendChild(svgEl("text", {
      x: plot.left + w / 2, y: 133, "text-anchor": "middle",
      fill: "#949EAD", "font-family": "Consolas, monospace", "font-size": 10.5
    }, isZh() ? "夹角 β (°) · 示意读数" : "Angle β (°) · Schematic"));
    svg.appendChild(svgEl("text", {
      x: 13, y: plot.top + h / 2 + 4, "text-anchor": "middle",
      fill: "#949EAD", "font-family": "Consolas, monospace", "font-size": 11, "font-weight": 700
    }, "B"));
  }

  function renderMiniChartC(svg, dip, C) {
    clearNode(svg);
    var plot = { left: 42, right: 386, top: 14, bottom: 106 };
    var w = plot.right - plot.left;
    var h = plot.bottom - plot.top;
    var maxX = 90;
    var maxY = 9.2;

    function mx(v) { return plot.left + (v / maxX) * w; }
    function my(v) { return plot.bottom - (v / maxY) * h; }

    // Y gridlines (2, 5, 8)
    [2, 5, 8].forEach(function (yv) {
      var yy = my(yv);
      svg.appendChild(svgEl("line", {
        x1: plot.left, y1: yy, x2: plot.right, y2: yy,
        stroke: "#1E242E", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: plot.left - 6, y: yy + 3.5, "text-anchor": "end",
        fill: "#8A95A6", "font-family": "Consolas, monospace", "font-size": 10
      }, String(yv)));
    });

    // X gridlines (0, 30, 60, 90)
    [0, 30, 60, 90].forEach(function (xv) {
      var xx = mx(xv);
      svg.appendChild(svgEl("line", {
        x1: xx, y1: plot.top, x2: xx, y2: plot.bottom,
        stroke: "#1E242E", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: xx, y: plot.bottom + 14, "text-anchor": "middle",
        fill: "#8A95A6", "font-family": "Consolas, monospace", "font-size": 10
      }, xv + "°"));
    });

    svg.appendChild(svgEl("rect", {
      x: plot.left, y: plot.top, width: w, height: h,
      fill: "none", stroke: "#2D3542", "stroke-width": 1
    }));

    // Smooth curve 8 - 6 cos(dip)
    var pts = [];
    for (var d = 0; d <= 90; d += 2) {
      pts.push(mx(d).toFixed(1) + "," + my(computeC(d)).toFixed(1));
    }
    var polyStr = pts.join(" ");
    var areaStr = mx(0).toFixed(1) + "," + plot.bottom + " " + polyStr + " " + mx(90).toFixed(1) + "," + plot.bottom;

    svg.appendChild(svgEl("polygon", { points: areaStr, fill: "rgba(232, 163, 23, 0.08)" }));
    svg.appendChild(svgEl("polyline", {
      points: polyStr, fill: "none", stroke: "#9FB0C7", "stroke-width": 2.2
    }));

    // Reference checkpoints: 0°→2, 60°→5, 90°→8
    var refs = [
      { d: 0,  c: 2, dx: 24, dy: -7,  label: "0°→2" },
      { d: 60, c: 5, dx: 24, dy: 14,  label: "60°→5" },
      { d: 90, c: 8, dx: -26, dy: 14, label: "90°→8" }
    ];
    refs.forEach(function (rf) {
      var rx = mx(rf.d);
      var ry = my(rf.c);
      svg.appendChild(svgEl("circle", {
        cx: rx, cy: ry, r: 2.8, fill: "#14171C", stroke: "#9FB0C7", "stroke-width": 1.4
      }));
      svg.appendChild(svgEl("text", {
        x: rx + rf.dx, y: ry + rf.dy, "text-anchor": "middle",
        fill: "#7D899B", "font-family": "Consolas, monospace", "font-size": 9.2
      }, rf.label));
    });

    // Current point
    var px = mx(dip);
    var py = my(C);
    svg.appendChild(svgEl("line", {
      x1: px, y1: py, x2: px, y2: plot.bottom,
      stroke: "rgba(232, 163, 23, 0.55)", "stroke-width": 1, "stroke-dasharray": "3,2"
    }));
    svg.appendChild(svgEl("line", {
      x1: plot.left, y1: py, x2: px, y2: py,
      stroke: "rgba(232, 163, 23, 0.55)", "stroke-width": 1, "stroke-dasharray": "3,2"
    }));
    svg.appendChild(svgEl("circle", { cx: px, cy: py, r: 8.5, fill: "rgba(232, 163, 23, 0.22)" }));
    svg.appendChild(svgEl("circle", {
      cx: px, cy: py, r: 4.8, fill: "#E8A317", stroke: "#0B0D10", "stroke-width": 1.6
    }));

    drawMiniCallout(svg, px, py, formatInputNum(dip) + "° · C=" + formatFactor(C), plot, dip >= 50);

    svg.appendChild(svgEl("text", {
      x: plot.left + w / 2, y: 133, "text-anchor": "middle",
      fill: "#949EAD", "font-family": "Consolas, monospace", "font-size": 10.5
    }, isZh() ? "壁面倾角 dip (°) · 重力冒落/片帮" : "Surface dip (°) · Gravity fall / slabbing"));
    svg.appendChild(svgEl("text", {
      x: 13, y: plot.top + h / 2 + 4, "text-anchor": "middle",
      fill: "#949EAD", "font-family": "Consolas, monospace", "font-size": 11, "font-weight": 700
    }, "C"));
  }

  /* ========================================================================
     5. Schematic Potvin Stability Graph Renderer (SVG, Log N' vs Linear HR)
     ======================================================================== */
  var POTVIN_PLOT = {
    left: 58,
    right: 444,
    top: 20,
    bottom: 304,
    hrMin: 0,
    hrMax: 20,
    logMin: -1, // 0.1
    logMax: 3   // 1000
  };

  function potvinX(hr) {
    return POTVIN_PLOT.left + ((hr - POTVIN_PLOT.hrMin) / (POTVIN_PLOT.hrMax - POTVIN_PLOT.hrMin)) * (POTVIN_PLOT.right - POTVIN_PLOT.left);
  }

  function potvinY(nPrime) {
    var logV = Math.log(nPrime) / Math.LN10;
    var t = (logV - POTVIN_PLOT.logMin) / (POTVIN_PLOT.logMax - POTVIN_PLOT.logMin);
    return POTVIN_PLOT.bottom - t * (POTVIN_PLOT.bottom - POTVIN_PLOT.top);
  }

  function buildClippedBoundary(rawPoints, hrCap) {
    var out = [];
    for (var i = 0; i < rawPoints.length; i++) {
      if (rawPoints[i][0] <= hrCap) {
        out.push(rawPoints[i]);
      } else {
        out.push([hrCap, interpBoundaryN(rawPoints, hrCap)]);
        break;
      }
    }
    if (out[out.length - 1][0] < hrCap) {
      out.push([hrCap, interpBoundaryN(rawPoints, hrCap)]);
    }
    return out;
  }

  var ST_CLIPPED = buildClippedBoundary(BOUNDARY_ST, 20);
  var TC_CLIPPED = buildClippedBoundary(BOUNDARY_TC, 20);

  function toSvgPoints(pairs) {
    return pairs.map(function (p) {
      return potvinX(p[0]).toFixed(1) + "," + potvinY(p[1]).toFixed(1);
    }).join(" ");
  }

  function renderPotvinGraph(svg, hr, nPrime, zone) {
    clearNode(svg);
    var zh = isZh();
    var p = POTVIN_PLOT;
    var w = p.right - p.left;
    var h = p.bottom - p.top;

    // Defs: Clip path to plot box
    var defs = svgEl("defs");
    var clip = svgEl("clipPath", { id: "potvin-clip" });
    clip.appendChild(svgEl("rect", { x: p.left, y: p.top, width: w, height: h }));
    defs.appendChild(clip);
    svg.appendChild(defs);

    // Plot background
    svg.appendChild(svgEl("rect", {
      x: p.left, y: p.top, width: w, height: h, fill: "#0D1015"
    }));

    // Clipped zone group
    var zoneGroup = svgEl("g", { "clip-path": "url(#potvin-clip)" });

    // Stable zone polygon (above ST_CLIPPED)
    var stableVerts = [[0, 1000], [0, 0.1]].concat(ST_CLIPPED).concat([[20, 1000]]);
    zoneGroup.appendChild(svgEl("polygon", {
      points: toSvgPoints(stableVerts),
      fill: "rgba(38, 166, 118, 0.16)"
    }));

    // Transition zone polygon (between ST_CLIPPED and TC_CLIPPED)
    var transVerts = ST_CLIPPED.concat(TC_CLIPPED.slice().reverse());
    zoneGroup.appendChild(svgEl("polygon", {
      points: toSvgPoints(transVerts),
      fill: "rgba(232, 163, 23, 0.14)"
    }));

    // Caved zone polygon (below TC_CLIPPED)
    var cavedVerts = TC_CLIPPED.concat([[20, 0.1], [TC_CLIPPED[0][0], 0.1]]);
    zoneGroup.appendChild(svgEl("polygon", {
      points: toSvgPoints(cavedVerts),
      fill: "rgba(214, 82, 82, 0.17)"
    }));

    // Minor log horizontal gridlines
    var minorVals = [0.2, 0.5, 2, 5, 20, 50, 200, 500];
    minorVals.forEach(function (mv) {
      var yy = potvinY(mv);
      zoneGroup.appendChild(svgEl("line", {
        x1: p.left, y1: yy, x2: p.right, y2: yy,
        stroke: "rgba(148, 158, 173, 0.1)", "stroke-width": 1
      }));
    });

    // Major log horizontal gridlines
    var majorY = [0.1, 1, 10, 100, 1000];
    majorY.forEach(function (mv) {
      var yy = potvinY(mv);
      zoneGroup.appendChild(svgEl("line", {
        x1: p.left, y1: yy, x2: p.right, y2: yy,
        stroke: "rgba(148, 158, 173, 0.22)", "stroke-width": 1
      }));
    });

    // Vertical HR gridlines (every 2 m)
    for (var gx = 2; gx <= 18; gx += 2) {
      var xx = potvinX(gx);
      zoneGroup.appendChild(svgEl("line", {
        x1: xx, y1: p.top, x2: xx, y2: p.bottom,
        stroke: "rgba(148, 158, 173, 0.14)", "stroke-width": 1
      }));
    }

    // Boundary curves (exact polylines in log(N') space)
    zoneGroup.appendChild(svgEl("polyline", {
      points: toSvgPoints(ST_CLIPPED),
      fill: "none",
      stroke: "#34D399",
      "stroke-width": 2,
      "stroke-linejoin": "round"
    }));
    zoneGroup.appendChild(svgEl("polyline", {
      points: toSvgPoints(TC_CLIPPED),
      fill: "none",
      stroke: "#F87171",
      "stroke-width": 2,
      "stroke-linejoin": "round"
    }));

    // Zone text labels inside plot
    // Stable label (upper-left)
    zoneGroup.appendChild(svgEl("text", {
      x: potvinX(4.2),
      y: potvinY(220),
      "text-anchor": "middle",
      fill: "#6EE7B7",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 12,
      "font-weight": 700,
      "letter-spacing": "0.08em"
    }, zh ? "稳定区" : "STABLE"));

    // Transition label rotated along the upper-right corridor
    var tx = potvinX(14.2);
    var ty = potvinY(72);
    zoneGroup.appendChild(svgEl("text", {
      x: tx.toFixed(1),
      y: ty.toFixed(1),
      transform: "rotate(-19 " + tx.toFixed(1) + " " + ty.toFixed(1) + ")",
      "text-anchor": "middle",
      fill: "#FCD34D",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 11,
      "font-weight": 700,
      "letter-spacing": "0.08em"
    }, zh ? "过渡区" : "TRANSITION"));

    // Caved label (lower-right, explicitly noting without cable bolts)
    var cx = potvinX(14.0);
    var cy = potvinY(1.8);
    zoneGroup.appendChild(svgEl("text", {
      x: cx.toFixed(1),
      y: cy.toFixed(1),
      "text-anchor": "middle",
      fill: "#FCA5A5",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 12,
      "font-weight": 700,
      "letter-spacing": "0.08em"
    }, zh ? "垮落区" : "CAVED"));
    zoneGroup.appendChild(svgEl("text", {
      x: cx.toFixed(1),
      y: (cy + 14).toFixed(1),
      "text-anchor": "middle",
      fill: "rgba(252, 165, 165, 0.85)",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 9.8
    }, zh ? "(无锚索 / without cable bolts)" : "(without cable bolts)"));

    // Subtle schematic watermark in top-left corner
    zoneGroup.appendChild(svgEl("text", {
      x: p.left + 8,
      y: p.top + 15,
      fill: "rgba(148, 158, 173, 0.55)",
      "font-family": "Consolas, monospace",
      "font-size": 9.5,
      "font-weight": 600,
      "letter-spacing": "0.06em"
    }, zh ? "示意图 · SCHEMATIC" : "SCHEMATIC"));

    // Current operating point (clamped visually to [0.1, 1000] if outside)
    var clampedHigh = nPrime > 1000;
    var clampedLow = nPrime < 0.1;
    var plotN = clampedHigh ? 1000 : (clampedLow ? 0.1 : nPrime);
    var ptX = potvinX(Math.min(Math.max(hr, 0), 20));
    var ptY = potvinY(plotN);

    // Crosshairs
    zoneGroup.appendChild(svgEl("line", {
      x1: ptX, y1: ptY, x2: ptX, y2: p.bottom,
      stroke: "rgba(232, 163, 23, 0.65)", "stroke-width": 1.2, "stroke-dasharray": "4,3"
    }));
    zoneGroup.appendChild(svgEl("line", {
      x1: p.left, y1: ptY, x2: ptX, y2: ptY,
      stroke: "rgba(232, 163, 23, 0.65)", "stroke-width": 1.2, "stroke-dasharray": "4,3"
    }));

    // Gold point marker
    zoneGroup.appendChild(svgEl("circle", {
      cx: ptX, cy: ptY, r: 11, fill: "rgba(232, 163, 23, 0.24)"
    }));
    zoneGroup.appendChild(svgEl("circle", {
      cx: ptX, cy: ptY, r: 5.8, fill: "#E8A317", stroke: "#0B0D10", "stroke-width": 2
    }));

    // Smart callout box inside plot
    var prefix = clampedHigh ? "↑ " : (clampedLow ? "↓ " : "");
    var calloutTxt = prefix + "HR " + roundFixed(hr, 1) + " m · N′ " + formatNPrime(nPrime);
    var boxW = Math.max(128, calloutTxt.length * 6.7 + 16);
    var boxH = 22;
    var preferLeftPotvin = zone === "stable" && ptX - boxW - 12 >= p.left + 6;
    var boxX = preferLeftPotvin ? (ptX - boxW - 12) : (ptX + 12);
    var boxY = ptY - boxH - 10;

    if (boxX + boxW > p.right - 6) {
      boxX = ptX - boxW - 12;
    }
    if (boxX < p.left + 6) {
      boxX = p.left + 6;
    }
    if (boxY < p.top + 22) {
      boxY = ptY + 12;
    }
    if (boxY + boxH > p.bottom - 6) {
      boxY = p.bottom - boxH - 6;
    }

    zoneGroup.appendChild(svgEl("rect", {
      x: boxX.toFixed(1),
      y: boxY.toFixed(1),
      width: boxW.toFixed(1),
      height: boxH,
      rx: 3,
      fill: "#14171C",
      stroke: "#E8A317",
      "stroke-width": 1.2
    }));
    zoneGroup.appendChild(svgEl("text", {
      x: (boxX + boxW / 2).toFixed(1),
      y: (boxY + 14.5).toFixed(1),
      "text-anchor": "middle",
      fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.8,
      "font-weight": 700
    }, calloutTxt));

    svg.appendChild(zoneGroup);

    // Outer frame of plot area
    svg.appendChild(svgEl("rect", {
      x: p.left, y: p.top, width: w, height: h,
      fill: "none", stroke: "#374050", "stroke-width": 1.2
    }));

    // Y-axis tick marks & labels
    [0.1, 1, 10, 100, 1000].forEach(function (mv) {
      var yy = potvinY(mv);
      svg.appendChild(svgEl("line", {
        x1: p.left - 5, y1: yy, x2: p.left, y2: yy,
        stroke: "#6C7789", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: p.left - 9, y: yy + 3.8, "text-anchor": "end",
        fill: "#B4BCC9", "font-family": "Consolas, monospace", "font-size": 10.8
      }, String(mv)));
    });

    // X-axis tick marks & labels (0, 2, 4, ..., 20)
    for (var txv = 0; txv <= 20; txv += 2) {
      var txx = potvinX(txv);
      svg.appendChild(svgEl("line", {
        x1: txx, y1: p.bottom, x2: txx, y2: p.bottom + 5,
        stroke: "#6C7789", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: txx, y: p.bottom + 18, "text-anchor": "middle",
        fill: "#B4BCC9", "font-family": "Consolas, monospace", "font-size": 10.8
      }, String(txv)));
    }

    // X-axis title
    svg.appendChild(svgEl("text", {
      x: p.left + w / 2,
      y: 344,
      "text-anchor": "middle",
      fill: "#D5DCE6",
      "font-family": "Inter, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
      "font-size": 11.5,
      "font-weight": 600
    }, zh ? "水力半径 HR (m) — 越大暴露面越大 →" : "Hydraulic Radius, HR (m) — larger exposed surface →"));

    // Y-axis rotated title
    var yMid = p.top + h / 2;
    svg.appendChild(svgEl("text", {
      x: 15,
      y: yMid,
      transform: "rotate(-90 15 " + yMid + ")",
      "text-anchor": "middle",
      fill: "#D5DCE6",
      "font-family": "Inter, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
      "font-size": 11.5,
      "font-weight": 600
    }, zh ? "稳定数 N′（对数刻度）— 越大岩体越好 →" : "Stability Number, N′ (log) — better rock mass →"));
  }

  /* ========================================================================
     6. UI Wiring & Interactive Controller
     ======================================================================== */
  function initCalculator() {
    var potvinSvg = document.getElementById("potvin-svg");
    if (!potvinSvg) return;

    var fields = ["rqd", "jn", "jr", "ja", "ratio", "beta", "dip", "hr"];
    var dom = {};
    fields.forEach(function (k) {
      dom[k] = {
        group: document.getElementById("group-" + k),
        input: document.getElementById("input-" + k),
        slider: document.getElementById("slider-" + k),
        error: document.getElementById("error-" + k)
      };
    });

    var outNPrimary = document.getElementById("out-n-primary");
    var outZoneBadge = document.getElementById("out-zone-badge");
    var outZoneSentence = document.getElementById("out-zone-sentence");
    var outBarQ = document.getElementById("out-bar-q");
    var outBarA = document.getElementById("out-bar-a");
    var outBarB = document.getElementById("out-bar-b");
    var outBarC = document.getElementById("out-bar-c");
    var outBarN = document.getElementById("out-bar-n");

    var outCardQ = document.getElementById("out-card-q");
    var outCardA = document.getElementById("out-card-a");
    var outCardB = document.getElementById("out-card-b");
    var outCardC = document.getElementById("out-card-c");

    var outPotvinHr = document.getElementById("out-potvin-hr");
    var outPotvinN = document.getElementById("out-potvin-n");
    var outPotvinZone = document.getElementById("out-potvin-zone");

    var noteRqdFloor = document.getElementById("note-rqd-floor");
    var noteHighStress = document.getElementById("note-high-stress");
    var btnReset = document.getElementById("btn-reset-default");

    var chartA = document.getElementById("chart-a");
    var chartB = document.getElementById("chart-b");
    var chartC = document.getElementById("chart-c");

    var state = {
      rqd: DEFAULTS.rqd,
      jn: DEFAULTS.jn,
      jr: DEFAULTS.jr,
      ja: DEFAULTS.ja,
      ratio: DEFAULTS.ratio,
      beta: DEFAULTS.beta,
      dip: DEFAULTS.dip,
      hr: DEFAULTS.hr,
      errors: {}
    };

    function syncSliderValue(key, val) {
      var spec = FIELD_SPECS[key];
      var clamped = Math.min(spec.sliderMax, Math.max(spec.sliderMin, val));
      dom[key].slider.value = String(clamped);
    }

    function renderErrors() {
      fields.forEach(function (k) {
        var errCode = state.errors[k];
        var d = dom[k];
        if (!d || !d.group || !d.error) return;
        if (errCode) {
          d.group.classList.add("has-error");
          d.error.textContent = getErrorMessage(k, errCode);
          d.error.classList.remove("is-hidden");
        } else {
          d.group.classList.remove("has-error");
          d.error.textContent = "";
          d.error.classList.add("is-hidden");
        }
      });
    }

    function getZoneText(zone, hrStr, nStr) {
      var zh = isZh();
      if (zone === "stable") {
        return {
          badge: zh ? "稳定区 · STABLE" : "Stable Zone",
          shortLabel: zh ? "稳定区" : "Stable",
          sentence: zh
            ? "在 HR = " + hrStr + " m、N′ = " + nStr + " 处，该点落在示意 Potvin 稳定图的稳定区（plots in the stable zone of the schematic Potvin graph）。"
            : "At HR = " + hrStr + " m and N′ = " + nStr + ", this point plots in the stable zone of the schematic Potvin graph."
        };
      }
      if (zone === "transition") {
        return {
          badge: zh ? "过渡区 · TRANSITION" : "Transition Zone",
          shortLabel: zh ? "过渡区" : "Transition",
          sentence: zh
            ? "在 HR = " + hrStr + " m、N′ = " + nStr + " 处，该点落在示意 Potvin 稳定图的过渡区（plots in the transition zone of the schematic Potvin graph）。"
            : "At HR = " + hrStr + " m and N′ = " + nStr + ", this point plots in the transition zone of the schematic Potvin graph."
        };
      }
      return {
        badge: zh ? "垮落区（无锚索）· CAVED" : "Caved Zone (no cable bolts)",
        shortLabel: zh ? "垮落区（无锚索）" : "Caved (no bolts)",
        sentence: zh
          ? "在 HR = " + hrStr + " m、N′ = " + nStr + " 处，该点落在示意 Potvin 稳定图的无锚索垮落区（plots in the caved zone, without cable bolts, of the schematic Potvin graph）。"
          : "At HR = " + hrStr + " m and N′ = " + nStr + ", this point plots in the caved zone (without cable bolts) of the schematic Potvin graph."
      };
    }

    function renderAll() {
      renderErrors();

      var qp = computeQPrime(state.rqd, state.jn, state.jr, state.ja);
      var aVal = computeA(state.ratio);
      var bVal = computeB(state.beta);
      var cVal = computeC(state.dip);
      var nVal = qp * aVal * bVal * cVal;
      var zone = classifyZone(state.hr, nVal);

      var qStr = formatQPrime(qp);
      var aStr = formatFactor(aVal);
      var bStr = formatFactor(bVal);
      var cStr = formatFactor(cVal);
      var nStr = formatNPrime(nVal);
      var hrStr = roundFixed(state.hr, 1);

      // Primary Hero & Factor Bar
      outNPrimary.textContent = nStr;
      outBarQ.textContent = qStr;
      outBarA.textContent = aStr;
      outBarB.textContent = bStr;
      outBarC.textContent = cStr;
      outBarN.textContent = nStr;

      // Per-card live badges
      outCardQ.textContent = "Q′ = " + qStr;
      outCardA.textContent = "A = " + aStr;
      outCardB.textContent = "B = " + bStr;
      outCardC.textContent = "C = " + cStr;

      // Zone text & styling
      var zt = getZoneText(zone, hrStr, nStr);
      outZoneBadge.textContent = zt.badge;
      outZoneBadge.className = "zone-pill zone-" + zone;
      outZoneSentence.textContent = zt.sentence;

      // Sticky Potvin HUD
      outPotvinHr.textContent = hrStr + " m";
      outPotvinN.textContent = nStr;
      outPotvinZone.textContent = zt.shortLabel;
      outPotvinZone.className = "potvin-hud-zone is-" + zone;

      // Conditional notices
      if (noteRqdFloor) {
        noteRqdFloor.classList.toggle("is-hidden", !(state.rqd < 10));
      }
      if (noteHighStress) {
        noteHighStress.classList.toggle("is-hidden", !(state.ratio <= 2));
      }

      // Render charts
      renderMiniChartA(chartA, state.ratio, aVal);
      renderMiniChartB(chartB, state.beta, bVal);
      renderMiniChartC(chartC, state.dip, cVal);
      renderPotvinGraph(potvinSvg, state.hr, nVal, zone);
    }

    function handleTextInput(key, rawValue) {
      var res = validateField(key, rawValue);
      if (!res.valid) {
        state.errors[key] = res.code;
        renderErrors();
        return;
      }
      state.errors[key] = null;
      state[key] = res.value;
      syncSliderValue(key, res.value);
      renderAll();
    }

    // Bind input & slider sync for all 8 parameters
    fields.forEach(function (key) {
      var d = dom[key];
      var spec = FIELD_SPECS[key];

      d.input.addEventListener("input", function (ev) {
        handleTextInput(key, ev.target.value);
      });

      d.input.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowUp" && ev.key !== "ArrowDown") return;
        ev.preventDefault();
        var delta = (ev.shiftKey ? spec.step * 5 : spec.step) * (ev.key === "ArrowUp" ? 1 : -1);
        var next = state[key] + delta;
        var minBound = spec.strictMin ? spec.sliderMin : spec.min;
        next = Math.max(minBound, Math.min(spec.max, next));
        next = Math.round(next * 1000) / 1000;
        d.input.value = key === "hr" ? roundFixed(next, 1) : formatInputNum(next);
        handleTextInput(key, d.input.value);
      });

      d.slider.addEventListener("input", function (ev) {
        var num = Number(ev.target.value);
        if (!isFinite(num)) return;
        state.errors[key] = null;
        state[key] = num;
        d.input.value = key === "hr" ? roundFixed(num, 1) : formatInputNum(num);
        renderAll();
      });
    });

    // Reset to Episode 2 Defaults
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        fields.forEach(function (key) {
          state[key] = DEFAULTS[key];
          state.errors[key] = null;
          dom[key].input.value = key === "hr" ? roundFixed(DEFAULTS[key], 1) : formatInputNum(DEFAULTS[key]);
          syncSliderValue(key, DEFAULTS[key]);
        });
        renderAll();
      });
    }

    // Click inside Potvin plot area to adjust HR directly (does not block touch scroll)
    potvinSvg.addEventListener("click", function (ev) {
      var rect = potvinSvg.getBoundingClientRect();
      if (!rect.width) return;
      var vbX = ((ev.clientX - rect.left) / rect.width) * 460;
      if (vbX < POTVIN_PLOT.left || vbX > POTVIN_PLOT.right) return;
      var frac = (vbX - POTVIN_PLOT.left) / (POTVIN_PLOT.right - POTVIN_PLOT.left);
      var newHr = Math.round((frac * 20) * 10) / 10;
      newHr = Math.max(0.5, Math.min(20, newHr));
      state.hr = newHr;
      state.errors.hr = null;
      dom.hr.input.value = roundFixed(newHr, 1);
      syncSliderValue("hr", newHr);
      renderAll();
    });

    // Re-render dynamic text & SVG labels when main.js toggles <html lang="...">
    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(function () {
        renderAll();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    // Expose read-only test hook for automated verification if needed
    window.__STABILITY_CALC_DEBUG__ = {
      getState: function () {
        var qp = computeQPrime(state.rqd, state.jn, state.jr, state.ja);
        var a = computeA(state.ratio);
        var b = computeB(state.beta);
        var c = computeC(state.dip);
        var n = qp * a * b * c;
        return {
          inputs: {
            rqd: state.rqd, jn: state.jn, jr: state.jr, ja: state.ja,
            ratio: state.ratio, beta: state.beta, dip: state.dip, hr: state.hr
          },
          Qprime: qp,
          A: a,
          B: b,
          C: c,
          Nprime: n,
          zone: classifyZone(state.hr, n),
          nBoundaryST: interpBoundaryN(BOUNDARY_ST, state.hr),
          nBoundaryTC: interpBoundaryN(BOUNDARY_TC, state.hr)
        };
      }
    };

    // Initial render (plus tick after main.js resolves initial lang on DOMContentLoaded)
    setTimeout(renderAll, 0);
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", initCalculator);
})();
