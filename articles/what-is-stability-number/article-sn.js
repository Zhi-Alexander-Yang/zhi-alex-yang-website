/**
 * Bilingual content dictionary and companion status hydration for:
 *   articles/what-is-stability-number/index.html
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
      "meta.title.articleSn": "What is Stability Number (N′) in Underground Mining? Formula, Factors & Example | Zhi (Alex) Yang",
      "meta.desc.articleSn": "Learn what Stability Number (N′) means in underground open-stope mining: N′ = Q′ × A × B × C, all four factors (Q′, A, B, C), Episode 2 worked example (Q′=10, A=1.0, B=0.3, C=5.0 → N′=15, HR=6.0 m), schematic Potvin graph relationship, misconceptions, and FAQ.",

      // Breadcrumb & Hero
      "artSn.bc.aria": "Breadcrumb",
      "artSn.bc.home": "Home",
      "artSn.bc.series": "Mining Terms Masterclass",
      "artSn.bc.current": "What is Stability Number (N′)?",

      "artSn.hero.kicker": "Technical Guide · Companion to Episode 02",
      "artSn.hero.title": "What is Stability Number (N′) in Underground Mining?",
      "artSn.hero.lead": "A textbook-grounded guide to the Modified Stability Number (N′ = Q′ × A × B × C) in open-stope geotechnical engineering — unpacking each of the four factors (Q′, A, B, and C), walking through the Episode 2 worked example (N′ = 15 paired with HR = 6.0 m), explaining the conceptual relationship with the Potvin Stability Graph, and reviewing common misconceptions and FAQs.",

      "artSn.meta.authorLabel": "Author",
      "artSn.meta.authorVal": "Zhi (Alex) Yang · Senior Geotechnical Engineer",
      "artSn.meta.updatedLabel": "Published",
      "artSn.meta.updatedVal": "December 2026",
      "artSn.meta.readLabel": "Reading Time",
      "artSn.meta.readVal": "~9 min read",
      "artSn.meta.companion": "EP 02 · Stability Number N′",

      "artSn.disclaimer": "Schematic educational guide only — all diagrams and worked examples are schematic (not to scale) and drawn strictly from public geotechnical textbooks and literature. Not for site-specific engineering design, and an empirical stability rating is never a safety clearance.",

      // TOC & Sidebar
      "artSn.toc.header": "On This Page",
      "artSn.toc.mobileLabel": "Jump to section",
      "artSn.toc.01": "Definition & Formula",
      "artSn.toc.02": "The Four Factors: Q′, A, B, C",
      "artSn.toc.03": "Worked Example (N′ = 15)",
      "artSn.toc.04": "Conceptual Potvin Graph Link",
      "artSn.toc.05": "Common Misconceptions",
      "artSn.toc.06": "Frequently Asked Questions",
      "artSn.toc.07": "Episode 02 & References",

      "artSn.aside.calcAria": "Interactive Stability Number Calculator",
      "artSn.aside.navAria": "Article navigation and tools",

      "artSn.side.formulaHeader": "Quick Reference",
      "artSn.side.formulaStatus": "EP 02",
      "artSn.side.formulaNote": "Episode 2 worked case: Q′ = 10 × A = 1.0 × B = 0.3 × C = 5.0 → N′ = 15, paired with HR = 6.0 m.",
      "artSn.side.calcCta": "Open Stability Number (N′) Calculator →",

      "artSn.side.glossaryHeader": "Related Glossary Terms",
      "artSn.side.glossaryAll": "Browse all 500 glossary terms →",

      // Section 01: Definition & Formula
      "artSn.s1.kicker": "Section 01 · Definition & Formula",
      "artSn.s1.title": "What is Stability Number (N′)?",
      "artSn.s1.eqHeader": "Modified Stability Number — Core Equations",
      "artSn.s1.eqBadge": "DIMENSIONLESS INDEX",
      "artSn.s1.eqPrimaryLabel": "Modified Stability Number (Potvin, 1988)",
      "artSn.s1.eqQLabel": "Modified Q-System Quality (Jw = 1, SRF = 1)",
      "artSn.s1.varQ": "Modified Q-system rock mass quality index (block size × joint surface friction)",
      "artSn.s1.varA": "Rock stress factor (0.1–1.0), based on intact rock strength σc ÷ induced stress σ1",
      "artSn.s1.varB": "Joint orientation factor (0.2–1.0), based on true angle β between critical joint set and wall",
      "artSn.s1.varC": "Gravity adjustment factor (2.0–8.0 for gravity fall / slabbing), governed by exposed surface dip",

      // Section 02: The Four Factors
      "artSn.s2.kicker": "Section 02 · Factor Breakdown",
      "artSn.s2.title": "The Four Factors Explained: Q′, A, B, and C",
      "artSn.s2.qTitle": "1. Factor Q′ — Modified Rock Mass Quality Index",
      "artSn.s2.aTitle": "2. Factor A — Rock Stress Factor (0.1 to 1.0)",
      "artSn.s2.bTitle": "3. Factor B — Joint Orientation Factor (0.2 to 1.0)",
      "artSn.s2.cTitle": "4. Factor C — Gravity Adjustment Factor (2.0 to 8.0)",

      "artSn.s2.figHeader": "Figure 01 · The Four Factors Feeding Into Modified Stability Number (N′)",
      "artSn.s2.figScale": "SCHEMATIC — NOT TO SCALE",
      "artSn.s2.figSvgTitle": "Schematic (not to scale) illustrating the four factors of Modified Stability Number N prime: Q prime block-size and joint-friction structure, Stress Factor A curve, Joint Orientation Factor B curve, and Gravity Factor C cosine curve, with Episode 2 values marked in gold",
      "artSn.s2.svgTopLabel": "FOUR FACTORS OF MODIFIED STABILITY NUMBER · N′ = Q′ × A × B × C",
      "artSn.s2.svgQHead": "01 · Q′ — MODIFIED ROCK MASS QUALITY",
      "artSn.s2.svgQBlock": "Block Size (RQD / Jn)",
      "artSn.s2.svgQFriction": "Joint Friction (Jr / Ja)",
      "artSn.s2.svgQResult": "Episode 2 Example: Q′ = 10 × 1.0 = 10",
      "artSn.s2.svgAHead": "02 · FACTOR A — ROCK STRESS (0.1–1.0)",
      "artSn.s2.svgAXAxis": "Strength-to-stress ratio (σc / σ1)",
      "artSn.s2.svgBHead": "03 · FACTOR B — JOINT ORIENTATION (0.2–1.0)",
      "artSn.s2.svgBXAxis": "Wall–joint acute angle β (°)",
      "artSn.s2.svgCHead": "04 · FACTOR C — GRAVITY (C = 8 − 6 cos dip)",
      "artSn.s2.svgCXAxis": "Exposed surface dip (°) · Gravity fall",
      "artSn.s2.svgFooter": "SCHEMATIC — NOT TO SCALE · EPISODE 2 VALUES MARKED IN GOLD (N′ = 10 × 1.0 × 0.3 × 5.0 = 15)",
      "artSn.s2.figCap": "Figure 1 (schematic, not to scale): Overview of the four factors forming N′ = Q′ × A × B × C based on Potvin (1988). Gold markers highlight the Episode 2 worked example values: Q′ = 10, A = 1.0 (σc/σ1 = 10), B = 0.3 (β = 0°), and C = 5.0 (dip = 60°).",

      "artSn.s2.t1Header": "Table 1 · Summary of the Four Factors in N′ = Q′ × A × B × C",
      "artSn.s2.t1Badge": "POTVIN (1988)",
      "artSn.s2.colFactor": "Factor",
      "artSn.s2.colRole": "What It Captures",
      "artSn.s2.colRange": "Typical Range",
      "artSn.s2.colEp2": "Episode 2 Example",
      "artSn.s2.r1Role": "Modified Q rock mass quality: block size (RQD/Jn) × joint shear friction (Jr/Ja), with Jw = 1, SRF = 1",
      "artSn.s2.r2Role": "Rock stress factor: intact UCS (σc) ÷ induced compressive stress along wall (σ1)",
      "artSn.s2.r3Role": "Joint orientation factor: acute angle β between exposed wall and critical joint set",
      "artSn.s2.r4Role": "Gravity factor (gravity fall / slabbing mode: C = 8 − 6 cos dip; sliding uses a separate curve)",
      "artSn.s2.t1Note": "All four factors are dimensionless. Ranges reflect Potvin (1988) standard textbook curves for gravity fall / slabbing; site-specific evaluation requires checking sliding modes, stress relaxation, and major discrete structures.",

      // Section 03: Worked Example
      "artSn.s3.kicker": "Section 03 · Worked Example",
      "artSn.s3.title": "Step-by-Step Episode 2 Example: N′ = 15 (Paired with HR = 6.0 m)",
      "artSn.s3.workedHeader": "Worked Calculation — Episode 2 Hangingwall (N′ = 15, HR = 6.0 m)",
      "artSn.s3.workedBadge": "N′ = 15 · HR = 6.0 m",
      "artSn.s3.step1Tag": "Step 1 · Q′",
      "artSn.s3.step1Title": "Compute Modified Rock Mass Quality Q′ (Jw = 1, SRF = 1)",
      "artSn.s3.step2Tag": "Step 2 · A",
      "artSn.s3.step2Title": "Evaluate Rock Stress Factor A at σc / σ1 = 10",
      "artSn.s3.step3Tag": "Step 3 · B",
      "artSn.s3.step3Title": "Read Joint Orientation Factor B for wall-parallel joints (β = 0°)",
      "artSn.s3.step4Tag": "Step 4 · C",
      "artSn.s3.step4Title": "Calculate Gravity Factor C for a 60° inclined hangingwall",
      "artSn.s3.step5Tag": "Step 5 · N′",
      "artSn.s3.step5Title": "Multiply all four factors and pair with wall geometry (HR)",
      "artSn.s3.mQ": "Modified Q′",
      "artSn.s3.mFactors": "A · B · C",
      "artSn.s3.mN": "Stability No. (N′)",
      "artSn.s3.mHr": "Paired Wall HR",

      "artSn.s3.t2Header": "Table 2 · How Changing One Factor Shifts N′ (Same Q′ = 10, HR = 6.0 m)",
      "artSn.s3.t2Badge": "SENSITIVITY DEMO",
      "artSn.s3.colCase": "Illustrative Scenario",
      "artSn.s3.c1Name": "Episode 2 baseline (60° HW, β = 0°, σc/σ1 = 10)",
      "artSn.s3.c2Name": "Higher induced stress (σc/σ1 = 6 → A = 0.55)",
      "artSn.s3.c3Name": "Flat stope back instead of 60° wall (dip = 0° → C = 2.0)",
      "artSn.s3.c4Name": "Shallow oblique joints (β = 20° → B = 0.2)",
      "artSn.s3.c5Name": "Perpendicular joints (β = 90° → B = 1.0)",
      "artSn.s3.t2Note": "Illustrative arithmetic sensitivity only (exact value for row 2 is 8.25, shown rounded to 8.3). Changing a single geometric or stress factor alters N′ dramatically even when intact rock mass quality Q′ is unchanged.",

      "artSn.s3.ctaKicker": "Interactive Companion Tool",
      "artSn.s3.ctaTitle": "Explore the exact Episode 2 preset live in the Stability Number (N′) Calculator",
      "artSn.s3.ctaDesc": "Opens directly on the Episode 2 defaults: Q′ = 10 (RQD 90, Jn 9, Jr 2, Ja 2), A = 1.0, B = 0.3, C = 5.0 → N′ = 15, paired with HR = 6.0 m. Adjust every slider to watch live A, B, and C curves update.",
      "artSn.s3.ctaBtn": "Launch Stability Number (N′) Calculator →",

      // Section 04: Conceptual Relationship with Potvin Stability Graph
      "artSn.s4.kicker": "Section 04 · Conceptual Graph Link",
      "artSn.s4.title": "How N′ Pairs with HR on the Potvin Stability Graph (Schematic)",
      "artSn.s4.figHeader": "Figure 02 · Conceptual Relationship Between N′ and HR on the Stability Graph",
      "artSn.s4.figScale": "SCHEMATIC — NOT TO SCALE",
      "artSn.s4.figSvgTitle": "Schematic (not to scale) conceptual Stability Graph showing logarithmic Stability Number N prime on the vertical axis versus linear Hydraulic Radius HR on the horizontal axis, plotting Episode 2 example coordinate (HR = 6.0 m, N prime = 15) purely for axis illustration without issuing a design verdict",
      "artSn.s4.svg2Title": "CONCEPTUAL POTVIN STABILITY GRAPH · LOG N′ VS. LINEAR HR (ILLUSTRATIVE ONLY)",
      "artSn.s4.svgStable": "CONCEPTUAL STABLE TREND",
      "artSn.s4.svgTrans": "TRANSITION BAND",
      "artSn.s4.svgCaved": "UNSUPPORTED CAVING TREND",
      "artSn.s4.svgCavedSub": "(schematic empirical zone · no cable bolts)",
      "artSn.s4.svgPtSub": "Coordinate example only",
      "artSn.s4.svgYAxis": "Modified Stability Number N′ (log)",
      "artSn.s4.svgXAxis": "Hydraulic Radius HR (m, linear scale)",
      "artSn.s4.svgSideHead": "READING THE AXES",
      "artSn.s4.svgUpTitle": "↑ Higher N′",
      "artSn.s4.svgUpDesc": "More competent rock &",
      "artSn.s4.svgUpDesc2": "favourable wall factors",
      "artSn.s4.svgRightTitle": "→ Larger HR",
      "artSn.s4.svgRightDesc": "Larger open span further",
      "artSn.s4.svgRightDesc2": "from solid abutments",
      "artSn.s4.svgNoticeHead": "NO DESIGN VERDICT",
      "artSn.s4.svgNotice1": "Conceptual trends only.",
      "artSn.s4.svgNotice2": "Not a pass/fail rule or",
      "artSn.s4.svgNotice3": "safe-entry clearance.",
      "artSn.s4.svg2Footer": "SCHEMATIC — NOT TO SCALE · CONCEPTUAL ILLUSTRATION ONLY · NOT FOR DESIGN VERDICTS",
      "artSn.s4.figCap": "Figure 2 (schematic, not to scale): Conceptual layout of the Potvin (1988) Stability Graph pairing logarithmic N′ against linear Hydraulic Radius (HR). Dashed trend curves illustrate general empirical regions from published case histories only; the Episode 2 point (HR = 6.0 m, N′ = 15) is plotted solely as a coordinate illustration and does not constitute a design verdict or support recommendation.",
      "artSn.s4.insightTitle": "Connecting the Three-Episode Framework: HR → N′ → ELOS",

      // Section 05: Common Misconceptions
      "artSn.s5.kicker": "Section 05 · Pitfalls to Avoid",
      "artSn.s5.title": "Five Common Misconceptions About Stability Number (N′)",
      "artSn.s5.m1Title": "Plugging full Barton Q (including Jw and SRF) into N′ instead of Q′",
      "artSn.s5.m2Title": "Calculating one single N′ for an entire stope instead of per exposed face",
      "artSn.s5.m3Title": "Treating a Stability Graph position as a design guarantee or safe-entry clearance",
      "artSn.s5.m4Title": "Assuming A = 1.0 means zero stress-related stability risk in hangingwalls",
      "artSn.s5.m5Title": "Expecting N′ to capture discrete faults, blast damage, undercutting, or time",

      // Section 06: FAQ (4 Items)
      "artSn.s6.kicker": "Section 06 · Quick Answers",
      "artSn.s6.title": "Frequently Asked Questions",
      "artSn.s6.q1": "Why does Stability Number N′ use Q′ instead of the full Barton Q value?",
      "artSn.s6.q2": "What are the units of Stability Number N′, and why is it plotted on a logarithmic axis?",
      "artSn.s6.q3": "Why is the joint orientation factor B lowest around 10°–30° rather than at 0°?",
      "artSn.s6.q4": "Can a Stability Number N′ and Potvin graph position be used directly as a mine design verdict?",

      // Section 07: Companion Episode 02, Related Glossary & References
      "artSn.s7.kicker": "Section 07 · Companion Video & Glossary",
      "artSn.s7.title": "Episode 02 Video, Related Glossary & References",
      "artSn.ep.badge": "EP 02",
      "artSn.ep.meta": "~6 min · English · Empirical Stability",
      "artSn.ep.title": "Stability Number (N′) — Q′ × A × B × C",
      "artSn.ep.imgAlt": "Episode 02 schematic (not to scale) showing Modified Q′ rock mass quality, rock stress factor A, joint orientation factor B, and gravity factor C combining into Modified Stability Number N′",
      "artSn.ep.ytSoon": "YouTube · Coming in 2027",
      "artSn.ep.liSoon": "LinkedIn · Coming in 2027",
      "artSn.ep.seriesBtn": "View Episode 2 on Mining Terms Masterclass →",

      "artSn.guides.title": "Related Guides in Mining Terms Masterclass",
      "artSn.guides.lead": "Explore the companion guides feeding into and downstream of Modified Stability Number (N′):",
      "artSn.guides.calcAll": "All 5 Interactive Tools →",
      "artSn.guides.ep01En": "EP 01 · What is Hydraulic Radius (HR) & ERF?",
      "artSn.guides.ep01Sub": "Stope wall geometry, spans & pillar sizing",
      "artSn.guides.ep03En": "EP 03 · What is ELOS & Stope Dilution?",
      "artSn.guides.ep03Sub": "Wall overbreak, dilution denominators & head grade impact",
      "artSn.guides.ep04En": "EP 04 · Mineral Resources vs. Ore Reserves",
      "artSn.guides.ep04Sub": "JORC classification & geotechnical Modifying Factors",
      "artSn.guides.ep05En": "EP 05 · What is the Q-System and RMR?",
      "artSn.guides.ep05Sub": "Deep dive into Q, Modified Q′, Bieniawski RMR₈₉ & worked example",

      "artSn.gloss.title": "Related Glossary Entries",
      "artSn.gloss.lead": "Jump straight to concise bilingual definitions in the 500-term glossary:",
      "artSn.gloss.allBtn": "Explore Full 500-Term Glossary →",

      "artSn.refs.kicker": "Public Textbook & Literature References",
      "artSn.refs.title": "Further Reading",
      "artSn.refs.disclaimer": "Disclaimer: This guide is an independent educational resource presenting established concepts from public rock mechanics textbooks and published literature. All figures are schematic (not to scale). It contains no proprietary or mine-specific parameters and must not be used as a substitute for qualified site-specific geotechnical engineering design or operational safety clearances."
    },

    "zh-Hans": {
      // Document metadata
      "meta.title.articleSn": "什么是稳定数（N′）？地下采矿公式、四因子与算例详解 | 杨志 Zhi (Alex) Yang",
      "meta.desc.articleSn": "系统讲解地下空场采矿中的修正稳定数（Stability Number N′ = Q′ × A × B × C）：逐项解析 Q′、应力因子 A、节理方位因子 B 与重力因子 C，完整演示第 02 集算例（Q′=10、A=1.0、B=0.3、C=5.0 → N′=15，配 HR=6.0 m），说明与 Potvin 稳定图的示意关系、五大常见误解与 FAQ。",

      // Breadcrumb & Hero
      "artSn.bc.aria": "面包屑导航",
      "artSn.bc.home": "首页",
      "artSn.bc.series": "《矿业术语精讲》",
      "artSn.bc.current": "什么是稳定数（N′）？",

      "artSn.hero.kicker": "技术长文 · 配套《矿业术语精讲》第 02 集",
      "artSn.hero.title": "什么是稳定数（N′）？地下采矿公式、四因子与算例详解",
      "artSn.hero.lead": "基于公开岩土工程教材与经典文献，系统拆解空场采矿中的修正稳定数（Modified Stability Number, N′ = Q′ × A × B × C）——逐项讲解四个乘积因子（Q′、A、B、C），演示第 02 集完整算例（N′ = 15 配套 HR = 6.0 m），示意说明与 Potvin 稳定图的关系，并梳理五大常见误解与高频问答。",

      "artSn.meta.authorLabel": "作者",
      "artSn.meta.authorVal": "杨志 Zhi (Alex) Yang · 高级岩土工程师",
      "artSn.meta.updatedLabel": "发布日期",
      "artSn.meta.updatedVal": "2026 年 12 月",
      "artSn.meta.readLabel": "阅读时长",
      "artSn.meta.readVal": "约 9 分钟",
      "artSn.meta.companion": "第 02 集 · 稳定数 N′",

      "artSn.disclaimer": "仅作教学科普参考——文中所有图示与算例均为非等比例原理示意，内容严格基于公开岩土工程教材与文献，不含任何特定公司、矿山或内部参数，不得用于工程设计；经验稳定数评级亦绝非现场安全许可。",

      // TOC & Sidebar
      "artSn.toc.header": "本文目录",
      "artSn.toc.mobileLabel": "快速跳转章节",
      "artSn.toc.01": "定义与核心公式",
      "artSn.toc.02": "四因子逐项拆解（Q′、A、B、C）",
      "artSn.toc.03": "第 02 集算例（N′ = 15）",
      "artSn.toc.04": "与 Potvin 稳定图的示意关系",
      "artSn.toc.05": "五大常见误解",
      "artSn.toc.06": "常见问题（FAQ）",
      "artSn.toc.07": "第 02 集视频与参考文献",

      "artSn.aside.calcAria": "稳定数 N′ 互动计算器",
      "artSn.aside.navAria": "文章导航与工具",

      "artSn.side.formulaHeader": "速查卡片",
      "artSn.side.formulaStatus": "第 02 集",
      "artSn.side.formulaNote": "第 02 集算例：Q′ = 10 × A = 1.0 × B = 0.3 × C = 5.0 → N′ = 15，配套水力半径 HR = 6.0 m。",
      "artSn.side.calcCta": "打开稳定数（N′）计算器 →",

      "artSn.side.glossaryHeader": "关联术语词条",
      "artSn.side.glossaryAll": "浏览全部 500 条双语术语 →",

      // Section 01: Definition & Formula
      "artSn.s1.kicker": "第 01 节 · 定义与公式",
      "artSn.s1.title": "什么是稳定数（Stability Number, N′）？",
      "artSn.s1.eqHeader": "修正稳定数 — 核心公式",
      "artSn.s1.eqBadge": "无量纲经验指标",
      "artSn.s1.eqPrimaryLabel": "修正稳定数（Potvin, 1988）",
      "artSn.s1.eqQLabel": "修正 Q 值（Jw = 1，SRF = 1）",
      "artSn.s1.varQ": "修正 Q 系统岩体质量指标（岩体块度项 × 节理面摩阻项）",
      "artSn.s1.varA": "岩石应力因子（0.1–1.0），由完整岩石单轴抗压强度 σc 与诱发压应力 σ1 之比确定",
      "artSn.s1.varB": "节理方位因子（0.2–1.0），由关键节理组与暴露壁面的真实锐夹角 β 确定",
      "artSn.s1.varC": "重力因子（重力冒落/片帮口径 2.0–8.0），由暴露壁面倾角控制",

      // Section 02: The Four Factors
      "artSn.s2.kicker": "第 02 节 · 四因子拆解",
      "artSn.s2.title": "四个因子逐项解释：Q′、A、B 与 C",
      "artSn.s2.qTitle": "1. 修正 Q 值（Q′）—— 岩体自身结构与节理面质量",
      "artSn.s2.aTitle": "2. 岩石应力因子（A，范围 0.1–1.0）",
      "artSn.s2.bTitle": "3. 节理方位因子（B，范围 0.2–1.0）",
      "artSn.s2.cTitle": "4. 重力因子（C，范围 2.0–8.0）",

      "artSn.s2.figHeader": "图 01 · 构成修正稳定数（N′）的四个核心因子曲线与结构示意",
      "artSn.s2.figScale": "示意图 — 非按比例",
      "artSn.s2.figSvgTitle": "非等比例示意图：展示修正稳定数 N′ 的四个构成因子——Q′ 块度与节理摩阻分解、应力因子 A 曲线、节理方位因子 B 曲线以及重力因子 C 余弦曲线，并用金色圆点标出第 02 集算例取值",
      "artSn.s2.svgTopLabel": "修正稳定数四因子结构示意 · N′ = Q′ × A × B × C",
      "artSn.s2.svgQHead": "01 · Q′ — 修正岩体质量指标",
      "artSn.s2.svgQBlock": "岩体块度 (RQD / Jn)",
      "artSn.s2.svgQFriction": "节理摩阻 (Jr / Ja)",
      "artSn.s2.svgQResult": "第 02 集算例：Q′ = 10 × 1.0 = 10",
      "artSn.s2.svgAHead": "02 · 岩石应力因子 A（0.1–1.0）",
      "artSn.s2.svgAXAxis": "强度应力比 (σc / σ1)",
      "artSn.s2.svgBHead": "03 · 节理方位因子 B（0.2–1.0）",
      "artSn.s2.svgBXAxis": "壁面与节理锐夹角 β (°)",
      "artSn.s2.svgCHead": "04 · 重力因子 C（8 − 6 cos dip）",
      "artSn.s2.svgCXAxis": "暴露壁面倾角 dip (°) · 重力冒落",
      "artSn.s2.svgFooter": "示意图 — 非按比例 · 金色圆点标注第 02 集算例取值（N′ = 10 × 1.0 × 0.3 × 5.0 = 15）",
      "artSn.s2.figCap": "图 1（非等比例原理示意）：基于 Potvin（1988）展示构成 N′ = Q′ × A × B × C 的四个因子变化规律。金色圆点标出第 02 集算例取值：Q′ = 10、A = 1.0（σc/σ1 = 10）、B = 0.3（β = 0°）、C = 5.0（倾角 60°）。",

      "artSn.s2.t1Header": "表 1 · 修正稳定数 N′ = Q′ × A × B × C 四因子速查表",
      "artSn.s2.t1Badge": "POTVIN (1988)",
      "artSn.s2.colFactor": "因子",
      "artSn.s2.colRole": "物理含义与评价对象",
      "artSn.s2.colRange": "常见取值范围",
      "artSn.s2.colEp2": "第 02 集算例",
      "artSn.s2.r1Role": "修正 Q 系统岩体质量：块度 (RQD/Jn) × 节理摩阻 (Jr/Ja)，且取 Jw = 1、SRF = 1",
      "artSn.s2.r2Role": "岩石应力因子：完整岩石 UCS (σc) ÷ 沿暴露壁面最大诱发压应力 (σ1)",
      "artSn.s2.r3Role": "节理方位因子：暴露壁面与关键节理组的真实锐夹角 β",
      "artSn.s2.r4Role": "重力因子（重力冒落/片帮口径：C = 8 − 6 cos dip；滑移破坏另用独立曲线）",
      "artSn.s2.t1Note": "四个因子均为无量纲数。表中范围对应 Potvin（1988）教材标准重力冒落/片帮口径；具体矿山评估须单独核查滑移模式、应力松弛与大型独立结构面。",

      // Section 03: Worked Example
      "artSn.s3.kicker": "第 03 节 · 完整算例",
      "artSn.s3.title": "第 02 集分步算例：N′ = 15（配套 HR = 6.0 m）",
      "artSn.s3.workedHeader": "分步计算 — 第 02 集倾斜上盘算例（N′ = 15，HR = 6.0 m）",
      "artSn.s3.workedBadge": "N′ = 15 · HR = 6.0 m",
      "artSn.s3.step1Tag": "第 1 步 · Q′",
      "artSn.s3.step1Title": "计算修正岩体质量 Q′（取 Jw = 1，SRF = 1）",
      "artSn.s3.step2Tag": "第 2 步 · A",
      "artSn.s3.step2Title": "按强度应力比 σc / σ1 = 10 确定岩石应力因子 A",
      "artSn.s3.step3Tag": "第 3 步 · B",
      "artSn.s3.step3Title": "按平行壁面节理（β = 0°）读取节理方位因子 B",
      "artSn.s3.step4Tag": "第 4 步 · C",
      "artSn.s3.step4Title": "按 60° 倾斜上盘计算重力因子 C",
      "artSn.s3.step5Tag": "第 5 步 · N′",
      "artSn.s3.step5Title": "四因子连乘求得 N′，并与壁面水力半径 HR 配对",
      "artSn.s3.mQ": "修正 Q 值 (Q′)",
      "artSn.s3.mFactors": "A · B · C",
      "artSn.s3.mN": "稳定数 (N′)",
      "artSn.s3.mHr": "配套水力半径 HR",

      "artSn.s3.t2Header": "表 2 · 保持 Q′ = 10 与 HR = 6.0 m 不变，单因子变化对 N′ 的影响示意",
      "artSn.s3.t2Badge": "敏感性演示",
      "artSn.s3.colCase": "教学对比工况",
      "artSn.s3.c1Name": "第 02 集基准（60° 上盘，β = 0°，σc/σ1 = 10）",
      "artSn.s3.c2Name": "诱发应力升高（σc/σ1 = 6 → A = 0.55）",
      "artSn.s3.c3Name": "改为水平顶板而非 60° 侧壁（dip = 0° → C = 2.0）",
      "artSn.s3.c4Name": "浅角度斜交节理（β = 20° → B = 0.2）",
      "artSn.s3.c5Name": "节理垂直穿入壁面（β = 90° → B = 1.0）",
      "artSn.s3.t2Note": "仅作算术敏感性演示（第 2 行精确值为 8.25，表中四舍五入示为 8.3）。即便岩体质量 Q′ 保持不变，单一应力或几何因子变化也会使 N′ 大幅波动。",

      "artSn.s3.ctaKicker": "配套互动工具",
      "artSn.s3.ctaTitle": "在稳定数（N′）互动计算器中实时验证第 02 集完整算例",
      "artSn.s3.ctaDesc": "打开即默认加载第 02 集全部参数：Q′ = 10（RQD 90、Jn 9、Jr 2、Ja 2）、A = 1.0、B = 0.3、C = 5.0 → N′ = 15，配套 HR = 6.0 m。拖动任意滑块即可实时观察 A、B、C 曲线变化。",
      "artSn.s3.ctaBtn": "打开稳定数（N′）计算器 →",

      // Section 04: Conceptual Relationship with Potvin Stability Graph
      "artSn.s4.kicker": "第 04 节 · 稳定图概念示意",
      "artSn.s4.title": "N′ 与 HR 在 Potvin 稳定图上的示意关系（仅作概念说明）",
      "artSn.s4.figHeader": "图 02 · N′ 与 HR 在 Potvin 稳定图上的概念对应关系",
      "artSn.s4.figScale": "示意图 — 非按比例",
      "artSn.s4.figSvgTitle": "非等比例示意图：Potvin 稳定图概念框架，纵轴为对数刻度稳定数 N′、横轴为线性刻度水力半径 HR，标出第 02 集算例坐标 (HR = 6.0 m, N′ = 15) 仅作读图示意，不构成工程设计判定",
      "artSn.s4.svg2Title": "Potvin 稳定图概念示意 · 对数 N′ 与线性 HR（仅作原理示意）",
      "artSn.s4.svgStable": "概念稳定趋势区",
      "artSn.s4.svgTrans": "过渡带",
      "artSn.s4.svgCaved": "无支护垮落趋势区",
      "artSn.s4.svgCavedSub": "（经验示意分区 · 未计锚索支护）",
      "artSn.s4.svgPtSub": "仅作坐标定位示意",
      "artSn.s4.svgYAxis": "修正稳定数 N′（对数刻度）",
      "artSn.s4.svgXAxis": "水力半径 HR（米，线性刻度）",
      "artSn.s4.svgSideHead": "坐标轴读图方向",
      "artSn.s4.svgUpTitle": "↑ N′ 越高",
      "artSn.s4.svgUpDesc": "岩体完整性与综合",
      "artSn.s4.svgUpDesc2": "围岩条件相对更佳",
      "artSn.s4.svgRightTitle": "→ HR 越大",
      "artSn.s4.svgRightDesc": "暴露跨度越大、远离",
      "artSn.s4.svgRightDesc2": "周边完整岩柱支撑",
      "artSn.s4.svgNoticeHead": "不作设计判定",
      "artSn.s4.svgNotice1": "仅作经验趋势示意，",
      "artSn.s4.svgNotice2": "不构成合格/不合格判定",
      "artSn.s4.svgNotice3": "或安全进入许可。",
      "artSn.s4.svg2Footer": "示意图 — 非按比例 · 仅作概念示意，不构成工程设计判定",
      "artSn.s4.figCap": "图 2（非等比例原理示意）：Potvin（1988）稳定图的概念坐标关系，纵轴为对数刻度 N′，横轴为线性刻度水力半径 HR。虚线仅示意公开历史案例数据库的经验趋势分区；第 02 集算例点 (HR = 6.0 m, N′ = 15) 仅作坐标读图示例，不构成任何设计判定或支护结论。",
      "artSn.s4.insightTitle": "贯通前三集核心框架：HR → N′ → ELOS",

      // Section 05: Common Misconceptions
      "artSn.s5.kicker": "第 05 节 · 常见误解",
      "artSn.s5.title": "关于稳定数（N′）的五个常见误解",
      "artSn.s5.m1Title": "直接用完整 Q 值（含 Jw 和 SRF）代替 Q′ 代入稳定数公式",
      "artSn.s5.m2Title": "把整个三维采场算成一个笼统的 N′，而不是逐面单独计算",
      "artSn.s5.m3Title": "把经验稳定图中的落点当作确定性设计保证或人员安全进入许可",
      "artSn.s5.m4Title": "看到应力因子 A = 1.0，就误以为上盘不存在应力相关失稳风险",
      "artSn.s5.m5Title": "指望 N′ 自动涵盖大断层、爆破损伤、欠挖切脚或暴露时间效应",

      // Section 06: FAQ (4 Items)
      "artSn.s6.kicker": "第 06 节 · 常见问题",
      "artSn.s6.title": "常见问题解答（FAQ）",
      "artSn.s6.q1": "为什么稳定数 N′ 要用修正后的 Q′，而不是直接用完整的 Barton Q 值？",
      "artSn.s6.q2": "稳定数 N′ 的单位是什么？为什么 Potvin 稳定图纵轴采用对数坐标？",
      "artSn.s6.q3": "为什么节理方位因子 B 在 10°–30° 时比平行壁面的 0° 还要更低？",
      "artSn.s6.q4": "算出的 N′ 和在 Potvin 稳定图上的位置，能直接作为矿山采场设计判定依据吗？",

      // Section 07: Companion Episode 02, Related Glossary & References
      "artSn.s7.kicker": "第 07 节 · 配套视频与术语",
      "artSn.s7.title": "第 02 集配套视频、关联术语与参考文献",
      "artSn.ep.badge": "第 02 集",
      "artSn.ep.meta": "约 6 分钟 · 英文 · 经验稳定性",
      "artSn.ep.title": "稳定数 N′ — Stability Number (Q′ × A × B × C)",
      "artSn.ep.imgAlt": "第 02 集非等比例示意图：展示修正 Q′ 岩体质量、岩石应力因子 A、节理方位因子 B 与重力因子 C 组合构成修正稳定数 N′",
      "artSn.ep.ytSoon": "YouTube · 2027 年上线",
      "artSn.ep.liSoon": "LinkedIn · 2027 年上线",
      "artSn.ep.seriesBtn": "前往《矿业术语精讲》查看第 02 集 →",

      "artSn.guides.title": "《矿业术语精讲》系列配套技术长文",
      "artSn.guides.lead": "延伸阅读与修正稳定数（N′）上下游衔接的配套技术长文：",
      "artSn.guides.calcAll": "浏览全部 5 款互动工具 →",
      "artSn.guides.ep01En": "第 01 集 · 什么是水力半径（HR）与 ERF？",
      "artSn.guides.ep01Sub": "采场暴露面几何、跨度尺度与矿柱尺寸",
      "artSn.guides.ep03En": "第 03 集 · 什么是 ELOS 与采场贫化？",
      "artSn.guides.ep03Sub": "壁面超挖厚度、双贫化分母口径与品位稀释",
      "artSn.guides.ep04En": "第 04 集 · 矿产资源量与矿石储量有什么区别？",
      "artSn.guides.ep04Sub": "JORC 分类阶梯与岩土采矿转换因素",
      "artSn.guides.ep05En": "第 05 集 · 什么是 Q 系统与 RMR？",
      "artSn.guides.ep05Sub": "深入拆解 Q、修正 Q′、Bieniawski RMR₈₉ 与算例",

      "artSn.gloss.title": "相关双语术语词条",
      "artSn.gloss.lead": "点击下方词条，直接跳转至 500 词双语术语表对应条目：",
      "artSn.gloss.allBtn": "浏览完整 500 条双语术语表 →",

      "artSn.refs.kicker": "公开教材与经典文献",
      "artSn.refs.title": "延伸阅读与参考文献",
      "artSn.refs.disclaimer": "免责声明：本文为独立教育科普文章，仅整理公开岩石力学教材与学术文献中的通用概念；所有图形均为非等比例原理示意，不包含任何公司、矿山或内部设计参数，不得替代具备资质的现场岩土工程设计或安全作业许可。"
    }
  };

  /**
   * Trusted static HTML strings for prose paragraphs and FAQ answers that include
   * semantic inline emphasis, subscripts, and internal links to the glossary/calculators.
   */
  var ARTICLE_HTML = {
    en: {
      "artSn.s1.p1":
        "In underground open-stope mining, the <strong><a href=\"../../mining-terms.html#term-n-prime\">Modified Stability Number (N′)</a></strong> is a dimensionless empirical index representing the inherent ability of a single exposed <a href=\"../../mining-terms.html#term-stope\">stope</a> rock surface to stand up under a given combination of rock mass quality, mining-induced stress, joint orientation, and gravity.",
      "artSn.s1.p2":
        "The Stability Graph method was originally proposed by <strong>Mathews et al. (1981)</strong> using Stability Number <code>N</code>, and subsequently recalibrated on a much larger Canadian open-stope case database by <strong>Potvin (1988)</strong> as the <em>Modified Stability Number</em> <strong>N′</strong> (later extended with cable-bolt guidelines by <strong>Nickson, 1992</strong>, and documented in <strong>Hutchinson &amp; Diederichs, 1996</strong>). Like <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR)</a>, <code>N′</code> is always calculated <strong>one exposed planar face at a time</strong> — separately for the <a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a>, <a href=\"../../mining-terms.html#term-footwall\">footwall</a>, back/crown, and endwalls.",
      "artSn.s1.p3":
        "Think of open-stope empirical evaluation as balancing two halves: <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR)</a> quantifies the <strong>geometric demand</strong> of the exposed wall span, while <strong>Stability Number (N′)</strong> quantifies the <strong>geomechanical capacity</strong> of the rock surface forming that wall. Together they define a single coordinate pair <code>(HR, N′)</code> for conceptual comparison on the empirical Stability Graph — and downstream post-mining wall performance is commonly reconciled using <a href=\"../what-is-elos/\">ELOS</a>.",

      "artSn.s2.intro":
        "Because <code>N′</code> is a <strong>multiplicative product</strong> of four factors, every single factor acts as a lever on the final index. A high rock quality rating cannot compensate on its own if an adverse stress regime, shallow-angle joint set, or flat overhanging back pulls one of the adjustment factors sharply downward.",
      "artSn.s2.qBody":
        "<strong>Q′</strong> derives directly from the Barton, Lien &amp; Lunde (1974) <a href=\"../../mining-terms.html#term-q-system\">Q-System</a>, which originally contains six parameters: <code>Q = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>) × (J<sub>w</sub> / SRF)</code>. In the Stability Graph method, both the joint water parameter (<code>J<sub>w</sub></code>) and the Stress Reduction Factor (<code>SRF</code>) are set equal to <strong>1.0</strong>, leaving <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code>. Here <code>RQD / J<sub>n</sub></code> reflects relative rock block size from <a href=\"../../mining-terms.html#term-rqd\">Rock Quality Designation (RQD)</a> (with the Q-system convention evaluating values below 10 as 10) and joint set number (<code>J<sub>n</sub></code>), while <code>J<sub>r</sub> / J<sub>a</sub></code> captures inter-block shear friction from joint roughness (<code>J<sub>r</sub></code>) and alteration/<a href=\"../../mining-terms.html#term-joint-infill\">infill</a> (<code>J<sub>a</sub></code>). Setting <code>SRF = 1</code> avoids double-counting stress, since mining-induced stress is evaluated separately through Factor <code>A</code>. You can explore Q and Q′ inputs interactively in the <a href=\"../../calculators/q-rmr/\">Q / Q′ &amp; RMR Calculator</a>.",
      "artSn.s2.aBody":
        "<strong>Factor A</strong> accounts for compressive stress acting parallel to the exposed stope surface by comparing intact rock <a href=\"../../mining-terms.html#term-ucs\">Uniaxial Compressive Strength (UCS, σ<sub>c</sub>)</a> against the maximum mining-induced compressive stress (<code>σ<sub>1</sub></code>) along the face. In Potvin’s (1988) standard piecewise relationship: when <code>σ<sub>c</sub> / σ<sub>1</sub> ≥ 10</code>, intact rock strength far exceeds induced stress so <code>A = 1.0</code> (no stress penalty); between <code>2</code> and <code>10</code>, Factor <code>A</code> decreases linearly as <code>A = 0.1125(σ<sub>c</sub> / σ<sub>1</sub>) − 0.125</code>; and at <code>σ<sub>c</sub> / σ<sub>1</sub> ≤ 2</code>, <code>A</code> hits its lower bound of <code>0.1</code> (indicating severe compressive crushing or spalling outside normal empirical calibration). Note that Factor <code>A</code> evaluates compressive overstressing rather than <a href=\"../../mining-terms.html#term-stress-shadow\">stress relaxation</a> (loss of clamping confinement), which must be checked separately in hangingwalls.",
      "artSn.s2.bBody":
        "<strong>Factor B</strong> penalizes unfavourable orientations between the exposed stope surface and the critical <a href=\"../../mining-terms.html#term-joint\">joint</a> set, expressed via the true acute angle <code>β</code> (<code>0°</code> to <code>90°</code>) between the joint plane and the wall. In Potvin’s (1988) chart: joints running strictly parallel to the wall (<code>β = 0°</code>) promote thin <a href=\"../../mining-terms.html#term-slabbing\">slabbing</a> and delamination (<code>B ≈ 0.30</code>); shallow acute intersections around <code>10°–30°</code> (worst near <code>20°</code>) are most unfavourable (<code>B = 0.20</code>) because joints slice obliquely behind the face to form detachable slabs and wedges; steeper intersections rise toward <code>B ≈ 0.80</code> at <code>60°</code>; and joints intersecting perpendicularly (<code>β = 90°</code>) bridge across the wall and receive the full <code>B = 1.00</code>. In full 3D Potvin (1988) usage, the strike difference between the joint set and the stope surface also influences the reading.",
      "artSn.s2.cBody":
        "<strong>Factor C</strong> reflects how gravity acts on the orientation of the exposed excavation face. Under Potvin’s (1988) <strong>gravity fall and slabbing</strong> mode, Factor <code>C</code> is given by <code>C = 8 − 6 cos(dip)</code>, where <code>dip</code> is the <a href=\"../../mining-terms.html#term-dip\">dip angle</a> of the exposed surface measured from horizontal (<code>0°</code> to <code>90°</code>). A horizontal stope back or roof (<code>dip = 0°</code>) faces direct overhead gravity pull and receives the lowest rating (<code>C = 2.0</code>); an inclined <code>60°</code> hangingwall yields <code>C = 5.0</code>; and a vertical wall (<code>dip = 90°</code>) receives the maximum rating (<code>C = 8.0</code>). In published textbooks (Potvin, 1988; Hutchinson &amp; Diederichs, 1996), a separate <strong>sliding failure</strong> curve is also defined when steep joints dip directly into the excavation at angles exceeding joint friction.",

      "artSn.s3.p1":
        "Let us walk through the exact <strong>Episode 2 worked example</strong> for an inclined open-stope <a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a> dipping at <strong>60°</strong>, paired with the Episode 1 rectangular wall geometry of <strong>30 m × 20 m</strong> (<a href=\"../what-is-hydraulic-radius/\">HR = 6.0 m</a>). Suppose core logging and basic stress/structural inputs give <code>RQD = 90%</code>, <code>J<sub>n</sub> = 9</code>, <code>J<sub>r</sub> = 2</code>, <code>J<sub>a</sub> = 2</code>, strength-to-stress ratio <code>σ<sub>c</sub> / σ<sub>1</sub> = 10</code>, and a critical joint set running parallel to the exposed wall (<code>β = 0°</code>).",
      "artSn.s3.step1Eq": "Q′ = (90 ÷ 9) × (2 ÷ 2) = 10 × 1.0 = <span class=\"eq-result\">10</span>",
      "artSn.s3.step2Eq": "σ<sub>c</sub> / σ<sub>1</sub> = 10 (≥ 10 threshold) → A = <span class=\"eq-result\">1.0</span>",
      "artSn.s3.step3Eq": "β = 0° (slabbing-prone parallel joint set) → B = <span class=\"eq-result\">0.3</span>",
      "artSn.s3.step4Eq": "C = 8 − 6 cos(60°) = 8 − 6(0.5) = <span class=\"eq-result\">5.0</span>",
      "artSn.s3.step5Eq": "N′ = 10 × 1.0 × 0.3 × 5.0 = <span class=\"eq-result\">15</span>  ·  Paired with HR = 600 ÷ 100 = <span class=\"eq-result\">6.0 m</span>",
      "artSn.s3.workedNote":
        "Notice the multiplicative lever: even though intact rock quality is good (<code>Q′ = 10</code>) and compressive stress is low (<code>A = 1.0</code>), wall-parallel joints (<code>B = 0.3</code>) reduce <code>N′</code> by 70% compared with perpendicular joints (<code>B = 1.0 → N′ = 50</code>). Test each factor live in the <a href=\"../../calculators/stability-number/\">Stability Number (N′) Calculator</a>.",

      "artSn.s4.p1":
        "On its own, a single <code>N′</code> number cannot describe how an exposed stope surface behaves — just as <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR)</a> alone cannot tell you whether a wall is strong or weak. In the <strong>Mathews (1981) / Potvin (1988) / Nickson (1992) Stability Graph</strong>, each exposed stope surface is mapped as one coordinate pair <code>(HR, N′)</code>: <strong>HR</strong> along the linear horizontal axis (excavation span demand) and <strong>N′</strong> along the logarithmic vertical axis (rock mass competency).",
      "artSn.s4.p2":
        "Conceptually, published case histories cluster along broad empirical trend bands: moving <strong>upward</strong> (higher <code>N′</code>) or <strong>leftward</strong> (smaller <code>HR</code>) shifts toward historically more stable open-stope wall performance, whereas moving <strong>downward</strong> (lower <code>N′</code>) or <strong>rightward</strong> (larger <code>HR</code>) transitions toward increased sloughage and unsupported caving — where published literature (such as Nickson, 1992) also examines <a href=\"../../mining-terms.html#term-cable-bolt\">cable-bolt</a> support bands. In Figure 2 below, our Episode 2 pair <code>(HR = 6.0 m, N′ = 15)</code> is plotted <strong>strictly as a coordinate illustration</strong> to demonstrate how the two axes meet; <strong>this guide makes no design verdict, stability guarantee, or support prescription</strong> for that point or any mine opening.",
      "artSn.s4.insightBody":
        "Across Episodes 01 to 03 of <strong>Mining Terms Masterclass</strong>, three open-stope concepts fit together as one continuous loop: <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR)</a> characterizes wall span geometry, <strong>Modified Stability Number (N′)</strong> characterizes rock mass, stress, joint, and gravity conditions, and <a href=\"../what-is-elos/\">ELOS</a> quantifies post-mining wall overbreak independent of orebody width. All three companion calculators — <a href=\"../../calculators/hr-erf/\">HR / ERF</a>, <a href=\"../../calculators/stability-number/\">Stability Number (N′)</a>, and <a href=\"../../calculators/elos-dilution/\">ELOS &amp; Dilution</a> — share consistent textbook examples.",

      "artSn.s5.m1Body":
        "Full <a href=\"../../mining-terms.html#term-q-system\">Q</a> includes the Stress Reduction Factor (<code>SRF</code>) and joint water factor (<code>J<sub>w</sub></code>). Substituting full <code>Q</code> directly into <code>N′ = Q′ × A × B × C</code> double-counts stress (once in <code>SRF</code> and again in Factor <code>A</code>). Always compute <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code> with <code>J<sub>w</sub> = 1</code> and <code>SRF = 1</code>.",
      "artSn.s5.m2Body":
        "An open <a href=\"../../mining-terms.html#term-stope\">stope</a> consists of distinct planar surfaces — <a href=\"../../mining-terms.html#term-hangingwall\">hangingwall</a>, <a href=\"../../mining-terms.html#term-footwall\">footwall</a>, back/crown, and endwalls — each with a different surface dip (<code>C</code>), different wall-to-joint angle (<code>B</code>), and different tangential induced stress (<code>A</code>). A flat stope back (<code>C = 2</code>) and an inclined hangingwall (<code>C = 5</code>) in identical rock yield completely different <code>N′</code> values.",
      "artSn.s5.m3Body":
        "The Potvin (1988) and Nickson (1992) charts were compiled from <strong>non-entry</strong> open stopes where personnel never enter the mined void. Empirical zones describe historical performance tendencies rather than deterministic pass/fail guarantees — and plotting in any region on the chart never implies an opening is safe to walk or work beneath.",
      "artSn.s5.m4Body":
        "When an exposed hangingwall sits inside a <a href=\"../../mining-terms.html#term-stress-shadow\">stress shadow</a> and loses compressive clamping stress, induced compressive stress <code>σ<sub>1</sub></code> drops toward zero or tension, keeping <code>σ<sub>c</sub> / σ<sub>1</sub></code> high so the standard Factor <code>A</code> remains <code>1.0</code>. Yet rock mechanics literature (e.g., Hutchinson &amp; Diederichs, 1996) highlights that loss of clamping confinement can allow jointed blocks to unravel more easily — a mechanism not penalized by the basic Factor <code>A</code> curve.",
      "artSn.s5.m5Body":
        "<code>N′</code> is an average <a href=\"../../mining-terms.html#term-rock-mass\">rock mass</a> index. Major discrete structures such as persistent <a href=\"../../mining-terms.html#term-fault\">faults</a> or shears, excessive perimeter blast damage, undercut hangingwall toes, high groundwater pressure, and prolonged <a href=\"../../mining-terms.html#term-stand-up-time\">stand-up time</a> sit outside the four multipliers and must be assessed separately through site-specific engineering.",

      "artSn.s6.a1":
        "The Modified Tunneling Quality Index <code>Q′</code> sets both <code>J<sub>w</sub></code> (water) and <code>SRF</code> (stress reduction factor) equal to <strong>1.0</strong> so that mining-induced stress around an open stope wall is accounted for explicitly through <strong>Factor A</strong> (<code>σ<sub>c</sub> / σ<sub>1</sub></code>) instead of being double-counted inside <code>SRF</code>.",
      "artSn.s6.a2":
        "Stability Number <code>N′</code> is <strong>dimensionless</strong> because <code>Q′</code>, <code>A</code>, <code>B</code>, and <code>C</code> are all dimensionless factors. Across hard-rock stopes, <code>N′</code> can range across several orders of magnitude — from less than <code>0.1</code> in heavily fractured, high-stress ground to over <code>100</code> in massive, favourable ground — so the Potvin Stability Graph uses a logarithmic vertical scale to display the full range clearly.",
      "artSn.s6.a3":
        "In Potvin (1988), joints strictly parallel to the exposed stope wall (<code>0°</code>) allow delamination and <a href=\"../../mining-terms.html#term-slabbing\">slabbing</a> (<code>B ≈ 0.30</code>). Shallow acute angles around <code>10°–30°</code> (particularly near <code>20°</code>) are rated even lower (<code>B = 0.20</code>) because joints intersect the wall obliquely, shearing rock bridges and allowing wedges or slabs to detach more readily. Perpendicular joints (<code>90°</code>) are most favourable (<code>B = 1.00</code>).",
      "artSn.s6.a4":
        "No. The Mathews/Potvin/Nickson Stability Graph is an empirical framework compiled from historical non-entry open stope case records, not a deterministic pass/fail design tool or a personnel safety clearance. Actual stope dimensions and <a href=\"../../mining-terms.html#term-ground-support\">ground support</a> require site-specific geological mapping, stress analysis, blasting control, and local reconciliation by a qualified geotechnical engineer.",

      "artSn.ep.summary":
        "Companion episode in the <strong>Mining Terms Masterclass</strong> series — visually unpacking how Modified Q′, stress factor A, joint orientation factor B, and gravity factor C combine into Stability Number N′ (10 × 1.0 × 0.3 × 5.0 = 15) alongside HR = 6.0 m."
    },

    "zh-Hans": {
      "artSn.s1.p1":
        "在地下空场采矿中，<strong><a href=\"../../mining-terms.html#term-n-prime\">修正稳定数（Modified Stability Number, N′）</a></strong>是一个无量纲经验指标，用来综合刻画单个<a href=\"../../mining-terms.html#term-stope\">采场</a>暴露壁面在岩体质量、采矿诱发应力、节理产状与重力共同作用下的自稳能力。",
      "artSn.s1.p2":
        "稳定图方法最初由 <strong>Mathews 等（1981）</strong>提出（记为稳定数 <code>N</code>），随后由 <strong>Potvin（1988）</strong>基于更大规模的加拿大空场采场实测案例数据库重新标定，演进为今天通用的<em>修正稳定数</em> <strong>N′</strong>（此后 <strong>Nickson, 1992</strong> 补充了锚索支护经验分区，<strong>Hutchinson &amp; Diederichs, 1996</strong> 对方法进行了系统教材整理）。与<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）</a>相同，<code>N′</code> 必须<strong>逐面单独计算</strong>——<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>、<a href=\"../../mining-terms.html#term-footwall\">下盘</a>、顶板与端壁各自拥有独立的 <code>N′</code>。",
      "artSn.s1.p3":
        "可以把空场采场的经验稳定性评价理解为天平两端：<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）</a>量化暴露壁面的<strong>几何跨度需求</strong>，而<strong>稳定数（N′）</strong>量化构成这面墙的岩体所具备的<strong>岩土承载与自稳能力</strong>。两者组成一对坐标 <code>(HR, N′)</code> 用于在经验稳定图上作概念对照，而采后实际壁面剥落表现则常通过<a href=\"../what-is-elos/\">ELOS（等效线性超挖剥落）</a>进行对账复盘。",

      "artSn.s2.intro":
        "由于 <code>N′</code> 是四个因子的<strong>连乘积</strong>，其中任意一个因子都是决定最终数值的杠杆。即便岩体完整度很高，只要高应力、浅角节理或水平顶板重力条件不利，其中一个折减因子就会将整面墙的 <code>N′</code> 大幅拉低。",
      "artSn.s2.qBody":
        "<strong>修正 Q 值（Q′）</strong>源自 Barton、Lien 与 Lunde（1974）提出的 <a href=\"../../mining-terms.html#term-q-system\">Q 系统</a>，其完整公式包含六项参数：<code>Q = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>) × (J<sub>w</sub> / SRF)</code>。在稳定图体系中，节理水折减项（<code>J<sub>w</sub></code>）和应力折减系数（<code>SRF</code>）均设为 <strong>1.0</strong>，得到 <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code>。其中 <code>RQD / J<sub>n</sub></code> 由<a href=\"../../mining-terms.html#term-rqd\">岩石质量指标（RQD）</a>（按 Q 系统惯例，RQD &lt; 10 时以 10 计）和节理组数（<code>J<sub>n</sub></code>）反映岩体相对块度，<code>J<sub>r</sub> / J<sub>a</sub></code> 由节理粗糙度（<code>J<sub>r</sub></code>）与蚀变/<a href=\"../../mining-terms.html#term-joint-infill\">充填物</a>（<code>J<sub>a</sub></code>）反映结构面抗剪摩阻。将 <code>SRF</code> 置为 1 是为了避免重复计入地应力——采矿诱发应力已交由应力因子 <code>A</code> 专门评价。你可以在 <a href=\"../../calculators/q-rmr/\">Q / Q′ 与 RMR 计算器</a> 中互动体验各输入项。",
      "artSn.s2.aBody":
        "<strong>岩石应力因子（A）</strong>衡量平行于暴露壁面的采矿诱发压应力影响，核心比值为完整岩石<a href=\"../../mining-terms.html#term-ucs\">单轴抗压强度（UCS, σ<sub>c</sub>）</a>除以沿壁面最大诱发压应力（<code>σ<sub>1</sub></code>）。按 Potvin（1988）标准分段关系：当 <code>σ<sub>c</sub> / σ<sub>1</sub> ≥ 10</code> 时，岩块强度远高于诱发压应力，取 <code>A = 1.0</code>（无压应力折减）；当比值介于 <code>2</code> 与 <code>10</code> 之间时线性折减：<code>A = 0.1125(σ<sub>c</sub> / σ<sub>1</sub>) − 0.125</code>；当 <code>σ<sub>c</sub> / σ<sub>1</sub> ≤ 2</code> 时，<code>A</code> 降至下限 <code>0.1</code>（对应高应力压碎或剧烈片帮，已超出常规经验标定范围）。需要注意，经典因子 <code>A</code> 主要针对压应力破坏，并不自动惩罚上盘进入<a href=\"../../mining-terms.html#term-stress-shadow\">应力阴影区</a>后的应力松弛（失夹持），后者须单独核查。",
      "artSn.s2.bBody":
        "<strong>节理方位因子（B）</strong>反映暴露采场壁面与关键<a href=\"../../mining-terms.html#term-joint\">节理</a>组之间的空间产状关系，核心指标是节理面与壁面之间的真实锐夹角 <code>β</code>（<code>0°</code> 至 <code>90°</code>）。按 Potvin（1988）曲线：节理严格平行于壁面（<code>β = 0°</code>）时容易沿面层裂<a href=\"../../mining-terms.html#term-slabbing\">板裂片帮</a>（<code>B ≈ 0.30</code>）；夹角处于 <code>10°–30°</code> 的浅斜交区间（尤以 <code>20°</code> 附近最不利）时取值最低（<code>B = 0.20</code>），因为节理以浅角度切入壁面后方，极易剪断岩桥形成脱落薄板或楔体；随着夹角增大，<code>60°</code> 时升至约 <code>0.80</code>；当节理垂直穿入壁面（<code>β = 90°</code>）时最有利（<code>B = 1.00</code>）。在完整的三维 Potvin（1988）图表中，节理走向与壁面走向的夹角差也会对读数产生修正。",
      "artSn.s2.cBody":
        "<strong>重力因子（C）</strong>刻画重力对不同倾角暴露面的作用方式。在 Potvin（1988）的<strong>重力冒落与片帮</strong>（gravity fall / slabbing）口径下，公式为 <code>C = 8 − 6 cos(dip)</code>，其中 <code>dip</code> 为暴露壁面相对水平面的<a href=\"../../mining-terms.html#term-dip\">倾角</a>（<code>0°</code>–<code>90°</code>）。水平顶板（<code>dip = 0°</code>）直面垂直向下的重力拉拔，条件最严苛（<code>C = 2.0</code>）；倾角 <code>60°</code> 的倾斜上盘对应 <code>C = 5.0</code>；直立侧壁（<code>dip = 90°</code>）受纯重力冒落影响最小（<code>C = 8.0</code>）。此外，公开教材（Potvin, 1988；Hutchinson &amp; Diederichs, 1996）还对沿陡倾结构面向采空区滑移失稳的情况定义了独立的<strong>滑移破坏</strong> <code>C</code> 因子曲线。",

      "artSn.s3.p1":
        "下面完整演算<strong>第 02 集教学算例</strong>：考察一面倾角为 <strong>60°</strong> 的空场<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>暴露壁面，其壁面尺寸沿用第 01 集的 <strong>30 m × 20 m</strong> 矩形算例（<a href=\"../what-is-hydraulic-radius/\">HR = 6.0 m</a>）。设编录与基础参数为 <code>RQD = 90%</code>、<code>J<sub>n</sub> = 9</code>、<code>J<sub>r</sub> = 2</code>、<code>J<sub>a</sub> = 2</code>，强度应力比 <code>σ<sub>c</sub> / σ<sub>1</sub> = 10</code>，且主控节理组平行于暴露壁面（<code>β = 0°</code>）。",
      "artSn.s3.step1Eq": "Q′ = (90 ÷ 9) × (2 ÷ 2) = 10 × 1.0 = <span class=\"eq-result\">10</span>",
      "artSn.s3.step2Eq": "σ<sub>c</sub> / σ<sub>1</sub> = 10（达到 ≥ 10 平台）→ A = <span class=\"eq-result\">1.0</span>",
      "artSn.s3.step3Eq": "β = 0°（易片帮的平行壁面节理）→ B = <span class=\"eq-result\">0.3</span>",
      "artSn.s3.step4Eq": "C = 8 − 6 cos(60°) = 8 − 6 × 0.5 = <span class=\"eq-result\">5.0</span>",
      "artSn.s3.step5Eq": "N′ = 10 × 1.0 × 0.3 × 5.0 = <span class=\"eq-result\">15</span>  ·  配套水力半径 HR = 600 ÷ 100 = <span class=\"eq-result\">6.0 m</span>",
      "artSn.s3.workedNote":
        "留意连乘放大效应：尽管岩体质量良好（<code>Q′ = 10</code>）且压应力比宽松（<code>A = 1.0</code>），仅因为主控节理平行于壁面（<code>B = 0.3</code>），最终 <code>N′</code> 相比节理垂直穿入的情形（<code>B = 1.0 → N′ = 50</code>）直接折减了 70%。你可以前往 <a href=\"../../calculators/stability-number/\">稳定数（N′）互动计算器</a> 实时拖动参数验证。",

      "artSn.s4.p1":
        "单看一个孤立的 <code>N′</code> 数值并不能说明采场壁面的表现——正如单看<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）</a>也无法知道围岩好坏一样。在 <strong>Mathews（1981）/ Potvin（1988）/ Nickson（1992）稳定图</strong>框架中，每一面暴露壁面都映射为一对二维坐标 <code>(HR, N′)</code>：横轴为线性刻度的 <strong>HR</strong>（反映暴露跨度几何需求），纵轴为对数刻度的 <strong>N′</strong>（反映岩体与围岩受力综合能力）。",
      "artSn.s4.p2":
        "从概念趋势来看，公开文献的历史案例呈现出清晰的经验分布规律：坐标点越向<strong>上方</strong>（<code>N′</code> 越大）或向<strong>左侧</strong>（<code>HR</code> 越小）移动，在历史统计中对应相对更稳定的壁面表现；越向<strong>下方</strong>（<code>N′</code> 越小）或向<strong>右侧</strong>（<code>HR</code> 越大）移动，则逐步跨过过渡带进入更易片帮或无支护垮落的经验趋势区（Nickson, 1992 等文献还在此基础上探讨了<a href=\"../../mining-terms.html#term-cable-bolt\">锚索</a>支护经验区间）。下图 2 将第 02 集算例点 <code>(HR = 6.0 m, N′ = 15)</code> 标绘在图中，<strong>仅用于演示两根坐标轴如何对应落点；本文不对该点或任何采场开挖给出设计判定、稳定性保证或支护建议</strong>。",
      "artSn.s4.insightBody":
        "贯穿<strong>《矿业术语精讲》</strong>第 01 至 03 集，三个核心空场指标构成完整闭环：<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）</a>刻画暴露面几何尺度，<strong>修正稳定数（N′）</strong>刻画岩体、应力、节理与重力综合能力，而<a href=\"../what-is-elos/\">ELOS</a>则在采后剥离矿体宽度影响，独立量化壁面实际超挖表现。站内三款配套计算器——<a href=\"../../calculators/hr-erf/\">HR / ERF</a>、<a href=\"../../calculators/stability-number/\">稳定数（N′）</a>与<a href=\"../../calculators/elos-dilution/\">ELOS 与贫化率</a>——均采用互相衔接的公开教材算例。",

      "artSn.s5.m1Body":
        "完整的 <a href=\"../../mining-terms.html#term-q-system\">Q 值</a>包含应力折减项（<code>SRF</code>）与地下水项（<code>J<sub>w</sub></code>）。若把完整 <code>Q</code> 直接代入 <code>N′ = Q′ × A × B × C</code>，地应力会被同时计入 <code>SRF</code> 与因子 <code>A</code>，导致重复折减。务必使用 <code>J<sub>w</sub> = 1</code>、<code>SRF = 1</code> 算得的 <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code>。",
      "artSn.s5.m2Body":
        "一个空场<a href=\"../../mining-terms.html#term-stope\">采场</a>由多个独立暴露平面组成——<a href=\"../../mining-terms.html#term-hangingwall\">上盘</a>、<a href=\"../../mining-terms.html#term-footwall\">下盘</a>、顶板与端壁——各自的倾角（<code>C</code>）、壁面与节理夹角（<code>B</code>）以及沿面诱发应力（<code>A</code>）均不相同。即便处于同一岩体中，水平顶板（<code>C = 2</code>）与 60° 上盘（<code>C = 5</code>）算出的 <code>N′</code> 也相差甚远。",
      "artSn.s5.m3Body":
        "Potvin（1988）与 Nickson（1992）稳定图源自<strong>无人进入（non-entry）</strong>空场采场的历史案例统计。经验分区反映的是统计倾向，既不是确定性的设计合格/不合格判据，更绝不代表人员可以安全走到开挖面下方或进入作业。",
      "artSn.s5.m4Body":
        "当倾斜上盘处于<a href=\"../../mining-terms.html#term-stress-shadow\">应力阴影区</a>、平行壁面的压应力 <code>σ<sub>1</sub></code> 趋近于零甚至转为拉应力时，<code>σ<sub>c</sub> / σ<sub>1</sub></code> 依然很大，标准因子 <code>A</code> 保持在 <code>1.0</code>。但公开岩土文献（如 Hutchinson &amp; Diederichs, 1996）指出，失去压应力夹持的节理岩体反而更容易松动坍落——这一机理不会自动反映在经典 <code>A</code> 因子折减中。",
      "artSn.s5.m5Body":
        "<code>N′</code> 是面向均质化<a href=\"../../mining-terms.html#term-rock-mass\">岩体</a>的经验平均指标。大型连续<a href=\"../../mining-terms.html#term-fault\">断层</a>或剪切带、爆破超挖损伤、壁面底脚欠切、高地下水压以及较长的<a href=\"../../mining-terms.html#term-stand-up-time\">自稳暴露时间</a>均不在四个乘子之内，必须通过具备资质的现场岩土工程分析单独评估。",

      "artSn.s6.a1":
        "修正岩体质量指标 <code>Q′</code> 将地下水项 <code>J<sub>w</sub></code> 与应力折减系数 <code>SRF</code> 统一设为 <strong>1.0</strong>，目的是把空场壁面周围的采矿诱发应力单独交由<strong>应力因子 A</strong>（<code>σ<sub>c</sub> / σ<sub>1</sub></code>）来评价，避免同一应力效应在 <code>SRF</code> 与 <code>A</code> 中被重复折减。",
      "artSn.s6.a2":
        "稳定数 <code>N′</code> 是<strong>无量纲数</strong>，因为 <code>Q′</code>、<code>A</code>、<code>B</code>、<code>C</code> 四个乘子均无量纲。在硬岩矿山中，<code>N′</code> 的数值可跨越多个数量级——从破碎高应力岩体的不足 <code>0.1</code> 到完整有利岩体的 <code>100</code> 以上——因此 Potvin 稳定图纵轴采用对数坐标，以便清晰呈现整个跨度。",
      "artSn.s6.a3":
        "按 Potvin（1988）标定：节理与壁面严格平行（<code>0°</code>）时主要产生层状<a href=\"../../mining-terms.html#term-slabbing\">片帮剥落</a>（<code>B ≈ 0.30</code>）；而夹角在 <code>10°–30°</code>（尤以 <code>20°</code> 左右最不利）时，节理以浅角度斜切进壁面后方，极易剪断岩桥导致楔体或岩板整体脱离，因此给到最低折减 <code>B = 0.20</code>；垂直穿入壁面（<code>90°</code>）时互锁最稳固，取 <code>B = 1.00</code>。",
      "artSn.s6.a4":
        "不能。Mathews / Potvin / Nickson 稳定图是基于历史无人进入空场案例建立的经验沟通与初筛框架，并非确定性的“合格/不合格”设计审定工具，更不是安全进入许可。任何实际采场尺寸与<a href=\"../../mining-terms.html#term-ground-support\">围岩支护</a>方案都必须由具备资质的岩土工程师结合现场编录、地应力分析、爆破控制与采后实测复盘确定。",

      "artSn.ep.summary":
        "配套<strong>《矿业术语精讲》</strong>第 02 集英文视频讲解——直观拆解修正 Q′、岩石应力因子 A、节理方位因子 B 与重力因子 C 如何连乘构成稳定数 N′（10 × 1.0 × 0.3 × 5.0 = 15），并与 HR = 6.0 m 衔接。"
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

  function getEpisode02Config() {
    var cfg = window.SITE_CONFIG || {};
    var embeds = cfg.embeds || {};
    var links = cfg.links || {};
    var ep02Obj = null;

    if (Array.isArray(cfg.episodes)) {
      for (var i = 0; i < cfg.episodes.length; i++) {
        if (cfg.episodes[i] && cfg.episodes[i].key === "ep02") {
          ep02Obj = cfg.episodes[i];
          break;
        }
      }
    }

    var embedVal = (typeof embeds.ep02 === "string" ? embeds.ep02.trim() : "") ||
      (ep02Obj && typeof ep02Obj.embed === "string" ? ep02Obj.embed.trim() : "");
    var ytVal = (typeof links.ep02Youtube === "string" ? links.ep02Youtube.trim() : "") ||
      (ep02Obj && typeof ep02Obj.youtubeUrl === "string" ? ep02Obj.youtubeUrl.trim() : "");
    var liVal = (typeof links.ep02Linkedin === "string" ? links.ep02Linkedin.trim() : "") ||
      (ep02Obj && typeof ep02Obj.linkedinUrl === "string" ? ep02Obj.linkedinUrl.trim() : "");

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

    // Sync Episode 02 dynamic launch status badge from SITE_CONFIG
    var statusEl = document.querySelector("[data-ep02-status]");
    if (statusEl) {
      var ep02 = getEpisode02Config();
      statusEl.classList.toggle("is-live", ep02.isLive);
      if (ep02.isLive) {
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
