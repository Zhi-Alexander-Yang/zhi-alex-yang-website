/**
 * Bilingual content dictionary and companion status hydration for:
 *   articles/what-is-elos/index.html
 *
 * Pure vanilla JS · Zero external dependencies.
 * Loaded after assets/js/i18n.js and before assets/js/main.js so plain-text
 * keys merge into window.I18N, while rich inline-link prose blocks sync via
 * [data-i18n-html] and a MutationObserver on <html lang="...">.
 */
(function () {
  "use strict";

  var ARTICLE_TEXT = {
    en: {
      // Document metadata
      "meta.title.articleElos": "What is ELOS in Underground Mining? Formula, Dilution & Grade Impact | Zhi (Alex) Yang",
      "meta.desc.articleElos": "Learn what ELOS (Equivalent Linear Overbreak/Sloughage) means in underground mining: ELOS = overbreak volume ÷ wall area, Episode 3 worked examples (0.20 m vs. 0.40 m), dilution conventions (31.3% vs. 23.8%), grade impact (5.00 → 4.44 → 3.81 g/t), misconceptions, and FAQ.",

      // Breadcrumb & Hero
      "artElos.bc.aria": "Breadcrumb",
      "artElos.bc.home": "Home",
      "artElos.bc.series": "Mining Terms Masterclass",
      "artElos.bc.current": "What is ELOS?",

      "artElos.hero.kicker": "Technical Guide · Companion to Episode 03",
      "artElos.hero.title": "What is ELOS in Underground Mining?",
      "artElos.hero.lead": "A textbook-grounded guide to Equivalent Linear Overbreak/Sloughage (ELOS) and stope dilution — covering the core equation (overbreak volume ÷ wall area), Episode 3 worked examples (0.20 m vs. 0.40 m), both dilution denominator conventions (31.3% vs. 23.8%), head grade impact (5.00 → 4.44 → 3.81 g/t), common misconceptions, and FAQs.",

      "artElos.meta.authorLabel": "Author",
      "artElos.meta.authorVal": "Zhi (Alex) Yang · Senior Geotechnical Engineer",
      "artElos.meta.updatedLabel": "Published",
      "artElos.meta.updatedVal": "December 2026",
      "artElos.meta.readLabel": "Reading Time",
      "artElos.meta.readVal": "~9 min read",
      "artElos.meta.companion": "EP 03 · ELOS & Dilution",

      "artElos.disclaimer": "Schematic educational guide only — all diagrams and worked examples are schematic (not to scale) and drawn strictly from public geotechnical textbooks and literature. Not for site-specific engineering design, and ELOS is never a safety clearance.",

      // TOC & Sidebar
      "artElos.toc.header": "On This Page",
      "artElos.toc.mobileLabel": "Jump to section",
      "artElos.toc.01": "Definition & Formula",
      "artElos.toc.02": "Worked Example (0.20 vs 0.40 m)",
      "artElos.toc.03": "Dilution: 31.3% vs. 23.8%",
      "artElos.toc.04": "Grade Impact & Width Effect",
      "artElos.toc.05": "Common Misconceptions",
      "artElos.toc.06": "Frequently Asked Questions",
      "artElos.toc.07": "Episode 03 & References",

      "artElos.aside.calcAria": "Interactive ELOS and Dilution Calculator",
      "artElos.aside.navAria": "Article navigation and tools",

      "artElos.side.formulaHeader": "Quick Reference",
      "artElos.side.formulaStatus": "EP 03",
      "artElos.side.formulaNote": "Same 120 m³ overbreak: 600 m² wall → 0.20 m; 300 m² wall → 0.40 m. Grade cascade: 5.00 → 4.44 → 3.81 g/t.",
      "artElos.side.calcCta": "Open ELOS & Dilution Calculator →",

      "artElos.side.glossaryHeader": "Related Glossary Terms",
      "artElos.side.glossaryAll": "Browse all 500 glossary terms →",

      // Section 01: Definition & Formula
      "artElos.s1.kicker": "Section 01 · Definition & Formula",
      "artElos.s1.title": "What is ELOS (Equivalent Linear Overbreak/Sloughage)?",
      "artElos.s1.eqHeader": "ELOS — Core Equations",
      "artElos.s1.eqBadge": "UNITS: METRES (m)",
      "artElos.s1.eqForwardLabel": "Forward · Overbreak Thickness",
      "artElos.s1.eqReverseLabel": "Reverse · Implied Overbreak Volume",
      "artElos.s1.varElos": "Equivalent Linear Overbreak/Sloughage for a single exposed wall (m)",
      "artElos.s1.varV": "Unplanned overbreak volume outside the designed boundary on that wall (m³)",
      "artElos.s1.varA": "Designed exposed area of that specific stope face, e.g., strike length × height up dip (m²)",
      "artElos.s1.varCms": "Cavity Monitoring System 3D laser scan overlaid on design wireframe to isolate V",

      // Section 02: Worked Example
      "artElos.s2.kicker": "Section 02 · Worked Example",
      "artElos.s2.title": "Same 120 m³ Overbreak on Two Walls: 0.20 m vs. 0.40 m",
      "artElos.s2.figHeader": "Figure 01 · Same Overbreak Volume (120 m³) Across Two Wall Areas",
      "artElos.s2.figScale": "SCHEMATIC — NOT TO SCALE",
      "artElos.s2.figSvgTitle": "Schematic (not to scale) comparing 120 cubic metres of overbreak on Wall A (600 square metres, ELOS 0.20 m) and Wall B (300 square metres, ELOS 0.40 m)",
      "artElos.s2.svgTopLabel": "SAME OVERBREAK VOLUME (V = 120 m³) · NORMALIZED BY WALL AREA",
      "artElos.s2.svgWallAName": "Wall A · 20 m × 30 m (600 m²)",
      "artElos.s2.svgFaceLabel": "Face view",
      "artElos.s2.svgProfileLabel": "Equivalent slab",
      "artElos.s2.svgHostRock": "Rock",
      "artElos.s2.svgWallASub": "Larger wall spreads same volume thinner",
      "artElos.s2.svgWallBName": "Wall B · 20 m × 15 m (300 m²)",
      "artElos.s2.svgHalfArea": "Half exposed area",
      "artElos.s2.svgWallBSub": "Half wall area → double ELOS",
      "artElos.s2.svgFooter": "SCHEMATIC — NOT TO SCALE · EDUCATIONAL ILLUSTRATION ONLY",
      "artElos.s2.figCap": "Figure 1 (schematic, not to scale): Identical 120 m³ of wall overbreak produces ELOS = 0.20 m on a 600 m² wall (20 × 30 m) but ELOS = 0.40 m on a 300 m² wall (20 × 15 m). Dividing by wall area normalizes overbreak for wall size.",

      "artElos.s2.workedHeader": "Worked Calculation — Episode 3 Wall Comparison",
      "artElos.s2.workedBadge": "0.20 m vs. 0.40 m",
      "artElos.s2.step1Tag": "Wall A",
      "artElos.s2.step1Title": "Larger exposed wall (20 m strike × 30 m height = 600 m²)",
      "artElos.s2.step2Tag": "Wall B",
      "artElos.s2.step2Title": "Smaller exposed wall (20 m strike × 15 m height = 300 m²)",
      "artElos.s2.step3Tag": "Compare",
      "artElos.s2.step3Title": "Area normalization reveals different wall performance",
      "artElos.s2.step4Tag": "Trap Check",
      "artElos.s2.step4Title": "What if all 120 m³ came from a single 100 m² weak patch on Wall A?",
      "artElos.s2.mVol": "Overbreak (V)",
      "artElos.s2.mWallA": "Wall A (600 m²)",
      "artElos.s2.mWallB": "Wall B (300 m²)",
      "artElos.s2.mLocal": "Local 100 m² Patch",

      "artElos.s2.ctaKicker": "Interactive Companion Tool",
      "artElos.s2.ctaTitle": "Test every Episode 3 number live in the ELOS & Dilution Calculator",
      "artElos.s2.ctaDesc": "Opens directly on the Episode 3 defaults: 120 m³ on 600 m² vs. 300 m² (0.20 m vs. 0.40 m), dual dilution denominators (31.3% vs. 23.8%), grade cascade (5.00 → 4.44 → 3.81 g/t), and narrow vs. wide orebody comparison.",
      "artElos.s2.ctaBtn": "Launch ELOS & Dilution Calculator →",

      // Section 03: Dilution Conventions
      "artElos.s3.kicker": "Section 03 · Dilution Conventions",
      "artElos.s3.title": "Planned vs. Unplanned Dilution: 31.3% vs. 23.8%",
      "artElos.s3.eqHeader": "Two Standard Dilution Percentage Conventions",
      "artElos.s3.eqBadge": "ALWAYS STATE DENOMINATOR",
      "artElos.s3.eqA": "Convention A · Waste ÷ Ore",
      "artElos.s3.eqB": "Convention B · Waste ÷ Total Mined",
      "artElos.s3.dtOre": "Ore",
      "artElos.s3.dtWaste": "Waste",
      "artElos.s3.dtTotal": "Total",
      "artElos.s3.dtLink": "Link",
      "artElos.s3.varOre": "Planned in-situ ore tonnes inside the designed stope (8,000 t in example)",
      "artElos.s3.varWaste": "Planned waste + unplanned waste mixed into the mined parcel (1,000 + 1,500 = 2,500 t)",
      "artElos.s3.varTotal": "Total mined tonnes = Ore + Waste (8,000 + 2,500 = 10,500 t)",

      "artElos.s3.figHeader": "Figure 02 · Planned vs. Unplanned Dilution & Dual Denominator Comparison",
      "artElos.s3.figScale": "SCHEMATIC — NOT TO SCALE",
      "artElos.s3.figSvgTitle": "Schematic (not to scale) showing a dipping stope cross-section with planned dilution, unplanned hangingwall overbreak, and footwall underbreak alongside a comparison of Waste divided by Ore (31.3%) versus Waste divided by Total Mined (23.8%)",
      "artElos.s3.svg2Title": "STOPE CROSS-SECTION & DILUTION DENOMINATOR COMPARISON",
      "artElos.s3.svg2LeftTitle": "Cross-Section (Looking Along Strike)",
      "artElos.s3.svgOre": "ORE",
      "artElos.s3.svgHw": "HW (Hangingwall)",
      "artElos.s3.svgUnplan": "Unplanned",
      "artElos.s3.svgOverbreak": "overbreak",
      "artElos.s3.svgPlanned": "Planned waste",
      "artElos.s3.svgInside": "(inside design)",
      "artElos.s3.svgFw": "FW (Footwall)",
      "artElos.s3.svgUnder": "Underbreak",
      "artElos.s3.svgUnmined": "(ore left)",
      "artElos.s3.svgDesignLeg": "Designed stope boundary (CMS reference)",
      "artElos.s3.svg2RightTitle": "Same Stope: 8,000 t Ore + 2,500 t Waste",
      "artElos.s3.svgBarLeg": "Ore 8,000 t · Planned 1,000 t · Unplanned 1,500 t",
      "artElos.s3.svgConvA": "WASTE ÷ ORE",
      "artElos.s3.svgConvASplit": "12.5% planned + 18.8% unplanned",
      "artElos.s3.svgConvB": "WASTE ÷ TOTAL MINED",
      "artElos.s3.svgConvBSplit": "9.5% planned + 14.3% unplanned",
      "artElos.s3.svgSpread": "Identical stope · 7.4 percentage-point spread",
      "artElos.s3.svg2Footer": "SCHEMATIC — NOT TO SCALE · NEVER COMPARE DILUTION % WITHOUT CHECKING DENOMINATOR",
      "artElos.s3.figCap": "Figure 2 (schematic, not to scale): Left — cross-section showing planned waste inside the designed stope, unplanned hangingwall overbreak outside design, and footwall underbreak. Right — the exact same stope reports 31.3% dilution under waste ÷ ore versus 23.8% under waste ÷ total mined.",

      "artElos.s3.t1Header": "Table 1 · Side-by-Side Dilution Breakdown (8,000 t Ore + 2,500 t Waste)",
      "artElos.s3.t1Badge": "SPREAD: 7.4 PP",
      "artElos.s3.colComp": "Component",
      "artElos.s3.colTonnes": "Tonnes (t)",
      "artElos.s3.colWo": "Waste ÷ Ore (÷ 8,000 t)",
      "artElos.s3.colWt": "Waste ÷ Total (÷ 10,500 t)",
      "artElos.s3.r1Name": "Planned dilution waste",
      "artElos.s3.r2Name": "Unplanned dilution waste",
      "artElos.s3.r3Name": "Total dilution (all waste)",
      "artElos.s3.t1Note": "Values rounded to one decimal place (exact: 31.25% vs. 23.81%; spread = 7.44 percentage points). Illustrative poor-performing stope only — not a typical mine benchmark.",

      // Section 04: Grade Impact & Width Effect
      "artElos.s4.kicker": "Section 04 · Grade & Geometry",
      "artElos.s4.title": "Grade Impact (5.00 → 4.44 → 3.81 g/t) & Why Geotech Prefers ELOS",
      "artElos.s4.figHeader": "Figure 03 · Three-Stage Head Grade Cascade Under Metal Conservation",
      "artElos.s4.figScale": "SCHEMATIC — NOT TO SCALE",
      "artElos.s4.figSvgTitle": "Schematic (not to scale) illustrating three-stage grade dilution from 5.00 g/t in-situ ore (8,000 t) to 4.44 g/t after 1,000 t planned waste (9,000 t) and 3.81 g/t after 1,500 t unplanned waste (10,500 t) while contained metal remains constant at 40,000 g",
      "artElos.s4.svg3Title": "CONTAINED METAL CONSTANT AT 40,000 g · BARREN WASTE (0.00 g/t)",
      "artElos.s4.svgS1": "01 · IN-SITU ORE",
      "artElos.s4.svgS1Sub": "Baseline (100%)",
      "artElos.s4.svgS2": "02 · + PLANNED WASTE",
      "artElos.s4.svgS3": "03 · + UNPLANNED WASTE",
      "artElos.s4.svg3Footer": "SCHEMATIC — NOT TO SCALE · SAME 40,000 g METAL ACROSS +2,500 t EXTRA WASTE",
      "artElos.s4.figCap": "Figure 3 (schematic, not to scale): Adding 1,000 t of planned waste cuts head grade from 5.00 to 4.44 g/t; adding 1,500 t of unplanned overbreak cuts it further to 3.81 g/t (−23.8%). Contained metal stays constant at 40,000 g.",

      "artElos.s4.t2Header": "Table 2 · Three-Stage Grade & Tonnage Progression (0.00 g/t Waste)",
      "artElos.s4.t2Badge": "40,000 g CONSERVED",
      "artElos.s4.colStage": "Stage",
      "artElos.s4.colTon": "Mined Tonnes",
      "artElos.s4.colMetal": "Contained Metal",
      "artElos.s4.colGrade": "Grade (g/t)",
      "artElos.s4.colDelta": "Change vs. Ore",
      "artElos.s4.g1Name": "01 · In-situ ore",
      "artElos.s4.g2Name": "02 · + Planned waste (1,000 t)",
      "artElos.s4.g3Name": "03 · + Unplanned waste (1,500 t)",
      "artElos.s4.t2Note": "Notice that when waste rock is barren (0.00 g/t), the fractional grade drop (−23.8%) equals the Waste ÷ Total Mined dilution rate (23.8%), while extra haulage and milling tonnage equals Waste ÷ Ore (+31.3%).",

      "artElos.s4.subWidth": "Why Geotechnical Engineers Prefer ELOS Over Percentage Dilution",
      "artElos.s4.t3Header": "Table 3 · Identical Wall ELOS (0.50 m) Across Narrow vs. Wide Orebodies",
      "artElos.s4.t3Badge": "3.3× DILUTION GAP",
      "artElos.s4.colCase": "Case",
      "artElos.s4.colElos": "ELOS",
      "artElos.s4.colWidth": "Width (W)",
      "artElos.s4.colDilWo": "Waste ÷ Ore",
      "artElos.s4.colDilWt": "Waste ÷ Total",
      "artElos.s4.w1Name": "Narrow vein stope",
      "artElos.s4.w2Name": "Wide bulk stope",
      "artElos.s4.t3Note": "Assumes single-wall overbreak only, equal ore and waste rock densities, and planned ore volume = W × wall area. If both walls slough or rock densities differ, actual percentage dilution diverges from ELOS ÷ W.",
      "artElos.s4.insightTitle": "Key Takeaway — Closing the Stability Graph Loop",

      // Section 05: Common Misconceptions
      "artElos.s5.kicker": "Section 05 · Pitfalls to Avoid",
      "artElos.s5.title": "Five Common Misconceptions About ELOS & Dilution",
      "artElos.s5.m1Title": "Treating ELOS as the actual sloughage depth everywhere on the wall",
      "artElos.s5.m2Title": "Calculating one combined ELOS for the entire stope instead of per wall",
      "artElos.s5.m3Title": "Using net volume (CMS scan − design) instead of isolated overbreak volume",
      "artElos.s5.m4Title": "Quoting a dilution percentage without stating the denominator",
      "artElos.s5.m5Title": "Assuming planned dilution is “free” — or judging wall stability by % dilution alone",

      // Section 06: FAQ (4 Items)
      "artElos.s6.kicker": "Section 06 · Quick Answers",
      "artElos.s6.title": "Frequently Asked Questions",
      "artElos.s6.q1": "What are the units of ELOS, and what does a value like 0.20 m physically mean?",
      "artElos.s6.q2": "Why do geotechnical engineers prefer ELOS over percentage dilution for evaluating stope walls?",
      "artElos.s6.q3": "Which dilution formula is correct: waste ÷ ore or waste ÷ total mined?",
      "artElos.s6.q4": "How is overbreak volume measured for ELOS, and is there a universal acceptable ELOS limit?",

      // Section 07: Companion Episode 03, Related Glossary & References
      "artElos.s7.kicker": "Section 07 · Companion Video & Glossary",
      "artElos.s7.title": "Episode 03 Video, Related Glossary & References",
      "artElos.ep.badge": "EP 03",
      "artElos.ep.meta": "~6 min · English · Dilution Metrics",
      "artElos.ep.title": "ELOS & Dilution — Equivalent Linear Overbreak/Sloughage",
      "artElos.ep.imgAlt": "Episode 03 schematic (not to scale) illustrating Equivalent Linear Overbreak/Sloughage (ELOS = Volume ÷ Wall Area), dual dilution denominators (31.3% vs. 23.8%), and head grade cascade (5.00 to 4.44 to 3.81 g/t)",
      "artElos.ep.ytSoon": "YouTube · Coming in 2027",
      "artElos.ep.liSoon": "LinkedIn · Coming in 2027",
      "artElos.ep.seriesBtn": "View Episode 3 on Mining Terms Masterclass →",

      "artElos.guides.title": "Related Guides in Mining Terms Masterclass",
      "artElos.guides.lead": "Explore the companion guides connecting rock mass quality, stope geometry, stability, and reserve conversion:",
      "artElos.guides.calcAll": "All 5 Interactive Tools →",
      "artElos.guides.ep01En": "EP 01 · What is Hydraulic Radius (HR) & ERF?",
      "artElos.guides.ep01Sub": "Stope wall geometry, spans & pillar sizing",
      "artElos.guides.ep02En": "EP 02 · What is Stability Number (N′)?",
      "artElos.guides.ep02Sub": "Modified Q′, stress, joint orientation & gravity factors",
      "artElos.guides.ep04En": "EP 04 · Mineral Resources vs. Ore Reserves",
      "artElos.guides.ep04Sub": "JORC classification & geotechnical Modifying Factors",
      "artElos.guides.ep05En": "EP 05 · What is the Q-System and RMR?",
      "artElos.guides.ep05Sub": "Barton Q / Q′, Bieniawski RMR₈₉ & empirical correlation limits",

      "artElos.gloss.title": "Related Glossary Entries",
      "artElos.gloss.lead": "Jump straight to concise bilingual definitions in the 500-term glossary:",
      "artElos.gloss.allBtn": "Explore Full 500-Term Glossary →",

      "artElos.refs.kicker": "Public Textbook & Literature References",
      "artElos.refs.title": "Further Reading",
      "artElos.refs.disclaimer": "Disclaimer: This guide is an independent educational resource presenting established concepts from public rock mechanics textbooks and published literature. All figures are schematic (not to scale). It contains no proprietary or mine-specific parameters and must not be used as a substitute for qualified site-specific geotechnical engineering design or operational safety clearances."
    },

    "zh-Hans": {
      // Document metadata
      "meta.title.articleElos": "什么是 ELOS（等效线性超挖剥落）？公式、贫化口径与品位影响详解 | 杨志 Zhi (Alex) Yang",
      "meta.desc.articleElos": "系统讲解地下采矿中的 ELOS（等效线性超挖剥落，Equivalent Linear Overbreak/Sloughage）：定义公式（超挖体积 ÷ 暴露壁面积）、第 03 集完整算例（0.20 m 与 0.40 m）、两种贫化率口径（31.3% vs 23.8%）、品位变化（5.00 → 4.44 → 3.81 g/t）、常见误解与 FAQ。",

      // Breadcrumb & Hero
      "artElos.bc.aria": "面包屑导航",
      "artElos.bc.home": "首页",
      "artElos.bc.series": "《矿业术语精讲》",
      "artElos.bc.current": "什么是 ELOS？",

      "artElos.hero.kicker": "技术长文 · 配套《矿业术语精讲》第 03 集",
      "artElos.hero.title": "什么是 ELOS（等效线性超挖剥落）？地下采矿超挖与贫化指南",
      "artElos.hero.lead": "基于公开岩土工程教材知识，系统讲解等效线性超挖剥落（Equivalent Linear Overbreak/Sloughage, ELOS）与矿石贫化——涵盖定义公式（超挖体积 ÷ 壁面面积）、第 03 集双墙对比算例（0.20 m vs 0.40 m）、两种贫化率分母口径（31.3% vs 23.8%）、入选品位阶梯下降（5.00 → 4.44 → 3.81 g/t）、五大常见误解与高频问答。",

      "artElos.meta.authorLabel": "作者",
      "artElos.meta.authorVal": "杨志 Zhi (Alex) Yang · 高级岩土工程师",
      "artElos.meta.updatedLabel": "发布日期",
      "artElos.meta.updatedVal": "2026 年 12 月",
      "artElos.meta.readLabel": "阅读时长",
      "artElos.meta.readVal": "约 9 分钟",
      "artElos.meta.companion": "第 03 集 · ELOS 与贫化",

      "artElos.disclaimer": "仅作教学科普参考——文中所有图示与算例均为非等比例原理示意，内容严格基于公开岩土工程教材与文献，不含任何特定公司、矿山或内部参数，不得用于工程设计；ELOS 亦绝非现场安全许可。",

      // TOC & Sidebar
      "artElos.toc.header": "本文目录",
      "artElos.toc.mobileLabel": "快速跳转章节",
      "artElos.toc.01": "定义与公式",
      "artElos.toc.02": "完整算例（0.20 vs 0.40 m）",
      "artElos.toc.03": "贫化口径：31.3% vs 23.8%",
      "artElos.toc.04": "品位影响与矿体宽度效应",
      "artElos.toc.05": "五大常见误解",
      "artElos.toc.06": "常见问题（FAQ）",
      "artElos.toc.07": "第 03 集视频与参考文献",

      "artElos.aside.calcAria": "ELOS 与贫化率互动计算器",
      "artElos.aside.navAria": "文章导航与工具",

      "artElos.side.formulaHeader": "速查卡片",
      "artElos.side.formulaStatus": "第 03 集",
      "artElos.side.formulaNote": "同样 120 m³ 超挖：600 m² 墙面 → 0.20 m；300 m² 墙面 → 0.40 m。品位阶梯：5.00 → 4.44 → 3.81 g/t。",
      "artElos.side.calcCta": "打开 ELOS 与贫化率计算器 →",

      "artElos.side.glossaryHeader": "关联术语词条",
      "artElos.side.glossaryAll": "浏览全部 500 条双语术语 →",

      // Section 01: Definition & Formula
      "artElos.s1.kicker": "第 01 节 · 定义与公式",
      "artElos.s1.title": "什么是 ELOS（等效线性超挖剥落）？",
      "artElos.s1.eqHeader": "ELOS — 核心计算公式",
      "artElos.s1.eqBadge": "单位：米（m）",
      "artElos.s1.eqForwardLabel": "正算 · 等效超挖厚度",
      "artElos.s1.eqReverseLabel": "反算 · 对应超挖体积",
      "artElos.s1.varElos": "单个采场暴露壁面的等效线性超挖剥落厚度（m）",
      "artElos.s1.varV": "该壁面超出设计采场轮廓线的非计划超挖体积（m³）",
      "artElos.s1.varA": "该暴露壁面的设计面积，如走向长度 × 沿倾斜高度（m²）",
      "artElos.s1.varCms": "将采空区激光扫描系统（CMS）实测模型与设计线框叠加提取超挖体积 V",

      // Section 02: Worked Example
      "artElos.s2.kicker": "第 02 节 · 完整算例",
      "artElos.s2.title": "同样 120 m³ 超挖落在两面墙上：0.20 m 与 0.40 m",
      "artElos.s2.figHeader": "图 01 · 相同超挖体积（120 m³）在不同面积墙面上的 ELOS 对比",
      "artElos.s2.figScale": "示意图 — 非按比例",
      "artElos.s2.figSvgTitle": "非等比例示意图：对比 120 立方米超挖落在墙 A（600 平方米，ELOS = 0.20 m）与墙 B（300 平方米，ELOS = 0.40 m）上的等效厚度",
      "artElos.s2.svgTopLabel": "相同超挖体积（V = 120 m³）· 按暴露壁面积归一化",
      "artElos.s2.svgWallAName": "墙 A · 20 m × 30 m（600 m²）",
      "artElos.s2.svgFaceLabel": "壁面正视",
      "artElos.s2.svgProfileLabel": "等效厚度剖面",
      "artElos.s2.svgHostRock": "围岩",
      "artElos.s2.svgWallASub": "暴露面更大，同体积摊得更薄",
      "artElos.s2.svgWallBName": "墙 B · 20 m × 15 m（300 m²）",
      "artElos.s2.svgHalfArea": "暴露面积减半",
      "artElos.s2.svgWallBSub": "面积减半 → ELOS 翻倍",
      "artElos.s2.svgFooter": "示意图 — 非按比例 · 仅作教学演示，不用于设计",
      "artElos.s2.figCap": "图 1（非等比例原理示意）：同样 120 m³ 的超挖体积，在 600 m² 墙面（20 × 30 m）上折算得 ELOS = 0.20 m，而在 300 m² 墙面（20 × 15 m）上则翻倍至 ELOS = 0.40 m。除以墙面面积消除了采场尺寸大小的影响。",

      "artElos.s2.workedHeader": "分步计算 — 第 03 集双墙面 ELOS 对比",
      "artElos.s2.workedBadge": "0.20 m vs 0.40 m",
      "artElos.s2.step1Tag": "墙 A",
      "artElos.s2.step1Title": "较大暴露面（走向 20 m × 倾斜高 30 m = 600 m²）",
      "artElos.s2.step2Tag": "墙 B",
      "artElos.s2.step2Title": "较小暴露面（走向 20 m × 倾斜高 15 m = 300 m²）",
      "artElos.s2.step3Tag": "对比",
      "artElos.s2.step3Title": "按面积归一化后，两面墙的稳定表现差距立刻显现",
      "artElos.s2.step4Tag": "陷阱复核",
      "artElos.s2.step4Title": "如果墙 A 的全部 120 m³ 都来自一块 100 m² 的局部破坏区？",
      "artElos.s2.mVol": "超挖体积 (V)",
      "artElos.s2.mWallA": "墙 A（600 m²）",
      "artElos.s2.mWallB": "墙 B（300 m²）",
      "artElos.s2.mLocal": "100 m² 局部平均深度",

      "artElos.s2.ctaKicker": "配套互动工具",
      "artElos.s2.ctaTitle": "在 ELOS 与贫化率计算器中动手验证第 03 集全部数字",
      "artElos.s2.ctaDesc": "打开即默认加载第 03 集完整算例：120 m³ 对应 600 m² 与 300 m²（0.20 m vs 0.40 m）、两种贫化率口径（31.3% vs 23.8%）、三段品位变化（5.00 → 4.44 → 3.81 g/t）及窄/宽矿体敏感性对比。",
      "artElos.s2.ctaBtn": "打开 ELOS 与贫化率计算器 →",

      // Section 03: Dilution Conventions
      "artElos.s3.kicker": "第 03 节 · 贫化率口径",
      "artElos.s3.title": "计划贫化与非计划贫化：31.3% 与 23.8% 的口径差异",
      "artElos.s3.eqHeader": "行业常用的两种贫化率计算口径",
      "artElos.s3.eqBadge": "必须标明分母",
      "artElos.s3.eqA": "口径 A · 废石 ÷ 矿石",
      "artElos.s3.eqB": "口径 B · 废石 ÷ 总采出量",
      "artElos.s3.dtOre": "原矿",
      "artElos.s3.dtWaste": "废石",
      "artElos.s3.dtTotal": "总采出",
      "artElos.s3.dtLink": "换算",
      "artElos.s3.varOre": "设计采场内的计划原矿吨位（本算例为 8,000 t）",
      "artElos.s3.varWaste": "混入出矿流中的计划贫化废石 + 非计划贫化废石（1,000 + 1,500 = 2,500 t）",
      "artElos.s3.varTotal": "总采出矿岩吨位 = 矿石 + 废石（8,000 + 2,500 = 10,500 t）",

      "artElos.s3.figHeader": "图 02 · 计划/非计划贫化横剖面与两种分母口径对比",
      "artElos.s3.figScale": "示意图 — 非按比例",
      "artElos.s3.figSvgTitle": "非等比例示意图：左侧展示倾斜采场横剖面的计划贫化、上盘非计划超挖与下盘欠挖；右侧对比同一采场按废石除以矿石（31.3%）与废石除以总采出量（23.8%）两种贫化口径",
      "artElos.s3.svg2Title": "采场横剖面示意与两种贫化分母口径对比",
      "artElos.s3.svg2LeftTitle": "沿走向横剖面示意",
      "artElos.s3.svgOre": "矿石",
      "artElos.s3.svgHw": "上盘（HW）",
      "artElos.s3.svgUnplan": "非计划",
      "artElos.s3.svgOverbreak": "超挖剥落",
      "artElos.s3.svgPlanned": "计划贫化废石",
      "artElos.s3.svgInside": "（设计轮廓内）",
      "artElos.s3.svgFw": "下盘（FW）",
      "artElos.s3.svgUnder": "欠挖留底",
      "artElos.s3.svgUnmined": "（未采矿石）",
      "artElos.s3.svgDesignLeg": "设计采场边界（CMS 对比基准）",
      "artElos.s3.svg2RightTitle": "同一采场：8,000 t 矿 + 2,500 t 废石",
      "artElos.s3.svgBarLeg": "矿石 8,000 t · 计划 1,000 t · 非计划 1,500 t",
      "artElos.s3.svgConvA": "口径 A · 废石 ÷ 矿石",
      "artElos.s3.svgConvASplit": "计划 12.5% + 非计划 18.8%",
      "artElos.s3.svgConvB": "口径 B · 废石 ÷ 总采出",
      "artElos.s3.svgConvBSplit": "计划 9.5% + 非计划 14.3%",
      "artElos.s3.svgSpread": "同一采场 · 两种口径相差 7.4 个百分点",
      "artElos.s3.svg2Footer": "示意图 — 非按比例 · 对比贫化率前务必确认分母口径",
      "artElos.s3.figCap": "图 2（非等比例原理示意）：左侧为采场横剖面，区分设计轮廓内的计划贫化、上盘设计外的非计划超挖与下盘设计内的欠挖留底；右侧展示同一采场按「废石 ÷ 矿石」算得 31.3%，而按「废石 ÷ 总采出量」算得 23.8%。",

      "artElos.s3.t1Header": "表 1 · 两种贫化口径明细对比（8,000 t 原矿 + 2,500 t 废石）",
      "artElos.s3.t1Badge": "口径差：7.4 个百分点",
      "artElos.s3.colComp": "废石构成",
      "artElos.s3.colTonnes": "吨位 (t)",
      "artElos.s3.colWo": "废石 ÷ 矿石（÷ 8,000 t）",
      "artElos.s3.colWt": "废石 ÷ 总采出（÷ 10,500 t）",
      "artElos.s3.r1Name": "计划贫化废石（设计内）",
      "artElos.s3.r2Name": "非计划贫化废石（设计外）",
      "artElos.s3.r3Name": "总贫化（全部废石）",
      "artElos.s3.t1Note": "表中百分比保留一位小数（精确值 31.25% vs 23.81%，相差 7.44 个百分点）。本算例代表表现较差的采场，仅作教学演示，不代表典型矿山指标。",

      // Section 04: Grade Impact & Width Effect
      "artElos.s4.kicker": "第 04 节 · 品位与矿体宽度",
      "artElos.s4.title": "品位阶梯下降（5.00 → 4.44 → 3.81 g/t）与岩土为何偏好 ELOS",
      "artElos.s4.figHeader": "图 03 · 金属量守恒下的三段品位稀释过程",
      "artElos.s4.figScale": "示意图 — 非按比例",
      "artElos.s4.figSvgTitle": "非等比例示意图：在 40,000 g 含金属量保持不变的前提下，原矿品位 5.00 g/t（8,000 t）混入 1,000 t 计划废石后降至 4.44 g/t（9,000 t），再混入 1,500 t 非计划超挖后降至 3.81 g/t（10,500 t）",
      "artElos.s4.svg3Title": "含金属量恒定 40,000 g · 废石品位 0.00 g/t",
      "artElos.s4.svgS1": "01 · 原矿（未贫化）",
      "artElos.s4.svgS1Sub": "基准品位（100%）",
      "artElos.s4.svgS2": "02 · 加计划贫化后",
      "artElos.s4.svgS3": "03 · 加非计划贫化后",
      "artElos.s4.svg3Footer": "示意图 — 非按比例 · 40,000 g 金属量不变，额外搬运 2,500 t 废石",
      "artElos.s4.figCap": "图 3（非等比例原理示意）：混入 1,000 t 计划贫化废石后，品位从 5.00 降至 4.44 g/t；再混入 1,500 t 非计划超挖废石后，品位进一步降至 3.81 g/t（降幅 23.8%），而含金属总量始终为 40,000 g。",

      "artElos.s4.t2Header": "表 2 · 三阶段吨位、金属量与品位变化（假设废石品位 0.00 g/t）",
      "artElos.s4.t2Badge": "金属量恒定 40,000 g",
      "artElos.s4.colStage": "阶段",
      "artElos.s4.colTon": "采出吨位",
      "artElos.s4.colMetal": "含金属总量",
      "artElos.s4.colGrade": "品位 (g/t)",
      "artElos.s4.colDelta": "较原矿变化",
      "artElos.s4.g1Name": "01 · 原矿（未贫化）",
      "artElos.s4.g2Name": "02 · 加计划贫化废石（1,000 t）",
      "artElos.s4.g3Name": "03 · 加非计划超挖废石（1,500 t）",
      "artElos.s4.t2Note": "当废石不含金（0.00 g/t）时，品位相对降幅（−23.8%）恰好等于「废石 ÷ 总采出量」口径贫化率（23.8%），而额外增加的铲运与选矿处理吨位比例恰好等于「废石 ÷ 矿石」口径（+31.3%）。",

      "artElos.s4.subWidth": "为什么岩土工程师更偏好用 ELOS 而非贫化率（%）评价墙面？",
      "artElos.s4.t3Header": "表 3 · 相同墙面 ELOS（0.50 m）在窄矿体与宽矿体中的贫化率差异",
      "artElos.s4.t3Badge": "贫化率相差 3.3 倍",
      "artElos.s4.colCase": "采场形态",
      "artElos.s4.colElos": "ELOS",
      "artElos.s4.colWidth": "矿体宽 (W)",
      "artElos.s4.colDilWo": "废石 ÷ 矿石",
      "artElos.s4.colDilWt": "废石 ÷ 总采出",
      "artElos.s4.w1Name": "窄脉采场",
      "artElos.s4.w2Name": "宽大采场",
      "artElos.s4.t3Note": "近似前提：仅单面墙发生超挖、矿石与废石密度相同、计划原矿体积 = 矿体宽度 W × 墙面面积。若上下盘同时剥落或矿岩密度不同，实际贫化率将偏离 ELOS ÷ W。",
      "artElos.s4.insightTitle": "核心要点 — 与稳定图方法形成闭环",

      // Section 05: Common Misconceptions
      "artElos.s5.kicker": "第 05 节 · 常见误解",
      "artElos.s5.title": "关于 ELOS 与贫化的五个常见误解",
      "artElos.s5.m1Title": "把 ELOS 当作整面墙各处的实际剥落深度",
      "artElos.s5.m2Title": "把整个采场的所有墙面合并算成一个 ELOS，而不是逐面单独计算",
      "artElos.s5.m3Title": "用净体积差（CMS 实测 − 设计）直接算 ELOS，而非单独提取超挖体积",
      "artElos.s5.m4Title": "只报一个贫化百分比，却不写明分母口径（废石÷矿石 还是 废石÷总采出）",
      "artElos.s5.m5Title": "误以为计划贫化“不花钱”，或仅凭贫化率（%）反推墙面稳定性",

      // Section 06: FAQ (4 Items)
      "artElos.s6.kicker": "第 06 节 · 常见问题",
      "artElos.s6.title": "常见问题解答（FAQ）",
      "artElos.s6.q1": "ELOS 的单位是什么？例如 0.20 m 在物理上代表什么意思？",
      "artElos.s6.q2": "为什么岩土工程师在采场壁面反演分析中更偏好 ELOS，而不是贫化率（%）？",
      "artElos.s6.q3": "“废石 ÷ 矿石”和“废石 ÷ 总采出量”两种贫化公式，到底哪一个才对？",
      "artElos.s6.q4": "计算 ELOS 所需的超挖体积怎么测？行业里有没有通用的“安全 ELOS 上限”？",

      // Section 07: Companion Episode 03, Related Glossary & References
      "artElos.s7.kicker": "第 07 节 · 配套视频与术语",
      "artElos.s7.title": "第 03 集配套视频、关联术语与参考文献",
      "artElos.ep.badge": "第 03 集",
      "artElos.ep.meta": "约 6 分钟 · 英文 · 贫化指标",
      "artElos.ep.title": "ELOS 与贫化 — 等效线性超挖剥落（Equivalent Linear Overbreak/Sloughage）",
      "artElos.ep.imgAlt": "第 03 集非等比例示意图：展示等效线性超挖剥落（ELOS = 超挖体积 ÷ 壁面积）、两种贫化率口径（31.3% vs 23.8%）以及入选品位阶梯下降（5.00 → 4.44 → 3.81 g/t）",
      "artElos.ep.ytSoon": "YouTube · 2027 年上线",
      "artElos.ep.liSoon": "LinkedIn · 2027 年上线",
      "artElos.ep.seriesBtn": "前往《矿业术语精讲》查看第 03 集 →",

      "artElos.guides.title": "《矿业术语精讲》系列配套技术长文",
      "artElos.guides.lead": "延伸阅读串联岩体质量、采场几何、稳定性与储量转换的配套技术长文：",
      "artElos.guides.calcAll": "浏览全部 5 款互动工具 →",
      "artElos.guides.ep01En": "第 01 集 · 什么是水力半径（HR）与 ERF？",
      "artElos.guides.ep01Sub": "采场暴露面几何、跨度尺度与矿柱尺寸",
      "artElos.guides.ep02En": "第 02 集 · 什么是稳定数（N′）？",
      "artElos.guides.ep02Sub": "修正 Q′、应力、节理产状与重力因子",
      "artElos.guides.ep04En": "第 04 集 · 矿产资源量与矿石储量有什么区别？",
      "artElos.guides.ep04Sub": "JORC 分类阶梯与岩土采矿转换因素",
      "artElos.guides.ep05En": "第 05 集 · 什么是 Q 系统与 RMR？",
      "artElos.guides.ep05Sub": "Barton Q / Q′、Bieniawski RMR₈₉ 与经验换算边界",

      "artElos.gloss.title": "相关双语术语词条",
      "artElos.gloss.lead": "点击下方词条，直接跳转至 500 词双语术语表对应条目：",
      "artElos.gloss.allBtn": "浏览完整 500 条双语术语表 →",

      "artElos.refs.kicker": "公开教材与经典文献",
      "artElos.refs.title": "延伸阅读与参考文献",
      "artElos.refs.disclaimer": "免责声明：本文为独立教育科普文章，仅整理公开岩石力学教材与学术文献中的通用概念；所有图形均为非等比例原理示意，不包含任何公司、矿山或内部设计参数，不得替代具备资质的现场岩土工程设计或安全作业许可。"
    }
  };

  /**
   * Trusted static HTML strings for prose paragraphs and FAQ answers that include
   * semantic inline emphasis, subscripts, and internal links to the glossary/calculators.
   */
  var ARTICLE_HTML = {
    en: {
      "artElos.s1.p1":
        "In underground open-stope mining, <strong><a href=\"../../mining-terms.html#term-elos\">ELOS</a></strong> stands for <strong>Equivalent Linear Overbreak/Sloughage</strong> (also written <em>Equivalent Linear Overbreak/Slough</em> in Clark &amp; Pakalnis, 1997). It converts the three-dimensional volume of unplanned rock that breaks or sloughs outside a designed <a href=\"../../mining-terms.html#term-stope\">stope</a> boundary into a single equivalent uniform thickness spread evenly across that exposed wall.",
      "artElos.s1.p2":
        "The definition is intentionally straightforward: <strong>overbreak volume divided by the exposed wall area</strong>. Because volume is measured in cubic metres (m³) and wall area in square metres (m²), ELOS carries units of <strong>metres (m)</strong>. Crucially, ELOS is always calculated <strong>one exposed wall at a time</strong> — separately for the <a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a>, <a href=\"../../mining-terms.html#term-footwall\">footwall</a>, crown/back, and endwalls.",
      "artElos.s1.p3":
        "In day-to-day mine reconciliation, the overbreak volume <code>V</code> comes from comparing a post-mining 3D <a href=\"../../mining-terms.html#term-cavity-monitoring-system\">Cavity Monitoring System (CMS)</a> laser scan against the designed stope wireframe. On the empirical Stability Graph, ELOS contours connect directly to the <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR)</a> of the wall and its <a href=\"../../mining-terms.html#term-n-prime\">Modified Stability Number (N′)</a> — translating rock mass quality and excavation geometry into an expected depth of wall sloughage.",

      "artElos.s2.p1":
        "Raw overbreak volume in cubic metres is difficult to compare across stopes of different sizes. Following the Episode 3 worked example, suppose a CMS scan measures <strong>V = 120 m³</strong> of hangingwall overbreak on two different exposed walls: <strong>Wall A</strong> measuring <strong>20 m × 30 m (A = 600 m²)</strong>, and a smaller <strong>Wall B</strong> measuring <strong>20 m × 15 m (A = 300 m²)</strong>.",
      "artElos.s2.step1Eq": "ELOS<sub>A</sub> = 120 m³ ÷ 600 m² = <span class=\"eq-result\">0.20 m</span>",
      "artElos.s2.step2Eq": "ELOS<sub>B</sub> = 120 m³ ÷ 300 m² = <span class=\"eq-result\">0.40 m</span>",
      "artElos.s2.step3Eq": "Same V = 120 m³ · Half wall area (300 vs. 600 m²) → <span class=\"eq-result\">2.0× ELOS</span>",
      "artElos.s2.step4Eq": "Local avg depth = 120 m³ ÷ 100 m² = <span class=\"eq-result\">1.20 m</span> (6.0× wall ELOS of 0.20 m)",
      "artElos.s2.workedNote":
        "Even though both walls lost 120 m³ of host rock, Wall B experienced twice the average overbreak depth per square metre of exposed face. You can adjust volume, wall dimensions, and localised failure area interactively in the <a href=\"../../calculators/elos-dilution/\">ELOS &amp; Dilution Calculator</a>.",

      "artElos.s3.p1":
        "When overbreak rock falls into broken ore inside a stope, it becomes <strong><a href=\"../../mining-terms.html#term-dilution\">dilution</a></strong> — <a href=\"../../mining-terms.html#term-waste-rock\">waste rock</a> (or backfill) mixed into the mined ore stream. In underground <a href=\"../../mining-terms.html#term-mine-reconciliation\">mine reconciliation</a>, dilution is split into two distinct components: <strong>planned dilution</strong> (waste intentionally included inside the designed stope shape to maintain a practical minimum mining width or drill geometry) and <strong>unplanned dilution</strong> (waste falling from outside the designed stope boundary, such as hangingwall sloughage measured by ELOS).",
      "artElos.s3.p2":
        "Just as important is the <strong>denominator trap</strong>: two standard dilution definitions exist across mining textbooks and operations, and quoting a percentage without naming its denominator is ambiguous. To illustrate this clearly, consider the Episode 3 schematic stope (representing a <em>poor-performing stope</em> for instructional clarity, not a typical site benchmark): <strong>8,000 t of planned ore</strong>, <strong>1,000 t of planned dilution waste</strong>, and <strong>1,500 t of unplanned dilution waste</strong> — giving <strong>2,500 t total waste</strong> and <strong>10,500 t total mined</strong>.",
      "artElos.s3.varLink":
        "Conversion between conventions: D<sub>tot</sub> = D<sub>ore</sub> ÷ (1 + D<sub>ore</sub>)",
      "artElos.s3.p3":
        "Notice also how Figure 2 separates <strong>overbreak</strong> (scan extending outside design) from <strong>underbreak</strong> (scan falling short of design, leaving ore behind and reducing <a href=\"../../mining-terms.html#term-mining-recovery\">mining recovery</a>). A common reconciliation error is subtracting total designed volume from total CMS volume (<em>net volume</em>): overbreak and underbreak cancel out, masking both true wall sloughage and unrecovered ore. Never use net volume to calculate ELOS.",

      "artElos.s4.p1":
        "Dilution does not destroy gold inside the ore — <strong>contained metal is conserved</strong>. What dilution does is spread that exact same metal across extra tonnes of barren host rock that must still be bogged, hauled, hoisted, crushed, milled, and sent to tailings. Continuing our Episode 3 stope with an undiluted ore grade of <strong>5.00 g/t</strong> (containing <code>8,000 t × 5.00 g/t = 40,000 g</code> of gold) and barren waste at <strong>0.00 g/t</strong>, watch how <a href=\"../../mining-terms.html#term-head-grade\">head grade</a> drops in two stages:",
      "artElos.s4.p2":
        "If mine planners and metallurgists track dilution percentage and grade, why do geotechnical engineers insist on tracking <strong>ELOS in metres</strong>? Because percentage dilution conflates two completely different variables: <em>how much the wall sloughed</em> and <em>how wide the orebody happens to be</em>. Under simplifying assumptions (single-wall overbreak, equal ore and waste rock density, and planned ore volume equal to orebody width × wall area), unplanned waste-to-ore dilution approximates <code>ELOS ÷ Orebody Width</code>.",
      "artElos.s4.insightBody":
        "In open-stope geotechnical engineering, three metrics work together: <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR)</a> describes wall geometry, <a href=\"../../mining-terms.html#term-n-prime\">Modified Stability Number (N′)</a> describes rock mass stability, and <strong>ELOS</strong> measures the resulting wall overbreak performance independent of orebody width. You can explore the upstream inputs interactively with the <a href=\"../../calculators/hr-erf/\">HR / ERF Calculator</a> and the <a href=\"../../calculators/stability-number/\">Stability Number (N′) Calculator</a>.",

      "artElos.s5.m1Body":
        "ELOS smears total overbreak volume across the entire exposed wall as a single average thickness. As our worked example showed, an apparently modest <strong>0.20 m ELOS</strong> on a 600 m² wall can still conceal a <strong>1.20 m-deep</strong> localised slough pocket concentrated over a 100 m² structural zone. Equally important, ELOS is strictly a wall-performance metric — never a safety clearance around an open stope brow.",
      "artElos.s5.m2Body":
        "An open <a href=\"../../mining-terms.html#term-stope\">stope</a> has separate planar surfaces — <a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a>, <a href=\"../../mining-terms.html#term-footwall\">footwall</a>, crown/back, and endwalls — each subject to different dip angles, clamping stresses, blasting geometry, and failure modes. Summing all overbreak volumes and dividing by total surface area hides which face actually failed; ELOS must always be calculated <strong>individually per wall</strong>.",
      "artElos.s5.m3Body":
        "If a <a href=\"../../mining-terms.html#term-cavity-monitoring-system\">CMS</a> scan shows +120 m³ of hangingwall overbreak and −120 m³ of footwall underbreak, the net volume difference is <strong>0 m³</strong> — creating the false impression of a clean stope while real waste diluted the ore and real ore was left unmined. Always separate positive overbreak (outside design) from negative underbreak (inside design) before computing ELOS.",
      "artElos.s5.m4Body":
        "Calling the exact same stope <strong>31.3% dilution</strong> (<code>waste ÷ ore</code>) versus <strong>23.8% dilution</strong> (<code>waste ÷ total mined</code>) creates a 7.4 percentage-point gap on paper with zero change underground. Before benchmarking stopes, reviewing reports, or comparing published literature, always verify which denominator convention is used.",
      "artElos.s5.m5Body":
        "Planned waste inside the design reduces <a href=\"../../mining-terms.html#term-head-grade\">head grade</a> (<code>5.00 → 4.44 g/t</code>) and consumes haulage and mill capacity in the exact same physical way as unplanned waste. Meanwhile, judging wall stability from percentage dilution alone penalizes narrow orebodies (16.7% at 3 m width vs. 5.0% at 10 m width for the identical 0.50 m ELOS), which is why geotechnical back-analysis relies on ELOS.",

      "artElos.s6.a1":
        "ELOS is measured in <strong>metres (m)</strong> because it equals overbreak volume (m³) divided by exposed wall area (m²). A value of <strong>0.20 m</strong> means that if the total overbreak volume (such as 120 m³) were spread uniformly across the entire 600 m² wall, it would form an average 0.20 m slab — not that every point on the wall actually sloughed 0.20 m.",
      "artElos.s6.a2":
        "Percentage <a href=\"../../mining-terms.html#term-dilution\">dilution</a> mixes wall stability together with orebody width, whereas ELOS isolates wall performance alone. For a single wall with equal ore and waste density, waste-to-ore dilution is approximately <code>ELOS ÷ orebody width</code>: a <strong>0.50 m</strong> ELOS produces roughly <strong>16.7%</strong> dilution in a 3 m narrow stope but only <strong>5.0%</strong> in a 10 m wide stope, even though both walls behaved identically.",
      "artElos.s6.a3":
        "Both are established industry conventions, so neither is universally wrong — what matters is stating the denominator explicitly and never mixing conventions. Many Australian and Canadian underground operations report <code>waste ÷ ore</code> (giving <strong>31.3%</strong> for 2,500 t of waste on 8,000 t of ore), whereas <code>waste ÷ total mined</code> (<strong>23.8%</strong> for the same stope) directly matches the fractional grade reduction when waste rock is barren.",
      "artElos.s6.a4":
        "Overbreak volume is typically measured by overlaying a 3D <a href=\"../../mining-terms.html#term-cavity-monitoring-system\">Cavity Monitoring System (CMS)</a> laser scan onto the designed stope wireframe and isolating only the volume outside design (never net volume, which cancels overbreak against underbreak). There is no single universal acceptable ELOS limit across underground mines: tolerable wall overbreak depends on rock mass quality, structures, orebody width, economics, and qualified site-specific engineering.",

      "artElos.ep.summary":
        "Companion episode in the <strong>Mining Terms Masterclass</strong> series — visually unpacking ELOS (120 m³ across 600 m² vs. 300 m²), planned vs. unplanned dilution denominators (31.3% vs. 23.8%), CMS scanning, and grade impact (5.00 → 4.44 → 3.81 g/t)."
    },

    "zh-Hans": {
      "artElos.s1.p1":
        "在地下空场采矿中，<strong><a href=\"../../mining-terms.html#term-elos\">ELOS</a></strong> 是 <strong>Equivalent Linear Overbreak/Sloughage（等效线性超挖剥落）</strong>的缩写（Clark &amp; Pakalnis, 1997 文献中亦作 <em>Equivalent Linear Overbreak/Slough</em>）。它把单个<a href=\"../../mining-terms.html#term-stope\">采场</a>设计轮廓线以外发生非计划超挖或片帮剥落的三维岩体体积，均匀摊回到该暴露壁面上，折算为一个等效平均厚度。",
      "artElos.s1.p2":
        "其核心定义非常简洁：<strong>ELOS = 超挖体积 ÷ 暴露壁面积</strong>。体积单位为立方米（m³）、壁面面积单位为平方米（m²），因此 ELOS 的量纲是<strong>米（m）</strong>。关键原则是<strong>「一面墙算一个数」</strong>——必须将<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>、<a href=\"../../mining-terms.html#term-footwall\">下盘</a>、顶板和端壁各自独立计算，切忌合并混算。",
      "artElos.s1.p3":
        "在日常采场回采后的对账中，超挖体积 <code>V</code> 通常通过将三维<a href=\"../../mining-terms.html#term-cavity-monitoring-system\">采空区激光扫描系统（CMS）</a>实测空区模型叠加到设计线框上来提取。而在经验稳定图体系中，ELOS 等值线直接衔接壁面的<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）</a>与<a href=\"../../mining-terms.html#term-n-prime\">修正稳定数（N′）</a>，将岩体质量与开挖几何转化为对壁面超挖深度的经验表征。",

      "artElos.s2.p1":
        "单看立方米（m³）表示的原始超挖体积，很难在不同尺寸的采场之间横向比较。沿用《矿业术语精讲》第 03 集算例：假设 CMS 扫描在两面不同的上盘壁面上测得<strong>完全相同的超挖体积 V = 120 m³</strong>——其中<strong>墙 A</strong> 尺寸为 <strong>20 m × 30 m（面积 A = 600 m²）</strong>，较小的<strong>墙 B</strong> 尺寸为 <strong>20 m × 15 m（面积 A = 300 m²）</strong>。",
      "artElos.s2.step1Eq": "ELOS<sub>A</sub> = 120 m³ ÷ 600 m² = <span class=\"eq-result\">0.20 m</span>",
      "artElos.s2.step2Eq": "ELOS<sub>B</sub> = 120 m³ ÷ 300 m² = <span class=\"eq-result\">0.40 m</span>",
      "artElos.s2.step3Eq": "相同 V = 120 m³ · 墙面面积减半（300 vs 600 m²）→ <span class=\"eq-result\">ELOS 翻倍（2.0×）</span>",
      "artElos.s2.step4Eq": "局部平均深度 = 120 m³ ÷ 100 m² = <span class=\"eq-result\">1.20 m</span>（为整墙 0.20 m ELOS 的 6.0 倍）",
      "artElos.s2.workedNote":
        "虽然两面墙都剥落了 120 m³ 围岩，但单位暴露面积上墙 B 的平均超挖深度是墙 A 的两倍。你可以在 <a href=\"../../calculators/elos-dilution/\">ELOS 与贫化率互动计算器</a> 中实时调节超挖体积、壁面尺寸与局部破坏面积。",

      "artElos.s3.p1":
        "当超挖剥落的围岩落入采场爆堆并随矿石一同铲出时，就会造成<strong><a href=\"../../mining-terms.html#term-dilution\">贫化（Dilution）</a></strong>——即<a href=\"../../mining-terms.html#term-waste-rock\">废石</a>（或充填体）混入出矿流。在地下<a href=\"../../mining-terms.html#term-mine-reconciliation\">生产对账</a>中，贫化通常分为两类：<strong>计划贫化（Planned Dilution）</strong>（为了满足最小回采宽度或凿岩几何而在设计采场轮廓内主动包入的废石）与<strong>非计划贫化（Unplanned Dilution）</strong>（来自设计轮廓外的超挖剥落，如可用 ELOS 量化的上盘片帮）。",
      "artElos.s3.p2":
        "同样关键的是<strong>贫化率分母陷阱</strong>：行业与教材中并存两种标准口径，只报一个百分比却不写明分母，数字本身就不具可比性。沿用第 03 集的教学算例（刻意设定为一个<em>表现较差的采场</em>以便观察差异，并非典型矿山水平）：<strong>设计原矿 8,000 t</strong>、<strong>计划贫化废石 1,000 t</strong>、<strong>非计划贫化废石 1,500 t</strong>——合计<strong>废石 2,500 t</strong>、<strong>总采出量 10,500 t</strong>。",
      "artElos.s3.varLink":
        "两种口径的数学换算关系：D<sub>tot</sub> = D<sub>ore</sub> ÷ (1 + D<sub>ore</sub>)",
      "artElos.s3.p3":
        "还要留意图 2 对<strong>超挖（Overbreak）</strong>与<strong>欠挖（Underbreak）</strong>的区分：CMS 实测超出设计线的部分是超挖，未达到设计线的部分则是欠挖（会把矿石留在壁面内，降低<a href=\"../../mining-terms.html#term-mining-recovery\">回采率</a>）。若错误地用总实测体积减去总设计体积（即<em>净体积差</em>），超挖与欠挖会相互抵消，掩盖真实超挖与矿石损失——绝不能用净体积计算 ELOS。",

      "artElos.s4.p1":
        "贫化不会让矿石里的黄金凭空消失——<strong>含金属总量保持守恒</strong>。贫化的真正代价，是把同样多的金属摊进额外采出的无品位废石里，迫使矿山为回收同样的黄金，多铲装、多运输、多提升、多破碎磨矿并堆存大量尾矿。继续沿用第 03 集算例，设原矿品位为 <strong>5.00 g/t</strong>（总含金量 <code>8,000 t × 5.00 g/t = 40,000 g</code>）、废石品位为 <strong>0.00 g/t</strong>，<a href=\"../../mining-terms.html#term-head-grade\">入选品位</a>分两步下降：",
      "artElos.s4.p2":
        "既然采矿计划和选矿厂都关注贫化率与品位，为什么岩土工程师坚持用<strong>米（m）作单位的 ELOS</strong> 来评价采场墙面？因为贫化百分比同时混入了两个性质不同的因素：<em>墙面到底剥落了多厚</em>，以及<em>矿体本身有多宽</em>。在简化假设下（仅单面墙超挖、矿岩密度相等、计划原矿体积等于矿体宽度 × 墙面面积），非计划「废石 ÷ 矿石」贫化率近似等于 <code>ELOS ÷ 矿体宽度</code>。",
      "artElos.s4.insightBody":
        "在空场采场岩土工程中，三个核心指标环环相扣：<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）</a>刻画暴露面几何尺度，<a href=\"../../mining-terms.html#term-n-prime\">修正稳定数（N′）</a>刻画岩体与受力稳定能力，而 <strong>ELOS</strong> 则在剥离矿体宽度干扰后，独立度量壁面实际超挖表现。你可以结合 <a href=\"../../calculators/hr-erf/\">HR / ERF 计算器</a> 与 <a href=\"../../calculators/stability-number/\">稳定数 N′ 计算器</a> 联动体验上游参数。",

      "artElos.s5.m1Body":
        "ELOS 是把整面墙的超挖总体积均匀摊平后的平均值，绝不代表壁面上每一处都正好剥落了这么多。正如前文算例所示，600 m² 墙面上看似温和的 <strong>0.20 m ELOS</strong>，完全可能隐藏着一块 100 m² 构造软弱区上深达 <strong>1.20 m</strong> 的局部坍塌坑。同时，ELOS 纯粹是墙面表现指标，绝不能作为靠近采场眉线（brow）的安全许可。",
      "artElos.s5.m2Body":
        "一个三维空场<a href=\"../../mining-terms.html#term-stope\">采场</a>包含多个独立暴露面——<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>、<a href=\"../../mining-terms.html#term-footwall\">下盘</a>、顶板与端壁——各自的倾角、应力夹持状态、爆破影响与破坏机理截然不同。把所有面的超挖体积加总再除以总表面积，会彻底掩盖究竟是哪一面墙失稳；ELOS 必须<strong>逐面单独计算</strong>。",
      "artElos.s5.m3Body":
        "若 <a href=\"../../mining-terms.html#term-cavity-monitoring-system\">CMS</a> 扫描显示上盘超挖 +120 m³、下盘欠挖 −120 m³，直接相减的净体积差为 <strong>0 m³</strong>——账面上看起来严丝合缝，实际上既有废石混入贫化，又有矿石滞留损失。计算 ELOS 前必须将设计外的超挖与设计内的欠挖分别提取。",
      "artElos.s5.m4Body":
        "同一个采场，按 <code>废石 ÷ 矿石</code> 报出 <strong>31.3%</strong>，按 <code>废石 ÷ 总采出量</code> 报出 <strong>23.8%</strong>，井下丝毫未变，纸面上却差出 7.4 个百分点。在对标采场表现、审阅报告或引用文献时，务必先核对分母口径。",
      "artElos.s5.m5Body":
        "设计轮廓内的计划贫化同样会拉低<a href=\"../../mining-terms.html#term-head-grade\">入选品位</a>（<code>5.00 → 4.44 g/t</code>）并占用铲运与磨矿能力，绝非“免费废石”。另一方面，若仅用贫化率（%）评价墙面稳定性，同样 0.50 m 的 ELOS 在 3 m 窄矿体里高达 16.7%，在 10 m 宽矿体里只有 5.0%，因此岩土壁面反演分析必须看 ELOS。",

      "artElos.s6.a1":
        "ELOS 的单位是<strong>米（m）</strong>，因为它等于超挖体积（m³）除以暴露壁面积（m²）。例如 <strong>0.20 m</strong> 的物理含义是：如果把整面 600 m² 墙上的 120 m³ 超挖体积均匀铺平，相当于一层 0.20 m 厚的岩片——而并不意味着墙面各处实际都均匀剥落了 0.20 m。",
      "artElos.s6.a2":
        "百分比<a href=\"../../mining-terms.html#term-dilution\">贫化率</a>把墙面稳定表现与矿体厚度混在了一起，而 ELOS 只度量墙面本身的表现。在单面墙超挖且矿岩密度近似相等的条件下，废石 ÷ 矿石贫化率约等于 <code>ELOS ÷ 矿体宽度</code>：同样 <strong>0.50 m</strong> 的 ELOS，在 3 m 窄矿体中约对应 <strong>16.7%</strong> 贫化，而在 10 m 宽矿体中仅约 <strong>5.0%</strong>，尽管两面墙的岩土表现完全相同。",
      "artElos.s6.a3":
        "两种公式都是行业内长期使用的标准口径，本身不存在绝对对错，关键在于必须明确写清分母且不可混用。许多澳大利亚与加拿大地下矿山习惯使用 <code>废石 ÷ 矿石</code>（2,500 t 废石配 8,000 t 原矿得 <strong>31.3%</strong>），而 <code>废石 ÷ 总采出量</code>（同一采场为 <strong>23.8%</strong>）在废石品位为零时恰好等于品位的相对下降比例。",
      "artElos.s6.a4":
        "超挖体积通常通过将三维<a href=\"../../mining-terms.html#term-cavity-monitoring-system\">采空区激光扫描系统（CMS）</a>实测模型与设计线框叠加、并仅提取设计边界之外的正超挖体积来获得（绝不使用会抵消超欠挖的净体积差）。不同矿山的岩体质量、结构面、矿体宽度与经济条件差异极大，行业内不存在放之四海而皆准的“通用安全 ELOS 上限”，合理指标须由具备资质的现场岩土与采矿工程分析确定。",

      "artElos.ep.summary":
        "配套<strong>《矿业术语精讲》</strong>第 03 集英文视频讲解——直观拆解 ELOS（120 m³ 对应 600 m² 与 300 m²）、计划与非计划贫化的双分母口径（31.3% vs 23.8%）、CMS 激光扫描以及品位阶梯变化（5.00 → 4.44 → 3.81 g/t）。"
    }
  };

  // Merge plain-text keys into window.I18N before main.js runs DOMContentLoaded
  if (window.I18N) {
    Object.keys(ARTICLE_TEXT.en).forEach(function (k) {
      window.I18N.en[k] = ARTICLE_TEXT.en[k];
    });
    if (window.I18N["zh-Hans"]) {
      Object.keys(ARTICLE_TEXT["zh-Hans"]).forEach(function (k) {
        window.I18N["zh-Hans"][k] = ARTICLE_TEXT["zh-Hans"][k];
      });
    }
  }

  function getActiveLang() {
    return document.documentElement.lang === "zh-Hans" ? "zh-Hans" : "en";
  }

  function getEpisode03Config() {
    var cfg = window.SITE_CONFIG || {};
    var embeds = cfg.embeds || {};
    var links = cfg.links || {};
    var ep03Obj = null;

    if (Array.isArray(cfg.episodes)) {
      for (var i = 0; i < cfg.episodes.length; i++) {
        if (cfg.episodes[i] && cfg.episodes[i].key === "ep03") {
          ep03Obj = cfg.episodes[i];
          break;
        }
      }
    }

    var embedVal = (typeof embeds.ep03 === "string" ? embeds.ep03.trim() : "") ||
      (ep03Obj && typeof ep03Obj.embed === "string" ? ep03Obj.embed.trim() : "");
    var ytVal = (typeof links.ep03Youtube === "string" ? links.ep03Youtube.trim() : "") ||
      (ep03Obj && typeof ep03Obj.youtubeUrl === "string" ? ep03Obj.youtubeUrl.trim() : "");
    var liVal = (typeof links.ep03Linkedin === "string" ? links.ep03Linkedin.trim() : "") ||
      (ep03Obj && typeof ep03Obj.linkedinUrl === "string" ? ep03Obj.linkedinUrl.trim() : "");

    return {
      isLive: Boolean(embedVal || ytVal || liVal),
      embedVal: embedVal,
      ytVal: ytVal,
      liVal: liVal
    };
  }

  function syncRichContent() {
    var lang = getActiveLang();
    var htmlDict = ARTICLE_HTML[lang] || ARTICLE_HTML.en;

    var richNodes = document.querySelectorAll("[data-i18n-html]");
    for (var i = 0; i < richNodes.length; i++) {
      var el = richNodes[i];
      var key = el.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(htmlDict, key)) {
        el.innerHTML = htmlDict[key];
      }
    }

    // Sync Episode 03 dynamic launch status badge from SITE_CONFIG
    var statusEl = document.querySelector("[data-ep03-status]");
    if (statusEl) {
      var ep03 = getEpisode03Config();
      statusEl.classList.toggle("is-live", ep03.isLive);
      if (ep03.isLive) {
        statusEl.textContent = lang === "zh-Hans" ? "现已上线" : "Available now";
      } else {
        statusEl.textContent = lang === "zh-Hans" ? "2027 年上线" : "Coming in 2027";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncRichContent();

    if (typeof MutationObserver !== "undefined") {
      var observer = new MutationObserver(function () {
        syncRichContent();
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    // Run once after main.js resolves initial lang from localStorage / ?lang=
    setTimeout(syncRichContent, 0);
  });
})();
