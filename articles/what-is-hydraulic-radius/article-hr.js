/**
 * Bilingual content dictionary and companion status hydration for:
 *   articles/what-is-hydraulic-radius/index.html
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
      "meta.title.articleHr": "What is Hydraulic Radius (HR) in Underground Mining? Formula, Example & ERF | Zhi (Alex) Yang",
      "meta.desc.articleHr": "Learn what Hydraulic Radius (HR) means in underground open stope mining: HR = L×W/[2(L+W)], a complete 30×20 m worked example (HR = 6.0 m), why shape affects stope stability, ERF, common misconceptions, and FAQ.",

      // Breadcrumb & Hero
      "artHr.bc.aria": "Breadcrumb",
      "artHr.bc.home": "Home",
      "artHr.bc.series": "Mining Terms Masterclass",
      "artHr.bc.current": "What is Hydraulic Radius?",

      "artHr.hero.kicker": "Technical Guide · Companion to Episode 01",
      "artHr.hero.title": "What is Hydraulic Radius (HR) in Underground Mining?",
      "artHr.hero.lead": "A textbook-grounded guide to how geotechnical engineers quantify open stope wall geometry — covering the Hydraulic Radius formula, a step-by-step 30 × 20 m worked example, why excavation shape controls stability, Effective Radius Factor (ERF), common pitfalls, and FAQs.",

      "artHr.meta.authorLabel": "Author",
      "artHr.meta.authorVal": "Zhi (Alex) Yang · Senior Geotechnical Engineer",
      "artHr.meta.updatedLabel": "Published",
      "artHr.meta.updatedVal": "December 2026",
      "artHr.meta.readLabel": "Reading Time",
      "artHr.meta.readVal": "~8 min read",
      "artHr.meta.companion": "EP 01 · HR & ERF",

      "artHr.disclaimer": "Schematic educational guide only — all diagrams and worked examples are schematic (not to scale) and drawn strictly from public geotechnical textbooks and literature. Not for site-specific engineering design.",

      // TOC & Sidebar
      "artHr.toc.header": "On This Page",
      "artHr.toc.mobileLabel": "Jump to section",
      "artHr.toc.01": "Definition & Formula",
      "artHr.toc.02": "Worked Example (30 × 20 m)",
      "artHr.toc.03": "Why Shape Matters",
      "artHr.toc.04": "Effective Radius Factor (ERF)",
      "artHr.toc.05": "Common Misconceptions",
      "artHr.toc.06": "Frequently Asked Questions",
      "artHr.toc.07": "Episode 01 & References",

      "artHr.side.formulaHeader": "Quick Reference",
      "artHr.side.formulaStatus": "EP 01",
      "artHr.side.formulaNote": "For a 30 × 20 m rectangular exposed wall: Area = 600 m², Perimeter = 100 m, HR = 6.0 m.",
      "artHr.side.calcCta": "Open HR / ERF Calculator →",

      "artHr.side.glossaryHeader": "Related Glossary Terms",
      "artHr.side.glossaryAll": "Browse all 420 glossary terms →",

      // Section 01: Definition & Formula
      "artHr.s1.kicker": "Section 01 · Definition & Formula",
      "artHr.s1.title": "What is Hydraulic Radius (HR)?",
      "artHr.s1.eqHeader": "Hydraulic Radius — Core Equations",
      "artHr.s1.eqBadge": "UNITS: METRES (m)",
      "artHr.s1.eqGeneralLabel": "General Planar Surface",
      "artHr.s1.eqRectLabel": "Rectangular Exposed Face",
      "artHr.s1.varA": "Area of the single exposed planar stope face (m²)",
      "artHr.s1.varP": "Supported boundary perimeter surrounding that face (m)",
      "artHr.s1.varL": "Length (strike span) of a rectangular exposed surface (m)",
      "artHr.s1.varW": "Width or height (dip height / sublevel span) of the face (m)",

      // Section 02: Worked Example
      "artHr.s2.kicker": "Section 02 · Worked Example",
      "artHr.s2.title": "Step-by-Step Calculation: 30 m × 20 m Stope Wall",
      "artHr.s2.figHeader": "Figure 01 · Worked Example Geometry (30 × 20 m)",
      "artHr.s2.figScale": "SCHEMATIC — NOT TO SCALE",
      "artHr.s2.svgTopLabel": "EXPOSED RECTANGULAR STOPE WALL · SUPPORTED ON 4 ABUTMENTS",
      "artHr.s2.svgAbutTop": "ABUTMENT / PILLAR BOUNDARY",
      "artHr.s2.svgAbutLeft": "ABUTMENT",
      "artHr.s2.svgAbutRight": "ABUTMENT",
      "artHr.s2.svgCenterEq": "HR = 600 / 100 = 6.0 m",
      "artHr.s2.svgCenterSub": "Area A = 600 m²  ·  Perimeter P = 100 m",
      "artHr.s2.svgSpanL": "Length L = 30 m",
      "artHr.s2.svgSpanW": "W = 20 m",
      "artHr.s2.svgFooter": "SCHEMATIC — NOT TO SCALE · EDUCATIONAL ILLUSTRATION ONLY",
      "artHr.s2.figSvgTitle": "Schematic (not to scale) of a 30 m by 20 m rectangular exposed stope face showing Area 600 m², Perimeter 100 m, and Hydraulic Radius HR = 6.0 m",
      "artHr.s3.figSvgTitle": "Schematic (not to scale) comparing three 600 square metre rectangular stope faces: 24.5 by 24.5 m (HR 6.12 m), 30 by 20 m (HR 6.00 m), and 60 by 10 m (HR 4.29 m)",
      "artHr.aside.calcAria": "Interactive HR and ERF Calculator",
      "artHr.aside.navAria": "Article navigation and tools",
      "artHr.s2.figCap": "Figure 1 (schematic, not to scale): A rectangular 30 m × 20 m exposed stope face bounded on all four edges by solid rock abutments yields Area A = 600 m², Perimeter P = 100 m, and Hydraulic Radius HR = 6.0 m.",

      "artHr.s2.workedHeader": "Worked Calculation — 30 m × 20 m Rectangular Surface",
      "artHr.s2.workedBadge": "HR = 6.0 m",
      "artHr.s2.step1Tag": "Step 1",
      "artHr.s2.step1Title": "Compute exposed surface area (A)",
      "artHr.s2.step2Tag": "Step 2",
      "artHr.s2.step2Title": "Compute supported perimeter (P)",
      "artHr.s2.step3Tag": "Step 3",
      "artHr.s2.step3Title": "Divide area by perimeter to obtain HR",
      "artHr.s2.step4Tag": "Check",
      "artHr.s2.step4Title": "Compare with the upper bound (W / 2) and center ERF",
      "artHr.s2.mArea": "Area (A)",
      "artHr.s2.mPerim": "Perimeter (P)",
      "artHr.s2.mHr": "Hydraulic Radius",
      "artHr.s2.mRf": "Center ERF (RF)",

      "artHr.s2.ctaKicker": "Interactive Companion Tool",
      "artHr.s2.ctaTitle": "Explore this exact 30 × 20 m case live in the HR / ERF Calculator",
      "artHr.s2.ctaDesc": "The interactive calculator opens directly on the 30 × 20 m preset (HR = 6.00 m, Center RF = 6.53 m). Adjust L and W, drag the 5° ray-casting probe point, or toggle the ERF heatmap.",
      "artHr.s2.ctaBtn": "Launch HR / ERF Calculator →",

      // Section 03: Why Shape Matters
      "artHr.s3.kicker": "Section 03 · Geomechanics Intuition",
      "artHr.s3.title": "Why Excavation Shape Matters for Stope Stability",
      "artHr.s3.sub1": "Same Exposed Area (600 m²), Very Different Geometric Exposure",
      "artHr.s3.figHeader": "Figure 02 · Constant-Area Shape Comparison (A = 600 m²)",
      "artHr.s3.figScale": "SCHEMATIC — NOT TO SCALE",
      "artHr.s3.svg2Title": "IDENTICAL AREA (A = 600 m²) · DIFFERENT ABUTMENT PROXIMITY",
      "artHr.s3.svg2AName": "A. Square (24.5 × 24.5 m)",
      "artHr.s3.svg2ASub": "P = 98 m · Large core",
      "artHr.s3.svg2BName": "B. Example (30 × 20 m)",
      "artHr.s3.svg2BSub": "P = 100 m · 1.5:1 ratio",
      "artHr.s3.svg2CName": "C. Slender (60 × 10 m)",
      "artHr.s3.svg2CSub": "P = 140 m · Close walls",
      "artHr.s3.svg2Footer": "SCHEMATIC — NOT TO SCALE · SHORTER SPAN GOVERNS ARCHING CONFINEMENT",
      "artHr.s3.figCap": "Figure 2 (schematic, not to scale): Three rectangles with identical exposed area (600 m²). As the shape becomes narrower, perimeter increases and surrounding abutments sit much closer to the centerline, lowering HR from 6.12 m to 4.29 m.",

      "artHr.s3.t1Header": "Table 1 · Constant Area (A = 600 m²) Across Different Shapes",
      "artHr.s3.t1Badge": "AREA FIXED",
      "artHr.s3.colDims": "Dimensions (L × W)",
      "artHr.s3.colAspect": "Aspect Ratio",
      "artHr.s3.colArea": "Area (A)",
      "artHr.s3.colPerim": "Perimeter (P)",
      "artHr.s3.colHr": "HR (m)",
      "artHr.s3.colRf": "Center ERF / RF (m)",
      "artHr.s3.t1Note": "RF values computed via 72-ray (5°) casting at rectangle center (L/2, W/2), matching the site HR / ERF Calculator.",

      "artHr.s3.sub2": "Diminishing Returns When One Span Is Fixed",
      "artHr.s3.t2Header": "Table 2 · Fixed Short Span (W = 20 m) as Strike Length (L) Increases",
      "artHr.s3.t2Badge": "LIMIT: W / 2 = 10.0 m",
      "artHr.s3.t2InfRow": "∞ × 20 m (limit)",
      "artHr.s3.t2InfAspect": "∞ : 1",
      "artHr.s3.t2Note": "As L grows much larger than W, HR approaches W/2 = 10.00 m while center ERF (RF) approaches (π/8)W ≈ 0.39 W ≈ 7.85 m.",

      "artHr.s3.insightTitle": "Key Takeaway — The Stability Graph Context",
      "artHr.s3.sub3": "How HR Connects to Stability Number (N′) and Dilution",

      // Section 04: ERF
      "artHr.s4.kicker": "Section 04 · Irregular Geometries",
      "artHr.s4.title": "Effective Radius Factor (ERF): Going Beyond Simple Rectangles",
      "artHr.s4.eqHeader": "Effective Radius Factor (ERF) — Milne, Pakalnis & Lunder (1996)",
      "artHr.s4.eqBadge": "LOCAL RAY CASTING",
      "artHr.s4.eqLabel": "Point-Based Harmonic Mean Boundary Distance",
      "artHr.s4.varN": "Number of evenly spaced radial rays cast from the point (commonly n = 72 at 5° increments)",
      "artHr.s4.varR": "Distance from the evaluation point to the nearest supporting boundary along ray θ (m)",
      "artHr.s4.varRf": "Radius Factor (RF) — maximum ERF value across the exposed surface (weakest boundary confinement)",

      "artHr.s4.cmpHeader": "Table 3 · Hydraulic Radius (HR) vs. Effective Radius Factor (ERF)",
      "artHr.s4.cmpBadge": "COMPARISON",
      "artHr.s4.cmpColFeat": "Characteristic",
      "artHr.s4.cmpColHr": "Hydraulic Radius (HR)",
      "artHr.s4.cmpColErf": "Effective Radius Factor (ERF)",
      "artHr.s4.r1k": "Spatial scope",
      "artHr.s4.r1hr": "Single global ratio (Area / Perimeter) for the entire exposed face",
      "artHr.s4.r1erf": "Evaluated locally at any point (x, y) across the exposed face; peak value is RF",
      "artHr.s4.r2k": "Best suited for",
      "artHr.s4.r2hr": "Regular, convex 4-sided rectangular surfaces with continuous boundary support",
      "artHr.s4.r2erf": "Irregular, stepped, L-shaped walls, cutouts, or surfaces broken by internal pillars",
      "artHr.s4.r3k": "Long slender limit (L ≫ W)",
      "artHr.s4.r3hr": "Approaches 0.50 W (W / 2)",
      "artHr.s4.r3erf": "Center RF approaches (π / 8) W ≈ 0.39 W",
      "artHr.s4.r4k": "Edge & corner sensitivity",
      "artHr.s4.r4hr": "Does not distinguish wall center from corners or pillar proximity",
      "artHr.s4.r4erf": "Drops substantially near edges and approaches zero in confined corners",

      // Section 05: Common Misconceptions
      "artHr.s5.kicker": "Section 05 · Pitfalls to Avoid",
      "artHr.s5.title": "Five Common Misconceptions About Hydraulic Radius",
      "artHr.s5.m1Title": "Assuming HR is the radius of a circle — or confusing it with open-channel wetted perimeter",
      "artHr.s5.m2Title": "Calculating one HR for an entire 3D stope instead of per exposed surface",
      "artHr.s5.m3Title": "Treating equal exposed area as equal geometric stability exposure",
      "artHr.s5.m4Title": "Applying L × W / [2(L + W)] directly to irregular shapes, pillars, or free boundaries",
      "artHr.s5.m5Title": "Treating an HR number alone as a pass/fail stability design verdict",

      // Section 06: FAQ
      "artHr.s6.kicker": "Section 06 · Quick Answers",
      "artHr.s6.title": "Frequently Asked Questions",
      "artHr.s6.q1": "What are the units of Hydraulic Radius in underground mining?",
      "artHr.s6.q2": "What is the maximum Hydraulic Radius for a fixed stope height (or short span) W?",
      "artHr.s6.q3": "When should Effective Radius Factor (ERF) be used instead of Hydraulic Radius (HR)?",
      "artHr.s6.q4": "Should HR be calculated separately for the hangingwall, footwall, and stope back?",
      "artHr.s6.q5": "Is there a single universal “safe” Hydraulic Radius limit for all open stopes?",

      // Section 07: Companion Episode 01, Related Glossary & References
      "artHr.s7.kicker": "Section 07 · Companion Video & Glossary",
      "artHr.s7.title": "Episode 01 Video, Related Glossary & References",
      "artHr.ep.heading": "Companion Episode — Mining Terms Masterclass",
      "artHr.ep.seriesBtn": "View Episode 1 on Mining Terms Masterclass →",

      "artHr.guides.title": "Related Guides in Mining Terms Masterclass",
      "artHr.guides.lead": "Continue across the companion technical guides connecting stope geometry, stability, dilution, reserves, and rock mass classification:",
      "artHr.guides.calcAll": "All 5 Interactive Tools →",
      "artHr.guides.ep02En": "EP 02 · What is Stability Number (N′)?",
      "artHr.guides.ep02Sub": "Modified Q′, stress, joint orientation & gravity factors",
      "artHr.guides.ep03En": "EP 03 · What is ELOS & Stope Dilution?",
      "artHr.guides.ep03Sub": "Wall overbreak, dilution denominators & head grade impact",
      "artHr.guides.ep04En": "EP 04 · Mineral Resources vs. Ore Reserves",
      "artHr.guides.ep04Sub": "JORC classification & geotechnical Modifying Factors",
      "artHr.guides.ep05En": "EP 05 · What is the Q-System and RMR?",
      "artHr.guides.ep05Sub": "Barton Q / Q′, Bieniawski RMR₈₉ & empirical correlation limits",

      "artHr.gloss.title": "Related Glossary Entries",
      "artHr.gloss.lead": "Jump straight to concise bilingual definitions in the 540-term glossary:",
      "artHr.gloss.allBtn": "Explore Full 540-Term Glossary →",

      "artHr.refs.kicker": "Public Textbook & Literature References",
      "artHr.refs.title": "Further Reading",
      "artHr.refs.disclaimer": "Disclaimer: This guide is an independent educational resource presenting established concepts from public rock mechanics textbooks and published literature. All figures are schematic (not to scale). It contains no proprietary or mine-specific parameters and must not be used as a substitute for qualified site-specific geotechnical engineering design."
    },

    "zh-Hans": {
      // Document metadata
      "meta.title.articleHr": "什么是水力半径（HR）？地下采矿公式、30×20 m 算例与 ERF 详解 | 杨志 Zhi (Alex) Yang",
      "meta.desc.articleHr": "系统讲解地下空场采矿中的水力半径（Hydraulic Radius, HR）：公式 HR = L×W/[2(L+W)]、完整 30×20 m 算例（HR = 6.0 m）、形状为何影响采场稳定性、有效半径系数 ERF、常见误区与 FAQ。",

      // Breadcrumb & Hero
      "artHr.bc.aria": "面包屑导航",
      "artHr.bc.home": "首页",
      "artHr.bc.series": "矿业术语精讲",
      "artHr.bc.current": "什么是水力半径？",

      "artHr.hero.kicker": "技术长文 · 配套第 01 集",
      "artHr.hero.title": "什么是水力半径（HR）？地下采矿采场几何完全指南",
      "artHr.hero.lead": "基于公开岩土工程教材知识，系统梳理空场采场暴露面几何的量化方法——涵盖水力半径定义与公式、30 × 20 m 完整算例、形状为何影响采场稳定性、有效半径系数（ERF）、常见误区与高频问答。",

      "artHr.meta.authorLabel": "作者",
      "artHr.meta.authorVal": "杨志 Zhi (Alex) Yang · 高级岩土工程师",
      "artHr.meta.updatedLabel": "发布日期",
      "artHr.meta.updatedVal": "2026 年 12 月",
      "artHr.meta.readLabel": "阅读时长",
      "artHr.meta.readVal": "约 8 分钟",
      "artHr.meta.companion": "第 01 集 · HR 与 ERF",

      "artHr.disclaimer": "仅作教学科普参考——文中所有图示与算例均为非等比例原理示意，内容严格基于公开岩土工程教材与文献，不含任何特定矿山或内部参数，不得用于工程设计。",

      // TOC & Sidebar
      "artHr.toc.header": "本文目录",
      "artHr.toc.mobileLabel": "快速跳转章节",
      "artHr.toc.01": "定义与公式",
      "artHr.toc.02": "完整算例（30 × 20 m）",
      "artHr.toc.03": "为何形状影响稳定性",
      "artHr.toc.04": "有效半径系数（ERF）",
      "artHr.toc.05": "五大常见误区",
      "artHr.toc.06": "常见问题（FAQ）",
      "artHr.toc.07": "第 01 集视频与参考文献",

      "artHr.side.formulaHeader": "速查卡片",
      "artHr.side.formulaStatus": "第 01 集",
      "artHr.side.formulaNote": "以 30 × 20 m 矩形暴露面为例：面积 600 m²，周长 100 m，水力半径 HR = 6.0 m。",
      "artHr.side.calcCta": "打开 HR / ERF 互动计算器 →",

      "artHr.side.glossaryHeader": "关联术语词条",
      "artHr.side.glossaryAll": "浏览全部 420 条双语术语 →",

      // Section 01: Definition & Formula
      "artHr.s1.kicker": "第 01 节 · 定义与公式",
      "artHr.s1.title": "什么是水力半径（Hydraulic Radius, HR）？",
      "artHr.s1.eqHeader": "水力半径 — 核心公式",
      "artHr.s1.eqBadge": "单位：米（m）",
      "artHr.s1.eqGeneralLabel": "一般平面暴露面",
      "artHr.s1.eqRectLabel": "矩形采场暴露面",
      "artHr.s1.varA": "单个平面采场暴露面的面积（m²）",
      "artHr.s1.varP": "该暴露面周边受围岩或矿柱约束的边界周长（m）",
      "artHr.s1.varL": "矩形暴露面的长度 / 走向跨度（m）",
      "artHr.s1.varW": "矩形暴露面的宽度或高度 / 倾斜高度或分段高度（m）",

      // Section 02: Worked Example
      "artHr.s2.kicker": "第 02 节 · 完整算例",
      "artHr.s2.title": "分步计算示例：30 m × 20 m 采场暴露面",
      "artHr.s2.figHeader": "图 01 · 算例几何示意（30 × 20 m）",
      "artHr.s2.figScale": "示意图 — 非按比例",
      "artHr.s2.svgTopLabel": "矩形采场暴露面 · 四周受围岩端壁/矿柱约束",
      "artHr.s2.svgAbutTop": "周边约束边界（围岩 / 矿柱）",
      "artHr.s2.svgAbutLeft": "端壁约束",
      "artHr.s2.svgAbutRight": "端壁约束",
      "artHr.s2.svgCenterEq": "HR = 600 / 100 = 6.0 m",
      "artHr.s2.svgCenterSub": "面积 A = 600 m²  ·  周长 P = 100 m",
      "artHr.s2.svgSpanL": "长度 L = 30 m",
      "artHr.s2.svgSpanW": "W = 20 m",
      "artHr.s2.svgFooter": "示意图 — 非按比例 · 仅作教学演示，不用于设计",
      "artHr.s2.figSvgTitle": "30 m × 20 m 矩形采场暴露面示意图（非等比例）：面积 600 m²、周长 100 m、水力半径 HR = 6.0 m",
      "artHr.s3.figSvgTitle": "三块 600 m² 矩形采场暴露面对比示意图（非等比例）：24.5 × 24.5 m（HR 6.12 m）、30 × 20 m（HR 6.00 m）、60 × 10 m（HR 4.29 m）",
      "artHr.aside.calcAria": "HR 与 ERF 互动计算器",
      "artHr.aside.navAria": "文章导航与工具",
      "artHr.s2.figCap": "图 1（非等比例原理示意）：四周受完整围岩或矿柱约束的 30 m × 20 m 矩形采场暴露面，面积 A = 600 m²，周长 P = 100 m，计算得水力半径 HR = 6.0 m。",

      "artHr.s2.workedHeader": "分步计算 — 30 m × 20 m 矩形暴露面",
      "artHr.s2.workedBadge": "HR = 6.0 m",
      "artHr.s2.step1Tag": "第 1 步",
      "artHr.s2.step1Title": "计算暴露面面积（A）",
      "artHr.s2.step2Tag": "第 2 步",
      "artHr.s2.step2Title": "计算周边约束周长（P）",
      "artHr.s2.step3Tag": "第 3 步",
      "artHr.s2.step3Title": "面积除以周长求得水力半径（HR）",
      "artHr.s2.step4Tag": "复核对照",
      "artHr.s2.step4Title": "对照理论上限（W / 2）与中心点 ERF",
      "artHr.s2.mArea": "面积 (A)",
      "artHr.s2.mPerim": "周长 (P)",
      "artHr.s2.mHr": "水力半径 HR",
      "artHr.s2.mRf": "中心点 ERF (RF)",

      "artHr.s2.ctaKicker": "配套互动工具",
      "artHr.s2.ctaTitle": "在 HR / ERF 计算器中亲手验证这组 30 × 20 m 算例",
      "artHr.s2.ctaDesc": "打开计算器默认即加载 30 × 20 m 算例（HR = 6.00 m，中心 RF = 6.53 m）。你可以拖动尺寸滑杆、移动每 5° 射线测点，或切换 ERF 热力图观察约束分布。",
      "artHr.s2.ctaBtn": "打开 HR / ERF 计算器 →",

      // Section 03: Why Shape Matters
      "artHr.s3.kicker": "第 03 节 · 力学直觉",
      "artHr.s3.title": "为什么形状会显著影响采场稳定性？",
      "artHr.s3.sub1": "同样 600 m² 面积，不同长宽比带来的暴露程度截然不同",
      "artHr.s3.figHeader": "图 02 · 等面积（A = 600 m²）不同形状对比",
      "artHr.s3.figScale": "示意图 — 非按比例",
      "artHr.s3.svg2Title": "面积完全相同（A = 600 m²）· 周边约束距离差异显著",
      "artHr.s3.svg2AName": "A. 近似方形（24.5 × 24.5 m）",
      "artHr.s3.svg2ASub": "P = 98 m · 中部无约束核心大",
      "artHr.s3.svg2BName": "B. 典型算例（30 × 20 m）",
      "artHr.s3.svg2BSub": "P = 100 m · 长宽比 1.5:1",
      "artHr.s3.svg2CName": "C. 细长条形（60 × 10 m）",
      "artHr.s3.svg2CSub": "P = 140 m · 短边边界距离更近",
      "artHr.s3.svg2Footer": "示意图 — 非按比例 · 短边跨度主导成拱与边界约束",
      "artHr.s3.figCap": "图 2（非等比例原理示意）：三块面积同为 600 m² 的矩形暴露面。形状越细长，周长越大、任意位置距两侧围岩边界越近，水力半径 HR 从 6.12 m 降至 4.29 m。",

      "artHr.s3.t1Header": "表 1 · 面积恒定（A = 600 m²）时不同长宽比的 HR 与 RF",
      "artHr.s3.t1Badge": "等面积对比",
      "artHr.s3.colDims": "暴露面尺寸 (L × W)",
      "artHr.s3.colAspect": "长宽比",
      "artHr.s3.colArea": "面积 (A)",
      "artHr.s3.colPerim": "周长 (P)",
      "artHr.s3.colHr": "HR (m)",
      "artHr.s3.colRf": "中心 ERF / RF (m)",
      "artHr.s3.t1Note": "表中 RF 按矩形几何中心 (L/2, W/2) 每 5° 发射 72 条射线计算，与本站 HR / ERF 计算器一致。",

      "artHr.s3.sub2": "固定短边时水力半径的“收益递减”规律",
      "artHr.s3.t2Header": "表 2 · 固定短边（W = 20 m）拉长走向跨度（L）的变化趋势",
      "artHr.s3.t2Badge": "渐近上限：W / 2 = 10.0 m",
      "artHr.s3.t2InfRow": "∞ × 20 m（极限）",
      "artHr.s3.t2InfAspect": "∞ : 1",
      "artHr.s3.t2Note": "当 L 远大于 W 时，HR 逐渐逼近 W/2 = 10.00 m，而中心点 ERF（RF）趋近 (π/8)W ≈ 0.39 W ≈ 7.85 m。",

      "artHr.s3.insightTitle": "核心要点 — 稳定图法中的定位",
      "artHr.s3.sub3": "HR 如何与稳定数（N′）及贫化指标衔接",

      // Section 04: ERF
      "artHr.s4.kicker": "第 04 节 · 不规则几何",
      "artHr.s4.title": "有效半径系数（ERF）：突破规则矩形的局限",
      "artHr.s4.eqHeader": "有效半径系数（ERF）— Milne, Pakalnis & Lunder (1996)",
      "artHr.s4.eqBadge": "局部射线法",
      "artHr.s4.eqLabel": "基于局部点到周边边界距离的调和平均尺度",
      "artHr.s4.varN": "从测点向四周按等角度间隔发射的射线数量（常见为每 5° 一条，共 n = 72 条）",
      "artHr.s4.varR": "沿角度 θ 方向从测点到最近有效约束边界的距离（m）",
      "artHr.s4.varRf": "半径系数（RF）— 整个暴露面上 ERF 的最大值，对应边界约束最弱的位置",

      "artHr.s4.cmpHeader": "表 3 · 水力半径（HR）与有效半径系数（ERF）核心对比",
      "artHr.s4.cmpBadge": "概念对比",
      "artHr.s4.cmpColFeat": "对比维度",
      "artHr.s4.cmpColHr": "水力半径（HR）",
      "artHr.s4.cmpColErf": "有效半径系数（ERF）",
      "artHr.s4.r1k": "空间尺度",
      "artHr.s4.r1hr": "整块暴露面只有一个全局数值（面积 / 周长）",
      "artHr.s4.r1erf": "可逐点评估暴露面任意坐标 (x, y) 的局部约束；最大值为 RF",
      "artHr.s4.r2k": "最适用几何",
      "artHr.s4.r2hr": "四周连续受约束的规则凸矩形暴露面",
      "artHr.s4.r2erf": "L 形、阶梯形、含凹口、局部空区或内部带矿柱的不规则壁面",
      "artHr.s4.r3k": "极细长极限（L ≫ W）",
      "artHr.s4.r3hr": "趋近 0.50 W（即短边一半 W / 2）",
      "artHr.s4.r3erf": "中心 RF 趋近 (π / 8) W ≈ 0.39 W",
      "artHr.s4.r4k": "边角与矿柱敏感度",
      "artHr.s4.r4hr": "无法区分壁面中心、角落与局部矿柱附近的约束差异",
      "artHr.s4.r4erf": "靠近边缘时显著减小，进入两壁相交角落时急剧趋近于 0",

      // Section 05: Common Misconceptions
      "artHr.s5.kicker": "第 05 节 · 常见误区",
      "artHr.s5.title": "关于水力半径的五个常见误区",
      "artHr.s5.m1Title": "把 HR 当成“圆的半径”，或与水力学明渠“湿周”混为一谈",
      "artHr.s5.m2Title": "把整个三维采场算成一个 HR，而非逐个暴露面分别计算",
      "artHr.s5.m3Title": "误以为暴露面积相同，采场几何稳定性风险就相同",
      "artHr.s5.m4Title": "把矩形公式 L×W/[2(L+W)] 直接硬套在不规则壁面、矿柱或自由边界上",
      "artHr.s5.m5Title": "仅凭单个 HR 数值就下“稳”或“不稳”的设计结论",

      // Section 06: FAQ
      "artHr.s6.kicker": "第 06 节 · 常见问题",
      "artHr.s6.title": "常见问题解答（FAQ）",
      "artHr.s6.q1": "地下采矿中水力半径（HR）的单位是什么？",
      "artHr.s6.q2": "当采场高度（或短边跨度）W 固定时，水力半径最大能达到多少？",
      "artHr.s6.q3": "什么时候应该用有效半径系数（ERF）替代水力半径（HR）？",
      "artHr.s6.q4": "采场的上盘、下盘和顶板需要分别计算水力半径吗？",
      "artHr.s6.q5": "所有地下空场采场是否存在一个放之四海而皆准的“安全 HR 上限”？",

      // Section 07: Companion Episode 01, Related Glossary & References
      "artHr.s7.kicker": "第 07 节 · 配套视频与术语",
      "artHr.s7.title": "第 01 集配套视频、关联术语与参考文献",
      "artHr.ep.heading": "配套视频 — 矿业术语精讲",
      "artHr.ep.seriesBtn": "前往矿业术语精讲查看第 01 集 →",

      "artHr.guides.title": "《矿业术语精讲》系列配套技术长文",
      "artHr.guides.lead": "继续阅读串联采场几何、稳定性、贫化、储量与岩体质量分级的配套长文：",
      "artHr.guides.calcAll": "浏览全部 5 款互动工具 →",
      "artHr.guides.ep02En": "第 02 集 · 什么是稳定数（N′）？",
      "artHr.guides.ep02Sub": "修正 Q′、应力、节理产状与重力因子",
      "artHr.guides.ep03En": "第 03 集 · 什么是 ELOS 与采场贫化？",
      "artHr.guides.ep03Sub": "壁面超挖厚度、双贫化分母口径与品位稀释",
      "artHr.guides.ep04En": "第 04 集 · 矿产资源量与矿石储量有什么区别？",
      "artHr.guides.ep04Sub": "JORC 分类阶梯与岩土采矿转换因素",
      "artHr.guides.ep05En": "第 05 集 · 什么是 Q 系统与 RMR？",
      "artHr.guides.ep05Sub": "Barton Q / Q′、Bieniawski RMR₈₉ 与经验换算边界",

      "artHr.gloss.title": "相关双语术语词条",
      "artHr.gloss.lead": "点击下方词条，直接跳转至 540 词双语术语表对应条目：",
      "artHr.gloss.allBtn": "浏览完整 420 条双语术语表 →",

      "artHr.refs.kicker": "公开教材与经典文献",
      "artHr.refs.title": "延伸阅读与参考文献",
      "artHr.refs.disclaimer": "免责声明：本文为独立教育科普文章，仅整理公开岩石力学教材与学术文献中的通用概念；所有图形均为非等比例原理示意，不包含任何公司、矿山或内部设计参数，不得替代具备资质的现场岩土工程设计。"
    }
  };

  /**
   * Trusted static HTML strings for prose paragraphs and FAQ answers that include
   * semantic inline emphasis, subscripts, and internal links to the glossary/calculators.
   */
  var ARTICLE_HTML = {
    en: {
      "artHr.s1.p1":
        "In underground hard-rock mining, <strong><a href=\"../../mining-terms.html#term-hr\">Hydraulic Radius (HR)</a></strong> — also called the <strong>Shape Factor (S)</strong> in the classic Mathews (1981) and Potvin (1988) Stability Graph literature — is a geometric parameter that expresses both the <em>size</em> and the <em>aspect ratio</em> of a single exposed excavation surface in one number.",
      "artHr.s1.p2":
        "Whether you are looking at an open <a href=\"../../mining-terms.html#term-stope\">stope</a> <a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a>, <a href=\"../../mining-terms.html#term-footwall\">footwall</a>, crown/back, or endwall, Hydraulic Radius is defined simply as the <strong>exposed surface area divided by its supported boundary perimeter</strong>. Because area is in square metres (m²) and perimeter is in metres (m), HR carries units of <strong>metres (m)</strong>.",
      "artHr.s1.p3":
        "For a rectangular exposed stope wall with length (strike span) <code>L</code> and width or height <code>W</code> bounded on all four sides by solid abutments, substituting <code>A = L × W</code> and <code>P = 2(L + W)</code> produces the standard textbook formula <code>HR = L × W / [2(L + W)]</code>. Rearranging the same expression as <code>HR = (W / 2) / (1 + W / L)</code> immediately reveals an essential geometric property: whenever <code>W</code> is fixed and <code>L</code> is stretched indefinitely, HR asymptotically approaches <strong>W / 2</strong>.",

      "artHr.s2.p1":
        "Consider a schematic, regular rectangular open-stope hangingwall with a strike length of <strong>L = 30 m</strong> and an exposed wall height of <strong>W = 20 m</strong>, continuously supported along all four edges by surrounding rock abutments (such as unmined rock or adjacent <a href=\"../../mining-terms.html#term-rib-pillar\">rib</a> and <a href=\"../../mining-terms.html#term-crown-pillar\">crown pillars</a>).",
      "artHr.s2.step1Eq": "A = L × W = 30 m × 20 m = <span class=\"eq-result\">600 m²</span>",
      "artHr.s2.step2Eq": "P = 2(L + W) = 2 × (30 m + 20 m) = <span class=\"eq-result\">100 m</span>",
      "artHr.s2.step3Eq": "HR = L × W / [2(L + W)] = 600 m² / 100 m = <span class=\"eq-result\">6.0 m</span>",
      "artHr.s2.step4Eq": "Aspect ratio L : W = 1.5 : 1 · Theoretical limit (W / 2) = 10.0 m · Center ERF (RF) = <span class=\"eq-result\">6.53 m</span>",
      "artHr.s2.workedNote":
        "Notice that 6.0 m is neither the half-width (10 m) nor the half-length (15 m). It reflects the combined confinement of both the 30 m and 20 m spans. You can inspect this exact 30 × 20 m face interactively in the <a href=\"../../calculators/hr-erf/\">HR / ERF Calculator</a>.",

      "artHr.s3.p1":
        "Why do geotechnical engineers bother computing Area / Perimeter instead of just quoting the exposed wall area in square metres? The answer comes down to <strong>abutment confinement and stress arching</strong>.",
      "artHr.s3.p2":
        "An exposed stope face does not float freely in space. Its perimeter sits clamped against surrounding solid rock — host rock walls, sill or <a href=\"../../mining-terms.html#term-crown-pillar\">crown pillars</a>, and <a href=\"../../mining-terms.html#term-rib-pillar\">rib pillars</a>. Near those boundaries, rock blocks benefit from lateral clamping stresses and arching across the shorter span. Near the middle of a wide, compact face, rock sits far away from every boundary, allowing stress relaxation, joint dilation, and gravity-driven slabbing or unravelling.",
      "artHr.s3.p3":
        "Table 1 illustrates this directly using four rectangular surfaces that all have the <strong>exact same exposed area (600 m²)</strong>. A compact 24.5 × 24.5 m square face has an HR of <strong>6.12 m</strong>, whereas a long, narrow 120 × 5 m strip with the identical 600 m² area has an HR of only <strong>2.40 m</strong> — because every rock block in the narrow strip is within 2.5 m of a supporting abutment.",
      "artHr.s3.p4":
        "A second hallmark of the formula is <strong>diminishing returns</strong>. Keep the shorter span fixed at <strong>W = 20 m</strong> and gradually stretch the strike length <strong>L</strong>. Extending from 20 × 20 m to 30 × 20 m adds <strong>+1.00 m</strong> of HR (from 5.00 m to 6.00 m). Extending an additional 40 m from 60 × 20 m to 100 × 20 m adds only <strong>+0.83 m</strong> (from 7.50 m to 8.33 m). Once an excavation is roughly four to five times longer than it is tall, arching is controlled predominantly by the shorter dimension, and HR levels off toward <code>W / 2 = 10.0 m</code>.",
      "artHr.s3.insightBody":
        "Hydraulic Radius quantifies <strong>geometry alone</strong> — it is the horizontal axis of the Mathews–Potvin Stability Graph. On the vertical axis sits the <strong><a href=\"../../mining-terms.html#term-n-prime\">Modified Stability Number (N′)</a></strong>, which accounts for rock mass quality (<code>Q′</code>), induced stress (<code>A</code>), joint orientation (<code>B</code>), and gravity/wall inclination (<code>C</code>). For a given rock mass condition (<code>N′</code>), larger HR values correspond empirically to greater wall relaxation and higher potential <a href=\"../../mining-terms.html#term-elos\">ELOS</a> / <a href=\"../../mining-terms.html#term-dilution\">dilution</a>. You can explore the vertical axis interactively with the <a href=\"../../calculators/stability-number/\">Stability Number (N′) Calculator</a>.",

      "artHr.s4.p1":
        "Global Hydraulic Radius works well for clean, four-sided rectangles, but real underground stopes are rarely textbook rectangles. Orebody pinching, access cutouts, stepped blast boundaries, or internal pillars create <strong>irregular exposed surfaces</strong> where a single global <code>Area / Perimeter</code> ratio can mask local weak spots — or penalize a wall unevenly.",
      "artHr.s4.p2":
        "To solve this, Milne, Pakalnis &amp; Lunder (1996) introduced the <strong><a href=\"../../mining-terms.html#term-erf\">Effective Radius Factor (ERF)</a></strong>. Instead of compressing an entire stope face into one global number, ERF evaluates abutment proximity at <em>any specific point</em> on the exposed wall by casting rays outward at uniform angular increments (commonly every 5°, giving <code>n = 72</code> rays) to the surrounding boundaries and taking half the harmonic mean of those ray distances.",
      "artHr.s4.p3":
        "The peak ERF across an exposed surface is called the <strong>Radius Factor (RF = max ERF)</strong>. On an unobstructed rectangle, symmetry places RF at the geometric center <code>(L/2, W/2)</code>. Near an edge midpoint, ERF drops markedly; near a corner where two boundaries intersect, ERF drops sharply toward zero. On compact rectangles such as <strong>30 × 20 m</strong>, global HR (<strong>6.00 m</strong>) and center RF (<strong>6.53 m</strong>) are close in magnitude. On very slender shapes such as <strong>100 × 20 m</strong>, HR rises toward <code>0.50 W</code> (<strong>8.33 m</strong>), whereas RF stays smaller (<strong>7.70 m</strong>, approaching <code>≈ 0.39 W</code>) — a distinction you can test live in the <a href=\"../../calculators/hr-erf/\">HR / ERF Calculator</a>.",

      "artHr.s5.m1Body":
        "Despite the word “radius,” HR is not the radius of a circle fitting inside a stope: for a square of side <code>a</code>, <code>HR = a / 4</code> (half the inscribed circle radius), and for a circle of radius <code>R</code>, <code>HR = R / 2</code>. Likewise, open-channel hydraulics divides flow area by <em>wetted</em> perimeter (excluding the free water surface), whereas underground stope HR uses the <strong>supported rock perimeter</strong> around a planar wall.",
      "artHr.s5.m2Body":
        "A three-dimensional open stope has multiple distinct exposed surfaces — <a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a>, <a href=\"../../mining-terms.html#term-footwall\">footwall</a>, crown/back, and endwalls — each with different dimensions, dips, induced stress regimes, and gravity factors. Computing volume divided by total surface area is incorrect; HR is always calculated <strong>individually for each exposed 2D face</strong>.",
      "artHr.s5.m3Body":
        "Two walls with the same 600 m² area can experience completely different geometric exposure. As shown in Table 1, a compact 24.5 × 24.5 m face (<code>HR = 6.12 m</code>) leaves a large central zone far from abutments, whereas a 120 × 5 m strip (<code>HR = 2.40 m</code>) keeps every point close to boundary confinement.",
      "artHr.s5.m4Body":
        "The shortcut <code>HR = L × W / [2(L + W)]</code> assumes a clean rectangle continuously supported on all four edges. On L-shaped walls, walls with a free/unconfined edge adjacent to an open void, or faces broken by internal pillars, the rectangular formula does not represent true boundary support — making <a href=\"../../mining-terms.html#term-erf\">ERF</a> or proper boundary adjustment essential.",
      "artHr.s5.m5Body":
        "HR describes excavation geometry only; it tells you nothing by itself about rock mass quality, geological structures, stress clamping/relaxation, blasting damage, stand-up time, or ground support (such as cable bolting). The same HR value can perform very differently across different rock masses and orientations, which is why empirical methods pair HR with <a href=\"../../mining-terms.html#term-n-prime\">Stability Number (N′)</a> and site-specific geotechnical engineering.",

      "artHr.s6.a1":
        "Hydraulic Radius is measured in <strong>metres (m)</strong> because it equals exposed surface area (m²) divided by boundary perimeter (m). It acts as a characteristic length scale of abutment proximity rather than a literal circular radius.",
      "artHr.s6.a2":
        "For a rectangular exposed surface with a fixed shorter dimension <code>W</code>, Hydraulic Radius mathematically approaches <strong>W / 2</strong> as the longer span <code>L</code> grows toward infinity. For example, if <code>W = 20 m</code>, HR can never exceed <strong>10.0 m</strong> regardless of how long the stope extends along strike.",
      "artHr.s6.a3":
        "Use <strong><a href=\"../../mining-terms.html#term-erf\">ERF</a></strong> whenever an exposed stope face deviates significantly from a simple four-sided supported rectangle — for instance, L-shaped or stepped walls, cutouts, faces with internal rib or island pillars, or excavations where one boundary is partially unconfined. On complex shapes, point-by-point ray casting reveals local poorly confined zones that a single global Area / Perimeter ratio hides.",
      "artHr.s6.a4":
        "Yes. Every exposed planar surface of an open <a href=\"../../mining-terms.html#term-stope\">stope</a> (<a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a>, <a href=\"../../mining-terms.html#term-footwall\">footwall</a>, back/crown, and endwalls) has its own dimensions, dip angle, stress state, and gravity factor (<code>C</code>). Each wall is therefore evaluated with its own HR paired against its own <a href=\"../../mining-terms.html#term-n-prime\">Modified Stability Number (N′)</a>.",
      "artHr.s6.a5":
        "No. There is no universal “safe” HR threshold across underground mines. Acceptable spans depend on rock mass quality, persistent geological structures, in-situ and mining-induced stress, wall dip, blasting practice, exposure duration, and ground support strategy — and must always be determined through qualified, site-specific geotechnical engineering.",

      "artHr.ep.summary":
        "Watch the ~6.5-minute English video walkthrough accompanying this guide — visually comparing Hydraulic Radius (HR) on regular stope faces with local abutment-based Effective Radius Factor (ERF) on irregular excavations."
    },

    "zh-Hans": {
      "artHr.s1.p1":
        "在地下硬岩空场采矿中，<strong><a href=\"../../mining-terms.html#term-hr\">水力半径（Hydraulic Radius, HR）</a></strong>——在经典 Mathews（1981）与 Potvin（1988）稳定图文献中也称为<strong>形状系数（Shape Factor, S）</strong>——是一个用一个数值同时表征单个采场暴露面<em>尺寸大小</em>与<em>形状长宽比</em>的几何参数。",
      "artHr.s1.p2":
        "无论是评估空场<a href=\"../../mining-terms.html#term-stope\">采场</a>的<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>、<a href=\"../../mining-terms.html#term-footwall\">下盘</a>、顶板还是端壁，水力半径的定义都非常简洁：<strong>单个暴露面的面积除以其周边受约束边界的周长</strong>。面积单位为平方米（m²）、周长单位为米（m），因此 HR 的量纲是<strong>米（m）</strong>。",
      "artHr.s1.p3":
        "对于四周均受围岩或矿柱约束的矩形采场暴露面，设长度（走向跨度）为 <code>L</code>、宽度或高度（倾斜高度/分段高度）为 <code>W</code>，代入 <code>A = L × W</code> 与 <code>P = 2(L + W)</code> 即得教材标准公式 <code>HR = L × W / [2(L + W)]</code>。将该式改写为 <code>HR = (W / 2) / (1 + W / L)</code> 可以直观看出一个重要规律：只要短边 <code>W</code> 固定，无论长边 <code>L</code> 延伸多长，HR 都只会渐近逼近 <strong>W / 2</strong>。",

      "artHr.s2.p1":
        "以一个规则矩形空场采场上盘暴露面为例：假设走向长度 <strong>L = 30 m</strong>，壁面高度 <strong>W = 20 m</strong>，四条边界均由完整围岩或相邻<a href=\"../../mining-terms.html#term-rib-pillar\">间柱</a>、<a href=\"../../mining-terms.html#term-crown-pillar\">顶柱</a>连续约束。",
      "artHr.s2.step1Eq": "A = L × W = 30 m × 20 m = <span class=\"eq-result\">600 m²</span>",
      "artHr.s2.step2Eq": "P = 2(L + W) = 2 × (30 m + 20 m) = <span class=\"eq-result\">100 m</span>",
      "artHr.s2.step3Eq": "HR = L × W / [2(L + W)] = 600 m² / 100 m = <span class=\"eq-result\">6.0 m</span>",
      "artHr.s2.step4Eq": "长宽比 L : W = 1.5 : 1 · 短边固定上限（W / 2）= 10.0 m · 中心点 ERF（RF）= <span class=\"eq-result\">6.53 m</span>",
      "artHr.s2.workedNote":
        "可以看到，6.0 m 既不是宽的一半（10 m），也不是长的一半（15 m），而是综合反映了 30 m 与 20 m 两个方向边界约束的等效尺度。你可以直接在 <a href=\"../../calculators/hr-erf/\">HR / ERF 互动计算器</a> 中查看这一 30 × 20 m 默认算例。",

      "artHr.s3.p1":
        "为什么岩土工程师不直接用“暴露面积（m²）”衡量采场壁面尺寸，而要多算一步“面积 / 周长”？根本原因在于<strong>周边边界约束与岩体成拱效应（arching）</strong>。",
      "artHr.s3.p2":
        "采场暴露面并非孤立悬空的岩板，它的四周嵌固在未采围岩、<a href=\"../../mining-terms.html#term-crown-pillar\">顶柱</a>和<a href=\"../../mining-terms.html#term-rib-pillar\">间柱</a>之中。靠近边界的岩块能获得周边围岩的侧向夹持，并通过短跨方向形成应力拱将荷载传递至端壁；相反，位于宽大紧凑暴露面中心区域的岩体远离所有边界，更容易发生应力松弛、节理张开以及重力作用下的片帮与垮落。",
      "artHr.s3.p3":
        "表 1 用四块<strong>面积完全相同（均为 600 m²）</strong>的矩形暴露面直观对比了这一差异：近似方形的 24.5 × 24.5 m 壁面水力半径高达 <strong>6.12 m</strong>；而同样 600 m² 的 120 × 5 m 狭长条带，水力半径只有 <strong>2.40 m</strong>——因为在 5 m 宽的狭长壁面内，任何一点距最近约束边界都不超过 2.5 m。",
      "artHr.s3.p4":
        "水力半径的另一大特征是<strong>收益递减规律</strong>：保持短边 <strong>W = 20 m</strong> 不变、逐步拉长走向跨度 <strong>L</strong>。从 20 × 20 m 增加到 30 × 20 m，HR 上升 <strong>+1.00 m</strong>（5.00 m → 6.00 m）；而从 60 × 20 m 一口再拉长 40 m 到 100 × 20 m，HR 仅上升 <strong>+0.83 m</strong>（7.50 m → 8.33 m）。当长宽比超过约 4～5 倍后，短跨约束已占据主导，HR 趋近于理论上限 <code>W / 2 = 10.0 m</code>。",
      "artHr.s3.insightBody":
        "水力半径只量化<strong>几何暴露尺度</strong>——它对应 Mathews–Potvin 稳定图的横轴；纵轴则是<strong><a href=\"../../mining-terms.html#term-n-prime\">修正稳定数（N′）</a></strong>，综合反映修正岩体质量（<code>Q′</code>）、地应力状态（<code>A</code>）、节理产状（<code>B</code>）及重力/壁面倾角（<code>C</code>）。在相同岩体条件（<code>N′</code>）下，HR 越大，经验上壁面松弛与非计划超挖（<a href=\"../../mining-terms.html#term-elos\">ELOS</a>）及<a href=\"../../mining-terms.html#term-dilution\">贫化</a>风险往往越高。你可以结合 <a href=\"../../calculators/stability-number/\">稳定数 N′ 互动计算器</a> 联动体验纵轴参数。",

      "artHr.s4.p1":
        "全局水力半径（HR）非常适合规整的四边矩形，但真实地下采场往往并不规则：矿体尖灭、巷道切口、台阶状爆破边界或壁面中留设的局部矿柱，都会使暴露面呈现复杂形态。此时把整块壁面压缩为单一的全局“面积 / 周长”，既可能掩盖局部宽大区域的失稳风险，也可能无法准确体现矿柱的局部支撑效果。",
      "artHr.s4.p2":
        "为此，Milne、Pakalnis 与 Lunder（1996）提出了<strong><a href=\"../../mining-terms.html#term-erf\">有效半径系数（Effective Radius Factor, ERF）</a></strong>。ERF 不再只给整面一个总值，而是针对暴露面上<em>任意指定点</em>，按均匀角度间隔（常见为每 5° 一条，共 <code>n = 72</code> 条射线）向周围边界发射射线，并以各射线长度调和平均的一半来衡量该点受到的局部边界约束。",
      "artHr.s4.p3":
        "整个暴露面上 ERF 的最大值称为<strong>半径系数（Radius Factor, RF = max ERF）</strong>。对于无内部矿柱的矩形，由对称性可知 RF 位于几何中心 <code>(L/2, W/2)</code>；测点向边缘中点移动时 ERF 明显下降，靠近两壁相交的角落时则急剧趋近于 0。在紧凑矩形（如 <strong>30 × 20 m</strong>）下，全局 HR（<strong>6.00 m</strong>）与中心 RF（<strong>6.53 m</strong>）量级接近；而在细长矩形（如 <strong>100 × 20 m</strong>）下，HR 趋向 <code>0.50 W</code>（<strong>8.33 m</strong>），RF 则相对更小（<strong>7.70 m</strong>，趋向 <code>≈ 0.39 W</code>）——欢迎在 <a href=\"../../calculators/hr-erf/\">HR / ERF 互动计算器</a> 中亲自拖动测点观察。",

      "artHr.s5.m1Body":
        "虽然名称带“半径”，但 HR 并非采场内切圆的半径：边长为 <code>a</code> 的正方形，其 <code>HR = a / 4</code>（仅为内切圆半径的一半）；半径为 <code>R</code> 的圆，其 <code>HR = R / 2</code>。另外，水力学明渠用的是不含自由水面的“湿周”，而地下采矿 HR 使用的是平面暴露面四周的<strong>有效约束周长</strong>。",
      "artHr.s5.m2Body":
        "三维空场采场由多个独立暴露面组成——<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>、<a href=\"../../mining-terms.html#term-footwall\">下盘</a>、顶板和端壁——各面的尺寸、倾角、应力状态与重力系数均不相同。绝不能用采场总体积除以总表面积来算一个 HR，而必须<strong>按每个二维暴露面分别计算</strong>。",
      "artHr.s5.m3Body":
        "同为 600 m² 的暴露面，几何稳定暴露程度可以天差地别。如表 1 所示，紧凑的 24.5 × 24.5 m 壁面（<code>HR = 6.12 m</code>）中心远离边界，而 120 × 5 m 的窄长条带（<code>HR = 2.40 m</code>）处处紧贴两侧围岩约束。",
      "artHr.s5.m4Body":
        "简化公式 <code>HR = L × W / [2(L + W)]</code> 隐含了“四条边全部连续受支撑的规则矩形”前提。面对 L 形壁面、邻接已有采空区的自由边界，或中间留有矿柱的暴露面，直接套用矩形公式会扭曲真实约束，此时应采用 <a href=\"../../mining-terms.html#term-erf\">ERF</a> 或对边界条件作恰当处理。",
      "artHr.s5.m5Body":
        "HR 仅描述开挖几何，本身并不包含岩体质量、地质构造、地应力夹持或松弛、爆破损伤、暴露时间及锚索支护等信息。同一 HR 数值在不同岩体条件与壁面倾角下表现可能截然不同，因此经验稳定法始终将 HR 与<a href=\"../../mining-terms.html#term-n-prime\">稳定数（N′）</a>及现场岩土工程评估配合使用。",

      "artHr.s6.a1":
        "地下采矿中水力半径的单位是<strong>米（m）</strong>，因为它等于暴露面面积（m²）除以周边约束周长（m）。它表征的是边界约束的特征长度尺度，而非真正的圆半径。",
      "artHr.s6.a2":
        "当矩形暴露面的短边 <code>W</code> 固定、长边 <code>L</code> 趋向无穷大时，水力半径在数学上渐近趋近于 <strong>W / 2</strong>。例如当 <code>W = 20 m</code> 时，无论走向跨度拉多长，HR 都不会超过 <strong>10.0 m</strong>。",
      "artHr.s6.a3":
        "当采场暴露面明显偏离规则四边受约束矩形时——例如 L 形、阶梯形壁面、含局部凹口、壁面内部留有矿柱，或某一边界缺乏有效支撑——更适合使用 <strong><a href=\"../../mining-terms.html#term-erf\">ERF</a></strong>。逐点射线法可以识别出全局“面积 / 周长”容易掩盖的局部弱约束区域。",
      "artHr.s6.a4":
        "需要。一个空场<a href=\"../../mining-terms.html#term-stope\">采场</a>的<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>、<a href=\"../../mining-terms.html#term-footwall\">下盘</a>、顶板和端壁在尺寸、倾角、应力分布与重力系数（<code>C</code>）上各不相同，因此每个暴露面都应分别计算其 HR，并与各自对应的<a href=\"../../mining-terms.html#term-n-prime\">修正稳定数（N′）</a>配对评估。",
      "artHr.s6.a5":
        "不存在。不同矿山的岩体质量、优势结构面、原岩与采动应力、壁面倾角、爆破控制、暴露时间与支护策略差异巨大，不可能存在统一的“安全 HR 数值”。合理采场尺寸必须由具备资质的岩土工程师结合现场实测与工程分析确定。",

      "artHr.ep.summary":
        "配合本文观看约 6.5 分钟英文视频讲解，通过直观图示对比规则采场壁面的水力半径（HR）与面向不规则采场的局部有效半径系数（ERF）。"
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

  function hasEpisode01Video() {
    var cfg = window.SITE_CONFIG || {};
    var embeds = cfg.embeds || {};
    var links = cfg.links || {};
    var ep01Obj = null;

    if (Array.isArray(cfg.episodes)) {
      for (var i = 0; i < cfg.episodes.length; i++) {
        if (cfg.episodes[i] && cfg.episodes[i].key === "ep01") {
          ep01Obj = cfg.episodes[i];
          break;
        }
      }
    }

    var embedVal = (typeof embeds.ep01 === "string" ? embeds.ep01.trim() : "") ||
      (ep01Obj && typeof ep01Obj.embed === "string" ? ep01Obj.embed.trim() : "");
    var ytVal = (typeof links.ep01Youtube === "string" ? links.ep01Youtube.trim() : "") ||
      (ep01Obj && typeof ep01Obj.youtubeUrl === "string" ? ep01Obj.youtubeUrl.trim() : "");
    var liVal = (typeof links.ep01Linkedin === "string" ? links.ep01Linkedin.trim() : "") ||
      (ep01Obj && typeof ep01Obj.linkedinUrl === "string" ? ep01Obj.linkedinUrl.trim() : "");

    return Boolean(embedVal || ytVal || liVal);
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

    // Sync Episode 01 dynamic launch status badge from SITE_CONFIG
    var statusEl = document.querySelector("[data-ep01-status]");
    if (statusEl) {
      var isLive = hasEpisode01Video();
      statusEl.classList.toggle("is-live", isLive);
      if (isLive) {
        statusEl.textContent = lang === "zh-Hans" ? "现已上线" : "Available now";
      } else {
        statusEl.textContent = lang === "zh-Hans" ? "2027 年 1 月 7 日上线" : "Launching 7 Jan 2027";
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
