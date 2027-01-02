/**
 * Bilingual content dictionary and companion status hydration for:
 *   articles/resource-vs-reserve/index.html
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
      "meta.title.articleRvr": "What is the Difference Between Mineral Resources and Ore Reserves? JORC Guide | Zhi (Alex) Yang",
      "meta.desc.articleRvr": "Learn the difference between Mineral Resources and Ore Reserves under the JORC Code: Inferred, Indicated & Measured vs. Probable & Proved, Modifying Factors, why reserves are usually smaller, a fictional 10.0 Mt → 6.0 Mt worked example, common misconceptions, and FAQ.",

      // Breadcrumb & Hero
      "artRvr.bc.aria": "Breadcrumb",
      "artRvr.bc.home": "Home",
      "artRvr.bc.series": "Mining Terms Masterclass",
      "artRvr.bc.current": "Mineral Resources vs. Ore Reserves",

      "artRvr.hero.kicker": "Technical Guide · Companion to Episode 04",
      "artRvr.hero.title": "What is the Difference Between Mineral Resources and Ore Reserves?",
      "artRvr.hero.lead": "A textbook-grounded guide to Mineral Resources and Ore Reserves under the public JORC Code framework — unpacking Inferred, Indicated, and Measured Resources vs. Probable and Proved Reserves, how Modifying Factors filter geology into mineable plans, why Reserves are usually smaller, a fictional 10.0 Mt → 6.0 Mt worked illustration, five misconceptions, and FAQs.",

      "artRvr.meta.authorLabel": "Author",
      "artRvr.meta.authorVal": "Zhi (Alex) Yang · Senior Geotechnical Engineer",
      "artRvr.meta.updatedLabel": "Published",
      "artRvr.meta.updatedVal": "December 2026",
      "artRvr.meta.readLabel": "Reading Time",
      "artRvr.meta.readVal": "~10 min read",
      "artRvr.meta.companion": "EP 04 · Resources vs. Reserves",

      "artRvr.disclaimer": "Independent educational guide based strictly on the public JORC Code (2012) framework and mining textbooks. All schematics are not to scale and all worked tonnages and grades are fictional teaching numbers — not a Competent Person statement, public report, or investment/engineering advice.",

      // TOC & Sidebar
      "artRvr.toc.header": "On This Page",
      "artRvr.toc.mobileLabel": "Jump to section",
      "artRvr.toc.01": "Resource vs. Reserve Defined",
      "artRvr.toc.02": "JORC Classification & Conversion",
      "artRvr.toc.03": "Modifying Factors & Why Reserves Shrink",
      "artRvr.toc.04": "Fictional Example (10.0 → 6.0 Mt)",
      "artRvr.toc.05": "Common Misconceptions",
      "artRvr.toc.06": "Frequently Asked Questions",
      "artRvr.toc.07": "Episode 04 & References",

      "artRvr.aside.navAria": "Article navigation and tools",

      "artRvr.side.refHeader": "Quick Reference",
      "artRvr.side.refStatus": "EP 04",
      "artRvr.side.refLine": "Resource + Factors → Reserve",
      "artRvr.side.refNote": "JORC paths: Inferred ✕ · Indicated → Probable · Measured → Proved (or Probable). Fictional illustration: 10.0 Mt @ 2.50 g/t → 6.0 Mt @ 2.70 g/t.",
      "artRvr.side.calcCta": "Explore All 5 Geotechnical Calculators →",

      "artRvr.side.glossaryHeader": "Related Glossary Terms",
      "artRvr.side.glossaryAll": "Browse all 500 glossary terms →",

      // Section 01: Core Difference
      "artRvr.s1.kicker": "Section 01 · Core Definitions",
      "artRvr.s1.title": "Mineral Resource vs. Ore Reserve: What Is the Core Difference?",
      "artRvr.s1.cardHeader": "Conceptual Conversion Logic — JORC Framework",
      "artRvr.s1.cardBadge": "GEOLOGY → MINEABILITY",
      "artRvr.s1.tileResLabel": "Mineral Resource · Geological Inventory",
      "artRvr.s1.tileResMath": "In-Situ Geology + RPEEE",
      "artRvr.s1.tileRsvLabel": "Ore Reserve · Mineable Plan",
      "artRvr.s1.tileRsvMath": "(Indicated / Measured) + Modifying Factors",
      "artRvr.s1.varRpeee": "Reasonable Prospects for Eventual Economic Extraction — required threshold for any Mineral Resource",
      "artRvr.s1.varStudy": "Minimum engineering study depth (Pre-Feasibility or Feasibility Study) required to declare an Ore Reserve",
      "artRvr.s1.varMf": "Modifying Factors: mining, processing, economic, marketing, infrastructure, environmental, legal, social & governmental",
      "artRvr.s1.varCp": "Competent Person: qualified professional belonging to a recognised body taking public responsibility under JORC",

      "artRvr.s1.t1Header": "Table 1 · Mineral Resource vs. Ore Reserve at a Glance",
      "artRvr.s1.t1Badge": "JORC CODE (2012)",
      "artRvr.s1.colDim": "Dimension",
      "artRvr.s1.colRes": "Mineral Resource",
      "artRvr.s1.colRsv": "Ore Reserve",
      "artRvr.s1.r1Dim": "Core question",
      "artRvr.s1.r1Res": "What mineralised rock is in the ground, and how confident is the geology?",
      "artRvr.s1.r1Rsv": "What portion can be mined and processed economically under real constraints?",
      "artRvr.s1.r2Dim": "Categories",
      "artRvr.s1.r2Res": "Inferred · Indicated · Measured",
      "artRvr.s1.r2Rsv": "Probable · Proved",
      "artRvr.s1.r3Dim": "Economic bar",
      "artRvr.s1.r3Res": "Reasonable prospects for eventual economic extraction (RPEEE)",
      "artRvr.s1.r3Rsv": "Demonstrated economically viable at the time of reporting",
      "artRvr.s1.r4Dim": "Minimum study level",
      "artRvr.s1.r4Res": "Geological modelling & RPEEE assessment (Scoping or conceptual level)",
      "artRvr.s1.r4Rsv": "At least a Pre-Feasibility Study (PFS) or Feasibility Study (FS/DFS)",
      "artRvr.s1.r5Dim": "Dilution & mining loss",
      "artRvr.s1.r5Res": "In-situ estimate (not yet adjusted for full mine design dilution/losses)",
      "artRvr.s1.r5Rsv": "Explicitly includes diluting waste rock and mining recovery losses",
      "artRvr.s1.t1Note": "Summarised from public definitions in the JORC Code (2012 Edition). Equivalent terminology exists in CRIRSCO-aligned codes (e.g., “Mineral Reserve” and “Proven” in CIM/NI 43-101).",

      // Section 02: JORC Classification
      "artRvr.s2.kicker": "Section 02 · JORC Classification Hierarchy",
      "artRvr.s2.title": "Inferred, Indicated & Measured vs. Probable & Proved",
      "artRvr.s2.figHeader": "Figure 01 · JORC Resource-to-Reserve Classification & Conversion Pathways",
      "artRvr.s2.figScale": "SCHEMATIC — NOT TO SCALE",
      "artRvr.s2.figSvgTitle": "Schematic (not to scale) of the JORC Code relationship between Mineral Resources (Inferred, Indicated, Measured) and Ore Reserves (Probable, Proved) via Modifying Factors",
      "artRvr.s2.svgTopLabel": "JORC FRAMEWORK · GEOLOGICAL CONFIDENCE & MODIFYING FACTOR CONVERSION",
      "artRvr.s2.svgColRes": "MINERAL RESOURCES",
      "artRvr.s2.svgColPath": "CONVERSION RULES",
      "artRvr.s2.svgColRsv": "ORE RESERVES",
      "artRvr.s2.svgLow": "LOW",
      "artRvr.s2.svgHigh": "HIGH",
      "artRvr.s2.svgAxis": "Geological Knowledge & Confidence",
      "artRvr.s2.svgInf": "Inferred Resource",
      "artRvr.s2.svgInfSub": "Implied continuity only",
      "artRvr.s2.svgNoConv": "Cannot convert directly",
      "artRvr.s2.svgNotRsv": "No Direct Reserve Class",
      "artRvr.s2.svgNotRsvSub": "Upgrade via infill drilling first",
      "artRvr.s2.svgInd": "Indicated Resource",
      "artRvr.s2.svgIndSub": "Supports mine planning & PFS",
      "artRvr.s2.svgIndArrow": "Apply Modifying Factors",
      "artRvr.s2.svgProb": "Probable Ore Reserve",
      "artRvr.s2.svgProbSub": "Lower-confidence Reserve tier",
      "artRvr.s2.svgMeas": "Measured Resource",
      "artRvr.s2.svgMeasSub": "Confirmed geological continuity",
      "artRvr.s2.svgDiag": "If factor confidence is lower",
      "artRvr.s2.svgMeasArrow": "High confidence in all factors",
      "artRvr.s2.svgProv": "Proved Ore Reserve",
      "artRvr.s2.svgProvSub": "High geology + factor confidence",
      "artRvr.s2.svgMfBar": "MODIFYING FACTORS: MINING · PROCESSING · ECONOMIC · MARKETING · INFRASTRUCTURE · ENV · LEGAL · SOCIAL",
      "artRvr.s2.svgFooter": "SCHEMATIC — NOT TO SCALE · BASED ON PUBLIC JORC CODE (2012) FRAMEWORK",
      "artRvr.s2.figCap": "Figure 1 (schematic, not to scale): Relationship between Mineral Resource categories (Inferred, Indicated, Measured) and Ore Reserve categories (Probable, Proved) under the JORC Code. Inferred material cannot convert directly to an Ore Reserve; Measured Resources convert to Proved Reserves only when Modifying Factor confidence is also high, otherwise downgrading to Probable Reserves.",
      "artRvr.s2.insightTitle": "Key Rule — The Weakest-Link Principle",

      // Section 03: Modifying Factors
      "artRvr.s3.kicker": "Section 03 · Modifying Factors",
      "artRvr.s3.title": "How Modifying Factors Convert Resources into Reserves — and Why Reserves Are Usually Smaller",
      "artRvr.s3.t2Header": "Table 2 · Core JORC Modifying Factors & Practical Impact on Conversion",
      "artRvr.s3.t2Badge": "SIX DISCIPLINE GROUPS",
      "artRvr.s3.colFactor": "Modifying Factor",
      "artRvr.s3.colScope": "What It Evaluates",
      "artRvr.s3.colImpact": "How It Shapes Ore Reserves",
      "artRvr.s3.f1Name": "Mining & Geotechnical",
      "artRvr.s3.f1Scope": "Mining method, pit slope or stope design, pillars, minimum mining width, stripping ratio, ground support",
      "artRvr.s3.f1Impact": "Sets mining recovery (< 100%) and planned/unplanned dilution entering the mined ore stream",
      "artRvr.s3.f2Name": "Processing & Metallurgical",
      "artRvr.s3.f2Scope": "Metallurgical recovery, ore hardness, deleterious elements, free-milling vs. refractory behaviour, tailings",
      "artRvr.s3.f2Impact": "Determines payable metal recovery and processing cost, shifting economic cut-off grade",
      "artRvr.s3.f3Name": "Economic & Marketing",
      "artRvr.s3.f3Scope": "Commodity price assumptions, exchange rates, CAPEX/OPEX, royalties, transport & refining terms",
      "artRvr.s3.f3Impact": "Defines the economic cut-off grade and excludes sub-economic margins or deep high-cost lenses",
      "artRvr.s3.f4Name": "Infrastructure",
      "artRvr.s3.f4Scope": "Power, water supply, haul roads, hoisting/ventilation capacity, processing plant throughput",
      "artRvr.s3.f4Impact": "Caps production rates and adds capital or haulage costs to remote mineralisation",
      "artRvr.s3.f5Name": "Environmental",
      "artRvr.s3.f5Scope": "Waste rock & tailings management, acid rock drainage, dewatering, rehabilitation & closure obligations",
      "artRvr.s3.f5Impact": "Imposes buffer zones, water-management costs, and closure liabilities into project economics",
      "artRvr.s3.f6Name": "Legal, Social & Governmental",
      "artRvr.s3.f6Scope": "Mining tenure & leases, statutory approvals, heritage/community agreements, sovereign & regulatory compliance",
      "artRvr.s3.f6Impact": "Excludes rock outside granted tenure, protected heritage zones, or areas lacking realistic approval pathways",
      "artRvr.s3.t2Note": "Grouped from the Modifying Factors list in the public JORC Code (2012 Edition). All factors must be evaluated realistically at PFS or Feasibility Study depth before an Ore Reserve is reported.",
      "artRvr.s3.subWhy": "Why Are Ore Reserves Usually Smaller Than Mineral Resources?",

      // Section 04: Fictional Worked Example
      "artRvr.s4.kicker": "Section 04 · Fictional Worked Example",
      "artRvr.s4.title": "How 10.0 Mt of Resource Becomes 6.0 Mt of Reserve (Fictional Teaching Numbers)",
      "artRvr.s4.figHeader": "Figure 02 · Fictional Resource-to-Reserve Funnel (10.0 Mt → 6.0 Mt) & Grade Shift",
      "artRvr.s4.figScale": "FICTIONAL · SCHEMATIC — NOT TO SCALE",
      "artRvr.s4.figSvgTitle": "Schematic (not to scale) illustrating a fictional instructional conversion funnel from 10.0 Mt Mineral Resource at 2.50 g/t down to 6.0 Mt Ore Reserve at 2.70 g/t through Inferred exclusion, economic design filtering, 10% mining loss, and barren mining dilution",
      "artRvr.s4.svgTopLabel": "FICTIONAL TEACHING EXAMPLE · TONNAGE FUNNEL & GRADE SHIFT (10.0 Mt → 6.0 Mt)",
      "artRvr.s4.svgColStage": "CONVERSION STAGE",
      "artRvr.s4.svgColBar": "RELATIVE TONNAGE (BAR WIDTH: 10.0 Mt SCALE)",
      "artRvr.s4.svgColOut": "TONNES · GRADE · METAL",
      "artRvr.s4.svgR1": "01 · Total Resource",
      "artRvr.s4.svgR1Sub": "Meas + Ind + Inf",
      "artRvr.s4.svgR1Meta": "25.0 t metal (100%)",
      "artRvr.s4.svgR2": "02 · Drop Inferred",
      "artRvr.s4.svgR2Sub": "−2.5 Mt @ 1.60 g/t",
      "artRvr.s4.svgR2Meta": "21.0 t · Grade ↑",
      "artRvr.s4.svgBarMi": "7.5 Mt (M + I)",
      "artRvr.s4.svgR3": "03 · Design & COG",
      "artRvr.s4.svgR3Sub": "−1.5 Mt @ 2.00 g/t",
      "artRvr.s4.svgR3Meta": "18.0 t · Grade ↑",
      "artRvr.s4.svgR4": "04 · Mining Loss",
      "artRvr.s4.svgR4Sub": "−0.6 Mt (10% pillars)",
      "artRvr.s4.svgR4Meta": "16.2 t · Undiluted",
      "artRvr.s4.svgR5": "05 · Ore Reserve",
      "artRvr.s4.svgR5Sub": "+0.6 Mt barren waste",
      "artRvr.s4.svgR5Meta": "16.2 t · Diluted (60% t)",
      "artRvr.s4.svgBarOre": "5.4 Mt Ore",
      "artRvr.s4.svgLegOre": "Ore / Reserve",
      "artRvr.s4.svgLegLoss": "Excluded / Loss",
      "artRvr.s4.svgLegDil": "Dilution (0.00 g/t)",
      "artRvr.s4.svgGradeArc": "Grade: 2.50 → 2.80 → 3.00 → 2.70 g/t",
      "artRvr.s4.svgFooter": "FICTIONAL TEACHING NUMBERS · SCHEMATIC — NOT TO SCALE · NOT FROM ANY REAL MINE",
      "artRvr.s4.figCap": "Figure 2 (fictional teaching example, schematic — not to scale): Step-by-step conversion from 10.0 Mt @ 2.50 g/t Mineral Resource (25.0 t metal) to 6.0 Mt @ 2.70 g/t Ore Reserve (16.2 t metal). Excluding lower-grade Inferred and marginal blocks raises average grade to 3.00 g/t, before adding 0.6 Mt of barren mining dilution lowers the delivered Reserve grade to 2.70 g/t.",

      "artRvr.s4.workedHeader": "Fictional Worked Calculation — 10.0 Mt Resource to 6.0 Mt Reserve",
      "artRvr.s4.workedBadge": "FICTIONAL ILLUSTRATION",
      "artRvr.s4.step1Tag": "Step 01",
      "artRvr.s4.step1Title": "Exclude Inferred Mineral Resource (JORC rule)",
      "artRvr.s4.step2Tag": "Step 02",
      "artRvr.s4.step2Title": "Apply mine design, economic cut-off & buffer exclusions",
      "artRvr.s4.step3Tag": "Step 03",
      "artRvr.s4.step3Title": "Deduct 10% mining recovery losses (pillars & unrecovered ore)",
      "artRvr.s4.step4Tag": "Step 04",
      "artRvr.s4.step4Title": "Add 0.6 Mt barren mining dilution (0.00 g/t waste rock)",
      "artRvr.s4.mRes": "Mineral Resource",
      "artRvr.s4.mMi": "Eligible M + I",
      "artRvr.s4.mUndil": "Undiluted Mined",
      "artRvr.s4.mRsv": "Ore Reserve",

      "artRvr.s4.t3Header": "Table 3 · Fictional Conversion Ledger (10.0 Mt Resource → 6.0 Mt Reserve)",
      "artRvr.s4.t3Badge": "60% TONNES · 64.8% METAL",
      "artRvr.s4.colStage": "Stage",
      "artRvr.s4.colTon": "Tonnes (Mt)",
      "artRvr.s4.colGrade": "Grade (g/t)",
      "artRvr.s4.colMetal": "Contained Metal (t)",
      "artRvr.s4.colDriver": "Primary Effect",
      "artRvr.s4.g1Name": "01 · Total Mineral Resource",
      "artRvr.s4.g1Note": "Measured 2.5 + Indicated 5.0 + Inferred 2.5 Mt",
      "artRvr.s4.g2Name": "02 · Eligible M + I Resource",
      "artRvr.s4.g2Note": "Inferred (2.5 Mt @ 1.60 g/t) excluded",
      "artRvr.s4.g3Name": "03 · Designed Mineable Envelope",
      "artRvr.s4.g3Note": "Marginal / inaccessible / buffer blocks excluded",
      "artRvr.s4.g4Name": "04 · Recovered Undiluted Ore",
      "artRvr.s4.g4Note": "90% mining recovery (10% left in pillars/losses)",
      "artRvr.s4.g5Name": "05 · Reported Ore Reserve",
      "artRvr.s4.g5Note": "+0.6 Mt barren waste dilution (0.00 g/t) added",
      "artRvr.s4.t3Note": "Purely fictional educational numbers invented for clarity. Real conversion ratios vary widely by deposit geometry, commodity, mining method, cut-off grade, and economic conditions.",

      // Section 05: Common Misconceptions
      "artRvr.s5.kicker": "Section 05 · Pitfalls to Avoid",
      "artRvr.s5.title": "Five Common Misconceptions About Resources & Reserves",
      "artRvr.s5.m1Title": "Treating a Mineral Resource as “ore ready to mine”",
      "artRvr.s5.m2Title": "Assuming Inferred Resources can be converted directly into Ore Reserves",
      "artRvr.s5.m3Title": "Misreading whether Resources are reported inclusive or exclusive of Reserves — or treating Reserves as a strict mathematical subset",
      "artRvr.s5.m4Title": "Assuming Reserve grade is always lower (or always higher) than Resource grade",
      "artRvr.s5.m5Title": "Treating Resources and Reserves as fixed geological constants once published",

      // Section 06: FAQ (4 Items)
      "artRvr.s6.kicker": "Section 06 · Quick Answers",
      "artRvr.s6.title": "Frequently Asked Questions",
      "artRvr.s6.q1": "What is the main difference between a Mineral Resource and an Ore Reserve?",
      "artRvr.s6.q2": "Why cannot an Inferred Mineral Resource be converted directly into an Ore Reserve?",
      "artRvr.s6.q3": "Are Ore Reserves always a subset of reported Mineral Resources?",
      "artRvr.s6.q4": "Do Ore Reserves already account for mining dilution, mining losses, and metallurgical recovery?",

      // Section 07: Companion Episode 04, Related Guides, Glossary & References
      "artRvr.s7.kicker": "Section 07 · Companion Video & Glossary",
      "artRvr.s7.title": "Episode 04 Video, Related Guides, Glossary & References",
      "artRvr.ep.badge": "EP 04",
      "artRvr.ep.meta": "~6 min · English · JORC & Mine Planning",
      "artRvr.ep.title": "Mineral Resources vs. Ore Reserves — JORC Classification & Modifying Factors",
      "artRvr.ep.imgAlt": "Episode 04 schematic (not to scale) illustrating JORC Mineral Resources (Inferred, Indicated, Measured) converting via Modifying Factors into Probable and Proved Ore Reserves, plus a fictional 10.0 Mt to 6.0 Mt conversion funnel",
      "artRvr.ep.ytSoon": "YouTube · Coming in 2027",
      "artRvr.ep.liSoon": "LinkedIn · Coming in 2027",
      "artRvr.ep.seriesBtn": "Explore Mining Terms Masterclass →",

      "artRvr.guides.title": "Related Guides in Mining Terms Masterclass",
      "artRvr.guides.lead": "See how underground geotechnical, rock mass classification, and dilution parameters feed into Mining Modifying Factors:",
      "artRvr.guides.calcAll": "All 5 Interactive Tools →",
      "artRvr.guides.ep01En": "EP 01 · What is Hydraulic Radius (HR) & ERF?",
      "artRvr.guides.ep01Sub": "Stope wall geometry, spans & pillar sizing",
      "artRvr.guides.ep02En": "EP 02 · What is Stability Number (N′)?",
      "artRvr.guides.ep02Sub": "Rock mass competency Q′, stress, joint & gravity factors",
      "artRvr.guides.ep03En": "EP 03 · What is ELOS & Stope Dilution?",
      "artRvr.guides.ep03Sub": "Wall overbreak, dilution denominators & head grade impact",
      "artRvr.guides.ep05En": "EP 05 · What is the Q-System and RMR?",
      "artRvr.guides.ep05Sub": "Barton Q / Q′, Bieniawski RMR₈₉ & empirical correlation limits",
      "artRvr.guides.calcEn": "Tool · ELOS & Dilution Calculator",
      "artRvr.guides.calcSub": "Interactive head grade & dilution sensitivity check",
      "artRvr.guides.calcQEn": "Tool · Q / Q′ & RMR Calculator",
      "artRvr.guides.calcQSub": "Interactive Q, Q′ & basic RMR₈₉ classification",

      "artRvr.gloss.title": "Related Glossary Entries",
      "artRvr.gloss.lead": "Jump straight to concise bilingual definitions in the 500-term glossary:",
      "artRvr.gloss.allBtn": "Explore Full 500-Term Glossary →",

      "artRvr.refs.kicker": "Public Reporting Codes & Textbook References",
      "artRvr.refs.title": "Further Reading",
      "artRvr.refs.disclaimer": "Disclaimer: This guide is an independent educational resource summarising public concepts from the JORC Code (2012) framework and mining engineering textbooks. All schematics are not to scale and all worked figures are fictional teaching examples. It contains no company, mine, or proprietary data and does not constitute a JORC Public Report, Competent Person statement, engineering design, or investment advice."
    },

    "zh-Hans": {
      // Document metadata
      "meta.title.articleRvr": "矿产资源量与矿石储量有什么区别？JORC 分类、转换因素与算例详解 | 杨志 Zhi (Alex) Yang",
      "meta.desc.articleRvr": "系统讲解 JORC 框架下矿产资源量（Mineral Resource）与矿石储量（Ore Reserve）的区别：推断/控制/探明资源量与可信/证实储量的对应关系、转换因素（修正因子）、为何储量通常小于资源量、10.0 Mt 转 6.0 Mt 虚构教学算例、常见误解与 FAQ。",

      // Breadcrumb & Hero
      "artRvr.bc.aria": "面包屑导航",
      "artRvr.bc.home": "首页",
      "artRvr.bc.series": "《矿业术语精讲》",
      "artRvr.bc.current": "矿产资源量 vs. 矿石储量",

      "artRvr.hero.kicker": "技术长文 · 配套《矿业术语精讲》第 04 集",
      "artRvr.hero.title": "矿产资源量与矿石储量有什么区别？JORC 框架完整指南",
      "artRvr.hero.lead": "基于公开 JORC 规范与矿业教材，系统厘清矿产资源量（Mineral Resource）与矿石储量（Ore Reserve）的核心差异：拆解推断/控制/探明资源量与可信/证实储量的对应规则、六大类转换因素（修正因子）如何把地质模型变成可采方案、为何储量通常小于资源量，并配 10.0 Mt → 6.0 Mt 虚构教学算例、5 条常见误解与 FAQ。",

      "artRvr.meta.authorLabel": "作者",
      "artRvr.meta.authorVal": "杨志 Zhi (Alex) Yang · 高级岩土工程师",
      "artRvr.meta.updatedLabel": "发布时间",
      "artRvr.meta.updatedVal": "2026 年 12 月",
      "artRvr.meta.readLabel": "阅读时长",
      "artRvr.meta.readVal": "约 10 分钟",
      "artRvr.meta.companion": "第 04 集 · 资源量与储量",

      "artRvr.disclaimer": "独立科普指南：本文仅基于公开 JORC 规范（2012 版）框架与矿业工程教材编写，所有示意图均非按比例，文中所列吨位与品位均为虚构教学数字；不构成合资格人声明、公开储量报告、工程设计或投资建议。",

      // TOC & Sidebar
      "artRvr.toc.header": "本页目录",
      "artRvr.toc.mobileLabel": "跳转至章节",
      "artRvr.toc.01": "核心定义与对比",
      "artRvr.toc.02": "JORC 分类阶梯与转换路径",
      "artRvr.toc.03": "转换因素与为何储量通常更小",
      "artRvr.toc.04": "虚构教学算例（10.0 → 6.0 Mt）",
      "artRvr.toc.05": "常见误解（5 条）",
      "artRvr.toc.06": "常见问题 FAQ",
      "artRvr.toc.07": "第 04 集视频与参考文献",

      "artRvr.aside.navAria": "文章导航与相关工具",

      "artRvr.side.refHeader": "速查卡片",
      "artRvr.side.refStatus": "第 04 集",
      "artRvr.side.refLine": "资源量 + 转换因素 → 储量",
      "artRvr.side.refNote": "JORC 路径：推断 ✕ · 控制 → 可信 · 探明 → 证实（或降级为可信）。虚构算例：10.0 Mt @ 2.50 g/t → 6.0 Mt @ 2.70 g/t。",
      "artRvr.side.calcCta": "浏览全部 5 款岩土互动计算器 →",

      "artRvr.side.glossaryHeader": "相关术语词条",
      "artRvr.side.glossaryAll": "浏览全部 500 条双语术语 →",

      // Section 01: Core Difference
      "artRvr.s1.kicker": "第一节 · 核心定义",
      "artRvr.s1.title": "矿产资源量与矿石储量：最本质的区别是什么？",
      "artRvr.s1.cardHeader": "JORC 框架核心转换逻辑",
      "artRvr.s1.cardBadge": "地质认知 → 经济可采",
      "artRvr.s1.tileResLabel": "矿产资源量 · 地质清单",
      "artRvr.s1.tileResMath": "原地地质体 + RPEEE（合理最终经济开采前景）",
      "artRvr.s1.tileRsvLabel": "矿石储量 · 经济可采方案",
      "artRvr.s1.tileRsvMath": "（控制 / 探明资源量）+ 转换因素（修正因子）",
      "artRvr.s1.varRpeee": "合理最终经济开采前景（Reasonable Prospects for Eventual Economic Extraction）——划入矿产资源量的前提门槛",
      "artRvr.s1.varStudy": "申报矿石储量所需的最低工程研究深度：至少达到预可行性研究（PFS）或可行性研究（FS/DFS）",
      "artRvr.s1.varMf": "转换因素（亦称修正因子）：涵盖采矿、选冶、经济、市场、基础设施、环境、法律、社会与政府等现实条件",
      "artRvr.s1.varCp": "合资格人（Competent Person）：JORC 规范下具备相关经验、隶属认可专业团体并对公开估算结果负责的专业人员",

      "artRvr.s1.t1Header": "表 1 · 矿产资源量与矿石储量核心对比一览",
      "artRvr.s1.t1Badge": "JORC 规范（2012）",
      "artRvr.s1.colDim": "对比维度",
      "artRvr.s1.colRes": "矿产资源量（Mineral Resource）",
      "artRvr.s1.colRsv": "矿石储量（Ore Reserve）",
      "artRvr.s1.r1Dim": "回答的核心问题",
      "artRvr.s1.r1Res": "地下有哪些含矿岩石？地质认知有多可靠？",
      "artRvr.s1.r1Rsv": "在现实工程、经济与合规约束下，哪一部分能划算地采出来？",
      "artRvr.s1.r2Dim": "分类级别",
      "artRvr.s1.r2Res": "推断（Inferred）· 控制（Indicated）· 探明（Measured）",
      "artRvr.s1.r2Rsv": "可信（Probable）· 证实（Proved）",
      "artRvr.s1.r3Dim": "经济门槛",
      "artRvr.s1.r3Res": "具备合理最终经济开采前景（RPEEE）",
      "artRvr.s1.r3Rsv": "在报告时点已经过研究证明具备经济可采性",
      "artRvr.s1.r4Dim": "最低研究深度",
      "artRvr.s1.r4Res": "地质建模与 RPEEE 评估（概念研究/概略层面）",
      "artRvr.s1.r4Rsv": "至少达到预可行性研究（PFS）或可行性研究（FS/DFS）",
      "artRvr.s1.r5Dim": "贫化与开采损失",
      "artRvr.s1.r5Res": "原地资源估算（尚未按完整采矿设计计入贫化与回采损失）",
      "artRvr.s1.r5Rsv": "明确计入采矿贫化废石混入与采矿回采损失",
      "artRvr.s1.t1Note": "整理自公开 JORC 规范（2012 版）定义。其他 CRIRSCO 体系国际规范（如加拿大 CIM/NI 43-101 中的 Mineral Reserve 与 Proven）核心逻辑一致。",

      // Section 02: JORC Classification
      "artRvr.s2.kicker": "第二节 · JORC 分类阶梯",
      "artRvr.s2.title": "推断 / 控制 / 探明资源量与可信 / 证实储量的对应关系",
      "artRvr.s2.figHeader": "图 01 · JORC 矿产资源量与矿石储量分类阶梯及转换路径",
      "artRvr.s2.figScale": "示意图 — 非按比例",
      "artRvr.s2.figSvgTitle": "示意图（非按比例）：展示 JORC 规范下矿产资源量（推断、控制、探明）经由转换因素对应到矿石储量（可信、证实）的分类与转换关系",
      "artRvr.s2.svgTopLabel": "JORC 框架 · 地质可靠程度阶梯与转换因素过滤路径",
      "artRvr.s2.svgColRes": "矿产资源量（RESOURCES）",
      "artRvr.s2.svgColPath": "转换规则",
      "artRvr.s2.svgColRsv": "矿石储量（RESERVES）",
      "artRvr.s2.svgLow": "较低",
      "artRvr.s2.svgHigh": "最高",
      "artRvr.s2.svgAxis": "地质认知与可靠程度递增",
      "artRvr.s2.svgInf": "推断资源量（Inferred）",
      "artRvr.s2.svgInfSub": "仅能推断连续性，尚未证实",
      "artRvr.s2.svgNoConv": "不可直接转为储量",
      "artRvr.s2.svgNotRsv": "无直接对应储量级别",
      "artRvr.s2.svgNotRsvSub": "须先加密钻探升级至控制/探明",
      "artRvr.s2.svgInd": "控制资源量（Indicated）",
      "artRvr.s2.svgIndSub": "足以支持采矿规划与预可研",
      "artRvr.s2.svgIndArrow": "叠加转换因素评估",
      "artRvr.s2.svgProb": "可信储量（Probable）",
      "artRvr.s2.svgProbSub": "可靠程度较低一级的储量",
      "artRvr.s2.svgMeas": "探明资源量（Measured）",
      "artRvr.s2.svgMeasSub": "地质与品位连续性已充分证实",
      "artRvr.s2.svgDiag": "若转换因素可靠度不足则降级",
      "artRvr.s2.svgMeasArrow": "地质与转换因素均高度可靠",
      "artRvr.s2.svgProv": "证实储量（Proved）",
      "artRvr.s2.svgProvSub": "综合可靠程度最高的储量",
      "artRvr.s2.svgMfBar": "转换因素（修正因子）：采矿 · 选冶 · 经济 · 市场 · 基础设施 · 环境 · 法律 · 社会与政府",
      "artRvr.s2.svgFooter": "示意图 — 非按比例 · 基于公开 JORC 规范（2012 版）框架绘制",
      "artRvr.s2.figCap": "图 1（示意图 — 非按比例）：JORC 规范下三类矿产资源量（推断、控制、探明）与两类矿石储量（可信、证实）的对应路径。推断资源量不能直接转为储量；探明资源量只有在转换因素同样具备高可靠度时才转为证实储量，否则会降级为可信储量。",
      "artRvr.s2.insightTitle": "核心原则——“木桶短板”降级规则",

      // Section 03: Modifying Factors
      "artRvr.s3.kicker": "第三节 · 转换因素（修正因子）",
      "artRvr.s3.title": "转换因素如何把资源量变成储量？为什么储量通常小于资源量？",
      "artRvr.s3.t2Header": "表 2 · JORC 核心转换因素（修正因子）及其对储量转换的实际影响",
      "artRvr.s3.t2Badge": "六大类现实约束",
      "artRvr.s3.colFactor": "转换因素类别",
      "artRvr.s3.colScope": "核心评估内容",
      "artRvr.s3.colImpact": "如何决定最终储量",
      "artRvr.s3.f1Name": "采矿与岩土因素",
      "artRvr.s3.f1Scope": "采矿方法、露天边坡或井下采场几何、矿柱尺寸、最小回采宽度、剥采比、支护需求",
      "artRvr.s3.f1Impact": "直接决定回采率（通常小于 100%）以及进入出矿流的计划/非计划贫化率",
      "artRvr.s3.f2Name": "选矿与冶金因素",
      "artRvr.s3.f2Scope": "选矿回收率、矿石硬度、有害元素、易选与难处理矿性差异、尾矿特性",
      "artRvr.s3.f2Impact": "决定最终可回收金属比例与选矿成本，直接抬高或降低经济截止品位",
      "artRvr.s3.f3Name": "经济与市场因素",
      "artRvr.s3.f3Scope": "金属价格假设、汇率、建设投资（CAPEX）与运营成本（OPEX）、权利金与精炼运费",
      "artRvr.s3.f3Impact": "划定经济截止品位，将边缘低品位或深部高成本矿段排除在储量之外",
      "artRvr.s3.f4Name": "基础设施因素",
      "artRvr.s3.f4Scope": "供电、供水、运输道路、提升与通风能力、选矿厂处理能力瓶颈",
      "artRvr.s3.f4Impact": "制约开采规模，并增加偏远或深部矿段对应的基建与运输成本",
      "artRvr.s3.f5Name": "环境因素",
      "artRvr.s3.f5Scope": "废石与尾矿处置、酸性矿山排水、疏干排水、复垦与闭坑责任",
      "artRvr.s3.f5Impact": "划定环保避让缓冲区，并将环保治理及闭坑成本计入项目经济测算",
      "artRvr.s3.f6Name": "法律、社会与政府因素",
      "artRvr.s3.f6Scope": "采矿权与矿业用地权属、法定行政许可、文化遗产与社区协议、监管政策稳定性",
      "artRvr.s3.f6Impact": "剔除矿权边界外、受保护区域内或缺乏现实获批路径的资源块段",
      "artRvr.s3.t2Note": "依据公开 JORC 规范（2012 版）转换因素清单归纳。申报矿石储量前，所有因素均须在预可研（PFS）或可研（FS/DFS）深度下完成现实评估。",
      "artRvr.s3.subWhy": "为什么矿石储量通常小于矿产资源量？",

      // Section 04: Fictional Worked Example
      "artRvr.s4.kicker": "第四节 · 虚构教学算例",
      "artRvr.s4.title": "10.0 Mt 资源量如何变成 6.0 Mt 储量？（明确标注为虚构教学数字）",
      "artRvr.s4.figHeader": "图 02 · 虚构教学算例：资源量转储量漏斗（10.0 Mt → 6.0 Mt）与品位变化",
      "artRvr.s4.figScale": "虚构算例 · 示意图 — 非按比例",
      "artRvr.s4.figSvgTitle": "示意图（非按比例）：以虚构教学数字展示 10.0 Mt（2.50 g/t）矿产资源量经剔除推断资源量、采矿设计与截止品位筛选、扣除 10% 开采损失并计入废石贫化后，转为 6.0 Mt（2.70 g/t）矿石储量的漏斗过程",
      "artRvr.s4.svgTopLabel": "虚构教学算例 · 资源量转储量吨位漏斗与品位变化（10.0 Mt → 6.0 Mt）",
      "artRvr.s4.svgColStage": "转换步骤",
      "artRvr.s4.svgColBar": "相对吨位示意（按 10.0 Mt 基准宽度）",
      "artRvr.s4.svgColOut": "吨位 · 品位 · 金属量",
      "artRvr.s4.svgR1": "01 · 总资源量",
      "artRvr.s4.svgR1Sub": "探明 + 控制 + 推断",
      "artRvr.s4.svgR1Meta": "金属量 25.0 t（100%）",
      "artRvr.s4.svgR2": "02 · 剔除推断",
      "artRvr.s4.svgR2Sub": "−2.5 Mt @ 1.60 g/t",
      "artRvr.s4.svgR2Meta": "21.0 t · 品位 ↑",
      "artRvr.s4.svgBarMi": "7.5 Mt（探明+控制）",
      "artRvr.s4.svgR3": "03 · 设计与截止品位",
      "artRvr.s4.svgR3Sub": "−1.5 Mt @ 2.00 g/t",
      "artRvr.s4.svgR3Meta": "18.0 t · 品位 ↑",
      "artRvr.s4.svgR4": "04 · 开采损失",
      "artRvr.s4.svgR4Sub": "−0.6 Mt（10% 矿柱损失）",
      "artRvr.s4.svgR4Meta": "16.2 t · 未贫化矿石",
      "artRvr.s4.svgR5": "05 · 矿石储量",
      "artRvr.s4.svgR5Sub": "+0.6 Mt 零品位废石",
      "artRvr.s4.svgR5Meta": "16.2 t · 贫化后（60% 吨位）",
      "artRvr.s4.svgBarOre": "5.4 Mt 矿石",
      "artRvr.s4.svgLegOre": "有效矿石 / 储量",
      "artRvr.s4.svgLegLoss": "剔除部分 / 开采损失",
      "artRvr.s4.svgLegDil": "混入贫化废石（0.00 g/t）",
      "artRvr.s4.svgGradeArc": "品位变化：2.50 → 2.80 → 3.00 → 2.70 g/t",
      "artRvr.s4.svgFooter": "虚构教学数字 · 示意图 — 非按比例 · 非任何真实矿山数据",
      "artRvr.s4.figCap": "图 2（虚构教学算例，示意图 — 非按比例）：展示 10.0 Mt @ 2.50 g/t 矿产资源量（含金属 25.0 t）逐步转换为 6.0 Mt @ 2.70 g/t 矿石储量（含金属 16.2 t）的过程。剔除低品位推断资源量与边缘块段会使品位升至 3.00 g/t，随后混入 0.6 Mt 无品位废石贫化又将入选储量品位拉低至 2.70 g/t。",

      "artRvr.s4.workedHeader": "虚构教学分步计算——从 10.0 Mt 资源量到 6.0 Mt 储量",
      "artRvr.s4.workedBadge": "虚构教学示意",
      "artRvr.s4.step1Tag": "第 01 步",
      "artRvr.s4.step1Title": "按 JORC 规则剔除推断资源量（Inferred）",
      "artRvr.s4.step2Tag": "第 02 步",
      "artRvr.s4.step2Title": "套用采矿设计轮廓、经济截止品位与合规避让边界",
      "artRvr.s4.step3Tag": "第 03 步",
      "artRvr.s4.step3Title": "扣除 10% 采矿回采损失（永久矿柱与未采出边角）",
      "artRvr.s4.step4Tag": "第 04 步",
      "artRvr.s4.step4Title": "计入 0.6 Mt 无品位废石贫化（0.00 g/t）",
      "artRvr.s4.mRes": "矿产资源量",
      "artRvr.s4.mMi": "可参与转换（探明+控制）",
      "artRvr.s4.mUndil": "回采未贫化矿石",
      "artRvr.s4.mRsv": "最终矿石储量",

      "artRvr.s4.t3Header": "表 3 · 虚构教学算例逐级转换台账（10.0 Mt → 6.0 Mt）",
      "artRvr.s4.t3Badge": "吨位 60% · 金属量 64.8%",
      "artRvr.s4.colStage": "转换阶段",
      "artRvr.s4.colTon": "矿石量（Mt）",
      "artRvr.s4.colGrade": "平均品位（g/t）",
      "artRvr.s4.colMetal": "含金属量（t）",
      "artRvr.s4.colDriver": "主要变化驱动",
      "artRvr.s4.g1Name": "01 · 矿产资源总量",
      "artRvr.s4.g1Note": "探明 2.5 + 控制 5.0 + 推断 2.5 Mt",
      "artRvr.s4.g2Name": "02 · 探明 + 控制资源量",
      "artRvr.s4.g2Note": "剔除推断资源量（2.5 Mt @ 1.60 g/t）",
      "artRvr.s4.g3Name": "03 · 设计可采边界内矿石",
      "artRvr.s4.g3Note": "剔除边缘低品位、不可达及避让带块段",
      "artRvr.s4.g4Name": "04 · 回采未贫化矿石",
      "artRvr.s4.g4Note": "按 90% 回采率计，10% 留作矿柱与损失",
      "artRvr.s4.g5Name": "05 · 报告矿石储量",
      "artRvr.s4.g5Note": "混入 0.6 Mt 无品位贫化废石（0.00 g/t）",
      "artRvr.s4.t3Note": "以上全部数字仅为便于教学而编制的虚构算例，不对应任何真实矿山。实际矿床的转化率因矿体形态、矿种、采矿方法、截止品位与经济条件而差异显著。",

      // Section 05: Common Misconceptions
      "artRvr.s5.kicker": "第五节 · 避坑指南",
      "artRvr.s5.title": "关于矿产资源量与矿石储量的五个常见误解",
      "artRvr.s5.m1Title": "把矿产资源量当成“一定能挖出来的矿”",
      "artRvr.s5.m2Title": "以为推断资源量（Inferred）可以直接转为矿石储量",
      "artRvr.s5.m3Title": "不看报告口径就相加，或把储量简单等同于资源量的纯数学子集",
      "artRvr.s5.m4Title": "认为储量品位一定低于（或一定高于）资源量品位",
      "artRvr.s5.m5Title": "把资源量与储量当成一经公布便永恒不变的地质常数",

      // Section 06: FAQ (4 Items)
      "artRvr.s6.kicker": "第六节 · 常见问题",
      "artRvr.s6.title": "常见问题解答（FAQ）",
      "artRvr.s6.q1": "矿产资源量（Mineral Resource）和矿石储量（Ore Reserve）最核心的区别是什么？",
      "artRvr.s6.q2": "为什么推断资源量（Inferred）不能直接转换为矿石储量？",
      "artRvr.s6.q3": "矿石储量一定是所报告矿产资源量的子集吗？",
      "artRvr.s6.q4": "矿石储量是否已经计入了采矿贫化、开采损失和选矿回收率？",

      // Section 07: Companion Episode 04, Related Guides, Glossary & References
      "artRvr.s7.kicker": "第七节 · 配套视频与术语",
      "artRvr.s7.title": "第 04 集视频、关联长文、术语表与参考文献",
      "artRvr.ep.badge": "第 04 集",
      "artRvr.ep.meta": "约 6 分钟 · 英文 · JORC 与采矿规划",
      "artRvr.ep.title": "矿产资源量 vs. 矿石储量——JORC 分类与转换因素",
      "artRvr.ep.imgAlt": "第 04 集示意图（非按比例）：展示 JORC 矿产资源量（推断、控制、探明）经由转换因素转化为可信与证实矿石储量，以及 10.0 Mt 到 6.0 Mt 虚构转换漏斗",
      "artRvr.ep.ytSoon": "YouTube · 2027 年上线",
      "artRvr.ep.liSoon": "LinkedIn · 2027 年上线",
      "artRvr.ep.seriesBtn": "前往《矿业术语精讲》系列页面 →",

      "artRvr.guides.title": "《矿业术语精讲》系列配套技术长文",
      "artRvr.guides.lead": "了解井下岩土几何、岩体质量分级、稳定数与贫化指标如何直接进入“采矿转换因素”：",
      "artRvr.guides.calcAll": "浏览全部 5 款互动工具 →",
      "artRvr.guides.ep01En": "第 01 集 · 什么是水力半径（HR）与 ERF？",
      "artRvr.guides.ep01Sub": "采场暴露面几何、跨度尺度与矿柱尺寸",
      "artRvr.guides.ep02En": "第 02 集 · 什么是稳定数（N′）？",
      "artRvr.guides.ep02Sub": "岩体质量 Q′、应力、节理产状与重力因子",
      "artRvr.guides.ep03En": "第 03 集 · 什么是 ELOS 与采场贫化？",
      "artRvr.guides.ep03Sub": "壁面超挖厚度、双贫化分母口径与品位稀释",
      "artRvr.guides.ep05En": "第 05 集 · 什么是 Q 系统与 RMR？",
      "artRvr.guides.ep05Sub": "Barton Q / Q′、Bieniawski RMR₈₉ 与经验换算边界",
      "artRvr.guides.calcEn": "工具 · ELOS 与贫化率计算器",
      "artRvr.guides.calcSub": "在线试算贫化废石对入选品位的影响",
      "artRvr.guides.calcQEn": "工具 · Q / Q′ 与 RMR 互动计算器",
      "artRvr.guides.calcQSub": "在线试算 Q、Q′ 与基础 RMR₈₉ 岩体分级",

      "artRvr.gloss.title": "相关双语术语词条",
      "artRvr.gloss.lead": "点击下方词条，直接跳转至 500 词双语术语表对应条目：",
      "artRvr.gloss.allBtn": "浏览完整 500 条双语术语表 →",

      "artRvr.refs.kicker": "公开报告规范与经典教材",
      "artRvr.refs.title": "延伸阅读与参考文献",
      "artRvr.refs.disclaimer": "免责声明：本文为独立教育科普文章，仅整理公开 JORC 规范（2012 版）框架与矿业工程教材中的通用概念；所有图形均为非按比例示意，算例数字全部为虚构教学数字，不包含任何公司、矿山或内部数据，不得作为 JORC 公开报告、合资格人声明、工程设计或投资决策依据。"
    }
  };

  /**
   * Trusted static HTML strings for prose paragraphs and FAQ answers that include
   * semantic inline emphasis, code spans, and verified internal links.
   */
  var ARTICLE_HTML = {
    en: {
      "artRvr.s1.p1":
        "In mining reports and technical studies, two terms sound almost interchangeable to newcomers yet carry sharply different technical and commercial meaning: <strong><a href=\"../../mining-terms.html#term-mineral-resource\">Mineral Resource</a></strong> and <strong><a href=\"../../mining-terms.html#term-ore-reserve\">Ore Reserve</a></strong>. Under Australia’s public <strong><a href=\"../../mining-terms.html#term-jorc-code\">JORC Code (2012 Edition)</a></strong> — and aligned CRIRSCO-family international standards such as Canada’s CIM/NI 43-101 and South Africa’s SAMREC — the boundary between them separates <em>what geology indicates is in the ground</em> from <em>what engineering and economic studies show can actually be mined profitably</em>.",
      "artRvr.s1.p2":
        "A <strong><a href=\"../../mining-terms.html#term-mineral-resource\">Mineral Resource</a></strong> is a concentration or occurrence of solid material of economic interest in or on the Earth’s crust in such form, grade (or quality), and quantity that there are <em>reasonable prospects for eventual economic extraction</em> (often abbreviated <strong>RPEEE</strong>). It is estimated primarily from geological sampling, drilling, assaying, and 3D <a href=\"../../mining-terms.html#term-block-model\">block model</a> interpretation above a resource <a href=\"../../mining-terms.html#term-cut-off-grade\">cut-off grade</a>. Simply having <a href=\"../../mining-terms.html#term-mineralisation\">mineralisation</a> is not enough, yet a Mineral Resource does <strong>not</strong> prove that a mine can be built or operated economically today.",
      "artRvr.s1.p3":
        "An <strong><a href=\"../../mining-terms.html#term-ore-reserve\">Ore Reserve</a></strong> goes a decisive step further: it is the <strong>economically mineable part</strong> of a Measured and/or Indicated Mineral Resource, demonstrated by at least a Pre-Feasibility Study (PFS) or <a href=\"../../mining-terms.html#term-feasibility-study\">Feasibility Study</a>. Converting Resources to Reserves requires applying real-world <strong><a href=\"../../mining-terms.html#term-modifying-factors\">Modifying Factors</a></strong> — mining, processing, economic, marketing, infrastructure, environmental, legal, social, and governmental considerations — and explicitly including diluting materials and allowances for mining losses. Both estimates must be signed off by a qualified <strong><a href=\"../../mining-terms.html#term-competent-person\">Competent Person</a></strong> under JORC governance.",

      "artRvr.s2.p1":
        "Within the JORC framework, classification works along two axes: <strong>geological confidence</strong> moving downward across the three Resource classes, and <strong>Modifying Factor confidence</strong> moving horizontally from Resources to Reserves. Understanding which arrows are allowed — and which path is strictly blocked — is essential for reading any public mining statement.",
      "artRvr.s2.li1":
        "<strong><a href=\"../../mining-terms.html#term-inferred-resource\">Inferred Mineral Resource</a> (lowest geological confidence):</strong> Estimated from limited geological evidence and sampling — sufficient to imply, but not verify, geological and grade continuity. Under JORC, Inferred Resources <strong>cannot be converted directly</strong> into Ore Reserves.",
      "artRvr.s2.li2":
        "<strong><a href=\"../../mining-terms.html#term-indicated-resource\">Indicated Mineral Resource</a> (moderate geological confidence):</strong> Known in sufficient detail to assume geological and grade continuity between observation points and support mine planning and economic viability evaluation. After applying Modifying Factors, Indicated material can convert to a <strong><a href=\"../../mining-terms.html#term-probable-reserve\">Probable Ore Reserve</a></strong> (never directly to Proved).",
      "artRvr.s2.li3":
        "<strong><a href=\"../../mining-terms.html#term-measured-resource\">Measured Mineral Resource</a> (highest geological confidence):</strong> Closely spaced sampling confirms geological and grade continuity for detailed mine planning. Where confidence in all Modifying Factors is also high, Measured material converts to a <strong><a href=\"../../mining-terms.html#term-proved-reserve\">Proved Ore Reserve</a></strong>; where uncertainty remains in any Modifying Factor (such as metallurgy, geotechnical performance, or permitting), it downgrades to a <strong>Probable Ore Reserve</strong>.",
      "artRvr.s2.insightBody":
        "An Ore Reserve category can never carry higher confidence than its underlying geology <em>or</em> its Modifying Factors. Dense grade-control drilling alone can produce a <strong>Measured Resource</strong>, yet if metallurgical recovery, stope stability, or permitting carries material uncertainty, the resulting Reserve is classified as <strong>Probable</strong> rather than <strong>Proved</strong>.",

      "artRvr.s3.p1":
        "In the JORC Code, <strong><a href=\"../../mining-terms.html#term-modifying-factors\">Modifying Factors</a></strong> are the practical engineering, commercial, environmental, legal, and social realities applied when testing whether an Indicated or Measured Resource can become an Ore Reserve. They turn an abstract geological <a href=\"../../mining-terms.html#term-block-model\">block model</a> into a buildable mine plan:",
      "artRvr.s3.p2":
        "Notice how geotechnical engineering sits directly inside the <strong>Mining Modifying Factor</strong> — linking straight back to the first three episodes of <strong>Mining Terms Masterclass</strong>. In underground open-stope mines, <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR) &amp; ERF</a> (Episode 01) and <a href=\"../what-is-stability-number/\">Modified Stability Number (N′)</a> (Episode 02) govern feasible stope spans and the pillars left behind (reducing <a href=\"../../mining-terms.html#term-mining-recovery\">mining recovery</a>), while <a href=\"../what-is-elos/\">ELOS &amp; Stope Dilution</a> (Episode 03) govern unplanned host-rock <a href=\"../../mining-terms.html#term-dilution\">dilution</a> that lowers delivered <a href=\"../../mining-terms.html#term-head-grade\">head grade</a>. Similarly, in open pits, overall slope angles govern the <a href=\"../../mining-terms.html#term-stripping-ratio\">stripping ratio</a> and economic pit limit.",
      "artRvr.s3.p3":
        "Across most deposits, reported Ore Reserve tonnes and contained metal are noticeably smaller than total Mineral Resources for four practical reasons:",
      "artRvr.s3.w1":
        "<strong>Inferred Resources are screened out first:</strong> Every tonne in the <a href=\"../../mining-terms.html#term-inferred-resource\">Inferred</a> category is automatically excluded from Reserve conversion until further drilling upgrades it to Indicated or Measured.",
      "artRvr.s3.w2":
        "<strong>Economic cut-off and full-cost filtering:</strong> A Mineral Resource uses broader RPEEE assumptions, whereas an Ore Reserve must pay for full mine development, haulage, <a href=\"../../mining-terms.html#term-metallurgical-recovery\">metallurgical</a> losses, <a href=\"../../mining-terms.html#term-tailings\">tailings</a> storage, sustaining capital, and closure — pushing marginal, deep, or isolated lenses below the economic <a href=\"../../mining-terms.html#term-cut-off-grade\">cut-off grade</a> (as illustrated on a deposit’s <a href=\"../../mining-terms.html#term-grade-tonnage-curve\">grade-tonnage curve</a>).",
      "artRvr.s3.w3":
        "<strong>Geometric and mining recovery losses:</strong> Real pit shells and underground stope shapes cannot carve out every irregular block of <a href=\"../../mining-terms.html#term-ore\">ore</a>. Permanent crown/rib pillars, stope access limits, and practical extraction losses keep <a href=\"../../mining-terms.html#term-mining-recovery\">mining recovery</a> below 100%.",
      "artRvr.s3.w4":
        "<strong>Tenure, environmental, and infrastructure constraints:</strong> Lease boundaries, environmental setbacks, surface infrastructure footprints, or heritage buffers can sterilise parts of a geological resource that cannot legally or socially be mined.",
      "artRvr.s3.p4":
        "<em>Nuance worth noting:</em> Because an Ore Reserve also adds planned and unplanned <a href=\"../../mining-terms.html#term-waste-rock\">waste rock</a> (<a href=\"../../mining-terms.html#term-dilution\">dilution</a>) into the mined parcel, in narrow or bulk-mined zones with high conversion and high dilution, Reserve <em>tonnage</em> can occasionally approach or slightly exceed the corresponding Measured + Indicated portion’s in-situ tonnage at a lower grade. Even then, total Mineral Resources (especially including Inferred) are typically larger than Ore Reserves in both tonnage and contained metal.",

      "artRvr.s4.p1":
        "To make Modifying Factors concrete, consider a <strong>purely fictional teaching deposit</strong> (not based on any real company, mine, or project). Suppose geological modelling estimates a total <strong>Mineral Resource of 10.0 Mt at 2.50 g/t</strong> (containing <strong>25.00 t</strong> of gold): <strong>2.5 Mt @ 3.00 g/t Measured</strong> (7.50 t metal), <strong>5.0 Mt @ 2.70 g/t Indicated</strong> (13.50 t metal), and <strong>2.5 Mt @ 1.60 g/t Inferred</strong> (4.00 t metal). Watch both <em>tonnage</em> and <em>average grade</em> step through four textbook conversion filters:",
      "artRvr.s4.step1Eq":
        "10.0 Mt (25.00 t) − 2.5 Mt @ 1.60 g/t (4.00 t) = <span class=\"eq-result\">7.5 Mt @ 2.80 g/t</span> (21.00 t M + I)",
      "artRvr.s4.step2Eq":
        "7.5 Mt (21.00 t) − 1.5 Mt @ 2.00 g/t (3.00 t) = <span class=\"eq-result\">6.0 Mt @ 3.00 g/t</span> (18.00 t designed)",
      "artRvr.s4.step3Eq":
        "6.0 Mt × 90% recovery = <span class=\"eq-result\">5.4 Mt @ 3.00 g/t</span> (16.20 t recovered undiluted ore)",
      "artRvr.s4.step4Eq":
        "5.4 Mt + 0.6 Mt = <span class=\"eq-result\">6.0 Mt @ 2.70 g/t</span> (16.20 t ÷ 6.0 Mt; 11.1% waste÷ore / 10.0% waste÷total)",
      "artRvr.s4.workedNote":
        "<strong>Fictional example note:</strong> In this illustration, Proved + Probable Ore Reserves might split into 2.0 Mt @ 2.90 g/t Proved (5.80 t) and 4.0 Mt @ 2.60 g/t Probable (10.40 t) — totalling 6.0 Mt @ 2.70 g/t (16.20 t metal delivered to the plant). Downstream <a href=\"../../mining-terms.html#term-metallurgical-recovery\">metallurgical recovery</a> (say, 90% → 14.58 t recovered metal) tests economic viability without shrinking the reported Reserve tonnage. Explore how mining dilution changes head grade in the <a href=\"../../calculators/elos-dilution/\">ELOS &amp; Dilution Calculator</a>.",

      "artRvr.s5.m1Body":
        "A <a href=\"../../mining-terms.html#term-mineral-resource\">Mineral Resource</a> only indicates mineralised rock with reasonable prospects for eventual economic extraction (RPEEE). It has not passed full mine design, cost modelling, permitting, and <a href=\"../../mining-terms.html#term-modifying-factors\">Modifying Factor</a> scrutiny. Treating Resource tonnes as guaranteed mineable inventory overstates what can economically be extracted.",
      "artRvr.s5.m2Body":
        "Under the <a href=\"../../mining-terms.html#term-jorc-code\">JORC Code</a>, geological confidence in an <a href=\"../../mining-terms.html#term-inferred-resource\">Inferred Mineral Resource</a> is too low to apply Modifying Factors for Reserve reporting. Inferred material cannot become a Probable or Proved Reserve until further drilling, sampling, and geological confirmation upgrade it to <a href=\"../../mining-terms.html#term-indicated-resource\">Indicated</a> or <a href=\"../../mining-terms.html#term-measured-resource\">Measured</a> status.",
      "artRvr.s5.m3Body":
        "A frequent source of debate and arithmetic error is how Resource and Reserve tables relate. Under JORC (Clause 24), public reports may state Mineral Resources either <strong>inclusive of</strong> Ore Reserves or <strong>additional to (exclusive of)</strong> Ore Reserves — provided the basis is declared explicitly. Adding Resources and Reserves together when Resources are reported <em>inclusive</em> double-counts the deposit. Just as importantly, describing Reserves as a simple mathematical subset of in-situ Resources can be imprecise: Reserves are derived from Measured and Indicated Resources, yet also incorporate planned and unplanned <a href=\"../../mining-terms.html#term-dilution\">dilution</a> waste not originally counted inside the in-situ Resource. Always read the reporting basis footnote first.",
      "artRvr.s5.m4Body":
        "Two opposing forces act during conversion, as our fictional 10.0 Mt → 6.0 Mt example demonstrated: excluding lower-grade Inferred and marginal blocks raises average grade (<code>2.50 → 3.00 g/t</code>), while adding barren mining <a href=\"../../mining-terms.html#term-dilution\">dilution</a> lowers it (<code>3.00 → 2.70 g/t</code>). Depending on deposit geometry, <a href=\"../../mining-terms.html#term-cut-off-grade\">cut-off grade</a>, and mining selectivity, a deposit’s Ore Reserve grade can end up either higher or lower than its Mineral Resource grade.",
      "artRvr.s5.m5Body":
        "Neither figure is permanent. Even though the rock underground has not changed, changes in commodity price, operating cost, <a href=\"../../mining-terms.html#term-metallurgical-recovery\">metallurgical recovery</a>, geotechnical stability, permitting, or ongoing <a href=\"../../mining-terms.html#term-mine-reconciliation\">mine reconciliation</a> can move material into or out of Ore Reserves and Mineral Resources from one reporting period to the next.",

      "artRvr.s6.a1":
        "A <a href=\"../../mining-terms.html#term-mineral-resource\">Mineral Resource</a> is a geological estimate of mineralised material in the ground with reasonable prospects for eventual economic extraction, grouped by geological confidence (Inferred, Indicated, Measured). An <a href=\"../../mining-terms.html#term-ore-reserve\">Ore Reserve</a> is the economically mineable part of a Measured and/or Indicated Mineral Resource, demonstrated by at least a Pre-Feasibility or <a href=\"../../mining-terms.html#term-feasibility-study\">Feasibility Study</a> after applying <a href=\"../../mining-terms.html#term-modifying-factors\">Modifying Factors</a> including mining dilution and mining losses.",
      "artRvr.s6.a2":
        "Under the <a href=\"../../mining-terms.html#term-jorc-code\">JORC Code</a>, an <a href=\"../../mining-terms.html#term-inferred-resource\">Inferred Mineral Resource</a> has the lowest level of geological confidence — sufficient to imply, but not verify, geological and grade continuity. Because that uncertainty is too high to support mine planning or economic viability evaluations, Inferred material must first be upgraded through further drilling and geological confirmation to <a href=\"../../mining-terms.html#term-indicated-resource\">Indicated</a> or <a href=\"../../mining-terms.html#term-measured-resource\">Measured</a> status before any Ore Reserve conversion can be assessed.",
      "artRvr.s6.a3":
        "Conceptually, Ore Reserves are derived from Measured and Indicated Mineral Resources, but public reporting conventions differ: under the JORC Code, Mineral Resources may be reported either <strong>inclusive of</strong> Ore Reserves or <strong>additional to (exclusive of)</strong> Ore Reserves, provided the reporting basis is stated clearly. In addition, Ore Reserves incorporate diluting <a href=\"../../mining-terms.html#term-waste-rock\">waste rock</a> added during mining, so Reserve tonnes are not always a pure mathematical subset of in-situ Resource tonnes without accounting for <a href=\"../../mining-terms.html#term-dilution\">dilution</a>.",
      "artRvr.s6.a4":
        "Under the JORC Code, Ore Reserve tonnes and grade already include allowances for <a href=\"../../mining-terms.html#term-mining-recovery\">mining losses</a> (such as pillars and unrecovered ore) and mining <a href=\"../../mining-terms.html#term-dilution\">dilution</a>, representing material as delivered to the processing plant. <a href=\"../../mining-terms.html#term-metallurgical-recovery\">Metallurgical recovery</a> is used in economic evaluation and <a href=\"../../mining-terms.html#term-cut-off-grade\">cut-off grade</a> determination to demonstrate viability, rather than reducing the reported Ore Reserve tonnage itself.",

      "artRvr.ep.summary":
        "Companion episode in the <strong>Mining Terms Masterclass</strong> series — visually walking through the JORC Resource-to-Reserve classification pathways (Inferred, Indicated, Measured → Probable, Proved), Modifying Factors, and why Reserves are usually smaller than Resources."
    },

    "zh-Hans": {
      "artRvr.s1.p1":
        "在矿业公告和技术报告中，有两个高频词听起来很相近，但在工程与商业含义上有着严格界限：<strong><a href=\"../../mining-terms.html#term-mineral-resource\">矿产资源量（Mineral Resource）</a></strong>与<strong><a href=\"../../mining-terms.html#term-ore-reserve\">矿石储量（Ore Reserve）</a></strong>。在澳大利亚公开的 <strong><a href=\"../../mining-terms.html#term-jorc-code\">JORC 规范（2012 版）</a></strong>（以及同属 CRIRSCO 国际体系的加拿大 CIM/NI 43-101、南非 SAMREC 等标准）中，二者的分水岭在于：前者描述<em>地下究竟有多少含矿地质体</em>，后者回答<em>经过工程与经济验证后，究竟有多少能划算地采出来</em>。",
      "artRvr.s1.p2":
        "<strong><a href=\"../../mining-terms.html#term-mineral-resource\">矿产资源量</a></strong>是指地壳内或地表具有经济意义的固体矿物富集，其形态、品位（或质量）与数量满足<em>合理最终经济开采前景</em>（简称 <strong>RPEEE</strong>）。它主要依据地质取样、钻探、化验和三维<a href=\"../../mining-terms.html#term-block-model\">块体模型</a>，在资源<a href=\"../../mining-terms.html#term-cut-off-grade\">截止品位</a>之上估算得出。仅仅发现<a href=\"../../mining-terms.html#term-mineralisation\">矿化</a>并不足以构成资源量，但反过来，拥有资源量也<strong>并不等同于</strong>已经证明矿山当下就能盈利开采。",
      "artRvr.s1.p3":
        "<strong><a href=\"../../mining-terms.html#term-ore-reserve\">矿石储量</a></strong>则更进一步：它是探明资源量和/或控制资源量中<strong>具备经济可采性的部分</strong>，必须至少经过预可行性研究（PFS）或<a href=\"../../mining-terms.html#term-feasibility-study\">可行性研究</a>加以论证。资源量向储量转换时，必须系统叠加<strong><a href=\"../../mining-terms.html#term-modifying-factors\">转换因素（亦称修正因子，Modifying Factors）</a></strong>——包括采矿、选冶、经济、市场、基础设施、环境、法律、社会与政府等现实条件，并明确计入贫化废石混入与开采损失。在 JORC 体系下，两类公开估算均须由具备资质的<strong><a href=\"../../mining-terms.html#term-competent-person\">合资格人（Competent Person）</a></strong>签字负责。",

      "artRvr.s2.p1":
        "在 JORC 框架中，分级沿两条主轴展开：纵向从上到下体现<strong>地质认知与可靠程度的提升</strong>（资源量三级），横向从左到右体现<strong>转换因素（修正因子）的工程与经济验证</strong>（资源量转为储量）。读懂哪些转换箭头被允许、哪条路径被明确禁止，是正确阅读矿业储量表的关键。",
      "artRvr.s2.li1":
        "<strong><a href=\"../../mining-terms.html#term-inferred-resource\">推断资源量（Inferred）</a>——地质可靠程度最低：</strong>基于有限的地质证据和取样估算，仅足以推断、而不足以验证地质与品位的连续性。按 JORC 规范，推断资源量<strong>绝不能直接转换</strong>为矿石储量。",
      "artRvr.s2.li2":
        "<strong><a href=\"../../mining-terms.html#term-indicated-resource\">控制资源量（Indicated）</a>——地质可靠程度中等：</strong>控制程度足以在观测点之间合理假定地质与品位连续性，可支持采矿规划与预可研/可研经济评估。经转换因素验证后，可转为<strong><a href=\"../../mining-terms.html#term-probable-reserve\">可信储量（Probable）</a></strong>（但不能直接转为证实储量）。",
      "artRvr.s2.li3":
        "<strong><a href=\"../../mining-terms.html#term-measured-resource\">探明资源量（Measured）</a>——地质可靠程度最高：</strong>密网度钻探与取样已充分证实地质与品位连续性，可支持详细采矿设计。当所有转换因素同样具备高可靠度时，转为<strong><a href=\"../../mining-terms.html#term-proved-reserve\">证实储量（Proved）</a></strong>；若任一转换因素（如选冶回收、岩土稳定或审批条件）仍存不确定性，则降级为<strong>可信储量（Probable）</strong>。",
      "artRvr.s2.insightBody":
        "矿石储量的可靠级别永远不会高于其背后的地质认知，也永远不会高于各项转换因素的可靠程度。即便加密钻探已经把地质体做到<strong>探明资源量</strong>，只要选矿指标、采场稳定性或矿权许可仍存在明显不确定性，对应储量也只能划为<strong>可信储量</strong>，而不能划为<strong>证实储量</strong>。",

      "artRvr.s3.p1":
        "在 JORC 规范中，<strong><a href=\"../../mining-terms.html#term-modifying-factors\">转换因素（修正因子，Modifying Factors）</a></strong>是指把控制资源量或探明资源量转化为矿石储量时，必须综合考量的工程、商业、环保、法律与社会现实条件。正是这组过滤器，把抽象的三维地质<a href=\"../../mining-terms.html#term-block-model\">块体模型</a>变成能落地的开采计划：",
      "artRvr.s3.p2":
        "可以看到，岩土工程正处在<strong>采矿转换因素</strong>的核心位置，并与<strong>《矿业术语精讲》</strong>前三篇长文直接相连：在地下空场采矿中，<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）与有效半径系数（ERF）</a>（第 01 集）以及<a href=\"../what-is-stability-number/\">修正稳定数（N′）</a>（第 02 集）共同制约合理采场跨度与永久矿柱尺寸，从而影响<a href=\"../../mining-terms.html#term-mining-recovery\">回采率</a>；而<a href=\"../what-is-elos/\">ELOS 与采场贫化</a>（第 03 集）直接量化非计划围岩超挖造成的<a href=\"../../mining-terms.html#term-dilution\">贫化</a>，拉低进入选厂的<a href=\"../../mining-terms.html#term-head-grade\">入选品位</a>。露天开采中，边坡角同样直接决定<a href=\"../../mining-terms.html#term-stripping-ratio\">剥采比</a>和最终经济境界。",
      "artRvr.s3.p3":
        "在绝大多数矿床中，最终报告的矿石储量在吨位和含金属量上都明显小于矿产资源总量，背后主要有四个现实原因：",
      "artRvr.s3.w1":
        "<strong>推断资源量率先被排除：</strong>所有属于<a href=\"../../mining-terms.html#term-inferred-resource\">推断资源量</a>的矿石都不能参与储量转换，必须等待后续加密钻探升级至控制或探明级别。",
      "artRvr.s3.w2":
        "<strong>更严格的经济截止品位与全成本筛选：</strong>资源量采用较宽泛的 RPEEE 前提，而储量必须覆盖完整的采掘开拓、运输提升、<a href=\"../../mining-terms.html#term-metallurgical-recovery\">选矿回收</a>损失、<a href=\"../../mining-terms.html#term-tailings\">尾矿</a>处置、维持性资本开支与闭坑成本——边缘低品位、深部或零散矿体往往被经济<a href=\"../../mining-terms.html#term-cut-off-grade\">截止品位</a>筛除（可在矿床<a href=\"../../mining-terms.html#term-grade-tonnage-curve\">品位—吨位曲线</a>上直观看到）。",
      "artRvr.s3.w3":
        "<strong>采矿几何与回采损失：</strong>实际露天境界和井下采场无法像剪纸一样把每一块不规则<a href=\"../../mining-terms.html#term-ore\">矿石</a>完全挖净；永久顶底柱、间柱、采掘可达性限制以及回采边角损失使<a href=\"../../mining-terms.html#term-mining-recovery\">回采率</a>通常低于 100%。",
      "artRvr.s3.w4":
        "<strong>权属、环保与基础设施约束：</strong>矿权边界、环保退让距离、地表设施压覆或社区文化遗产保护区，都会让部分地质资源在法律或社会层面无法开采。",
      "artRvr.s3.p4":
        "<em>补充说明：</em>由于矿石储量在计算中同时加回了计划与非计划混入的<a href=\"../../mining-terms.html#term-waste-rock\">废石</a>（即<a href=\"../../mining-terms.html#term-dilution\">贫化</a>），在局部高转化率且贫化较高的窄矿脉或大宗采矿区段，储量<em>总吨位</em>偶尔可能接近甚至略高于对应探明+控制资源量的原地吨位（但平均品位相应降低）。即便存在此类情形，就包含推断资源在内的矿产资源总量而言，矿石储量通常仍在吨位与含金属量上显著更小。",

      "artRvr.s4.p1":
        "为把转换因素的作用讲透，下面构建一个<strong>明确标注为虚构的教学算例</strong>（不对应任何真实公司、矿山或项目）。假设某虚拟金矿床经地质建模得到<strong>矿产资源总量 10.0 Mt、平均品位 2.50 g/t</strong>（总含金属量 <strong>25.00 t</strong>），其中：<strong>探明资源量 2.5 Mt @ 3.00 g/t</strong>（含金 7.50 t）、<strong>控制资源量 5.0 Mt @ 2.70 g/t</strong>（含金 13.50 t）、<strong>推断资源量 2.5 Mt @ 1.60 g/t</strong>（含金 4.00 t）。观察吨位与品位如何依次经过四道典型过滤：",
      "artRvr.s4.step1Eq":
        "10.0 Mt（25.00 t）− 2.5 Mt @ 1.60 g/t（4.00 t）= <span class=\"eq-result\">7.5 Mt @ 2.80 g/t</span>（探明+控制 21.00 t）",
      "artRvr.s4.step2Eq":
        "7.5 Mt（21.00 t）− 1.5 Mt @ 2.00 g/t（3.00 t）= <span class=\"eq-result\">6.0 Mt @ 3.00 g/t</span>（设计边界内 18.00 t）",
      "artRvr.s4.step3Eq":
        "6.0 Mt × 90% 回采率 = <span class=\"eq-result\">5.4 Mt @ 3.00 g/t</span>（回采未贫化矿石 16.20 t）",
      "artRvr.s4.step4Eq":
        "5.4 Mt + 0.6 Mt 废石 = <span class=\"eq-result\">6.0 Mt @ 2.70 g/t</span>（16.20 t ÷ 6.0 Mt；废石÷矿石 11.1% / 废石÷总量 10.0%）",
      "artRvr.s4.workedNote":
        "<strong>虚构算例说明：</strong>在该教学示意中，最终 6.0 Mt @ 2.70 g/t 储量可示意拆分为证实储量 2.0 Mt @ 2.90 g/t（5.80 t）与可信储量 4.0 Mt @ 2.60 g/t（10.40 t），代表送往选厂的 16.20 t 含金属矿石。后续<a href=\"../../mining-terms.html#term-metallurgical-recovery\">选矿回收率</a>（例如 90% → 实际回收金属 14.58 t）用于检验经济可行性与确定截止品位，并不扣减所报告的储量矿石吨位。你也可以在 <a href=\"../../calculators/elos-dilution/\">ELOS 与贫化率计算器</a> 中试算贫化对品位的影响。",

      "artRvr.s5.m1Body":
        "<a href=\"../../mining-terms.html#term-mineral-resource\">矿产资源量</a>只说明地下含矿岩石具备“合理最终经济开采前景（RPEEE）”，尚未经过完整的采矿设计、全成本测算、审批许可与<a href=\"../../mining-terms.html#term-modifying-factors\">转换因素</a>检验。直接把资源量当成必能采出并变现的矿石，往往会严重高估项目的可采规模。",
      "artRvr.s5.m2Body":
        "按 <a href=\"../../mining-terms.html#term-jorc-code\">JORC 规范</a>，<a href=\"../../mining-terms.html#term-inferred-resource\">推断资源量</a>的地质可靠程度过低，不能用来叠加转换因素并申报储量。必须先通过补充钻探、加密取样和地质验证将其升级为<a href=\"../../mining-terms.html#term-indicated-resource\">控制资源量</a>或<a href=\"../../mining-terms.html#term-measured-resource\">探明资源量</a>，之后才能评估能否转为储量。",
      "artRvr.s5.m3Body":
        "资源量与储量之间的口径关系是行业内最容易引发误读与争议的地方。依据 JORC 规范（第 24 条），公开报告既可以把矿产资源量报为<strong>包含矿石储量（inclusive）</strong>，也可以报为<strong>不含矿石储量 / 储量之外（exclusive）</strong>，前提是必须明确声明口径——若在“包含”口径下把资源量和储量直接相加，就会重复计算。更保守地说，简单把储量称为原地资源量的“纯数学子集”也不够严谨：虽然储量源自探明与控制资源量，但其中已经混入了原地质资源量之外的<a href=\"../../mining-terms.html#term-dilution\">贫化</a>废石。读表前务必先核对口径脚注。",
      "artRvr.s5.m4Body":
        "如前文 10.0 Mt → 6.0 Mt 虚构算例所示，转换过程同时存在两股相反力量：剔除低品位推断与边缘块段会把品位<strong>拉高</strong>（<code>2.50 → 3.00 g/t</code>），而混入无品位采矿<a href=\"../../mining-terms.html#term-dilution\">贫化</a>又会把品位<strong>拉低</strong>（<code>3.00 → 2.70 g/t</code>）。因此实际矿山的储量品位既可能高于、也可能低于资源量品位，取决于矿体形态、<a href=\"../../mining-terms.html#term-cut-off-grade\">截止品位</a>与采矿选择性。",
      "artRvr.s5.m5Body":
        "资源量与储量都不是一成不变的静态地质数字。哪怕地下岩体分毫未动，只要金属价格、采选成本、<a href=\"../../mining-terms.html#term-metallurgical-recovery\">选矿回收率</a>、岩土稳定性、审批政策或持续<a href=\"../../mining-terms.html#term-mine-reconciliation\">生产对账</a>结果发生变化，同一批岩石都可能在不同报告期之间进出储量或资源量清单。",

      "artRvr.s6.a1":
        "<a href=\"../../mining-terms.html#term-mineral-resource\">矿产资源量</a>是对地下具有合理最终经济开采前景（RPEEE）的含矿岩体所作的地质估算，按地质可靠程度分为推断、控制和探明三级；<a href=\"../../mining-terms.html#term-ore-reserve\">矿石储量</a>则是探明和/或控制资源量中，经至少预可研（PFS）或<a href=\"../../mining-terms.html#term-feasibility-study\">可行性研究</a>叠加全部<a href=\"../../mining-terms.html#term-modifying-factors\">转换因素（修正因子）</a>、并计入采矿贫化与开采损失后，证明能够经济开采的部分。",
      "artRvr.s6.a2":
        "依据 <a href=\"../../mining-terms.html#term-jorc-code\">JORC 规范</a>，<a href=\"../../mining-terms.html#term-inferred-resource\">推断资源量</a>处于最低地质可靠等级——现有证据仅足以推断、而不足以验证地质与品位连续性，其不确定性过高，无法支撑严肃的采矿设计与经济可行性评估。因此必须先经进一步加密钻探升级为<a href=\"../../mining-terms.html#term-indicated-resource\">控制资源量</a>或<a href=\"../../mining-terms.html#term-measured-resource\">探明资源量</a>，才能评估是否转为储量。",
      "artRvr.s6.a3":
        "从来源上看，矿石储量源自探明与控制资源量，但公开报告中存在两种合规口径：JORC 规范允许矿产资源量按<strong>包含储量（inclusive）</strong>或<strong>不含储量（exclusive）</strong>列报，只要明确注明即可。此外，由于储量已经计入开采过程中混入的<a href=\"../../mining-terms.html#term-waste-rock\">废石</a>（<a href=\"../../mining-terms.html#term-dilution\">贫化</a>），在不剥离贫化影响的前提下，储量吨位也并非原地资源量吨位的纯数学子集。",
      "artRvr.s6.a4":
        "按 JORC 规范，报告的矿石储量吨位与品位已经扣除了<a href=\"../../mining-terms.html#term-mining-recovery\">采矿损失</a>（如矿柱和未采出矿石）并计入了采矿<a href=\"../../mining-terms.html#term-dilution\">贫化</a>，代表送入选矿厂的原矿口径。至于<a href=\"../../mining-terms.html#term-metallurgical-recovery\">选矿回收率</a>，它用于经济评价与<a href=\"../../mining-terms.html#term-cut-off-grade\">截止品位</a>测算以论证项目可行，并不会直接扣减所报告的储量矿石吨位。",

      "artRvr.ep.summary":
        "配套<strong>《矿业术语精讲》</strong>第 04 集英文视频讲解——直观拆解 JORC 矿产资源量到矿石储量的分类转换路径（推断/控制/探明 → 可信/证实）、六大类转换因素，以及储量通常小于资源量的工程原因。"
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

  function getEpisode04Config() {
    var cfg = window.SITE_CONFIG || {};
    var embeds = cfg.embeds || {};
    var links = cfg.links || {};
    var ep04Obj = null;

    if (Array.isArray(cfg.episodes)) {
      for (var i = 0; i < cfg.episodes.length; i++) {
        if (cfg.episodes[i] && cfg.episodes[i].key === "ep04") {
          ep04Obj = cfg.episodes[i];
          break;
        }
      }
    }

    var embedVal = (typeof embeds.ep04 === "string" ? embeds.ep04.trim() : "") ||
      (ep04Obj && typeof ep04Obj.embed === "string" ? ep04Obj.embed.trim() : "");
    var ytVal = (typeof links.ep04Youtube === "string" ? links.ep04Youtube.trim() : "") ||
      (ep04Obj && typeof ep04Obj.youtubeUrl === "string" ? ep04Obj.youtubeUrl.trim() : "");
    var liVal = (typeof links.ep04Linkedin === "string" ? links.ep04Linkedin.trim() : "") ||
      (ep04Obj && typeof ep04Obj.linkedinUrl === "string" ? ep04Obj.linkedinUrl.trim() : "");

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

    // Sync Episode 04 dynamic launch status badge from SITE_CONFIG
    var statusEl = document.querySelector("[data-ep04-status]");
    if (statusEl) {
      var ep04 = getEpisode04Config();
      statusEl.classList.toggle("is-live", ep04.isLive);
      if (ep04.isLive) {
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
