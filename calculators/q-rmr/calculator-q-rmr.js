/**
 * Q / Q′ & RMR Rock Mass Classification Interactive Calculator
 * Companion tool for Mining Terms Series — Episode 5
 *
 * Pure vanilla JS, zero external dependencies.
 * Registers calculator bilingual dictionary keys into window.I18N before main.js runs
 * and listens for language switches via MutationObserver on <html lang="...">.
 *
 * Formulas & rating tables follow standard published literature:
 * - Barton, Lien & Lunde (1974) / NGI (2015): Q = (RQD / Jn) * (Jr / Ja) * (Jw / SRF)
 * - Mathews et al. (1981) / Potvin (1988): Q' = (RQD / Jn) * (Jr / Ja)  [Jw = SRF = 1]
 * - Bieniawski (1989): Basic RMR89 = A1 + A2 + A3 + A4 + A5  (0–100, before A6 orientation)
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Register Calculator Bilingual Dictionary into Site window.I18N
     ======================================================================== */
  var CALC_I18N = {
    en: {
      "meta.title.calcQRmr": "Q / Q′ & RMR Rock Mass Classification Calculator | Zhi (Alex) Yang",
      "meta.desc.calcQRmr": "Interactive educational calculator for Barton's Q-System, Modified Q′ (Jw = SRF = 1), and Bieniawski's basic RMR89 rating table with live rock mass classification and cross-system comparison.",

      "qrmr.intro.kicker": "Interactive Calculator · Rock Mass Classification",
      "qr.scaleAria": "Logarithmic Q and Q-prime rock mass classification scale compared with linear basic RMR89 scale",
      "qrmr.intro.title": "Q / Q′ & RMR Calculator",
      "qrmr.intro.lead": "Calculate Barton’s Q-value, Modified Q′ (with Jw = SRF = 1), and Bieniawski’s basic RMR₈₉ rating side by side with live rock mass classification scales and textbook reference tables.",
      "qrmr.disclaimer": "Schematic educational tool only — not for engineering design. Formulas and basic rating tables follow published textbooks (Barton et al., 1974 / NGI, 2015; Bieniawski, 1989).",
      "qrmr.workspace.heading": "Interactive Q, Q-prime, and RMR Calculator",

      "qrmr.presets.label": "Typical Rock Mass Scenarios",
      "qrmr.presets.aria": "Typical rock mass classification scenarios",
      "qrmr.presets.massive": "Massive Hard Rock",
      "qrmr.presets.typical": "Episode 5 Example",
      "qrmr.presets.jointed": "Jointed & Stressed",
      "qrmr.presets.shear": "Fault / Shear Zone",

      "qrmr.out.qHeader": "Q-System (Barton)",
      "qrmr.out.qpHeader": "Modified Q′ (Jw = SRF = 1)",
      "qrmr.out.rmrHeader": "Basic RMR₈₉ (Bieniawski)",
      "qrmr.out.ratioLabel": "Q / Q′ Ratio",

      "qrmr.qPanel.header": "Q / Q′ System Parameters",
      "qrmr.qPanel.badge": "6 PARAMETERS",
      "qrmr.qPanel.groupBlock": "1. Relative Block Size (RQD / Jn)",
      "qrmr.qPanel.groupShear": "2. Joint Shear Strength (Jr / Ja)",
      "qrmr.qPanel.groupStress": "3. Active Stress & Water (Jw / SRF)",
      "qrmr.qPanel.qpExclusionNote": "Applies to Q only. Modified Q′ fixes Jw = 1.0 and SRF = 1.0.",

      "qrmr.q.rqdLabel": "Rock Quality Designation",
      "qrmr.q.rqdSliderAria": "Q-system RQD slider in percent",
      "qrmr.q.jnLabel": "Joint Set Number",
      "qrmr.q.jnSliderAria": "Joint set number Jn slider",
      "qrmr.q.jnSelectAria": "Jn textbook description",
      "qrmr.q.jrLabel": "Joint Roughness Number",
      "qrmr.q.jrSliderAria": "Joint roughness number Jr slider",
      "qrmr.q.jrSelectAria": "Jr textbook description",
      "qrmr.q.jaLabel": "Joint Alteration Number",
      "qrmr.q.jaSliderAria": "Joint alteration number Ja slider",
      "qrmr.q.jaSelectAria": "Ja textbook description",
      "qrmr.q.jwLabel": "Joint Water Reduction",
      "qrmr.q.jwSliderAria": "Joint water reduction factor Jw slider",
      "qrmr.q.jwSelectAria": "Jw textbook description",
      "qrmr.q.srfLabel": "Stress Reduction Factor",
      "qrmr.q.srfSliderAria": "Stress reduction factor SRF slider",
      "qrmr.q.srfSelectAria": "SRF textbook description",

      "qrmr.rmrPanel.header": "RMR₈₉ Basic Rating Parameters",
      "qrmr.rmrPanel.syncRqd": "Link RQD",
      "qrmr.rmrPanel.footnote": "Basic RMR₈₉ sums parameters A1–A5 (maximum 100) before excavation-specific discontinuity orientation adjustment (A6). Episode 5 example: basic 59, A6 −5 → 54 (fair).",

      "qrmr.rmr.a1Label": "Intact Rock Strength (UCS)",
      "qrmr.rmr.a1SliderAria": "Intact rock UCS slider in MPa",
      "qrmr.rmr.a2Label": "Drill Core Quality (RQD)",
      "qrmr.rmr.a2SliderAria": "RMR RQD slider in percent",
      "qrmr.rmr.a3Label": "Spacing of Discontinuities",
      "qrmr.rmr.a3SliderAria": "Discontinuity spacing slider in metres",
      "qrmr.rmr.a4Label": "Condition of Discontinuities",
      "qrmr.rmr.a4SliderAria": "Condition of discontinuities rating slider",
      "qrmr.rmr.a4SelectAria": "A4 discontinuity condition description",
      "qrmr.rmr.a5Label": "Groundwater Conditions",
      "qrmr.rmr.a5SliderAria": "Groundwater rating slider",
      "qrmr.rmr.a5SelectAria": "A5 groundwater condition description",
      "qrmr.unitPts": "pts",

      "qrmr.scale.header": "Classification Scales & Cross-System Comparison",
      "qrmr.scale.canvasAria": "Logarithmic Q and Q-prime rock mass classification scale compared with linear basic RMR89 scale",
      "qrmr.compare.directName": "Direct Basic RMR",
      "qrmr.compare.directDesc": "Sum of A1–A5 from Bieniawski (1989) table",
      "qrmr.compare.b76Name": "Bieniawski (1976)",
      "qrmr.compare.b95Name": "Barton (1995)",
      "qrmr.compare.explanation": "Empirical Q–RMR correlations carry wide scatter because Q and RMR weight different geological features: RMR explicitly scores intact rock UCS and joint spacing, whereas Q uses block size (RQD/Jn) and active stress (SRF). Always rate each system independently from field logging rather than substituting a correlation for design.",

      "qrmr.tables.kicker": "Textbook Reference",
      "qrmr.tables.title": "Live Rating & Classification Tables",
      "qrmr.tables.tip": "Active ratings highlight in gold · Click any RMR band to apply",
      "qrmr.tables.rmrTitle": "Bieniawski (1989) Basic RMR₈₉ Rating Table",
      "qrmr.tables.rmrCaption": "Bieniawski 1989 basic RMR parameter rating bands",
      "qrmr.tables.colParam": "Parameter",
      "qrmr.tables.colBands": "Rating Bands (Click to Set)",
      "qrmr.tables.colScore": "Active",
      "qrmr.tables.classTitle": "Rock Mass Quality Classes",
      "qrmr.tables.qCaption": "Barton Q-system nine rock mass quality classes",
      "qrmr.tables.colQRange": "Q / Q′ Range",
      "qrmr.tables.colClass": "Rock Mass Quality",
      "qrmr.tables.colActive": "Live",
      "qrmr.tables.rmrClassSub": "Bieniawski (1989) RMR₈₉ Classes",
      "qrmr.tables.rmrClassCaption": "Bieniawski 1989 five rock mass classes",
      "qrmr.tables.colRmrRange": "RMR Score",

      "qrmr.guide.kicker": "Concept Guide",
      "qrmr.guide.title": "Understanding Q, Q′ & RMR",
      "qrmr.guide.qTitle": "Barton’s Q-Value & Three Physical Ratios",
      "qrmr.guide.qP1": "Developed at the Norwegian Geotechnical Institute (Barton, Lien & Lunde, 1974), the Q-system multiplies three physical ratios across a logarithmic scale from 0.001 to 1000: block size (RQD / Jn), inter-block shear strength (Jr / Ja), and active stress & water (Jw / SRF).",
      "qrmr.guide.qP2": "Per NGI convention, when drill-core RQD is below 10% (including 0%), a nominal value of 10 is substituted so Q does not collapse to zero. Note also that NGI (1993/2015) extends SRF above 20 (up to 200–400) for severe rockbursting ground beyond this schematic range.",
      "qrmr.guide.qpTitle": "Modified Q′ & Open Stope Stability",
      "qrmr.guide.qpP1": "In the Mathews / Potvin Stability Graph Method for underground open stopes, Modified Q′ drops the third quotient by fixing Jw = 1.0 and SRF = 1.0, leaving Q′ = (RQD / Jn) × (Jr / Ja).",
      "qrmr.guide.qpP2": "Why remove SRF? Because induced stope wall stresses are accounted for separately through the rock stress factor A inside the Modified Stability Number N′ = Q′ × A × B × C — preventing stress from being double-counted.",
      "qrmr.guide.rmrTitle": "Bieniawski’s Basic RMR₈₉ vs. Q",
      "qrmr.guide.rmrP1": "Bieniawski’s Rock Mass Rating (RMR₈₉) adds five basic field parameters on a linear 0–100 scale: intact rock UCS (0–15), RQD (3–20), discontinuity spacing (5–20), discontinuity condition (0–30), and groundwater (0–15).",
      "qrmr.guide.rmrP2": "Unlike Q, basic RMR₈₉ directly scores intact rock strength and joint spacing while omitting stress (SRF). Excavation-specific joint orientation adjustment (A6) is applied separately for tunnels, slopes, or foundations.",

      "qrmr.ep.badge": "EP 05",
      "qrmr.ep.status": "COMING IN 2027",
      "qrmr.ep.title": "Mining Terms Video Series — Episode 5",
      "qrmr.ep.desc": "Companion interactive tool for Episode 5 covering rock mass classification — how Q, Q′, and RMR turn core logging and mapping observations into comparable rock mass ratings.",
      "qrmr.ep.cta": "Explore Mining Terms Series & Glossary",

      "qrmr.refs.kicker": "References",
      "qrmr.refs.title": "Key Geotechnical Literature"
    },

    "zh-Hans": {
      "meta.title.calcQRmr": "Q / Q′ 与 RMR 岩体质量分级互动计算器 | 杨志 Zhi (Alex) Yang",
      "meta.desc.calcQRmr": "面向教学示意的 Barton Q 系统、修正 Q′（Jw = SRF = 1）与 Bieniawski RMR89 基础评分表互动计算器，实时显示岩体等级与双体系对比。",

      "qrmr.intro.kicker": "互动计算器 · 岩体质量分级",
      "qr.scaleAria": "Q 与 Q′ 岩体分级对数刻度与基础 RMR89 线性刻度对比",
      "qrmr.intro.title": "Q / Q′ 与 RMR 计算器",
      "qrmr.intro.lead": "同屏实时计算 Barton Q 值、修正 Q′（Jw = SRF = 1）及 Bieniawski 基础 RMR₈₉ 评分，直观呈现岩体等级刻度尺、双体系对比与公开教材评分表。",
      "qrmr.disclaimer": "本工具仅为教学示意，不得用于工程设计。公式与基础评分表依据公开岩土教材（Barton et al., 1974 / NGI, 2015；Bieniawski, 1989）。",
      "qrmr.workspace.heading": "Q、Q′ 与 RMR 互动计算器",

      "qrmr.presets.label": "典型岩体算例",
      "qrmr.presets.aria": "快速选择典型岩体分级算例",
      "qrmr.presets.massive": "完整坚硬块状岩体",
      "qrmr.presets.typical": "第 5 集算例",
      "qrmr.presets.jointed": "节理发育+中等应力",
      "qrmr.presets.shear": "断层 / 剪切破碎带",

      "qrmr.out.qHeader": "Q 系统（Barton）",
      "qrmr.out.qpHeader": "修正 Q′（Jw = SRF = 1）",
      "qrmr.out.rmrHeader": "基础 RMR₈₉（Bieniawski）",
      "qrmr.out.ratioLabel": "Q / Q′ 比值",

      "qrmr.qPanel.header": "Q / Q′ 系统输入参数",
      "qrmr.qPanel.badge": "6 项参数",
      "qrmr.qPanel.groupBlock": "1. 岩体相对块度（RQD / Jn）",
      "qrmr.qPanel.groupShear": "2. 节理面抗剪特性（Jr / Ja）",
      "qrmr.qPanel.groupStress": "3. 有效应力与水文条件（Jw / SRF）",
      "qrmr.qPanel.qpExclusionNote": "仅参与 Q 值计算；修正 Q′ 固定令 Jw = 1.0、SRF = 1.0。",

      "qrmr.q.rqdLabel": "岩石质量指标",
      "qrmr.q.rqdSliderAria": "Q 系统 RQD 滑杆（百分比）",
      "qrmr.q.jnLabel": "节理组数系数",
      "qrmr.q.jnSliderAria": "节理组数系数 Jn 滑杆",
      "qrmr.q.jnSelectAria": "Jn 教材典型描述",
      "qrmr.q.jrLabel": "节理粗糙度系数",
      "qrmr.q.jrSliderAria": "节理粗糙度系数 Jr 滑杆",
      "qrmr.q.jrSelectAria": "Jr 教材典型描述",
      "qrmr.q.jaLabel": "节理蚀变系数",
      "qrmr.q.jaSliderAria": "节理蚀变系数 Ja 滑杆",
      "qrmr.q.jaSelectAria": "Ja 教材典型描述",
      "qrmr.q.jwLabel": "节理水折减系数",
      "qrmr.q.jwSliderAria": "节理水折减系数 Jw 滑杆",
      "qrmr.q.jwSelectAria": "Jw 教材典型描述",
      "qrmr.q.srfLabel": "应力折减系数",
      "qrmr.q.srfSliderAria": "应力折减系数 SRF 滑杆",
      "qrmr.q.srfSelectAria": "SRF 教材典型描述",

      "qrmr.rmrPanel.header": "RMR₈₉ 基础评分表参数",
      "qrmr.rmrPanel.syncRqd": "同步 RQD",
      "qrmr.rmrPanel.footnote": "基础 RMR₈₉ 为 A1–A5 五项之和（满分 100），不含产状修正项（A6）。第 5 集算例：基础分 59，A6 −5 → 54（fair）。",

      "qrmr.rmr.a1Label": "完整岩石单轴抗压强度 (UCS)",
      "qrmr.rmr.a1SliderAria": "完整岩石 UCS 滑杆（MPa）",
      "qrmr.rmr.a2Label": "钻孔岩心质量指标 (RQD)",
      "qrmr.rmr.a2SliderAria": "RMR 的 RQD 滑杆（百分比）",
      "qrmr.rmr.a3Label": "结构面间距",
      "qrmr.rmr.a3SliderAria": "结构面间距滑杆（米）",
      "qrmr.rmr.a4Label": "结构面条件",
      "qrmr.rmr.a4SliderAria": "结构面条件评分滑杆",
      "qrmr.rmr.a4SelectAria": "A4 结构面条件教材描述",
      "qrmr.rmr.a5Label": "地下水条件",
      "qrmr.rmr.a5SliderAria": "地下水条件评分滑杆",
      "qrmr.rmr.a5SelectAria": "A5 地下水条件教材描述",
      "qrmr.unitPts": "分",

      "qrmr.scale.header": "岩体质量分级刻度与双体系对比",
      "qrmr.scale.canvasAria": "对数 Q 与 Q′ 岩体质量刻度与线性基础 RMR89 刻度对比示意图",
      "qrmr.compare.directName": "直接基础 RMR",
      "qrmr.compare.directDesc": "按 Bieniawski (1989) 评分表 A1–A5 直接相加",
      "qrmr.compare.b76Name": "Bieniawski (1976)",
      "qrmr.compare.b95Name": "Barton (1995)",
      "qrmr.compare.explanation": "Q 与 RMR 之间的经验换算公式存在较大离散性，因为两套体系侧重不同：RMR 显式计入完整岩石 UCS 与结构面间距，而 Q 系统关注块度比（RQD/Jn）与地应力（SRF）。工程应用中应根据现场编录独立评分，切勿用经验公式替代实测分级。",

      "qrmr.tables.kicker": "公开教材参考",
      "qrmr.tables.title": "实时联动评分表与岩体等级表",
      "qrmr.tables.tip": "当前生效区间金色高亮 · 点击任意 RMR 区间可直接应用",
      "qrmr.tables.rmrTitle": "Bieniawski (1989) 基础 RMR₈₉ 评分表",
      "qrmr.tables.rmrCaption": "Bieniawski 1989 基础 RMR 参数评分区间表",
      "qrmr.tables.colParam": "评分参数",
      "qrmr.tables.colBands": "教材区间与分值（点击快速套用）",
      "qrmr.tables.colScore": "当前分",
      "qrmr.tables.classTitle": "岩体质量等级对照表",
      "qrmr.tables.qCaption": "Barton Q 系统九级岩体质量分类表",
      "qrmr.tables.colQRange": "Q / Q′ 范围",
      "qrmr.tables.colClass": "岩体质量等级",
      "qrmr.tables.colActive": "当前",
      "qrmr.tables.rmrClassSub": "Bieniawski (1989) RMR₈₉ 五级分类",
      "qrmr.tables.rmrClassCaption": "Bieniawski 1989 五级岩体分类表",
      "qrmr.tables.colRmrRange": "RMR 分值",

      "qrmr.guide.kicker": "概念讲解",
      "qrmr.guide.title": "理解 Q、Q′ 与 RMR",
      "qrmr.guide.qTitle": "Barton Q 值与三组物理比值",
      "qrmr.guide.qP1": "由挪威岩土工程研究所（Barton, Lien & Lunde, 1974）提出的 Q 系统，在对数尺度（0.001 至 1000）上将三组物理意义明确的比值相乘：岩体块度（RQD / Jn）、块体间抗剪特性（Jr / Ja）以及有效应力与水文条件（Jw / SRF）。",
      "qrmr.guide.qP2": "按 NGI 教材惯例，当钻孔 RQD 低于 10%（包括 0%）时，公式中以名义值 10 代入，避免 Q 坍缩为零。此外，NGI (1993/2015) 在极端岩爆工况下将 SRF 扩展至 20 以上（可达 200–400），本示意滑杆覆盖经典 0.5–20 范围。",
      "qrmr.guide.qpTitle": "修正 Q′ 与空场法采场稳定性",
      "qrmr.guide.qpP1": "在地下空场法 Mathews / Potvin 稳定图法中，修正岩体质量指标 Q′ 令 Jw = 1.0 且 SRF = 1.0，保留前两项乘积：Q′ = (RQD / Jn) × (Jr / Ja)。",
      "qrmr.guide.qpP2": "之所以剔除 SRF，是因为采场暴露面的诱导应力会在修正稳定数 N′ = Q′ × A × B × C 中通过应力系数 A 单独考虑，从而避免地应力效应被重复折减。",
      "qrmr.guide.rmrTitle": "Bieniawski 基础 RMR₈₉ 与 Q 系统对比",
      "qrmr.guide.rmrP1": "Bieniawski 岩体质量分级（RMR₈₉）采用 0–100 线性累加评分，基础分包含五项：完整岩石 UCS（0–15 分）、RQD（3–20 分）、结构面间距（5–20 分）、结构面条件（0–30 分）与地下水条件（0–15 分）。",
      "qrmr.guide.rmrP2": "与 Q 系统不同，基础 RMR₈₉ 直接计入完整岩石强度与裂隙间距，不包含原岩应力（SRF）；针对巷道、边坡或基础的结构面产状修正项（A6）需结合具体开挖方向另行扣减。",

      "qrmr.ep.badge": "EP 05",
      "qrmr.ep.status": "2027 即将上线",
      "qrmr.ep.title": "Mining Terms 矿山术语系列 — 第 05 集",
      "qrmr.ep.desc": "Mining Terms 第 05 集配套互动计算器，聚焦岩体质量分级体系，直观展示 Q、Q′ 与 RMR 如何将岩心编录与现场地质素描转化为可对比的岩体分级指标。",
      "qrmr.ep.cta": "浏览矿山术语系列与双语术语表",

      "qrmr.refs.kicker": "参考文献",
      "qrmr.refs.title": "经典岩土工程文献"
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
     2. Published Textbook Lookup Tables & Presets
     ======================================================================== */
  var PRESETS = {
    massive: {
      qRqd: 92, jn: 2, jr: 3, ja: 1, jw: 1, srf: 1,
      ucs: 180, rmrRqd: 92, spacing: 1.2, cond: 25, water: 15
    },
    typical: {
      // Episode 5 worked example: Q = Q' = 2.5 (poor); basic RMR89 = 59,
      // with A6 orientation adjustment -5 (fair, 54) applied separately.
      qRqd: 80, jn: 12, jr: 1.5, ja: 4, jw: 1, srf: 1,
      ucs: 120, rmrRqd: 80, spacing: 0.40, cond: 10, water: 10
    },
    jointed: {
      qRqd: 60, jn: 9, jr: 1.5, ja: 2, jw: 0.66, srf: 2.5,
      ucs: 75, rmrRqd: 60, spacing: 0.25, cond: 18, water: 7
    },
    shear: {
      qRqd: 20, jn: 15, jr: 1, ja: 6, jw: 0.5, srf: 10,
      ucs: 18, rmrRqd: 20, spacing: 0.05, cond: 8, water: 4
    }
  };

  var SELECT_OPTIONS = {
    jn: [
      { v: 0.5, en: "0.5 — Massive, no or very few joints", zh: "0.5 — 块状完整，无或极少节理" },
      { v: 1.0, en: "1.0 — Massive, occasional random joints", zh: "1.0 — 块状，偶见少量随机节理" },
      { v: 2.0, en: "2.0 — One joint set", zh: "2.0 — 1 组节理" },
      { v: 3.0, en: "3.0 — One joint set plus random joints", zh: "3.0 — 1 组节理 + 随机节理" },
      { v: 4.0, en: "4.0 — Two joint sets", zh: "4.0 — 2 组节理" },
      { v: 6.0, en: "6.0 — Two joint sets plus random joints", zh: "6.0 — 2 组节理 + 随机节理" },
      { v: 9.0, en: "9.0 — Three joint sets", zh: "9.0 — 3 组节理" },
      { v: 12.0, en: "12.0 — Three joint sets plus random joints", zh: "12.0 — 3 组节理 + 随机节理" },
      { v: 15.0, en: "15.0 — Four or more joint sets, heavily jointed", zh: "15.0 — 4 组及以上节理，强烈裂隙化" },
      { v: 20.0, en: "20.0 — Crushed rock, earthlike", zh: "20.0 — 碎裂岩体，土状" }
    ],
    jr: [
      { v: 4.0, en: "4.0 — Discontinuous joints", zh: "4.0 — 不连续节理" },
      { v: 3.0, en: "3.0 — Rough or irregular, undulating", zh: "3.0 — 粗糙或不规则，波状" },
      { v: 2.0, en: "2.0 — Smooth, undulating", zh: "2.0 — 光滑，波状" },
      { v: 1.5, en: "1.5 — Slickensided undulating / Rough planar", zh: "1.5 — 擦痕波状 / 粗糙平直" },
      { v: 1.0, en: "1.0 — Smooth planar / Clay-filled (no wall contact)", zh: "1.0 — 光滑平直 / 含泥质充填无岩壁接触" },
      { v: 0.5, en: "0.5 — Slickensided, planar", zh: "0.5 — 擦痕，平直" }
    ],
    ja: [
      { v: 0.75, en: "0.75 — Tightly healed, hard non-softening filling", zh: "0.75 — 紧密愈合、坚硬不软化充填" },
      { v: 1.0, en: "1.0 — Unaltered joint walls, surface staining only", zh: "1.0 — 未蚀变节理面，仅表面染色" },
      { v: 2.0, en: "2.0 — Slightly altered walls, non-softening coatings", zh: "2.0 — 轻微蚀变，无软化矿物膜" },
      { v: 3.0, en: "3.0 — Silty or sandy-clay coatings, minor clay", zh: "3.0 — 粉砂或砂质黏土薄膜（少量黏土）" },
      { v: 4.0, en: "4.0 — Softening / low-friction clay coatings (chlorite/talc)", zh: "4.0 — 软化或低摩阻黏土涂层（绿泥石/滑石等）" },
      { v: 6.0, en: "6.0 — Over-consolidated non-softening clay filling (<5 mm)", zh: "6.0 — 强超固结不软化黏土充填（<5 mm）" },
      { v: 8.0, en: "8.0 — Medium/low consolidation softening clay (<5 mm)", zh: "8.0 — 中低超固结软化黏土充填（<5 mm）" },
      { v: 12.0, en: "12.0 — Swelling-clay fillings (<5 mm) / thick crushed zones", zh: "12.0 — 膨胀性黏土充填（<5 mm）或厚碎裂带" },
      { v: 15.0, en: "15.0 — Thick continuous bands of clay & crushed rock", zh: "15.0 — 厚层连续黏土及碎裂岩带" },
      { v: 20.0, en: "20.0 — Thick continuous swelling-clay & gouge zones", zh: "20.0 — 极厚连续膨胀泥与断层泥带" }
    ],
    jw: [
      { v: 1.0, en: "1.00 — Dry excavation or minor inflow (<5 L/min)", zh: "1.00 — 干燥或局部极少量渗水（<5 L/min）" },
      { v: 0.66, en: "0.66 — Medium inflow/pressure, occasional outwash", zh: "0.66 — 中等涌水/水压，偶有充填物冲刷" },
      { v: 0.5, en: "0.50 — Large inflow/high pressure, unfilled joints", zh: "0.50 — 坚硬岩体未充填节理大涌水或高压" },
      { v: 0.33, en: "0.33 — Large inflow/high pressure, considerable outwash", zh: "0.33 — 大涌水或高压，充填物明显冲刷" },
      { v: 0.2, en: "0.20 — Exceptionally high inflow at blasting, decaying", zh: "0.20 — 爆破时特大涌水，随时间衰减" },
      { v: 0.1, en: "0.10 — Exceptionally high inflow/pressure, sustained", zh: "0.10 — 持续特大涌水或极高水压" },
      { v: 0.05, en: "0.05 — Extreme sustained water inflow / pressure", zh: "0.05 — 极端持续特大涌水/高压" }
    ],
    srf: [
      { v: 0.5, en: "0.5 — High strength, favourable medium stress", zh: "0.5 — 高强度岩体，有利中等应力条件" },
      { v: 1.0, en: "1.0 — Medium stress, favourable stress condition", zh: "1.0 — 中等应力，有利应力条件（常规）" },
      { v: 2.5, en: "2.5 — Low stress near surface (open joints) / high tight", zh: "2.5 — 近地表低应力（张开节理）或高应力紧密岩体" },
      { v: 5.0, en: "5.0 — Single weakness zone (≤50 m) / moderate slabbing", zh: "5.0 — 单条软弱带（≤50 m）或中等片帮" },
      { v: 7.5, en: "7.5 — Multiple shear zones (clay-free), loose rock", zh: "7.5 — 多条无泥剪切带，围岩松动" },
      { v: 10.0, en: "10.0 — Multiple weakness zones w/ clay / mild squeezing", zh: "10.0 — 多条含泥软弱带 / 轻度挤压变形" },
      { v: 15.0, en: "15.0 — Heavy squeezing rock pressure / swelling", zh: "15.0 — 强挤压变形压力 / 明显膨胀岩体" },
      { v: 20.0, en: "20.0 — Extreme squeezing or multiple crushed zones", zh: "20.0 — 极强挤压或严重多条破碎带（经典上限）" }
    ],
    cond: [
      { v: 30, en: "30 — Very rough, discontinuous, no separation, unweathered", zh: "30 — 极粗糙、不连续、无张开、未风化岩壁" },
      { v: 25, en: "25 — Slightly rough, separation <1 mm, slightly weathered", zh: "25 — 微粗糙、张开度 <1 mm、微风化岩壁" },
      { v: 20, en: "20 — Slightly rough, separation <1 mm, highly weathered", zh: "20 — 微粗糙、张开度 <1 mm、强风化岩壁" },
      { v: 10, en: "10 — Slickensided / gouge <5 mm / separation 1–5 mm", zh: "10 — 擦痕面 / 断层泥 <5 mm / 张开 1–5 mm 贯通" },
      { v: 0, en: "0 — Soft gouge >5 mm or separation >5 mm, continuous", zh: "0 — 软泥 >5 mm 或张开 >5 mm，连续贯通" }
    ],
    water: [
      { v: 15, en: "15 — Completely dry (inflow 0 L/min)", zh: "15 — 完全干燥（涌水量 0 L/min）" },
      { v: 10, en: "10 — Damp (inflow <10 L/min)", zh: "10 — 潮湿（涌水量 <10 L/min）" },
      { v: 7, en: "7 — Wet (inflow 10–25 L/min)", zh: "7 — 湿润（涌水量 10–25 L/min）" },
      { v: 4, en: "4 — Dripping (inflow 25–125 L/min)", zh: "4 — 滴水（涌水量 25–125 L/min）" },
      { v: 0, en: "0 — Flowing (inflow >125 L/min)", zh: "0 — 涌水（涌水量 >125 L/min）" }
    ]
  };

  var Q_CLASSES = [
    { id: "exc-good", min: 400, max: Infinity, rangeEn: "≥ 400", rangeZh: "≥ 400", en: "Exceptionally Good", zh: "特优岩体", shortEn: "Ex.G", shortZh: "特优", tone: "tone-excellent", color: "#34D399" },
    { id: "ext-good", min: 100, max: 400, rangeEn: "100 – 400", rangeZh: "100 – 400", en: "Extremely Good", zh: "极好岩体", shortEn: "EG", shortZh: "极好", tone: "tone-excellent", color: "#2BB686" },
    { id: "very-good", min: 40, max: 100, rangeEn: "40 – 100", rangeZh: "40 – 100", en: "Very Good", zh: "很好岩体", shortEn: "VG", shortZh: "很好", tone: "tone-good", color: "#2A9D7A" },
    { id: "good", min: 10, max: 40, rangeEn: "10 – 40", rangeZh: "10 – 40", en: "Good", zh: "良好岩体", shortEn: "Good", shortZh: "良好", tone: "tone-good", color: "#3C8E78" },
    { id: "fair", min: 4, max: 10, rangeEn: "4 – 10", rangeZh: "4 – 10", en: "Fair", zh: "一般岩体", shortEn: "Fair", shortZh: "一般", tone: "tone-fair", color: "#C98D18" },
    { id: "poor", min: 1, max: 4, rangeEn: "1 – 4", rangeZh: "1 – 4", en: "Poor", zh: "差岩体", shortEn: "Poor", shortZh: "差", tone: "tone-poor", color: "#C9722E" },
    { id: "very-poor", min: 0.1, max: 1, rangeEn: "0.1 – 1", rangeZh: "0.1 – 1", en: "Very Poor", zh: "很差岩体", shortEn: "VP", shortZh: "很差", tone: "tone-vpoor", color: "#BA5349" },
    { id: "ext-poor", min: 0.01, max: 0.1, rangeEn: "0.01 – 0.1", rangeZh: "0.01 – 0.1", en: "Extremely Poor", zh: "极差岩体", shortEn: "EP", shortZh: "极差", tone: "tone-vpoor", color: "#9C3F3B" },
    { id: "exc-poor", min: -Infinity, max: 0.01, rangeEn: "< 0.01", rangeZh: "< 0.01", en: "Exceptionally Poor", zh: "异常差岩体", shortEn: "Ex.P", shortZh: "异常差", tone: "tone-vpoor", color: "#7B2F2F" }
  ];

  var RMR_CLASSES = [
    { id: "class-1", min: 81, max: 100, range: "81 – 100", en: "Class I · Very Good", zh: "I 级 · 极好岩体", shortEn: "I · Very Good", tinyEn: "I (VG)", roman: "I", shortZh: "I 极好", tinyZh: "I", tone: "tone-excellent", color: "#2BB686" },
    { id: "class-2", min: 61, max: 80, range: "61 – 80", en: "Class II · Good", zh: "II 级 · 良好岩体", shortEn: "II · Good", tinyEn: "II (G)", roman: "II", shortZh: "II 良好", tinyZh: "II", tone: "tone-good", color: "#3C8E78" },
    { id: "class-3", min: 41, max: 60, range: "41 – 60", en: "Class III · Fair", zh: "III 级 · 一般岩体", shortEn: "III · Fair", tinyEn: "III (F)", roman: "III", shortZh: "III 一般", tinyZh: "III", tone: "tone-fair", color: "#C98D18" },
    { id: "class-4", min: 21, max: 40, range: "21 – 40", en: "Class IV · Poor", zh: "IV 级 · 差岩体", shortEn: "IV · Poor", tinyEn: "IV (P)", roman: "IV", shortZh: "IV 差", tinyZh: "IV", tone: "tone-poor", color: "#C9722E" },
    { id: "class-5", min: 0, max: 20, range: "0 – 20", en: "Class V · Very Poor", zh: "V 级 · 极差岩体", shortEn: "V · Very Poor", tinyEn: "V (VP)", roman: "V", shortZh: "V 极差", tinyZh: "V", tone: "tone-vpoor", color: "#A94442" }
  ];

  var RMR_TABLE_SPEC = [
    {
      key: "ucs",
      code: "A1",
      maxPts: 15,
      en: "Intact Rock UCS",
      zh: "完整岩石 UCS",
      bands: [
        { labelEn: ">250 MPa", labelZh: ">250 MPa", pts: 15, applyVal: 270 },
        { labelEn: "100–250", labelZh: "100–250", pts: 12, applyVal: 150 },
        { labelEn: "50–100", labelZh: "50–100", pts: 7, applyVal: 75 },
        { labelEn: "25–50", labelZh: "25–50", pts: 4, applyVal: 35 },
        { labelEn: "5–25", labelZh: "5–25", pts: 2, applyVal: 15 },
        { labelEn: "1–5", labelZh: "1–5", pts: 1, applyVal: 3 },
        { labelEn: "<1 MPa", labelZh: "<1 MPa", pts: 0, applyVal: 0.5 }
      ]
    },
    {
      key: "rmrRqd",
      code: "A2",
      maxPts: 20,
      en: "Drill Core RQD",
      zh: "岩心 RQD",
      bands: [
        { labelEn: "90–100%", labelZh: "90–100%", pts: 20, applyVal: 95 },
        { labelEn: "75–90%", labelZh: "75–90%", pts: 17, applyVal: 82 },
        { labelEn: "50–75%", labelZh: "50–75%", pts: 13, applyVal: 62 },
        { labelEn: "25–50%", labelZh: "25–50%", pts: 8, applyVal: 38 },
        { labelEn: "<25%", labelZh: "<25%", pts: 3, applyVal: 15 }
      ]
    },
    {
      key: "spacing",
      code: "A3",
      maxPts: 20,
      en: "Joint Spacing",
      zh: "结构面间距",
      bands: [
        { labelEn: ">2.0 m", labelZh: ">2.0 m", pts: 20, applyVal: 2.2 },
        { labelEn: "0.6–2.0 m", labelZh: "0.6–2.0 m", pts: 15, applyVal: 1.2 },
        { labelEn: "0.2–0.6 m", labelZh: "0.2–0.6 m", pts: 10, applyVal: 0.4 },
        { labelEn: "0.06–0.2 m", labelZh: "0.06–0.2 m", pts: 8, applyVal: 0.12 },
        { labelEn: "<0.06 m", labelZh: "<0.06 m", pts: 5, applyVal: 0.04 }
      ]
    },
    {
      key: "cond",
      code: "A4",
      maxPts: 30,
      en: "Joint Condition",
      zh: "结构面条件",
      bands: [
        { labelEn: "Very rough", labelZh: "极粗糙闭合", pts: 30, applyVal: 30 },
        { labelEn: "Sl. rough <1mm", labelZh: "微粗糙<1mm", pts: 25, applyVal: 25 },
        { labelEn: "Weathered <1mm", labelZh: "风化<1mm", pts: 20, applyVal: 20 },
        { labelEn: "Slick / <5mm", labelZh: "擦痕/泥<5mm", pts: 10, applyVal: 10 },
        { labelEn: "Gouge >5mm", labelZh: "软泥>5mm", pts: 0, applyVal: 0 }
      ]
    },
    {
      key: "water",
      code: "A5",
      maxPts: 15,
      en: "Groundwater",
      zh: "地下水条件",
      bands: [
        { labelEn: "Dry", labelZh: "完全干燥", pts: 15, applyVal: 15 },
        { labelEn: "Damp", labelZh: "潮湿", pts: 10, applyVal: 10 },
        { labelEn: "Wet", labelZh: "湿润", pts: 7, applyVal: 7 },
        { labelEn: "Dripping", labelZh: "滴水", pts: 4, applyVal: 4 },
        { labelEn: "Flowing", labelZh: "涌水", pts: 0, applyVal: 0 }
      ]
    }
  ];

  /* ========================================================================
     3. Pure Geotechnical Math Engine
     ======================================================================== */
  function computeQSystem(rqd, jn, jr, ja, jw, srf) {
    var effRqd = rqd < 10 ? 10 : rqd;
    var blockSize = effRqd / jn;
    var shearStrength = jr / ja;
    var activeStress = jw / srf;
    var qPrime = blockSize * shearStrength;
    var q = qPrime * activeStress;
    return {
      effRqd: effRqd,
      rqdFloored: rqd < 10,
      blockSize: blockSize,
      shearStrength: shearStrength,
      activeStress: activeStress,
      qPrime: qPrime,
      q: q
    };
  }

  function classifyQ(val) {
    for (var i = 0; i < Q_CLASSES.length; i++) {
      var c = Q_CLASSES[i];
      if (val >= c.min && val < c.max) return c;
    }
    return Q_CLASSES[Q_CLASSES.length - 1];
  }

  function rateA1(ucs) {
    if (ucs > 250) return { pts: 15, bandIdx: 0 };
    if (ucs >= 100) return { pts: 12, bandIdx: 1 };
    if (ucs >= 50) return { pts: 7, bandIdx: 2 };
    if (ucs >= 25) return { pts: 4, bandIdx: 3 };
    if (ucs >= 5) return { pts: 2, bandIdx: 4 };
    if (ucs >= 1) return { pts: 1, bandIdx: 5 };
    return { pts: 0, bandIdx: 6 };
  }

  function rateA2(rqd) {
    if (rqd >= 90) return { pts: 20, bandIdx: 0 };
    if (rqd >= 75) return { pts: 17, bandIdx: 1 };
    if (rqd >= 50) return { pts: 13, bandIdx: 2 };
    if (rqd >= 25) return { pts: 8, bandIdx: 3 };
    return { pts: 3, bandIdx: 4 };
  }

  function rateA3(spacingM) {
    if (spacingM > 2.0) return { pts: 20, bandIdx: 0 };
    if (spacingM >= 0.6) return { pts: 15, bandIdx: 1 };
    if (spacingM >= 0.2) return { pts: 10, bandIdx: 2 };
    if (spacingM >= 0.06) return { pts: 8, bandIdx: 3 };
    return { pts: 5, bandIdx: 4 };
  }

  function rateA4(condPts) {
    var idx = 4;
    if (condPts >= 28) idx = 0;
    else if (condPts >= 23) idx = 1;
    else if (condPts >= 15) idx = 2;
    else if (condPts >= 5) idx = 3;
    return { pts: condPts, bandIdx: idx };
  }

  function rateA5(waterPts) {
    var idx = 4;
    if (waterPts >= 13) idx = 0;
    else if (waterPts >= 9) idx = 1;
    else if (waterPts >= 6) idx = 2;
    else if (waterPts >= 2) idx = 3;
    return { pts: waterPts, bandIdx: idx };
  }

  function computeRMR(ucs, rqd, spacingM, condPts, waterPts) {
    var a1 = rateA1(ucs);
    var a2 = rateA2(rqd);
    var a3 = rateA3(spacingM);
    var a4 = rateA4(condPts);
    var a5 = rateA5(waterPts);
    var total = a1.pts + a2.pts + a3.pts + a4.pts + a5.pts;
    total = Math.max(0, Math.min(100, total));
    return {
      a1: a1,
      a2: a2,
      a3: a3,
      a4: a4,
      a5: a5,
      total: total
    };
  }

  function classifyRMR(score) {
    if (score >= 81) return RMR_CLASSES[0];
    if (score >= 61) return RMR_CLASSES[1];
    if (score >= 41) return RMR_CLASSES[2];
    if (score >= 21) return RMR_CLASSES[3];
    return RMR_CLASSES[4];
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function formatQValue(val) {
    if (!isFinite(val) || val <= 0) return "0.00";
    if (val >= 100) return val.toFixed(1);
    if (val >= 1) return val.toFixed(2);
    if (val >= 0.1) return val.toFixed(3);
    if (val >= 0.001) return val.toFixed(4);
    return val.toExponential(2);
  }

  function formatRatio(val) {
    if (!isFinite(val)) return "—";
    if (val >= 100) return val.toFixed(1);
    if (val >= 10) return val.toFixed(2);
    if (val >= 0.1) return val.toFixed(2);
    return val.toFixed(3);
  }

  function formatScore(val) {
    return Math.abs(val - Math.round(val)) < 1e-6 ? String(Math.round(val)) : val.toFixed(1);
  }

  function formatInputNum(val, decimals) {
    if (decimals === 0) return String(Math.round(val));
    if (Math.abs(val - Math.round(val)) < 1e-6 && decimals <= 1) return String(Math.round(val));
    return Number(val.toFixed(decimals)).toString();
  }

  /* ========================================================================
     4. Parameter Configuration, Validation & Application State
     ======================================================================== */
  var FIELD_META = {
    qRqd:    { min: 0,    max: 100,  step: 1,    shiftStep: 5,    decimals: 0, unit: "%",   inputId: "input-q-rqd",     sliderId: "slider-q-rqd",     groupId: "group-q-rqd",     errorId: "error-q-rqd",     selectId: null },
    jn:      { min: 0.5,  max: 20,   step: 0.5,  shiftStep: 2,    decimals: 2, unit: "",    inputId: "input-q-jn",      sliderId: "slider-q-jn",      groupId: "group-q-jn",      errorId: "error-q-jn",      selectId: "select-q-jn",   optKey: "jn" },
    jr:      { min: 0.5,  max: 4,    step: 0.5,  shiftStep: 1,    decimals: 2, unit: "",    inputId: "input-q-jr",      sliderId: "slider-q-jr",      groupId: "group-q-jr",      errorId: "error-q-jr",      selectId: "select-q-jr",   optKey: "jr" },
    ja:      { min: 0.75, max: 20,   step: 0.25, shiftStep: 1,    decimals: 2, unit: "",    inputId: "input-q-ja",      sliderId: "slider-q-ja",      groupId: "group-q-ja",      errorId: "error-q-ja",      selectId: "select-q-ja",   optKey: "ja" },
    jw:      { min: 0.05, max: 1,    step: 0.01, shiftStep: 0.1,  decimals: 2, unit: "",    inputId: "input-q-jw",      sliderId: "slider-q-jw",      groupId: "group-q-jw",      errorId: "error-q-jw",      selectId: "select-q-jw",   optKey: "jw" },
    srf:     { min: 0.5,  max: 20,   step: 0.5,  shiftStep: 2.5,  decimals: 2, unit: "",    inputId: "input-q-srf",     sliderId: "slider-q-srf",     groupId: "group-q-srf",     errorId: "error-q-srf",     selectId: "select-q-srf",  optKey: "srf" },
    ucs:     { min: 0,    max: 300,  step: 1,    shiftStep: 10,   decimals: 0, unit: "MPa", inputId: "input-rmr-ucs",   sliderId: "slider-rmr-ucs",   groupId: "group-rmr-ucs",   errorId: "error-rmr-ucs",   selectId: null },
    rmrRqd:  { min: 0,    max: 100,  step: 1,    shiftStep: 5,    decimals: 0, unit: "%",   inputId: "input-rmr-rqd",   sliderId: "slider-rmr-rqd",   groupId: "group-rmr-rqd",   errorId: "error-rmr-rqd",   selectId: null },
    spacing: { min: 0.01, max: 2.5,  step: 0.01, shiftStep: 0.1,  decimals: 2, unit: "m",   inputId: "input-rmr-spacing", sliderId: "slider-rmr-spacing", groupId: "group-rmr-spacing", errorId: "error-rmr-spacing", selectId: null },
    cond:    { min: 0,    max: 30,   step: 1,    shiftStep: 5,    decimals: 1, unit: "pts", inputId: "input-rmr-cond",  sliderId: "slider-rmr-cond",  groupId: "group-rmr-cond",  errorId: "error-rmr-cond",  selectId: "select-rmr-cond",  optKey: "cond" },
    water:   { min: 0,    max: 15,   step: 1,    shiftStep: 3,    decimals: 1, unit: "pts", inputId: "input-rmr-water", sliderId: "slider-rmr-water", groupId: "group-rmr-water", errorId: "error-rmr-water", selectId: "select-rmr-water", optKey: "water" }
  };

  var FIELD_KEYS = Object.keys(FIELD_META);

  var state = {
    qRqd: PRESETS.typical.qRqd,
    jn: PRESETS.typical.jn,
    jr: PRESETS.typical.jr,
    ja: PRESETS.typical.ja,
    jw: PRESETS.typical.jw,
    srf: PRESETS.typical.srf,
    ucs: PRESETS.typical.ucs,
    rmrRqd: PRESETS.typical.rmrRqd,
    spacing: PRESETS.typical.spacing,
    cond: PRESETS.typical.cond,
    water: PRESETS.typical.water,
    syncRqd: true,
    errors: {}
  };

  function isZh() {
    return document.documentElement.lang === "zh-Hans";
  }

  function validateRawField(raw, meta) {
    var trimmed = String(raw || "").trim();
    if (trimmed === "") {
      return { valid: false, code: "empty" };
    }
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
      return { valid: false, code: "nan" };
    }
    var val = Number(trimmed);
    if (!isFinite(val)) {
      return { valid: false, code: "nan" };
    }
    if (val < meta.min || val > meta.max) {
      return { valid: false, code: "range" };
    }
    return { valid: true, value: val };
  }

  function formatErrorMessage(code, meta) {
    if (!code) return "";
    var unitStr = meta.unit ? " " + (meta.unit === "pts" && isZh() ? "分" : meta.unit) : "";
    if (isZh()) {
      if (code === "empty") return "输入不能为空，请输入 " + meta.min + " 至 " + meta.max + unitStr + " 之间的有效数值。";
      if (code === "nan") return "请输入有效数字（范围：" + meta.min + "–" + meta.max + unitStr + "）。";
      if (code === "range") return "数值超出范围，请输入 " + meta.min + " 至 " + meta.max + unitStr + " 之间的数值。";
    } else {
      if (code === "empty") return "Value cannot be empty. Enter a number between " + meta.min + " and " + meta.max + unitStr + ".";
      if (code === "nan") return "Please enter a valid number (" + meta.min + "–" + meta.max + unitStr + ").";
      if (code === "range") return "Value must be between " + meta.min + " and " + meta.max + unitStr + ".";
    }
    return "";
  }

  /* ========================================================================
     5. DOM Controller, Interactive Tables & High-DPI Scale Canvas
     ======================================================================== */
  function initCalculator() {
    var canvas = document.getElementById("scale-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");

    // Collect field DOM references
    var domFields = {};
    for (var fi = 0; fi < FIELD_KEYS.length; fi++) {
      var fk = FIELD_KEYS[fi];
      var fm = FIELD_META[fk];
      domFields[fk] = {
        input: document.getElementById(fm.inputId),
        slider: document.getElementById(fm.sliderId),
        group: document.getElementById(fm.groupId),
        error: document.getElementById(fm.errorId),
        select: fm.selectId ? document.getElementById(fm.selectId) : null
      };
    }

    var presetBtns = document.querySelectorAll("[data-scenario]");
    var syncToggle = document.getElementById("sync-rqd-toggle");

    // Output elements
    var outQ = document.getElementById("out-q");
    var outQClass = document.getElementById("out-q-class");
    var outQRange = document.getElementById("out-q-range");
    var outQBlock = document.getElementById("out-q-block");
    var outQShear = document.getElementById("out-q-shear");
    var outQStress = document.getElementById("out-q-stress");

    var outQp = document.getElementById("out-qp");
    var outQpClass = document.getElementById("out-qp-class");
    var outQpRange = document.getElementById("out-qp-range");
    var outQpBlock = document.getElementById("out-qp-block");
    var outQpShear = document.getElementById("out-qp-shear");
    var outQpRatio = document.getElementById("out-qp-ratio");

    var outRmr = document.getElementById("out-rmr");
    var outRmrClass = document.getElementById("out-rmr-class");
    var outRmrRange = document.getElementById("out-rmr-range");
    var outRmrSum = document.getElementById("out-rmr-sum");
    var segs = [
      document.getElementById("seg-a1"),
      document.getElementById("seg-a2"),
      document.getElementById("seg-a3"),
      document.getElementById("seg-a4"),
      document.getElementById("seg-a5")
    ];

    var badgeBlock = document.getElementById("badge-q-block");
    var badgeShear = document.getElementById("badge-q-shear");
    var badgeStress = document.getElementById("badge-q-stress");

    var hintQRqd = document.getElementById("hint-q-rqd");
    var hintA1 = document.getElementById("hint-rmr-a1");
    var hintA2 = document.getElementById("hint-rmr-a2");
    var hintA3 = document.getElementById("hint-rmr-a3");

    var ptsA1 = document.getElementById("pts-a1");
    var ptsA2 = document.getElementById("pts-a2");
    var ptsA3 = document.getElementById("pts-a3");
    var ptsA4 = document.getElementById("pts-a4");
    var ptsA5 = document.getElementById("pts-a5");

    var outCorrPill = document.getElementById("out-corr-pill");
    var outCmpRmr = document.getElementById("out-cmp-rmr");
    var outCmpB76 = document.getElementById("out-cmp-b76");
    var outCmpB95 = document.getElementById("out-cmp-b95");
    var outCompareLive = document.getElementById("out-compare-live");

    var tbodyRmrBasic = document.getElementById("tbody-rmr-basic");
    var tbodyQClasses = document.getElementById("tbody-q-classes");
    var tbodyRmrClasses = document.getElementById("tbody-rmr-classes");

    function populateSelectOptions() {
      var zh = isZh();
      for (var i = 0; i < FIELD_KEYS.length; i++) {
        var key = FIELD_KEYS[i];
        var meta = FIELD_META[key];
        var sel = domFields[key].select;
        if (!sel || !meta.optKey) continue;

        var opts = SELECT_OPTIONS[meta.optKey];
        sel.innerHTML = "";
        for (var j = 0; j < opts.length; j++) {
          var o = document.createElement("option");
          o.value = String(opts[j].v);
          o.textContent = zh ? opts[j].zh : opts[j].en;
          sel.appendChild(o);
        }

        // Custom option placeholder (hidden unless value is non-preset)
        var customOpt = document.createElement("option");
        customOpt.value = "__custom__";
        customOpt.textContent = zh ? "自定义数值（滑杆/输入）" : "Custom value (slider / numeric input)";
        customOpt.hidden = true;
        sel.appendChild(customOpt);
      }
    }

    function syncSelectToValue(key) {
      var meta = FIELD_META[key];
      var sel = domFields[key].select;
      if (!sel || !meta.optKey) return;

      var val = state[key];
      var opts = SELECT_OPTIONS[meta.optKey];
      var matchedVal = null;
      for (var i = 0; i < opts.length; i++) {
        if (Math.abs(opts[i].v - val) < 1e-4) {
          matchedVal = String(opts[i].v);
          break;
        }
      }

      var customOpt = sel.querySelector('option[value="__custom__"]');
      if (matchedVal !== null) {
        if (customOpt) customOpt.hidden = true;
        sel.value = matchedVal;
      } else {
        if (customOpt) {
          customOpt.hidden = false;
          customOpt.textContent = isZh()
            ? formatInputNum(val, meta.decimals) + " — 自定义数值（滑杆/输入）"
            : formatInputNum(val, meta.decimals) + " — Custom value (slider / numeric input)";
        }
        sel.value = "__custom__";
      }
    }

    function syncControlDOM(key, skipInputText) {
      var meta = FIELD_META[key];
      var refs = domFields[key];
      var val = state[key];
      if (!skipInputText && refs.input) {
        refs.input.value = key === "spacing" ? val.toFixed(2) : formatInputNum(val, meta.decimals);
      }
      if (refs.slider) {
        refs.slider.value = String(val);
      }
      syncSelectToValue(key);
    }

    function renderErrors() {
      for (var i = 0; i < FIELD_KEYS.length; i++) {
        var key = FIELD_KEYS[i];
        var meta = FIELD_META[key];
        var refs = domFields[key];
        var errCode = state.errors[key];
        if (!refs.group || !refs.error || !refs.input) continue;

        if (errCode) {
          refs.group.classList.add("has-error");
          refs.input.setAttribute("aria-invalid", "true");
          refs.error.textContent = formatErrorMessage(errCode, meta);
          refs.error.classList.remove("is-hidden");
        } else {
          refs.group.classList.remove("has-error");
          refs.input.removeAttribute("aria-invalid");
          refs.error.textContent = "";
          refs.error.classList.add("is-hidden");
        }
      }
    }

    function updatePresetHighlight() {
      for (var i = 0; i < presetBtns.length; i++) {
        var btn = presetBtns[i];
        var pName = btn.getAttribute("data-scenario");
        var p = PRESETS[pName];
        var active = true;
        if (p) {
          for (var j = 0; j < FIELD_KEYS.length; j++) {
            var fk = FIELD_KEYS[j];
            if (Math.abs(state[fk] - p[fk]) > 1e-4) {
              active = false;
              break;
            }
          }
        } else {
          active = false;
        }
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    function setBadge(el, text, toneClass) {
      el.textContent = text;
      el.className = "class-badge " + toneClass;
    }

    function getDeereRqdBand(rqd) {
      if (isZh()) {
        if (rqd >= 90) return "Deere 分级：极好（90–100%）";
        if (rqd >= 75) return "Deere 分级：良好（75–90%）";
        if (rqd >= 50) return "Deere 分级：一般（50–75%）";
        if (rqd >= 25) return "Deere 分级：差（25–50%）";
        return "Deere 分级：极差（<25%）";
      }
      if (rqd >= 90) return "Deere quality: Excellent (90–100%)";
      if (rqd >= 75) return "Deere quality: Good (75–90%)";
      if (rqd >= 50) return "Deere quality: Fair (50–75%)";
      if (rqd >= 25) return "Deere quality: Poor (25–50%)";
      return "Deere quality: Very Poor (<25%)";
    }

    function renderReferenceTables(qClass, qpClass, rmrRes, rmrClass) {
      var zh = isZh();

      // 1. Bieniawski (1989) Basic RMR Rating Table (interactive clickable bands)
      if (tbodyRmrBasic) {
        var activeBandByKey = {
          ucs: rmrRes.a1.bandIdx,
          rmrRqd: rmrRes.a2.bandIdx,
          spacing: rmrRes.a3.bandIdx,
          cond: rmrRes.a4.bandIdx,
          water: rmrRes.a5.bandIdx
        };
        var activePtsByKey = {
          ucs: rmrRes.a1.pts,
          rmrRqd: rmrRes.a2.pts,
          spacing: rmrRes.a3.pts,
          cond: rmrRes.a4.pts,
          water: rmrRes.a5.pts
        };

        tbodyRmrBasic.innerHTML = "";
        for (var i = 0; i < RMR_TABLE_SPEC.length; i++) {
          var rowSpec = RMR_TABLE_SPEC[i];
          var tr = document.createElement("tr");

          var tdName = document.createElement("td");
          var wrap = document.createElement("div");
          wrap.className = "table-param-name";
          var titleSpan = document.createElement("span");
          titleSpan.className = "table-param-title";
          titleSpan.textContent = rowSpec.code + " · " + (zh ? rowSpec.zh : rowSpec.en);
          var maxSpan = document.createElement("span");
          maxSpan.className = "table-param-max";
          maxSpan.textContent = zh ? "最高 " + rowSpec.maxPts + " 分" : "Max " + rowSpec.maxPts + " pts";
          wrap.appendChild(titleSpan);
          wrap.appendChild(maxSpan);
          tdName.appendChild(wrap);
          tr.appendChild(tdName);

          var tdBands = document.createElement("td");
          var bandList = document.createElement("div");
          bandList.className = "band-list";
          for (var b = 0; b < rowSpec.bands.length; b++) {
            var band = rowSpec.bands[b];
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "band-btn" + (activeBandByKey[rowSpec.key] === b ? " is-active" : "");
            btn.setAttribute("data-apply-key", rowSpec.key);
            btn.setAttribute("data-apply-val", String(band.applyVal));
            btn.setAttribute("aria-pressed", activeBandByKey[rowSpec.key] === b ? "true" : "false");

            var lbl = document.createElement("span");
            lbl.textContent = zh ? band.labelZh : band.labelEn;
            var pts = document.createElement("span");
            pts.className = "band-pts";
            pts.textContent = String(band.pts);
            btn.appendChild(lbl);
            btn.appendChild(pts);
            bandList.appendChild(btn);
          }
          tdBands.appendChild(bandList);
          tr.appendChild(tdBands);

          var tdScore = document.createElement("td");
          tdScore.className = "col-score";
          var scoreSpan = document.createElement("span");
          scoreSpan.className = "table-score-val";
          scoreSpan.textContent = formatScore(activePtsByKey[rowSpec.key]) + "/" + rowSpec.maxPts;
          tdScore.appendChild(scoreSpan);
          tr.appendChild(tdScore);

          tbodyRmrBasic.appendChild(tr);
        }
      }

      // 2. Q-System 9 Classes Table
      if (tbodyQClasses) {
        tbodyQClasses.innerHTML = "";
        for (var qi = 0; qi < Q_CLASSES.length; qi++) {
          var qc = Q_CLASSES[qi];
          var isQ = qc.id === qClass.id;
          var isQp = qc.id === qpClass.id;
          var trQ = document.createElement("tr");
          if (isQ || isQp) trQ.className = "is-active-row";

          var tdRange = document.createElement("td");
          tdRange.className = "range-mono";
          tdRange.textContent = zh ? qc.rangeZh : qc.rangeEn;
          trQ.appendChild(tdRange);

          var tdLabel = document.createElement("td");
          tdLabel.textContent = zh ? qc.zh : qc.en;
          trQ.appendChild(tdLabel);

          var tdMark = document.createElement("td");
          tdMark.className = "col-marker";
          var mWrap = document.createElement("div");
          mWrap.className = "marker-badges";
          if (isQ) {
            var qTag = document.createElement("span");
            qTag.className = "live-tag live-tag-q";
            qTag.textContent = "Q";
            mWrap.appendChild(qTag);
          }
          if (isQp) {
            var qpTag = document.createElement("span");
            qpTag.className = "live-tag live-tag-qp";
            qpTag.textContent = "Q′";
            mWrap.appendChild(qpTag);
          }
          tdMark.appendChild(mWrap);
          trQ.appendChild(tdMark);

          tbodyQClasses.appendChild(trQ);
        }
      }

      // 3. RMR 5 Classes Table
      if (tbodyRmrClasses) {
        tbodyRmrClasses.innerHTML = "";
        for (var ri = 0; ri < RMR_CLASSES.length; ri++) {
          var rc = RMR_CLASSES[ri];
          var isRmr = rc.id === rmrClass.id;
          var trR = document.createElement("tr");
          if (isRmr) trR.className = "is-active-row";

          var tdRRange = document.createElement("td");
          tdRRange.className = "range-mono";
          tdRRange.textContent = rc.range;
          trR.appendChild(tdRRange);

          var tdRLabel = document.createElement("td");
          tdRLabel.textContent = zh ? rc.zh : rc.en;
          trR.appendChild(tdRLabel);

          var tdRMark = document.createElement("td");
          tdRMark.className = "col-marker";
          if (isRmr) {
            var rTag = document.createElement("span");
            rTag.className = "live-tag live-tag-rmr";
            rTag.textContent = "RMR";
            tdRMark.appendChild(rTag);
          }
          trR.appendChild(tdRMark);

          tbodyRmrClasses.appendChild(trR);
        }
      }
    }

    /* ======================================================================
       6. High-DPI Canvas Scale Visualization (Log Q/Q' + Linear RMR89)
       ====================================================================== */
    function drawPin(x, y, dir, color, filled, dashed) {
      // dir = -1 (stem points up to label above), +1 (stem points down to label below)
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      if (dashed) ctx.setLineDash([3, 2]);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + dir * 16);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(x, y + dir * 16, 4.5, 0, Math.PI * 2);
      if (filled) {
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = "#0E1012";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = "#0B0D10";
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawScales(qRes, rmrRes, b76Val) {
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

      var zh = isZh();
      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear background
      ctx.fillStyle = "#0B0D10";
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle engineering grid backdrop
      ctx.strokeStyle = "rgba(255, 255, 255, 0.028)";
      ctx.lineWidth = 1;
      var gStep = 28;
      ctx.beginPath();
      for (var gx = gStep; gx < cssW; gx += gStep) {
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, cssH);
      }
      for (var gy = gStep; gy < cssH; gy += gStep) {
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(cssW, gy + 0.5);
      }
      ctx.stroke();

      var isNarrow = cssW < 540;
      var padL = isNarrow ? 22 : 42;
      var padR = isNarrow ? 22 : 42;
      var trackW = Math.max(120, cssW - padL - padR);
      var barH = 22;

      // ------------------------------------------------------------------
      // TRACK 1: Logarithmic Q / Q' Scale (0.001 to 1000, 6 decades)
      // ------------------------------------------------------------------
      var qTrackY = 66;
      var logMin = -3; // 0.001
      var logMax = 3;  // 1000

      function qToX(val) {
        var lg = Math.log(Math.max(val, 1e-6)) / Math.LN10;
        var norm = clamp((lg - logMin) / (logMax - logMin), 0, 1);
        return padL + norm * trackW;
      }

      // Track 1 title
      ctx.font = "600 " + (isNarrow ? 10 : 11) + "px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#949EAD";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(
        zh ? "BARTON Q / Q′ 对数刻度（0.001 – 1000）" : (isNarrow ? "BARTON Q / Q′ LOG SCALE (0.001–1000)" : "BARTON Q / Q′ LOGARITHMIC SCALE (0.001 – 1000)"),
        padL,
        14
      );

      // Draw 9 Barton bands (from lowest to highest)
      var qBands = [
        { lo: 0.001, hi: 0.01, c: Q_CLASSES[8] },
        { lo: 0.01,  hi: 0.1,  c: Q_CLASSES[7] },
        { lo: 0.1,   hi: 1,    c: Q_CLASSES[6] },
        { lo: 1,     hi: 4,    c: Q_CLASSES[5] },
        { lo: 4,     hi: 10,   c: Q_CLASSES[4] },
        { lo: 10,    hi: 40,   c: Q_CLASSES[3] },
        { lo: 40,    hi: 100,  c: Q_CLASSES[2] },
        { lo: 100,   hi: 400,  c: Q_CLASSES[1] },
        { lo: 400,   hi: 1000, c: Q_CLASSES[0] }
      ];

      for (var bi = 0; bi < qBands.length; bi++) {
        var b = qBands[bi];
        var x1 = qToX(b.lo);
        var x2 = qToX(b.hi);
        ctx.fillStyle = b.c.color;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(x1, qTrackY, x2 - x1, barH);
        ctx.globalAlpha = 1;

        ctx.strokeStyle = "#252B35";
        ctx.lineWidth = 1;
        ctx.strokeRect(x1, qTrackY, x2 - x1, barH);

        // Band short label inside bar only when measured text fits comfortably
        var bw = x2 - x1;
        var qBandLabel = zh ? b.c.shortZh : b.c.shortEn;
        ctx.font = "600 " + (isNarrow ? 9 : 10) + "px Consolas, 'Cascadia Mono', monospace";
        if (ctx.measureText(qBandLabel).width <= bw - 6) {
          ctx.fillStyle = "#D5DCE6";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(qBandLabel, (x1 + x2) / 2, qTrackY + barH / 2 + 0.5);
        }
      }

      // Outer border of Q track
      ctx.strokeStyle = "#4A5568";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(padL, qTrackY, trackW, barH);

      // Logarithmic Ticks
      var qTicks = isNarrow
        ? [0.001, 0.01, 0.1, 1, 10, 100, 1000]
        : [0.001, 0.01, 0.1, 1, 4, 10, 40, 100, 400, 1000];
      ctx.font = "500 10px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#8C96A6";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (var ti = 0; ti < qTicks.length; ti++) {
        var tv = qTicks[ti];
        var tx = qToX(tv);
        ctx.strokeStyle = "#4A5568";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(tx, qTrackY + barH);
        ctx.lineTo(tx, qTrackY + barH + 5);
        ctx.stroke();
        ctx.fillText(String(tv), tx, qTrackY + barH + 7);
      }

      // Plot Q and Q' Markers + Jw/SRF connecting span
      var xQ = qToX(qRes.q);
      var xQp = qToX(qRes.qPrime);

      if (Math.abs(xQ - xQp) > 3) {
        ctx.save();
        ctx.strokeStyle = "rgba(232, 163, 23, 0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(xQ, qTrackY + barH / 2);
        ctx.lineTo(xQp, qTrackY + barH / 2);
        ctx.stroke();
        ctx.restore();
      }

      // Q' marker ABOVE bar (Ore Gold)
      drawPin(xQp, qTrackY, -1, "#E8A317", true, false);
      ctx.font = "700 11px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#E8A317";
      var qpText = "Q′=" + formatQValue(qRes.qPrime);
      var qpTextX = clamp(xQp, padL + 36, padL + trackW - 36);
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(qpText, qpTextX, qTrackY - 23);

      // Q marker BELOW bar (High-contrast off-white)
      drawPin(xQ, qTrackY + barH, 1, "#F2F4F7", true, false);
      ctx.font = "700 11px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#F2F4F7";
      var qText = "Q=" + formatQValue(qRes.q);
      var qTextX = clamp(xQ, padL + 34, padL + trackW - 34);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(qText, qTextX, qTrackY + barH + 24);

      // ------------------------------------------------------------------
      // TRACK 2: Linear Bieniawski Basic RMR89 Scale (0 to 100)
      // ------------------------------------------------------------------
      var rmrTrackY = 186;

      function rmrToX(score) {
        return padL + clamp(score / 100, 0, 1) * trackW;
      }

      ctx.font = "600 " + (isNarrow ? 10 : 11) + "px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#949EAD";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(
        zh ? "BIENIAWSKI 基础 RMR₈₉ 线性刻度（0 – 100）" : (isNarrow ? "BIENIAWSKI BASIC RMR₈₉ SCALE (0–100)" : "BIENIAWSKI BASIC RMR₈₉ LINEAR SCALE (0 – 100)"),
        padL,
        136
      );

      var rmrBands = [
        { lo: 0,  hi: 20,  c: RMR_CLASSES[4] },
        { lo: 20, hi: 40,  c: RMR_CLASSES[3] },
        { lo: 40, hi: 60,  c: RMR_CLASSES[2] },
        { lo: 60, hi: 80,  c: RMR_CLASSES[1] },
        { lo: 80, hi: 100, c: RMR_CLASSES[0] }
      ];

      ctx.font = "600 " + (isNarrow ? 9 : 10) + "px Consolas, 'Cascadia Mono', monospace";
      var singleBandW = trackW / 5;
      var rmrTier = 0;
      if (!zh) {
        var fitsFull = true;
        var fitsTiny = true;
        for (var tiCheck = 0; tiCheck < rmrBands.length; tiCheck++) {
          if (ctx.measureText(rmrBands[tiCheck].c.shortEn).width > singleBandW - 8) fitsFull = false;
          if (ctx.measureText(rmrBands[tiCheck].c.tinyEn).width > singleBandW - 8) fitsTiny = false;
        }
        rmrTier = fitsFull ? 0 : (fitsTiny ? 1 : 2);
      } else {
        var fitsZh = true;
        for (var tzCheck = 0; tzCheck < rmrBands.length; tzCheck++) {
          if (ctx.measureText(rmrBands[tzCheck].c.shortZh).width > singleBandW - 8) fitsZh = false;
        }
        rmrTier = fitsZh ? 0 : 1;
      }

      for (var ri = 0; ri < rmrBands.length; ri++) {
        var rb = rmrBands[ri];
        var rx1 = rmrToX(rb.lo);
        var rx2 = rmrToX(rb.hi);
        var rbw = rx2 - rx1;
        ctx.fillStyle = rb.c.color;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(rx1, rmrTrackY, rbw, barH);
        ctx.globalAlpha = 1;

        ctx.strokeStyle = "#252B35";
        ctx.lineWidth = 1;
        ctx.strokeRect(rx1, rmrTrackY, rbw, barH);

        var chosenLabel = zh
          ? (rmrTier === 0 ? rb.c.shortZh : rb.c.tinyZh)
          : (rmrTier === 0 ? rb.c.shortEn : (rmrTier === 1 ? rb.c.tinyEn : rb.c.roman));
        ctx.fillStyle = "#D5DCE6";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(chosenLabel, (rx1 + rx2) / 2, rmrTrackY + barH / 2 + 0.5);
      }

      ctx.strokeStyle = "#4A5568";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(padL, rmrTrackY, trackW, barH);

      var rmrTicks = [0, 20, 40, 60, 80, 100];
      ctx.font = "500 10px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#8C96A6";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (var rt = 0; rt < rmrTicks.length; rt++) {
        var rv = rmrTicks[rt];
        var rtx = rmrToX(rv);
        ctx.strokeStyle = "#4A5568";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rtx, rmrTrackY + barH);
        ctx.lineTo(rtx, rmrTrackY + barH + 5);
        ctx.stroke();
        ctx.fillText(String(rv), rtx, rmrTrackY + barH + 7);
      }

      // Direct Basic RMR marker ABOVE bar (Gold)
      var xRmr = rmrToX(rmrRes.total);
      drawPin(xRmr, rmrTrackY, -1, "#E8A317", true, false);
      ctx.font = "700 11px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#E8A317";
      var rmrLbl = "RMR₈₉=" + formatScore(rmrRes.total);
      var rmrLblX = clamp(xRmr, padL + 42, padL + trackW - 42);
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(rmrLbl, rmrLblX, rmrTrackY - 23);

      // Empirical Bieniawski (1976) 9 ln(Q) + 44 hollow marker BELOW bar
      var b76Clamped = clamp(b76Val, 0, 100);
      var xB76 = rmrToX(b76Clamped);
      drawPin(xB76, rmrTrackY + barH, 1, "#B4BCC9", false, true);
      ctx.font = "600 10.5px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#B4BCC9";
      var b76Lbl = (zh ? "经验 9ln(Q)+44 ≈ " : "9ln(Q)+44 ≈ ") + b76Clamped.toFixed(1);
      var b76LblX = clamp(xB76, padL + 66, padL + trackW - 66);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(b76Lbl, b76LblX, rmrTrackY + barH + 24);

      ctx.restore();
    }

    /* ======================================================================
       7. Main Render Function
       ====================================================================== */
    function renderAll() {
      var zh = isZh();

      var qRes = computeQSystem(state.qRqd, state.jn, state.jr, state.ja, state.jw, state.srf);
      var qClass = classifyQ(qRes.q);
      var qpClass = classifyQ(qRes.qPrime);

      var rmrRes = computeRMR(state.ucs, state.rmrRqd, state.spacing, state.cond, state.water);
      var rmrClass = classifyRMR(rmrRes.total);

      // Empirical correlations from Q
      var b76Raw = 9 * Math.log(Math.max(qRes.q, 1e-9)) + 44;
      var b95Raw = 15 * (Math.log(Math.max(qRes.q, 1e-9)) / Math.LN10) + 50;
      var b76Clamped = clamp(b76Raw, 0, 100);
      var b95Clamped = clamp(b95Raw, 0, 100);

      // Summary Strip: Q
      outQ.textContent = formatQValue(qRes.q);
      setBadge(outQClass, zh ? qClass.zh : qClass.en, qClass.tone);
      outQRange.textContent = "Q: " + (zh ? qClass.rangeZh : qClass.rangeEn);
      outQBlock.textContent = formatRatio(qRes.blockSize);
      outQShear.textContent = formatRatio(qRes.shearStrength);
      outQStress.textContent = formatRatio(qRes.activeStress);

      // Summary Strip: Q'
      outQp.textContent = formatQValue(qRes.qPrime);
      setBadge(outQpClass, zh ? qpClass.zh : qpClass.en, qpClass.tone);
      outQpRange.textContent = "Q′: " + (zh ? qpClass.rangeZh : qpClass.rangeEn);
      outQpBlock.textContent = formatRatio(qRes.blockSize);
      outQpShear.textContent = formatRatio(qRes.shearStrength);
      outQpRatio.textContent = formatRatio(qRes.activeStress) + "×";

      // Summary Strip: Basic RMR89
      outRmr.innerHTML = formatScore(rmrRes.total) + '<span class="metric-denom">/100</span>';
      setBadge(outRmrClass, zh ? rmrClass.zh : rmrClass.en, rmrClass.tone);
      outRmrRange.textContent = "RMR: " + rmrClass.range;
      outRmrSum.textContent =
        "A1(" + formatScore(rmrRes.a1.pts) + ") + " +
        "A2(" + formatScore(rmrRes.a2.pts) + ") + " +
        "A3(" + formatScore(rmrRes.a3.pts) + ") + " +
        "A4(" + formatScore(rmrRes.a4.pts) + ") + " +
        "A5(" + formatScore(rmrRes.a5.pts) + ") = " +
        formatScore(rmrRes.total);

      var segVals = [rmrRes.a1.pts, rmrRes.a2.pts, rmrRes.a3.pts, rmrRes.a4.pts, rmrRes.a5.pts];
      for (var si = 0; si < segs.length; si++) {
        if (segs[si]) segs[si].style.width = clamp(segVals[si], 0, 100).toFixed(1) + "%";
      }

      // Factor group badges inside Q panel
      badgeBlock.textContent = "RQD / Jn = " + formatRatio(qRes.blockSize);
      badgeShear.textContent = "Jr / Ja = " + formatRatio(qRes.shearStrength);
      badgeStress.textContent = "Jw / SRF = " + formatRatio(qRes.activeStress);

      // Q RQD Hint (highlights NGI nominal 10 floor when RQD < 10%)
      if (qRes.rqdFloored) {
        hintQRqd.classList.add("is-warn");
        hintQRqd.textContent = zh
          ? "RQD < 10% → 按 NGI 教材惯例取名义值 RQD = 10 参与 Q / Q′ 计算"
          : "RQD < 10% → Nominal RQD = 10 applied in Q / Q′ per NGI convention";
      } else {
        hintQRqd.classList.remove("is-warn");
        hintQRqd.textContent = getDeereRqdBand(state.qRqd);
      }

      // RMR Score Pills & Band Hints
      ptsA1.textContent = formatScore(rmrRes.a1.pts) + " / 15";
      ptsA2.textContent = formatScore(rmrRes.a2.pts) + " / 20";
      ptsA3.textContent = formatScore(rmrRes.a3.pts) + " / 20";
      ptsA4.textContent = formatScore(rmrRes.a4.pts) + " / 30";
      ptsA5.textContent = formatScore(rmrRes.a5.pts) + " / 15";

      var a1Band = RMR_TABLE_SPEC[0].bands[rmrRes.a1.bandIdx];
      var a2Band = RMR_TABLE_SPEC[1].bands[rmrRes.a2.bandIdx];
      var a3Band = RMR_TABLE_SPEC[2].bands[rmrRes.a3.bandIdx];
      var ptsWord = zh ? " 分" : " pts";

      hintA1.textContent = (zh ? a1Band.labelZh : a1Band.labelEn) + " MPa → " + a1Band.pts + ptsWord;
      if (a1Band.labelEn.indexOf("MPa") !== -1) {
        hintA1.textContent = (zh ? a1Band.labelZh : a1Band.labelEn) + " → " + a1Band.pts + ptsWord;
      }

      hintA2.textContent = (zh ? a2Band.labelZh : a2Band.labelEn) + " → " + a2Band.pts + ptsWord +
        (state.syncRqd ? (zh ? " · 已与 Q 系统 RQD 同步" : " · Synced with Q RQD") : "");

      var mmNote = state.spacing < 1 ? " (" + Math.round(state.spacing * 1000) + " mm)" : "";
      hintA3.textContent = (zh ? a3Band.labelZh : a3Band.labelEn) + mmNote + " → " + a3Band.pts + ptsWord;

      // Sync RQD toggle visual state
      if (syncToggle) {
        syncToggle.setAttribute("aria-checked", state.syncRqd ? "true" : "false");
      }

      // Cross-System Comparison Card
      outCmpRmr.textContent = formatScore(rmrRes.total);
      outCmpB76.textContent = b76Clamped.toFixed(1) + (b76Raw < 0 || b76Raw > 100 ? "*" : "");
      outCmpB95.textContent = b95Clamped.toFixed(1) + (b95Raw < 0 || b95Raw > 100 ? "*" : "");

      var deltaB76 = rmrRes.total - b76Clamped;
      var signStr = deltaB76 >= 0 ? "+" : "−";
      outCorrPill.textContent = zh
        ? "直接 RMR = " + formatScore(rmrRes.total) + " · 经验 9 ln(Q)+44 ≈ " + b76Clamped.toFixed(1)
        : "Direct RMR = " + formatScore(rmrRes.total) + " · Empirical 9 ln(Q)+44 ≈ " + b76Clamped.toFixed(1);

      if (zh) {
        var qVsQpZh = Math.abs(qRes.activeStress - 1) < 1e-3
          ? "当前 Jw / SRF = 1.00，因此 Q 与 Q′ 数值相等（" + formatQValue(qRes.q) + "）。"
          : (qRes.activeStress < 1
              ? "受水文与地应力折减（Jw / SRF = " + formatRatio(qRes.activeStress) + "），Q（" + formatQValue(qRes.q) + "）低于修正 Q′（" + formatQValue(qRes.qPrime) + "）。"
              : "有利应力条件（Jw / SRF = " + formatRatio(qRes.activeStress) + "）使 Q（" + formatQValue(qRes.q) + "）高于修正 Q′（" + formatQValue(qRes.qPrime) + "）。");
        outCompareLive.textContent = qVsQpZh + " 直接基础 RMR₈₉ 与 Bieniawski (1976) 经验换算值相差 " + signStr + Math.abs(deltaB76).toFixed(1) + " 分。";
      } else {
        var qVsQpEn = Math.abs(qRes.activeStress - 1) < 1e-3
          ? "With Jw / SRF = 1.00, Q equals Modified Q′ (" + formatQValue(qRes.q) + ")."
          : (qRes.activeStress < 1
              ? "Water and stress reduction (Jw / SRF = " + formatRatio(qRes.activeStress) + ") lowers Q (" + formatQValue(qRes.q) + ") below Q′ (" + formatQValue(qRes.qPrime) + ")."
              : "Favourable stress (Jw / SRF = " + formatRatio(qRes.activeStress) + ") lifts Q (" + formatQValue(qRes.q) + ") above Q′ (" + formatQValue(qRes.qPrime) + ").");
        outCompareLive.textContent = qVsQpEn + " Direct basic RMR₈₉ differs from Bieniawski (1976) by " + signStr + Math.abs(deltaB76).toFixed(1) + " pts.";
      }

      // Sync dropdown selections & preset chips & errors & tables & canvas
      for (var k = 0; k < FIELD_KEYS.length; k++) {
        syncSelectToValue(FIELD_KEYS[k]);
      }
      updatePresetHighlight();
      renderErrors();
      renderReferenceTables(qClass, qpClass, rmrRes, rmrClass);
      drawScales(qRes, rmrRes, b76Raw);
    }

    /* ======================================================================
       8. Input Binding (Sliders, Numeric Inputs, Selects, Presets, Tables)
       ====================================================================== */
    function setFieldValue(key, val, options) {
      options = options || {};
      var meta = FIELD_META[key];
      var clamped = clamp(val, meta.min, meta.max);
      state[key] = clamped;
      state.errors[key] = null;
      syncControlDOM(key, Boolean(options.skipInputText));

      // Keep RQD synced across Q and RMR if enabled
      if (state.syncRqd) {
        if (key === "qRqd") {
          state.rmrRqd = clamped;
          state.errors.rmrRqd = null;
          syncControlDOM("rmrRqd", false);
        } else if (key === "rmrRqd") {
          state.qRqd = clamped;
          state.errors.qRqd = null;
          syncControlDOM("qRqd", false);
        }
      }
      renderAll();
    }

    function bindField(key) {
      var meta = FIELD_META[key];
      var refs = domFields[key];
      if (!refs.input || !refs.slider) return;

      refs.input.addEventListener("input", function (ev) {
        var res = validateRawField(ev.target.value, meta);
        if (!res.valid) {
          state.errors[key] = res.code;
          renderErrors();
          return;
        }
        setFieldValue(key, res.value, { skipInputText: true });
      });

      refs.input.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowUp" && ev.key !== "ArrowDown") return;
        ev.preventDefault();
        var step = ev.shiftKey ? meta.shiftStep : meta.step;
        var next = state[key] + (ev.key === "ArrowUp" ? step : -step);
        next = clamp(Number(next.toFixed(4)), meta.min, meta.max);
        setFieldValue(key, next, { skipInputText: false });
      });

      refs.slider.addEventListener("input", function (ev) {
        var val = Number(ev.target.value);
        if (!isFinite(val)) return;
        setFieldValue(key, val, { skipInputText: false });
      });

      if (refs.select) {
        refs.select.addEventListener("change", function (ev) {
          var raw = ev.target.value;
          if (raw === "__custom__") return;
          var val = Number(raw);
          if (!isFinite(val)) return;
          setFieldValue(key, val, { skipInputText: false });
        });
      }
    }

    for (var bi = 0; bi < FIELD_KEYS.length; bi++) {
      bindField(FIELD_KEYS[bi]);
    }

    // Scenario Presets
    for (var pi = 0; pi < presetBtns.length; pi++) {
      presetBtns[pi].addEventListener("click", function (ev) {
        var name = ev.currentTarget.getAttribute("data-scenario");
        var p = PRESETS[name];
        if (!p) return;
        for (var j = 0; j < FIELD_KEYS.length; j++) {
          var fk = FIELD_KEYS[j];
          state[fk] = p[fk];
          state.errors[fk] = null;
          syncControlDOM(fk, false);
        }
        renderAll();
      });
    }

    // Link RQD Toggle Switch
    if (syncToggle) {
      syncToggle.addEventListener("click", function () {
        state.syncRqd = !state.syncRqd;
        if (state.syncRqd) {
          state.rmrRqd = state.qRqd;
          state.errors.rmrRqd = null;
          syncControlDOM("rmrRqd", false);
        }
        renderAll();
      });
    }

    // Clickable RMR Basic Reference Table Bands
    if (tbodyRmrBasic) {
      tbodyRmrBasic.addEventListener("click", function (ev) {
        var btn = ev.target.closest ? ev.target.closest("[data-apply-key]") : null;
        if (!btn) return;
        var key = btn.getAttribute("data-apply-key");
        var val = Number(btn.getAttribute("data-apply-val"));
        if (!FIELD_META[key] || !isFinite(val)) return;
        setFieldValue(key, val, { skipInputText: false });
      });
    }

    // Responsive Canvas Redraw
    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        renderAll();
      });
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", renderAll);
    }

    // Listen for EN / 中文 toggles from main.js
    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(function () {
        populateSelectOptions();
        renderAll();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    // Initial hydration
    populateSelectOptions();
    for (var initIdx = 0; initIdx < FIELD_KEYS.length; initIdx++) {
      syncControlDOM(FIELD_KEYS[initIdx], false);
    }
    setTimeout(function () {
      populateSelectOptions();
      renderAll();
    }, 0);
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", initCalculator);
})();
