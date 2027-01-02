/**
 * Mining Unit Converter (Quick Tool)
 *
 * Pure vanilla JavaScript, zero external dependencies.
 * Registers bilingual (EN / zh-Hans) strings into window.I18N before main.js runs
 * and listens for language switches via MutationObserver on <html lang="...">.
 *
 * Public standard conversion factors only — educational & quick-reference use.
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Register Bilingual Dictionary into window.I18N
     ======================================================================== */
  var CALC_I18N = {
    en: {
      "meta.title.calcUnitConverter": "Mining Unit Converter — Grade, Length, Mass, Pressure, Density & Contained Metal | Zhi (Alex) Yang",
      "meta.desc.calcUnitConverter": "Interactive bidirectional mining and geotechnical unit converter — grade (g/t, troy oz/short ton, ppm, %), length (m, ft, mm, in), mass (t, short ton, kg, lb), pressure (MPa, kPa, psi), density (t/m³, kN/m³, SG), and contained metal quick calculator.",

      "uc.intro.kicker": "Quick Tool · Bidirectional Mining Reference",
      "uc.intro.title": "Mining Unit Converter",
      "uc.intro.lead": "Instant bidirectional conversion across everyday mining and geotechnical units — grade, length, mass, rock strength & pressure, unit weight & specific gravity, plus a contained metal quick calculator. Type into either side to update the other in real time.",

      "uc.disclaimer.aria": "Educational quick-reference disclaimer",
      "uc.disclaimer.primary": "Educational & quick-reference schematic tool only — NOT for engineering design or commercial settlement.",
      "uc.disclaimer.detail": "Uses publicly available standard conversion factors only (zero site or company parameters). Always verify critical values against original assay, survey, or laboratory source data.",

      "uc.nav.aria": "Jump to conversion group",
      "uc.nav.grade": "Grade",
      "uc.nav.length": "Length",
      "uc.nav.mass": "Mass",
      "uc.nav.pressure": "Pressure / Strength",
      "uc.nav.density": "Density / SG",
      "uc.nav.metal": "Contained Metal",

      "uc.btn.reset": "Reset Examples",
      "uc.btn.clear": "Clear All",

      "uc.groups.kicker": "Bidirectional Real-Time Conversion",
      "uc.groups.title": "Standard Mining & Geotechnical Units",
      "uc.groups.pill": "Type either side · Syncs live",

      "uc.g1.title": "Grade & Assay Concentration",
      "uc.g1.tag": "4 Pairs · Troy oz & SI",
      "uc.p.gtOzt.name": "Grams / tonne ↔ Troy oz / short ton",
      "uc.p.gtOzt.leftAria": "Grade in grams per metric tonne (g/t)",
      "uc.p.gtOzt.rightAria": "Grade in troy ounces per short ton (oz/t)",
      "uc.p.gtOzt.note": "1 troy oz (31.1035 g) per short ton (0.907185 t) = 34.2857 g/t.",

      "uc.p.gtPpm.name": "Grams / tonne ↔ Parts per million",
      "uc.p.gtPpm.leftAria": "Grade in grams per tonne (g/t)",
      "uc.p.gtPpm.rightAria": "Concentration in parts per million (ppm)",
      "uc.p.gtPpm.note": "Exact 1 : 1 equivalence (1 g per 1,000,000 g = 1 ppm by mass).",

      "uc.p.pctPpm.name": "Weight percent (%) ↔ ppm",
      "uc.p.pctPpm.leftAria": "Grade in percent (%)",
      "uc.p.pctPpm.rightAria": "Concentration in ppm",
      "uc.p.pctPpm.note": "Base-metal assays (Cu, Ni, Pb, Zn) often convert between % and ppm.",

      "uc.p.pctGt.name": "Weight percent (%) ↔ g/t",
      "uc.p.pctGt.leftAria": "Grade in percent (%)",
      "uc.p.pctGt.rightAria": "Grade in grams per tonne (g/t)",
      "uc.p.pctGt.note": "1% = 10 kg/t = 10,000 g/t (exact metric definition).",

      "uc.g2.title": "Length & Drill Dimensions",
      "uc.g2.tag": "Metric ↔ Imperial",
      "uc.p.mFt.name": "Metres ↔ Feet",
      "uc.p.mFt.leftAria": "Length in metres (m)",
      "uc.p.mFt.rightAria": "Length in feet (ft)",
      "uc.p.mFt.note": "International foot: 1 ft = 0.3048 m exact (1 m = 3.28084 ft).",

      "uc.p.mmIn.name": "Millimetres ↔ Inches",
      "uc.p.mmIn.leftAria": "Length in millimetres (mm)",
      "uc.p.mmIn.rightAria": "Length in inches (in)",
      "uc.p.mmIn.note": "Useful for drill bit, bolt diameter, core size, and mesh aperture (1 mm = 0.03937 in).",

      "uc.g3.title": "Mass & Tonnage",
      "uc.g3.tag": "Metric ↔ US Short Ton",
      "uc.p.tSt.name": "Metric tonne ↔ Short ton",
      "uc.p.tSt.leftAria": "Mass in metric tonnes (t)",
      "uc.p.tSt.rightAria": "Mass in US short tons (st)",
      "uc.p.tSt.note": "1 metric tonne = 1,000 kg; 1 US short ton = 2,000 lb = 0.907185 t.",

      "uc.p.kgLb.name": "Kilograms ↔ Pounds",
      "uc.p.kgLb.leftAria": "Mass in kilograms (kg)",
      "uc.p.kgLb.rightAria": "Mass in pounds (lb)",
      "uc.p.kgLb.note": "International avoirdupois pound: 1 lb = 0.453592 kg (1 kg = 2.20462 lb).",

      "uc.g4.title": "Pressure & Rock Strength",
      "uc.g4.tag": "UCS · Stress · Pore Pressure",
      "uc.p.mpaPsi.name": "Megapascals ↔ psi",
      "uc.p.mpaPsi.leftAria": "Pressure or strength in megapascals (MPa)",
      "uc.p.mpaPsi.rightAria": "Pressure or strength in pounds per square inch (psi)",
      "uc.p.mpaPsi.note": "Common for rock UCS, in-situ stress, and shotcrete/backfill strength (1 MPa = 1,000 kPa).",

      "uc.p.kpaPsi.name": "Kilopascals ↔ psi",
      "uc.p.kpaPsi.leftAria": "Pressure in kilopascals (kPa)",
      "uc.p.kpaPsi.rightAria": "Pressure in pounds per square inch (psi)",
      "uc.p.kpaPsi.note": "Common for support pressure, barricade pressure, and water head (1 psi = 6.89476 kPa).",

      "uc.g5.title": "Unit Weight & Density",
      "uc.p.tm3Knm3.name": "Bulk density (t/m³) ↔ Unit weight (kN/m³)",
      "uc.p.tm3Knm3.leftAria": "Density in tonnes per cubic metre (t/m³)",
      "uc.p.tm3Knm3.rightAria": "Unit weight in kilonewtons per cubic metre (kN/m³)",
      "uc.p.tm3Knm3.note": "γ (kN/m³) = ρ (t/m³) × g, using standard gravity g = 9.80665 m/s².",
      "uc.sg.badge": "SG = t/m³ = g/cm³",
      "uc.sg.body": "Specific Gravity (SG) is dimensionless (ratio to pure water at 1.000 t/m³), so it is numerically equal to density in t/m³ or g/cm³. In mining practice, distinguish intact rock SG from in-situ bulk density (which includes porosity/voids) and loose broken density after swell.",

      "uc.metal.kicker": "Module 06 · Contained Metal Arithmetic",
      "uc.metal.title": "Contained Metal Quick Calculator",
      "uc.metal.takeaway": "Multiply ore tonnage (metric tonnes) by grade (g/t) to estimate in-situ contained metal in grams, kilograms, and troy ounces — a fast sanity check for stope blocks, grade-control polygons, and drill-hole summaries.",
      "uc.metal.inputsTitle": "Ore Tonnage & Grade",
      "uc.metal.tonnesLabel": "Ore Tonnage (T)",
      "uc.metal.tonnesHint": "Dry metric tonnes (example: 100,000 t)",
      "uc.metal.gradeLabel": "Head Grade (G)",
      "uc.metal.recoveryNote": "Contained metal only (100% basis). Recoverable metal requires applying mining recovery, dilution, and plant metallurgical recovery factors.",
      "uc.metal.resultsTitle": "Contained Metal Readout",
      "uc.metal.outGrams": "Contained Grams",
      "uc.metal.outGramsSub": "T (t) × G (g/t)",
      "uc.metal.outKg": "Contained Kilograms",
      "uc.metal.outKgSub": "Grams ÷ 1,000",
      "uc.metal.outOz": "Contained Troy Ounces",
      "uc.metal.eqSym": "Contained Metal = Tonnage (t) × Grade (g/t) → g / 1,000 = kg · g / 31.1035 = troy oz",
      "uc.metal.troyNoteLabel": "Troy vs. Avoirdupois:",
      "uc.metal.troyNoteBody": "Precious metals (Au, Ag, Pt, Pd) are always quoted in troy ounces (31.1035 g), heavier than the everyday avoirdupois ounce (28.3495 g).",

      "uc.refTable.kicker": "Conversion Reference",
      "uc.refTable.title": "Standard Conversion Factors Used on This Page",
      "uc.refTable.colGroup": "Category",
      "uc.refTable.colEq": "Standard Equivalence",
      "uc.refTable.r1": "1 troy oz/short ton = 34.2857 g/t · 1 g/t = 1 ppm · 1% = 10,000 ppm = 10,000 g/t",
      "uc.refTable.r2": "1 m = 3.28084 ft · 1 ft = 0.3048 m · 1 inch = 25.4 mm",
      "uc.refTable.r3": "1 metric tonne = 1.10231 short ton · 1 kg = 2.20462 lb · 1 troy oz = 31.1035 g",
      "uc.refTable.r4": "1 MPa = 145.038 psi · 1 kPa = 0.145038 psi · 1 psi = 6.89476 kPa",
      "uc.refTable.r5": "1 t/m³ = 9.80665 kN/m³ (g = 9.80665 m/s²) · SG = t/m³ = g/cm³ (numerically)",
      "uc.refTable.source": "Sources: NIST Special Publication 811 (Guide for the Use of the International System of Units), ISO 80000-1, and SME Mining Engineering Handbook.",

      "uc.related.kicker": "More Tools & References",
      "uc.related.dipTitle": "True Dip / Apparent Dip & True Thickness",
      "uc.related.dipDesc": "Quick Tool · Structural dip conversion & drillhole true thickness",
      "uc.related.hubTitle": "All Geotechnical Calculators",
      "uc.related.hubDesc": "HR / ERF, Stability Number N′, ELOS & Dilution, Q / RMR, Backfill",
      "uc.related.glossaryTitle": "Bilingual Mining & Geotech Glossary",
      "uc.related.glossaryDesc": "Search plain English & Simplified Chinese mining definitions"
    },
    "zh-Hans": {
      "meta.title.calcUnitConverter": "矿业单位换算 — 品位、长度、质量、压力、容重与金属量速算 | 杨志 Zhi (Alex) Yang",
      "meta.desc.calcUnitConverter": "双向实时矿业与岩土常用单位换算工具：涵盖品位（g/t、金衡盎司/短吨、ppm、%）、长度（m、ft、mm、inch）、质量（公吨、短吨、kg、lb）、压力与岩石强度（MPa、kPa、psi）、容重密度与比重（t/m³、kN/m³、SG）及金属量速算。",

      "uc.intro.kicker": "快速工具 · 矿业与岩土双向速查",
      "uc.intro.title": "矿业单位换算",
      "uc.intro.lead": "覆盖矿山地质、采矿与岩土工程高频单位的双向实时换算——包含品位、长度、质量、压力与强度、容重密度与比重（SG），以及矿石金属量速算。在任意一侧输入数值，另一侧自动同步更新。",

      "uc.disclaimer.aria": "教学与速查免责声明",
      "uc.disclaimer.primary": "仅作教学与速查示意，非工程设计或商务结算依据。",
      "uc.disclaimer.detail": "本页仅采用公开通用公式与国际标准换算系数，不涉及任何公司或矿山特定参数；关键数值请务必以原始化验、测量或试验数据复核。",

      "uc.nav.aria": "跳转到换算分组",
      "uc.nav.grade": "品位",
      "uc.nav.length": "长度",
      "uc.nav.mass": "质量",
      "uc.nav.pressure": "压力 / 强度",
      "uc.nav.density": "容重 / 密度",
      "uc.nav.metal": "金属量速算",

      "uc.btn.reset": "恢复默认算例",
      "uc.btn.clear": "全部清空",

      "uc.groups.kicker": "双向实时换算",
      "uc.groups.title": "矿业与岩土常用单位换算",
      "uc.groups.pill": "任一侧输入 · 另一侧同步",

      "uc.g1.title": "品位与浓度换算",
      "uc.g1.tag": "4 组 · 金衡盎司与公制",
      "uc.p.gtOzt.name": "克/吨（g/t）↔ 金衡盎司/短吨（oz/t）",
      "uc.p.gtOzt.leftAria": "品位（克/公吨 g/t）",
      "uc.p.gtOzt.rightAria": "品位（金衡盎司/短吨 oz/t）",
      "uc.p.gtOzt.note": "1 金衡盎司（31.1035 g）/ 1 美制短吨（0.907185 t）= 34.2857 g/t。",

      "uc.p.gtPpm.name": "克/吨（g/t）↔ 百万分比（ppm）",
      "uc.p.gtPpm.leftAria": "品位（克/吨 g/t）",
      "uc.p.gtPpm.rightAria": "质量浓度（ppm）",
      "uc.p.gtPpm.note": "精确 1 : 1 等值（1 g / 1,000,000 g = 1 ppm 质量比）。",

      "uc.p.pctPpm.name": "质量百分数（%）↔ ppm",
      "uc.p.pctPpm.leftAria": "品位（百分比 %）",
      "uc.p.pctPpm.rightAria": "浓度（ppm）",
      "uc.p.pctPpm.note": "铜、镍、铅、锌等基本金属化验常在 % 与 ppm 间换算。",

      "uc.p.pctGt.name": "质量百分数（%）↔ 克/吨（g/t）",
      "uc.p.pctGt.leftAria": "品位（百分比 %）",
      "uc.p.pctGt.rightAria": "品位（克/吨 g/t）",
      "uc.p.pctGt.note": "1% = 10 kg/t = 10,000 g/t（公制精确定义）。",

      "uc.g2.title": "长度与钻孔尺寸",
      "uc.g2.tag": "公制 ↔ 英制",
      "uc.p.mFt.name": "米（m）↔ 英尺（ft）",
      "uc.p.mFt.leftAria": "长度（米 m）",
      "uc.p.mFt.rightAria": "长度（英尺 ft）",
      "uc.p.mFt.note": "国际英尺标准：1 ft = 0.3048 m（精确），1 m = 3.28084 ft。",

      "uc.p.mmIn.name": "毫米（mm）↔ 英寸（inch）",
      "uc.p.mmIn.leftAria": "长度（毫米 mm）",
      "uc.p.mmIn.rightAria": "长度（英寸 in）",
      "uc.p.mmIn.note": "常用于钻头直径、锚杆规格、岩芯口径与筛网孔径（1 mm = 0.03937 in）。",

      "uc.g3.title": "质量与矿石量",
      "uc.g3.tag": "公吨 ↔ 美制短吨",
      "uc.p.tSt.name": "公吨（t）↔ 短吨（short ton）",
      "uc.p.tSt.leftAria": "质量（公吨 t）",
      "uc.p.tSt.rightAria": "质量（美制短吨 short ton）",
      "uc.p.tSt.note": "1 公吨 = 1,000 kg；1 美制短吨 = 2,000 lb = 0.907185 t。",

      "uc.p.kgLb.name": "千克（kg）↔ 磅（lb）",
      "uc.p.kgLb.leftAria": "质量（千克 kg）",
      "uc.p.kgLb.rightAria": "质量（磅 lb）",
      "uc.p.kgLb.note": "国际常衡磅标准：1 lb = 0.453592 kg，1 kg = 2.20462 lb。",

      "uc.g4.title": "压力与岩石强度",
      "uc.g4.tag": "单轴抗压 · 地应力 · 孔隙水压",
      "uc.p.mpaPsi.name": "兆帕（MPa）↔ 磅/平方英寸（psi）",
      "uc.p.mpaPsi.leftAria": "压力或强度（兆帕 MPa）",
      "uc.p.mpaPsi.rightAria": "压力或强度（psi）",
      "uc.p.mpaPsi.note": "常用于岩石 UCS、原岩应力、喷浆与充填体强度（1 MPa = 1,000 kPa）。",

      "uc.p.kpaPsi.name": "千帕（kPa）↔ 磅/平方英寸（psi）",
      "uc.p.kpaPsi.leftAria": "压力（千帕 kPa）",
      "uc.p.kpaPsi.rightAria": "压力（psi）",
      "uc.p.kpaPsi.note": "常用于支护阻力、密闭墙压力与水头压力（1 psi = 6.89476 kPa）。",

      "uc.g5.title": "容重与密度",
      "uc.p.tm3Knm3.name": "密度（t/m³）↔ 重度（kN/m³）",
      "uc.p.tm3Knm3.leftAria": "密度（吨/立方米 t/m³）",
      "uc.p.tm3Knm3.rightAria": "重度（千牛/立方米 kN/m³）",
      "uc.p.tm3Knm3.note": "γ (kN/m³) = ρ (t/m³) × g，按标准重力加速度 g = 9.80665 m/s² 换算。",
      "uc.sg.badge": "比重 SG = t/m³ = g/cm³",
      "uc.sg.body": "比重（SG）为相对 1.000 t/m³ 纯水的无量纲比值，因此在数值上与 t/m³、g/cm³ 完全相等。矿山实践中需注意区分完整岩块比重（SG）、原岩湿/干容重（含孔隙）以及爆破松散容重（考虑松散系数）。",

      "uc.metal.kicker": "模块 06 · 金属量速算",
      "uc.metal.title": "矿石金属量速算",
      "uc.metal.takeaway": "按「矿石量（公吨 t）× 品位（g/t）」快速估算矿石所含金属量，同步换算为克（g）、千克（kg）与金衡盎司（troy oz），便于采场矿块、品位控制及钻孔数据快速核对。",
      "uc.metal.inputsTitle": "输入矿石量与品位",
      "uc.metal.tonnesLabel": "矿石量（T）",
      "uc.metal.tonnesHint": "干矿公吨数（默认算例：100,000 t）",
      "uc.metal.gradeLabel": "品位（G）",
      "uc.metal.recoveryNote": "以上为原矿金属量（100% 理论含金属量）。实际可回收金属量需另行扣除采矿损失率、贫化率及选矿回收率。",
      "uc.metal.resultsTitle": "金属量换算结果",
      "uc.metal.outGrams": "金属量（克）",
      "uc.metal.outGramsSub": "矿石量 (t) × 品位 (g/t)",
      "uc.metal.outKg": "金属量（千克）",
      "uc.metal.outKgSub": "克数 ÷ 1,000",
      "uc.metal.outOz": "金属量（金衡盎司）",
      "uc.metal.eqSym": "金属量 = 矿石量 (t) × 品位 (g/t) → ÷ 1,000 得 kg · ÷ 31.1035 得金衡盎司（troy oz）",
      "uc.metal.troyNoteLabel": "金衡盎司 vs. 常衡盎司：",
      "uc.metal.troyNoteBody": "贵金属（金、银、铂、钯）计量一律采用金衡盎司（1 troy oz = 31.1035 g），重于日常常衡盎司（28.3495 g）。",

      "uc.refTable.kicker": "换算系数汇总",
      "uc.refTable.title": "本页采用的标准换算系数",
      "uc.refTable.colGroup": "分类",
      "uc.refTable.colEq": "标准换算关系",
      "uc.refTable.r1": "1 金衡盎司/短吨（oz/t）= 34.2857 g/t · 1 g/t = 1 ppm · 1% = 10,000 ppm = 10,000 g/t",
      "uc.refTable.r2": "1 m = 3.28084 ft · 1 ft = 0.3048 m · 1 英寸（in）= 25.4 mm",
      "uc.refTable.r3": "1 公吨（t）= 1.10231 短吨（short ton） · 1 kg = 2.20462 lb · 1 金衡盎司 = 31.1035 g",
      "uc.refTable.r4": "1 MPa = 145.038 psi · 1 kPa = 0.145038 psi · 1 psi = 6.89476 kPa",
      "uc.refTable.r5": "1 t/m³ = 9.80665 kN/m³（g = 9.80665 m/s²） · 比重 SG = t/m³ = g/cm³（数值相等）",
      "uc.refTable.source": "参考来源：NIST Special Publication 811（国际单位制使用指南）、ISO 80000-1 与 SME Mining Engineering Handbook。",

      "uc.related.kicker": "更多工具与学习资源",
      "uc.related.dipTitle": "真倾角 / 视倾角与真厚度换算",
      "uc.related.dipDesc": "快速工具 · 构造倾角换算与钻孔真厚度计算",
      "uc.related.hubTitle": "全部矿山与岩土互动计算器",
      "uc.related.hubDesc": "HR / ERF、稳定数 N′、ELOS 与贫化率、Q / RMR、充填计算器",
      "uc.related.glossaryTitle": "矿山与岩土双语术语表",
      "uc.related.glossaryDesc": "实时检索中英文矿业与岩土工程常用术语定义"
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
     2. Standard Conversion Constants & Pair Definitions
     ======================================================================== */
  var GT_PER_OZT = 34.2857;
  var TROY_OZ_GRAMS = 31.1035;
  var STANDARD_G = 9.80665;
  var MAX_SAFE_VALUE = 1e12;

  function isZh() {
    return document.documentElement.getAttribute("lang") === "zh-Hans";
  }

  /**
   * Add thousands commas to an integer/decimal string without scientific notation.
   */
  function addCommas(numStr) {
    var parts = numStr.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.length > 1 ? parts[0] + "." + parts[1] : parts[0];
  }

  /**
   * Format a finite non-negative number to up to maxDecimals, trimming trailing zeros.
   */
  function formatTrimmed(val, maxDecimals) {
    if (!isFinite(val)) return "";
    if (Math.abs(val) < 1e-12) return "0";
    var d = Math.max(0, Math.min(8, maxDecimals));
    var rounded = Number(val.toFixed(d));
    if (!isFinite(rounded)) return "";
    var fixed = rounded.toFixed(d);
    if (d > 0) {
      fixed = fixed.replace(/\.?0+$/, "");
    }
    if (fixed === "-0") fixed = "0";
    return addCommas(fixed);
  }

  /**
   * Engineering adaptive decimal chooser so both small factors (1 m = 3.28084 ft)
   * and standard mining values (100 m = 328.08 ft, 30 MPa = 4,351 psi) read cleanly.
   */
  function formatEng(val, rule) {
    if (!isFinite(val)) return "";
    var abs = Math.abs(val);
    if (abs < 1e-12) return "0";
    if (Math.abs(val - Math.round(val)) < 1e-6 && abs < 1e12) {
      return addCommas(String(Math.round(val)));
    }
    if (rule === "exact") {
      return formatTrimmed(val, 6);
    }
    if (rule === "fixed4") {
      return formatTrimmed(val, 4);
    }
    if (rule === "psi") {
      if (abs >= 1000) return formatTrimmed(val, 0);
      if (abs >= 10) return formatTrimmed(val, 3);
      return formatTrimmed(val, 4);
    }
    if (rule === "kpaPsi") {
      if (abs >= 1000) return formatTrimmed(val, 1);
      if (abs >= 10) return formatTrimmed(val, 2);
      if (abs >= 1) return formatTrimmed(val, 4);
      return formatTrimmed(val, 6);
    }
    if (rule === "mm") {
      if (abs >= 10) return formatTrimmed(val, 2);
      return formatTrimmed(val, 3);
    }
    if (rule === "inch") {
      if (abs >= 100) return formatTrimmed(val, 2);
      return formatTrimmed(val, 4);
    }
    // Default "metricImp": preserves 5 decimals for < 10 (e.g., 1 m = 3.28084 ft),
    // 2 decimals for 10..999.99 (e.g., 100 m = 328.08 ft), 1 decimal for >= 1000
    if (abs >= 1000) return formatTrimmed(val, 1);
    if (abs >= 10) return formatTrimmed(val, 2);
    return formatTrimmed(val, 5);
  }

  /**
   * Strict numeric parser: strips grouping commas and whitespace, rejects letters,
   * multiple decimals, scientific garbage, negatives, and out-of-range magnitudes.
   */
  function parseStrictNonNegative(raw) {
    var trimmed = String(raw == null ? "" : raw).trim();
    if (trimmed === "") {
      return { state: "empty", value: null };
    }
    var cleaned = trimmed.replace(/,/g, "").replace(/\s+/g, "");
    if (/^-/.test(cleaned)) {
      return { state: "negative", value: null };
    }
    // Allow optional leading '+', digits with optional single decimal point
    if (!/^\+?(?:\d+(?:\.\d*)?|\.\d+)$/.test(cleaned)) {
      return { state: "invalid", value: null };
    }
    var num = Number(cleaned);
    if (!isFinite(num) || isNaN(num)) {
      return { state: "invalid", value: null };
    }
    if (num < 0) {
      return { state: "negative", value: null };
    }
    if (num > MAX_SAFE_VALUE) {
      return { state: "overflow", value: null };
    }
    return { state: "ok", value: num };
  }

  function getErrorMessage(code) {
    var zh = isZh();
    if (code === "negative") {
      return zh
        ? "请输入大于或等于 0 的数值（不支持负数）。"
        : "Enter a non-negative number (0 or greater).";
    }
    if (code === "overflow") {
      return zh
        ? "数值超出速算上限（最大支持 1,000,000,000,000）。"
        : "Value exceeds supported range (max 1,000,000,000,000).";
    }
    return zh
      ? "输入格式无效，请输入纯数字（例如 5 或 34.2857）。"
      : "Invalid input — enter a valid number (e.g., 5 or 34.2857).";
  }

  /**
   * Pair registry: right = left * leftToRight
   */
  var PAIRS = {
    "gt-ozt": {
      leftToRight: 1 / GT_PER_OZT,
      rightToLeft: GT_PER_OZT,
      leftRule: "fixed4",
      rightRule: "fixed4",
      defaultLeft: "5"
    },
    "gt-ppm": {
      leftToRight: 1,
      rightToLeft: 1,
      leftRule: "exact",
      rightRule: "exact",
      defaultLeft: "5"
    },
    "pct-ppm": {
      leftToRight: 10000,
      rightToLeft: 1 / 10000,
      leftRule: "exact",
      rightRule: "exact",
      defaultLeft: "1"
    },
    "pct-gt": {
      leftToRight: 10000,
      rightToLeft: 1 / 10000,
      leftRule: "exact",
      rightRule: "exact",
      defaultLeft: "1"
    },
    "m-ft": {
      leftToRight: 3.28084,
      rightToLeft: 0.3048,
      leftRule: "metricImp",
      rightRule: "metricImp",
      defaultLeft: "100"
    },
    "mm-in": {
      leftToRight: 1 / 25.4,
      rightToLeft: 25.4,
      leftRule: "mm",
      rightRule: "inch",
      defaultLeft: "25.4"
    },
    "t-st": {
      leftToRight: 1.10231,
      rightToLeft: 1 / 1.10231,
      leftRule: "metricImp",
      rightRule: "metricImp",
      defaultLeft: "100"
    },
    "kg-lb": {
      leftToRight: 2.20462,
      rightToLeft: 1 / 2.20462,
      leftRule: "metricImp",
      rightRule: "metricImp",
      defaultLeft: "100"
    },
    "mpa-psi": {
      leftToRight: 145.038,
      rightToLeft: 1 / 145.038,
      leftRule: "metricImp",
      rightRule: "psi",
      defaultLeft: "30"
    },
    "kpa-psi": {
      leftToRight: 0.145038,
      rightToLeft: 1 / 0.145038,
      leftRule: "metricImp",
      rightRule: "kpaPsi",
      defaultLeft: "100"
    },
    "tm3-knm3": {
      leftToRight: STANDARD_G,
      rightToLeft: 1 / STANDARD_G,
      leftRule: "metricImp",
      rightRule: "metricImp",
      defaultLeft: "2.7"
    }
  };

  var METAL_DEFAULTS = {
    tonnes: "100,000",
    grade: "5"
  };

  /* ========================================================================
     3. Controller Initialization & Reactive Sync
     ======================================================================== */
  function initUnitConverter() {
    var sgLiveVal = document.getElementById("sg-live-val");
    var btnReset = document.getElementById("btn-reset-defaults");
    var btnClear = document.getElementById("btn-clear-all");

    var metalTonnesInput = document.getElementById("input-metal-tonnes");
    var metalGradeInput = document.getElementById("input-metal-grade");
    var metalTonnesGroup = document.getElementById("group-metal-tonnes");
    var metalGradeGroup = document.getElementById("group-metal-grade");
    var metalTonnesErr = document.getElementById("error-metal-tonnes");
    var metalGradeErr = document.getElementById("error-metal-grade");
    var metalGradeEquiv = document.getElementById("metal-grade-equiv");
    var outMetalG = document.getElementById("out-metal-g");
    var outMetalKg = document.getElementById("out-metal-kg");
    var outMetalOz = document.getElementById("out-metal-oz");
    var outMetalOzSub = document.getElementById("out-metal-oz-sub");
    var outMetalEq = document.getElementById("out-metal-live-eq");

    if (!metalTonnesInput || !metalGradeInput) return;

    // Track current error states so language switch refreshes localized error copy
    var pairErrorCodes = {};
    var metalErrors = { tonnes: null, grade: null };

    function getPairNodes(pairId) {
      var wrap = document.getElementById("pair-" + pairId);
      var left = document.getElementById("in-" + pairId + "-left");
      var right = document.getElementById("in-" + pairId + "-right");
      var err = document.getElementById("err-" + pairId);
      return {
        wrap: wrap,
        left: left,
        right: right,
        leftField: left ? left.closest(".conv-field") : null,
        rightField: right ? right.closest(".conv-field") : null,
        err: err
      };
    }

    function updateSgBadge(densityVal) {
      if (!sgLiveVal) return;
      if (densityVal === null || !isFinite(densityVal)) {
        sgLiveVal.textContent = "SG = —";
      } else {
        sgLiveVal.textContent = "SG = " + formatTrimmed(densityVal, 3);
      }
    }

    function setPairError(pairId, side, code) {
      var nodes = getPairNodes(pairId);
      pairErrorCodes[pairId] = code || null;
      if (!nodes.wrap || !nodes.err) return;

      if (nodes.leftField) nodes.leftField.classList.remove("is-invalid");
      if (nodes.rightField) nodes.rightField.classList.remove("is-invalid");

      if (code) {
        nodes.wrap.classList.add("has-error");
        if (side === "left" && nodes.leftField) nodes.leftField.classList.add("is-invalid");
        if (side === "right" && nodes.rightField) nodes.rightField.classList.add("is-invalid");
        nodes.err.textContent = getErrorMessage(code);
        nodes.err.classList.remove("is-hidden");
      } else {
        nodes.wrap.classList.remove("has-error");
        nodes.err.textContent = "";
        nodes.err.classList.add("is-hidden");
      }
    }

    function syncPairFromSide(pairId, side) {
      var cfg = PAIRS[pairId];
      var nodes = getPairNodes(pairId);
      if (!cfg || !nodes.left || !nodes.right) return;

      var sourceInput = side === "left" ? nodes.left : nodes.right;
      var targetInput = side === "left" ? nodes.right : nodes.left;
      var parsed = parseStrictNonNegative(sourceInput.value);

      if (parsed.state === "empty") {
        setPairError(pairId, side, null);
        targetInput.value = "";
        if (pairId === "tm3-knm3") updateSgBadge(null);
        return;
      }

      if (parsed.state !== "ok") {
        setPairError(pairId, side, parsed.state);
        targetInput.value = "—";
        if (pairId === "tm3-knm3") updateSgBadge(null);
        return;
      }

      setPairError(pairId, side, null);
      var converted = side === "left"
        ? parsed.value * cfg.leftToRight
        : parsed.value * cfg.rightToLeft;
      var targetRule = side === "left" ? cfg.rightRule : cfg.leftRule;
      targetInput.value = formatEng(converted, targetRule);

      if (pairId === "tm3-knm3") {
        var densityTm3 = side === "left" ? parsed.value : converted;
        updateSgBadge(densityTm3);
      }
    }

    // Bind bidirectional input listeners for all pairs
    Object.keys(PAIRS).forEach(function (pairId) {
      var nodes = getPairNodes(pairId);
      if (!nodes.left || !nodes.right) return;

      nodes.left.addEventListener("input", function () {
        syncPairFromSide(pairId, "left");
      });
      nodes.right.addEventListener("input", function () {
        syncPairFromSide(pairId, "right");
      });
    });

    function renderMetalError(groupEl, errEl, code) {
      if (!groupEl || !errEl) return;
      if (code) {
        groupEl.classList.add("has-error");
        errEl.textContent = getErrorMessage(code);
        errEl.classList.remove("is-hidden");
      } else {
        groupEl.classList.remove("has-error");
        errEl.textContent = "";
        errEl.classList.add("is-hidden");
      }
    }

    function updateContainedMetal() {
      var zh = isZh();
      var pT = parseStrictNonNegative(metalTonnesInput.value);
      var pG = parseStrictNonNegative(metalGradeInput.value);

      metalErrors.tonnes = (pT.state !== "ok" && pT.state !== "empty") ? pT.state : null;
      metalErrors.grade = (pG.state !== "ok" && pG.state !== "empty") ? pG.state : null;

      renderMetalError(metalTonnesGroup, metalTonnesErr, metalErrors.tonnes);
      renderMetalError(metalGradeGroup, metalGradeErr, metalErrors.grade);

      // Live grade oz/t equivalent hint
      if (metalGradeEquiv) {
        if (pG.state === "ok") {
          var ozt = pG.value / GT_PER_OZT;
          metalGradeEquiv.textContent = zh
            ? "≈ " + formatTrimmed(ozt, 4) + " 金衡盎司/短吨（oz/t）"
            : "≈ " + formatTrimmed(ozt, 4) + " troy oz/short ton";
        } else {
          metalGradeEquiv.textContent = zh
            ? "输入 g/t 品位（默认算例：5 g/t）"
            : "Enter grade in g/t (example: 5 g/t)";
        }
      }

      if (pT.state !== "ok" || pG.state !== "ok") {
        outMetalG.textContent = "—";
        outMetalKg.textContent = "—";
        outMetalOz.textContent = "—";
        outMetalOzSub.textContent = zh ? "请输入有效的矿石量与品位" : "Enter valid tonnage and grade";
        outMetalEq.textContent = zh ? "等待有效输入……" : "Awaiting valid inputs…";
        return;
      }

      var grams = pT.value * pG.value;
      var kg = grams / 1000;
      var ozExact = grams / TROY_OZ_GRAMS;

      var gStr = formatTrimmed(grams, grams >= 100 ? 0 : 2);
      var kgStr = formatTrimmed(kg, kg >= 100 ? 1 : 3);
      var ozHeadline = ozExact >= 100 ? formatTrimmed(ozExact, 0) : formatTrimmed(ozExact, 2);
      var ozDetailed = formatTrimmed(ozExact, 2);
      var tStr = formatTrimmed(pT.value, 2);
      var gradeStr = formatTrimmed(pG.value, 4);

      outMetalG.textContent = gStr + " g";
      outMetalKg.textContent = kgStr + " kg";
      outMetalOz.textContent = ozHeadline + (zh ? " 金衡盎司" : " troy oz");
      outMetalOzSub.textContent = zh
        ? "精确换算 " + ozDetailed + " troy oz（÷ 31.1035 g/oz）"
        : "Exact " + ozDetailed + " troy oz (÷ 31.1035 g/oz)";

      outMetalEq.textContent =
        tStr + " t × " + gradeStr + " g/t = " +
        gStr + " g = " + kgStr + " kg ≈ " + ozHeadline +
        (zh ? " 金衡盎司（troy oz）" : " troy oz");
    }

    metalTonnesInput.addEventListener("input", updateContainedMetal);
    metalGradeInput.addEventListener("input", updateContainedMetal);

    function resetDefaults() {
      Object.keys(PAIRS).forEach(function (pairId) {
        var nodes = getPairNodes(pairId);
        if (!nodes.left) return;
        nodes.left.value = PAIRS[pairId].defaultLeft;
        syncPairFromSide(pairId, "left");
      });
      metalTonnesInput.value = METAL_DEFAULTS.tonnes;
      metalGradeInput.value = METAL_DEFAULTS.grade;
      updateContainedMetal();
    }

    function clearAll() {
      Object.keys(PAIRS).forEach(function (pairId) {
        var nodes = getPairNodes(pairId);
        if (!nodes.left || !nodes.right) return;
        nodes.left.value = "";
        nodes.right.value = "";
        setPairError(pairId, "left", null);
      });
      updateSgBadge(null);
      metalTonnesInput.value = "";
      metalGradeInput.value = "";
      updateContainedMetal();
    }

    if (btnReset) btnReset.addEventListener("click", resetDefaults);
    if (btnClear) btnClear.addEventListener("click", clearAll);

    // Refresh localized error text & dynamic readouts on <html lang="..."> change
    function refreshDynamicCopy() {
      Object.keys(pairErrorCodes).forEach(function (pairId) {
        var code = pairErrorCodes[pairId];
        if (!code) return;
        var nodes = getPairNodes(pairId);
        if (nodes.err) nodes.err.textContent = getErrorMessage(code);
      });
      updateContainedMetal();
    }

    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(function () {
        refreshDynamicCopy();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    // Initialize with verified default examples
    resetDefaults();
    setTimeout(refreshDynamicCopy, 0);
  }

  document.addEventListener("DOMContentLoaded", initUnitConverter);
})();
