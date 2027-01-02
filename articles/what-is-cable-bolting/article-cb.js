/**
 * Bilingual content dictionary and companion status hydration for:
 *   articles/what-is-cable-bolting/index.html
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
      "meta.title.articleCb": "What is Cable Bolting? Underground Ground Support Guide | Zhi (Alex) Yang",
      "meta.desc.articleCb": "Learn how cable bolting works in underground mining: flexible 15.2 mm 7-wire steel strand, plain vs. bulbed strand, cement grouting and water-cement ratio, suspension load transfer, failure modes, a fictional 864 kN → 5 cable bolts worked example, and FAQ.",

      // Breadcrumb & Hero
      "artCb.bc.aria": "Breadcrumb",
      "artCb.bc.home": "Home",
      "artCb.bc.series": "Mining Terms Masterclass",
      "artCb.bc.current": "What is Cable Bolting?",

      "artCb.hero.kicker": "Technical Guide · Companion to Episode 06",
      "artCb.hero.title": "What is Cable Bolting in Underground Mining?",
      "artCb.hero.lead": "A textbook-grounded guide to underground cable bolting — explaining why long, flexible 15.2 mm seven-wire steel strands step in where rock bolts fall short, how plain and bulbed strands transfer load through cement grout, the three core failure modes, a fictional 864 kN → 5 cable bolts suspension illustration, common pitfalls, and FAQs.",

      "artCb.meta.authorLabel": "Author",
      "artCb.meta.authorVal": "Zhi (Alex) Yang · Senior Geotechnical Engineer",
      "artCb.meta.updatedLabel": "Published",
      "artCb.meta.updatedVal": "January 2027",
      "artCb.meta.readLabel": "Reading Time",
      "artCb.meta.readVal": "~10 min read",
      "artCb.meta.companion": "EP 06 · Cable Bolting",

      "artCb.disclaimer": "Independent educational guide based strictly on public rock mechanics textbooks and general ground support principles. All schematics are not to scale and the worked suspension numbers are fictional teaching figures — not site-specific engineering design guidance or any company/mine standard.",

      // TOC & Sidebar
      "artCb.toc.header": "On This Page",
      "artCb.toc.mobileLabel": "Jump to section",
      "artCb.toc.01": "Definition & vs. Rock Bolts",
      "artCb.toc.02": "Anatomy, Types & Grouting",
      "artCb.toc.03": "Suspension & Failure Modes",
      "artCb.toc.04": "Fictional Example (864 kN → 5)",
      "artCb.toc.05": "Common Pitfalls",
      "artCb.toc.06": "Frequently Asked Questions",
      "artCb.toc.07": "Episode 06 & References",

      "artCb.aside.navAria": "Article navigation and tools",

      "artCb.side.refHeader": "Quick Reference",
      "artCb.side.refStatus": "EP 06",
      "artCb.side.refNote": "15.2 mm 7-wire strand (plain or bulbed) · full-column cement grout. Fictional example: 4 × 4 × 2 m × 27 kN/m³ = 864 kN ÷ 180 kN = 4.8 → 5 bolts (~1.8 × 1.8 m).",
      "artCb.side.calcCta": "Explore All 5 Geotechnical Calculators →",

      "artCb.side.glossaryHeader": "Related Glossary Terms",
      "artCb.side.glossaryAll": "Browse all 800 glossary terms →",

      // Section 01: Definition & Applications
      "artCb.s1.kicker": "Section 01 · Definition & Applications",
      "artCb.s1.title": "What Is Cable Bolting — and Where Does It Step In?",
      "artCb.s1.cardHeader": "Conceptual Suspension Check — Deadweight Equilibrium",
      "artCb.s1.cardBadge": "DEEP REINFORCEMENT",
      "artCb.s1.tileWtLabel": "Loosened Rock Deadweight",
      "artCb.s1.tileWtMath": "W = L × B × h × γ",
      "artCb.s1.tileCountLabel": "Conceptual Bolt Count",
      "artCb.s1.varW": "Deadweight of the loosened roof/back rock block to be suspended (kN)",
      "artCb.s1.varDim": "Plan length, plan width, and loosened depth of the zone above the back (m)",
      "artCb.s1.varGamma": "Unit weight of the host rock mass (kN/m³)",
      "artCb.s1.varTw": "Assumed working load per single cable bolt (kN), rounded up to whole bolts n",

      "artCb.s1.t1Header": "Table 1 · Cable Bolt vs. Rock Bolt at a Glance",
      "artCb.s1.t1Badge": "GROUND SUPPORT ROLES",
      "artCb.s1.colDim": "Feature",
      "artCb.s1.colRb": "Rock Bolt (Primary)",
      "artCb.s1.colCb": "Cable Bolt (Deep / Secondary)",
      "artCb.s1.r1Dim": "Length & reach",
      "artCb.s1.r1Rb": "Short, rigid bar or tube limited by excavation height; reinforces the near-face rock skin",
      "artCb.s1.r1Cb": "Long, deep-reaching strand extending well past wide loosened zones into stable rock above",
      "artCb.s1.r2Dim": "Flexibility",
      "artCb.s1.r2Rb": "Rigid steel bar or friction tube; cannot bend sharply during installation",
      "artCb.s1.r2Cb": "Flexible coiled multi-wire steel strand; feeds easily into deep holes despite low headroom",
      "artCb.s1.r3Dim": "Anchorage / grouting",
      "artCb.s1.r3Rb": "Friction grip, fast-setting resin cartridges, mechanical shell, or short cement grout",
      "artCb.s1.r3Cb": "Full-column cement grout encapsulating the strand continuously along the borehole",
      "artCb.s1.r4Dim": "Tensioning mode",
      "artCb.s1.r4Rb": "Often pre-tensioned (active) or immediate friction engagement upon installation",
      "artCb.s1.r4Cb": "Usually untensioned (passive, mobilised as rock deforms) or post-tensioned after grout cure",
      "artCb.s1.r5Dim": "Typical role",
      "artCb.s1.r5Rb": "Primary support paired with wire mesh or shotcrete right after heading advance",
      "artCb.s1.r5Cb": "Secondary reinforcement for stope backs, wide intersections, drawpoint brows & hangingwalls",
      "artCb.s1.t1Note": "General comparison summarised from public underground rock mechanics textbooks (Hutchinson & Diederichs, 1996; Hoek et al., 1995). Cable bolts complement — rather than replace — primary rock bolts and surface support.",

      // Section 02: Construction, Types & Grouting
      "artCb.s2.kicker": "Section 02 · Construction, Types & Grouting",
      "artCb.s2.title": "Anatomy of a Cable Bolt: 7-Wire Strand, Bulbs, Hardware & Cement Grout",
      "artCb.s2.figHeader": "Figure 01 · Cable Bolt Borehole Cross-Section & 7-Wire Strand Anatomy",
      "artCb.s2.figScale": "SCHEMATIC — NOT TO SCALE",
      "artCb.s2.figSvgTitle": "Schematic (not to scale) showing a grouted cable bolt inside a borehole: plain strand, bulbed birdcage strand, full-column cement grout, grout tube, breather tube, bearing plate, barrel and wedge lock, and an enlarged 15.2 mm seven-wire strand cross-section",
      "artCb.s2.svgTopLabel": "CABLE BOLT ANATOMY · BOREHOLE SECTION & 7-WIRE STRAND (15.2 mm)",
      "artCb.s2.svgPlain": "PLAIN STRAND",
      "artCb.s2.svgPlainSub": "Adhesion & friction",
      "artCb.s2.svgBulb": "BULBED (BIRDCAGE)",
      "artCb.s2.svgBulbSub": "Mechanical interlock",
      "artCb.s2.svgBreather": "BREATHER TUBE",
      "artCb.s2.svgBreatherSub": "Vents hole-toe air",
      "artCb.s2.svgPlate": "PLATE",
      "artCb.s2.svgPlateSub": "Rock face",
      "artCb.s2.svgGrout": "CEMENT GROUT",
      "artCb.s2.svgGroutSub": "Full-column encapsulation",
      "artCb.s2.svgGroutTube": "GROUT TUBE",
      "artCb.s2.svgGroutTubeSub": "Pumps controlled w/c mix",
      "artCb.s2.svgLock": "BARREL & WEDGE",
      "artCb.s2.svgLockSub": "Collar lock (or nut)",
      "artCb.s2.svgInsetTitle": "CROSS-SECTION",
      "artCb.s2.svgInsetSub": "7-Wire Strand · 15.2 mm",
      "artCb.s2.svgLeg1": "1 king + 6 outer wires",
      "artCb.s2.svgLeg2": "Cement grout annulus",
      "artCb.s2.svgLeg3": "Drilled borehole wall",
      "artCb.s2.svgFooter": "SCHEMATIC — NOT TO SCALE · TEXTBOOK CABLE BOLT COMPONENT LAYOUT",
      "artCb.s2.figCap": "Figure 1 (schematic, not to scale): Longitudinal borehole section and enlarged cross-section of a 15.2 mm seven-wire cable bolt, contrasting plain strand with bulbed (birdcage) geometry and showing full-column cement grout encapsulation, grout/breather tubes, bearing plate, and barrel-and-wedge collar hardware.",
      "artCb.s2.subTypes": "Plain vs. Bulbed Strand, Single vs. Twin, and Collar Hardware",
      "artCb.s2.subGrout": "Cement Grout, Water-Cement Ratio & Grouting Tubes",

      "artCb.s2.t2Header": "Table 2 · Cable Bolt Configurations & Grouting Methods",
      "artCb.s2.t2Badge": "TEXTBOOK OVERVIEW",
      "artCb.s2.colComp": "Element / Method",
      "artCb.s2.colHow": "How It Is Configured",
      "artCb.s2.colWhy": "Engineering Role",
      "artCb.s2.c1Name": "Plain vs. Bulbed Strand",
      "artCb.s2.c1How": "Smooth 15.2 mm 7-wire strand vs. strand with mechanically opened bulbs (birdcages)",
      "artCb.s2.c1Why": "Bulbs add mechanical grout interlock, improving bond stiffness where rock relaxes",
      "artCb.s2.c2Name": "Single vs. Twin Strand",
      "artCb.s2.c2How": "One strand or two parallel strands placed inside a single drilled borehole",
      "artCb.s2.c2Why": "Twin strands double steel capacity per drilled hole at high-demand brows & spans",
      "artCb.s2.c3Name": "Plate + Barrel & Wedge",
      "artCb.s2.c3How": "Steel bearing plate against rock face locked with tapered barrel & gripping wedges (or nut)",
      "artCb.s2.c3Why": "Ties cable collar into mesh/shotcrete and retains near-face loosened rock",
      "artCb.s2.c4Name": "Breather-Tube Method",
      "artCb.s2.c4How": "Short grout tube near plugged collar; full-length breather tube reaching hole toe",
      "artCb.s2.c4Why": "Vents trapped air from up-holes; grout returning down breather confirms full fill",
      "artCb.s2.c5Name": "Toe-to-Collar Grout Tube",
      "artCb.s2.c5How": "Grout tube extends to borehole toe; thick non-slumping grout pumped while retracting or filling",
      "artCb.s2.c5Why": "Displaces air outward from toe using thick low-w/c paste without separate air vent",
      "artCb.s2.t2Note": "Whether using a breather tube or a toe-to-collar thick-grout tube, complete hole encapsulation without air pockets is essential for reliable load transfer.",

      // Section 03: Mechanics & Failure Modes
      "artCb.s3.kicker": "Section 03 · Mechanics & Failure Modes",
      "artCb.s3.title": "How Cable Bolts Work: Suspension Load Transfer & Three Failure Modes",
      "artCb.s3.figHeader": "Figure 02 · Suspension Principle, Load Transfer & Fictional 5-Cable Concept",
      "artCb.s3.figScale": "SCHEMATIC — NOT TO SCALE",
      "artCb.s3.figSvgTitle": "Schematic (not to scale) illustrating the cable bolting suspension principle: long grouted cable bolts cross a 2 m loosened roof zone (fictional 4 m by 4 m plan, 864 kN deadweight) to anchor in competent stable rock above, contrasted with shorter primary rock bolts, alongside a 5-cable plan layout and three failure modes",
      "artCb.s3.svgTopLabel": "SUSPENSION PRINCIPLE · TRANSFERRING LOOSENED BACK WEIGHT TO STABLE ROCK",
      "artCb.s3.svgStable": "STABLE COMPETENT ROCK (ANCHORAGE ZONE)",
      "artCb.s3.svgBondUp": "GROUT BOND → UPWARD TENSION",
      "artCb.s3.svgLoose": "LOOSENED BACK",
      "artCb.s3.svgWeight": "W = 864 kN (Fictional)",
      "artCb.s3.svgShortRb": "Short rock bolt",
      "artCb.s3.svgLongCb": "Grouted cable bolts",
      "artCb.s3.svgSpan": "4 m × 4 m BACK ZONE",
      "artCb.s3.svgPlanTitle": "PLAN VIEW (FICTIONAL)",
      "artCb.s3.svgPlanSub": "5 Cables · ~1.8 m × 1.8 m",
      "artCb.s3.svgPlanDim": "4 m × 4 m (16 m²)",
      "artCb.s3.svgFailTitle": "3 CORE FAILURE MODES",
      "artCb.s3.svgF1": "Strand tensile rupture",
      "artCb.s3.svgF2": "Grout bond slip",
      "artCb.s3.svgF3": "Plate / collar failure",
      "artCb.s3.svgFooter": "FICTIONAL TEACHING NUMBERS · SCHEMATIC — NOT TO SCALE · NOT FOR SITE DESIGN",
      "artCb.s3.figCap": "Figure 2 (schematic, not to scale): Suspension principle showing long grouted cable bolts anchoring beyond a 2 m loosened roof zone into stable rock above, contrasted with shorter primary rock bolts. The fictional 4 m × 4 m × 2 m (864 kN) block and 5-cable (~1.8 m × 1.8 m) plan are teaching illustrations only.",
      "artCb.s3.insightTitle": "How Cable Bolting Connects Across Mining Terms Masterclass",

      // Section 04: Fictional Worked Example
      "artCb.s4.kicker": "Section 04 · Fictional Worked Example",
      "artCb.s4.title": "Suspending a 4 m × 4 m × 2 m Loosened Back (Fictional Teaching Numbers)",
      "artCb.s4.workedHeader": "Fictional Worked Calculation — Deadweight Suspension Principle",
      "artCb.s4.workedBadge": "FICTIONAL ILLUSTRATION",
      "artCb.s4.step1Tag": "Step 01",
      "artCb.s4.step1Title": "Compute loosened back volume (4 m × 4 m × 2 m)",
      "artCb.s4.step2Tag": "Step 02",
      "artCb.s4.step2Title": "Compute loosened rock deadweight (unit weight γ = 27 kN/m³)",
      "artCb.s4.step3Tag": "Step 03",
      "artCb.s4.step4Tag": "Step 04",
      "artCb.s4.step4Title": "Lay out conceptual spacing across the 4 m × 4 m roof zone",
      "artCb.s4.mVol": "Loosened Volume",
      "artCb.s4.mWeight": "Deadweight (W)",
      "artCb.s4.mCount": "Cable Bolts",
      "artCb.s4.mSpacing": "Layout Spacing",

      "artCb.s4.t3Header": "Table 3 · Fictional Suspension Example — Parameter & Arithmetic Check",
      "artCb.s4.t3Badge": "FICTIONAL · REPRODUCIBLE",
      "artCb.s4.colParam": "Step / Parameter",
      "artCb.s4.colExpr": "Calculation",
      "artCb.s4.colVal": "Result",
      "artCb.s4.g1Name": "Loosened back footprint",
      "artCb.s4.g2Name": "Loosened zone volume",
      "artCb.s4.g3Name": "Loosened rock deadweight",
      "artCb.s4.g4Name": "Required cable bolts (at 180 kN each)",
      "artCb.s4.g4Res": "5 cable bolts",
      "artCb.s4.g5Name": "Conceptual pattern spacing",
      "artCb.s4.g5Res": "Covers 4 m × 4 m zone",
      "artCb.s4.t3Note": "All figures above belong to one fictional instructional scenario illustrating suspension arithmetic. Never adopt teaching numbers for field ground support design.",

      // Section 05: Common Misconceptions
      "artCb.s5.kicker": "Section 05 · Pitfalls to Avoid",
      "artCb.s5.title": "Five Common Misconceptions About Cable Bolting",
      "artCb.s5.m1Title": "Assuming cable bolts replace primary rock bolts and surface support",
      "artCb.s5.m2Title": "Adding extra water to cement grout to make pumping faster",
      "artCb.s5.m3Title": "Treating plain strand and bulbed strand as interchangeable",
      "artCb.s5.m4Title": "Neglecting bearing plates, barrel-and-wedge locks, or air venting",

      // Section 06: FAQ (4 Items)
      "artCb.s6.kicker": "Section 06 · Quick Answers",
      "artCb.s6.title": "Frequently Asked Questions",
      "artCb.s6.q1": "What is the main difference between a cable bolt and a rock bolt?",
      "artCb.s6.q2": "Why are bulbed (birdcage) cable bolts often used instead of plain-strand cable bolts?",
      "artCb.s6.q3": "How does cement grout transfer load in a cable bolt, and why does water-cement ratio matter?",
      "artCb.s6.q4": "What are the main failure modes of a cable bolt, and is deadweight arithmetic enough for design?",

      // Section 07: Companion Episode 06, Related Guides, Glossary & References
      "artCb.s7.kicker": "Section 07 · Companion Video & Glossary",
      "artCb.s7.title": "Episode 06 Video, Related Guides, Glossary & References",
      "artCb.ep.badge": "EP 06",
      "artCb.ep.meta": "~6 min · English · Ground Support",
      "artCb.ep.title": "Cable Bolting — Deep Ground Reinforcement & Suspension Principles",
      "artCb.ep.imgAlt": "Episode 06 schematic (not to scale) illustrating cable bolt borehole anatomy (7-wire strand, bulbed strand, cement grout, bearing plate, barrel and wedge) and the deadweight suspension principle",
      "artCb.ep.ytSoon": "YouTube · Coming in 2027",
      "artCb.ep.liSoon": "LinkedIn · Coming in 2027",
      "artCb.ep.seriesBtn": "Explore Mining Terms Masterclass →",

      "artCb.guides.title": "Previous Guides in Mining Terms Masterclass",
      "artCb.guides.lead": "Explore the four published technical guides covering stope geometry, stability, dilution, and reserve classification:",
      "artCb.guides.calcAll": "All 5 Interactive Calculators →",
      "artCb.guides.ep01En": "EP 01 · What is Hydraulic Radius (HR) & ERF?",
      "artCb.guides.ep01Sub": "Stope wall geometry, spans & pillar sizing",
      "artCb.guides.ep02En": "EP 02 · What is Stability Number (N′)?",
      "artCb.guides.ep02Sub": "Rock mass competency Q′, stress, joint & gravity factors",
      "artCb.guides.ep03En": "EP 03 · What is ELOS & Stope Dilution?",
      "artCb.guides.ep03Sub": "Wall overbreak, dilution denominators & head grade impact",
      "artCb.guides.ep04En": "EP 04 · Mineral Resources vs. Ore Reserves",
      "artCb.guides.ep04Sub": "JORC classification, Modifying Factors & 10.0 → 6.0 Mt funnel",

      "artCb.gloss.title": "Related Glossary Entries",
      "artCb.gloss.lead": "Jump straight to concise bilingual definitions in the 800-term glossary:",
      "artCb.gloss.allBtn": "Explore Full 800-Term Glossary →",

      "artCb.refs.kicker": "Public Rock Mechanics & Ground Support Textbooks",
      "artCb.refs.title": "Further Reading",
      "artCb.refs.disclaimer": "Disclaimer: This guide is an independent educational resource summarising public textbook concepts on underground cable bolting. All schematics are not to scale and the worked suspension numbers are fictional teaching figures. It contains no company, mine, or proprietary design standard and does not constitute geotechnical engineering design advice."
    },

    "zh-Hans": {
      // Document metadata
      "meta.title.articleCb": "什么是地下矿山锚索支护（Cable Bolting）？构造、注浆与悬吊原理详解 | 杨志 Zhi (Alex) Yang",
      "meta.desc.articleCb": "系统讲解地下矿山锚索支护（Cable Bolting）：与锚杆的核心区别、15.2 mm 七股钢绞线与光面/球节（鸟笼型）锚索构造、水泥注浆与水灰比、悬吊传力原理、三种破坏模式、864 kN → 5 根锚索虚构教学算例与 FAQ。",

      // Breadcrumb & Hero
      "artCb.bc.aria": "面包屑导航",
      "artCb.bc.home": "首页",
      "artCb.bc.series": "《矿业术语精讲》",
      "artCb.bc.current": "什么是锚索支护？",

      "artCb.hero.kicker": "技术长文 · 配套《矿业术语精讲》第 06 集",
      "artCb.hero.title": "什么是地下矿山锚索支护（Cable Bolting）？",
      "artCb.hero.lead": "基于公开岩石力学教材与地下支护原理，系统讲清长尺寸柔性锚索如何在锚杆长度不足的采场顶板、交叉口与眉线发挥深部加固作用：拆解 15.2 mm 七股钢绞线、光面与球节（鸟笼型）锚索、水泥注浆与水灰比、悬吊传力与三大破坏模式，并配 864 kN → 5 根锚索虚构教学算例、常见误区与 FAQ。",

      "artCb.meta.authorLabel": "作者",
      "artCb.meta.authorVal": "杨志 Zhi (Alex) Yang · 高级岩土工程师",
      "artCb.meta.updatedLabel": "发布时间",
      "artCb.meta.updatedVal": "2027 年 1 月",
      "artCb.meta.readLabel": "阅读时长",
      "artCb.meta.readVal": "约 10 分钟",
      "artCb.meta.companion": "第 06 集 · 锚索支护",

      "artCb.disclaimer": "独立科普指南：本文仅基于公开岩石力学教材与通用支护原理编写，所有示意图均非按比例，文中所列悬吊算例全部为虚构教学数字；不包含任何公司、矿山内部数据或设计标准，亦不构成现场工程设计指导。",

      // TOC & Sidebar
      "artCb.toc.header": "本页目录",
      "artCb.toc.mobileLabel": "跳转至章节",
      "artCb.toc.01": "定义、用途与锚杆对比",
      "artCb.toc.02": "锚索构造、类型与注浆工艺",
      "artCb.toc.03": "悬吊原理与三大破坏模式",
      "artCb.toc.04": "虚构教学算例（864 kN → 5 根）",
      "artCb.toc.05": "常见误区（5 条）",
      "artCb.toc.06": "常见问题 FAQ",
      "artCb.toc.07": "第 06 集视频与参考文献",

      "artCb.aside.navAria": "文章导航与相关工具",

      "artCb.side.refHeader": "速查卡片",
      "artCb.side.refStatus": "第 06 集",
      "artCb.side.refNote": "常用 15.2 mm 七股钢绞线（光面或球节型）· 全长水泥注浆。虚构算例：4 × 4 × 2 m × 27 kN/m³ = 864 kN ÷ 180 kN = 4.8 → 5 根（约 1.8 × 1.8 m）。",
      "artCb.side.calcCta": "浏览全部 5 款岩土互动计算器 →",

      "artCb.side.glossaryHeader": "相关术语词条",
      "artCb.side.glossaryAll": "浏览全部 800 条双语术语 →",

      // Section 01: Definition & Applications
      "artCb.s1.kicker": "第一节 · 定义与用途",
      "artCb.s1.title": "什么是锚索支护？什么时候锚杆不够用？",
      "artCb.s1.cardHeader": "悬吊原理核心概念——松动自重平衡",
      "artCb.s1.cardBadge": "深部围岩加固",
      "artCb.s1.tileWtLabel": "顶板松动区岩体自重",
      "artCb.s1.tileWtMath": "W = L × B × h × γ",
      "artCb.s1.tileCountLabel": "悬吊示意所需锚索根数",
      "artCb.s1.varW": "待悬吊的顶板松动岩体自重（kN）",
      "artCb.s1.varDim": "松动区平面长、宽与松动深度（m）",
      "artCb.s1.varGamma": "围岩容重（kN/m³）",
      "artCb.s1.varTw": "单根锚索工作荷载取值（kN），根数 n 向上取整",

      "artCb.s1.t1Header": "表 1 · 锚索（Cable Bolt）与锚杆（Rock Bolt）核心对比",
      "artCb.s1.t1Badge": "支护分工对比",
      "artCb.s1.colDim": "对比维度",
      "artCb.s1.colRb": "锚杆（一次支护）",
      "artCb.s1.colCb": "锚索（深部 / 二次支护）",
      "artCb.s1.r1Dim": "长度与加固深度",
      "artCb.s1.r1Rb": "长度受巷道净高限制，主要加固靠近岩面的浅层松动圈",
      "artCb.s1.r1Cb": "尺寸更长，可穿越较厚松动区，深入上方稳定岩层形成深部锚固",
      "artCb.s1.r2Dim": "柔性特征",
      "artCb.s1.r2Rb": "刚性钢筋或管状杆体，安装时无法大幅弯曲",
      "artCb.s1.r2Cb": "盘卷运输的柔性多股钢绞线，在有限净空下也能送入深孔",
      "artCb.s1.r3Dim": "锚固与注浆方式",
      "artCb.s1.r3Rb": "摩擦贴壁、快凝树脂药卷、机械胀壳或短孔注浆",
      "artCb.s1.r3Cb": "通常沿钻孔全长灌注水泥浆（全长注浆握裹）",
      "artCb.s1.r4Dim": "预紧与受力模式",
      "artCb.s1.r4Rb": "多具备一定预紧（主动支护）或安装即刻摩擦受力",
      "artCb.s1.r4Cb": "多为无预紧（被动支护，随围岩变形发挥作用），也可待浆液养护后张拉",
      "artCb.s1.r5Dim": "典型应用场景",
      "artCb.s1.r5Rb": "掘进后紧跟工作面，与金属网、喷射混凝土构成一次支护",
      "artCb.s1.r5Cb": "采场顶板（back）、大跨交叉口、出矿眉线（brow）与采场上盘预支护",
      "artCb.s1.t1Note": "整理自公开地下岩石力学教材（Hutchinson & Diederichs, 1996；Hoek 等, 1995）。锚索用于补充和深化一次支护，不能替代锚杆与表面支护。",

      // Section 02: Construction, Types & Grouting
      "artCb.s2.kicker": "第二节 · 构造、类型与注浆",
      "artCb.s2.title": "锚索构造拆解：七股钢绞线、球节（鸟笼）、锁具与水泥注浆",
      "artCb.s2.figHeader": "图 01 · 锚索钻孔剖面构造与 15.2 mm 七股钢绞线截面示意",
      "artCb.s2.figScale": "示意图 — 非按比例",
      "artCb.s2.figSvgTitle": "示意图（非按比例）：展示钻孔内全长注浆锚索构造，包含光面钢绞线、球节（鸟笼型）钢绞线、水泥浆包裹、注浆管、排气管、托盘、锚索锁具以及 15.2 mm 七股钢绞线放大横截面",
      "artCb.s2.svgTopLabel": "锚索剖面构造 · 钻孔灌浆剖面与 15.2 mm 七股钢绞线截面",
      "artCb.s2.svgPlain": "光面钢绞线",
      "artCb.s2.svgPlainSub": "靠黏结与摩阻传力",
      "artCb.s2.svgBulb": "球节（鸟笼型）",
      "artCb.s2.svgBulbSub": "增强水泥浆机械咬合",
      "artCb.s2.svgBreather": "排气管",
      "artCb.s2.svgBreatherSub": "孔底排气验满",
      "artCb.s2.svgPlate": "托盘",
      "artCb.s2.svgPlateSub": "贴紧岩面",
      "artCb.s2.svgGrout": "水泥注浆体",
      "artCb.s2.svgGroutSub": "沿钻孔全长握裹",
      "artCb.s2.svgGroutTube": "注浆管",
      "artCb.s2.svgGroutTubeSub": "泵送受控水灰比浆液",
      "artCb.s2.svgLock": "锁具（套筒+夹片）",
      "artCb.s2.svgLockSub": "孔口锁固（或螺母）",
      "artCb.s2.svgInsetTitle": "横截面放大",
      "artCb.s2.svgInsetSub": "七股钢绞线 · 15.2 mm",
      "artCb.s2.svgLeg1": "1 根中心丝 + 6 根外丝",
      "artCb.s2.svgLeg2": "环向水泥浆握裹层",
      "artCb.s2.svgLeg3": "岩石钻孔孔壁",
      "artCb.s2.svgFooter": "示意图 — 非按比例 · 教材通用锚索构造示意",
      "artCb.s2.figCap": "图 1（示意图 — 非按比例）：15.2 mm 七股钢绞线锚索的钻孔纵向剖面及放大横截面，对比光面与球节（鸟笼型）构造，并标注全长水泥注浆、注浆管/排气管、托盘及套筒夹片锁具位置。",
      "artCb.s2.subTypes": "光面与球节（鸟笼型）、单/双股及孔口配件",
      "artCb.s2.subGrout": "水泥注浆、水灰比概念与灌浆方式",

      "artCb.s2.t2Header": "表 2 · 常见锚索类型配置与灌浆方式一览",
      "artCb.s2.t2Badge": "公开教材常识",
      "artCb.s2.colComp": "构件 / 工艺",
      "artCb.s2.colHow": "典型配置方式",
      "artCb.s2.colWhy": "工程作用",
      "artCb.s2.c1Name": "光面 vs. 球节（鸟笼）",
      "artCb.s2.c1How": "光滑 15.2 mm 七股钢绞线 vs. 间隔撑开成鼓包（鸟笼）的球节钢绞线",
      "artCb.s2.c1Why": "球节与水泥浆形成机械咬合，在围岩松弛条件下显著提升握裹刚度",
      "artCb.s2.c2Name": "单股 vs. 双股锚索",
      "artCb.s2.c2How": "单孔内安装 1 根或并排安装 2 根钢绞线",
      "artCb.s2.c2Why": "双股可在同一钻孔内成倍提高钢绞线抗拉能力，常用于高荷载眉线与大跨顶板",
      "artCb.s2.c3Name": "托盘 + 锁具 / 螺母",
      "artCb.s2.c3How": "钢托盘贴紧岩面，外侧以锥形套筒+夹片（barrel & wedge）或螺母锁紧",
      "artCb.s2.c3Why": "将孔口与金属网/喷层连成整体，托住表层松动岩块",
      "artCb.s2.c4Name": "排气管法（Breather Tube）",
      "artCb.s2.c4How": "孔口封堵配短注浆管，另设通至孔底的长排气管",
      "artCb.s2.c4Why": "便于上向孔排出空气，待排气管返出浓浆即判断灌浆饱满",
      "artCb.s2.c5Name": "孔底注浆管法（Grout Tube）",
      "artCb.s2.c5How": "注浆管直插孔底，泵送不自流稠浆并由孔底向孔口逐段灌满（或边抽管边注）",
      "artCb.s2.c5Why": "低水灰比稠浆自孔底向外推排空气，减少孔内空腔",
      "artCb.s2.t2Note": "无论采用排气管法还是孔底注浆管法，保证全孔注浆饱满、不留空气空腔，都是实现有效荷载传递的前提。",

      // Section 03: Mechanics & Failure Modes
      "artCb.s3.kicker": "第三节 · 工作原理与破坏模式",
      "artCb.s3.title": "锚索如何工作？全长注浆悬吊传力与三种破坏模式",
      "artCb.s3.figHeader": "图 02 · 锚索悬吊原理、荷载传递与 5 根布置概念示意",
      "artCb.s3.figScale": "示意图 — 非按比例",
      "artCb.s3.figSvgTitle": "示意图（非按比例）：展示长锚索穿越 2 m 顶板松动区（虚构 4 m × 4 m 平面、自重 864 kN）锚固至上方稳定岩层的悬吊传力原理，并与较短的一次锚杆对比，附 5 根锚索平面布置与三种破坏模式摘要",
      "artCb.s3.svgTopLabel": "悬吊原理示意 · 经全长注浆把松动顶板自重传递至上方稳定岩层",
      "artCb.s3.svgStable": "上方稳定完整岩层（锚固段）",
      "artCb.s3.svgBondUp": "注浆握裹传递 → 向上悬吊拉力",
      "artCb.s3.svgLoose": "顶板松动区",
      "artCb.s3.svgWeight": "自重 W = 864 kN（虚构）",
      "artCb.s3.svgShortRb": "较短一次锚杆",
      "artCb.s3.svgLongCb": "深部全长注浆锚索",
      "artCb.s3.svgSpan": "4 m × 4 m 顶板松动区",
      "artCb.s3.svgPlanTitle": "平面布置（虚构示意）",
      "artCb.s3.svgPlanSub": "5 根 · 约 1.8 m × 1.8 m",
      "artCb.s3.svgPlanDim": "4 m × 4 m（16 m²）",
      "artCb.s3.svgFailTitle": "三种典型破坏模式",
      "artCb.s3.svgF1": "钢绞线拉断（strand）",
      "artCb.s3.svgF2": "注浆握裹滑移（grout）",
      "artCb.s3.svgF3": "孔口托盘/锁具失效",
      "artCb.s3.svgFooter": "虚构教学数字 · 示意图 — 非按比例 · 严禁直接用于现场设计",
      "artCb.s3.figCap": "图 2（示意图 — 非按比例）：长锚索穿越 2 m 顶板松动区锚固于上方稳定岩层，将松动岩体自重悬吊至深部稳定围岩；同时对比长度不足的一次锚杆。图中 4 m × 4 m × 2 m（864 kN）与 5 根（约 1.8 m × 1.8 m）均为虚构教学示意。",
      "artCb.s3.insightTitle": "锚索支护如何串联《矿业术语精讲》前四篇长文",

      // Section 04: Fictional Worked Example
      "artCb.s4.kicker": "第四节 · 虚构教学算例",
      "artCb.s4.title": "悬吊 4 m × 4 m × 2 m 顶板松动区需要几根锚索？（虚构教学数字）",
      "artCb.s4.workedHeader": "虚构教学分步复算——顶板悬吊原理示意",
      "artCb.s4.workedBadge": "虚构教学示意（FICTIONAL）",
      "artCb.s4.step1Tag": "第 01 步",
      "artCb.s4.step1Title": "计算顶板松动区体积（4 m × 4 m，深度 2 m）",
      "artCb.s4.step2Tag": "第 02 步",
      "artCb.s4.step2Title": "按岩石容重 γ = 27 kN/m³ 计算松动岩体自重",
      "artCb.s4.step3Tag": "第 03 步",
      "artCb.s4.step4Tag": "第 04 步",
      "artCb.s4.step4Title": "按约 1.8 m × 1.8 m 间距示意覆盖 4 m × 4 m 区域",
      "artCb.s4.mVol": "松动区体积",
      "artCb.s4.mWeight": "松动自重（W）",
      "artCb.s4.mCount": "所需锚索根数",
      "artCb.s4.mSpacing": "示意布置间距",

      "artCb.s4.t3Header": "表 3 · 虚构教学算例复算核对表（864 kN → 5 根锚索）",
      "artCb.s4.t3Badge": "虚构算例 · 可复算",
      "artCb.s4.colParam": "步骤 / 参数",
      "artCb.s4.colExpr": "计算式",
      "artCb.s4.colVal": "结果",
      "artCb.s4.g1Name": "顶板松动区平面面积",
      "artCb.s4.g2Name": "松动区体积",
      "artCb.s4.g3Name": "松动岩体自重",
      "artCb.s4.g4Name": "所需锚索数量（单根 180 kN）",
      "artCb.s4.g4Res": "5 根锚索",
      "artCb.s4.g5Name": "示意布置间距",
      "artCb.s4.g5Res": "覆盖 4 m × 4 m 区域",
      "artCb.s4.t3Note": "以上全部数字仅属于本篇虚构教学算例，用于演示悬吊原理的受力平衡计算，严禁直接套用于任何实际矿山支护设计。",

      // Section 05: Common Misconceptions
      "artCb.s5.kicker": "第五节 · 避坑指南",
      "artCb.s5.title": "关于地下锚索支护的五个常见误区",
      "artCb.s5.m1Title": "以为打了锚索就可以替代一次锚杆和表面支护",
      "artCb.s5.m2Title": "为了好泵送而在水泥浆里随意多加水",
      "artCb.s5.m3Title": "把光面钢绞线和球节（鸟笼型）锚索当成完全等效",
      "artCb.s5.m4Title": "忽视孔口托盘、套筒夹片锁具或孔内排气饱满度",

      // Section 06: FAQ (4 Items)
      "artCb.s6.kicker": "第六节 · 常见问题",
      "artCb.s6.title": "常见问题解答（FAQ）",
      "artCb.s6.q1": "锚索（Cable Bolt）与锚杆（Rock Bolt）最主要的区别是什么？",
      "artCb.s6.q2": "为什么现场常选用球节（鸟笼型）锚索而不是光面钢绞线锚索？",
      "artCb.s6.q3": "水泥注浆如何让锚索传递荷载？为什么水灰比如此关键？",
      "artCb.s6.q4": "锚索有哪些主要破坏模式？只算顶板松动自重够用来做设计吗？",

      // Section 07: Companion Episode 06, Related Guides, Glossary & References
      "artCb.s7.kicker": "第七节 · 配套视频与术语",
      "artCb.s7.title": "第 06 集视频、关联长文、术语表与参考文献",
      "artCb.ep.badge": "第 06 集",
      "artCb.ep.meta": "约 6 分钟 · 英文 · 围岩支护",
      "artCb.ep.title": "锚索支护（Cable Bolting）——深部围岩加固与悬吊原理",
      "artCb.ep.imgAlt": "第 06 集示意图（非按比例）：展示锚索钻孔剖面构造（七股钢绞线、球节、水泥注浆、托盘与锁具）及顶板松动区悬吊传力原理",
      "artCb.ep.ytSoon": "YouTube · 2027 年上线",
      "artCb.ep.liSoon": "LinkedIn · 2027 年上线",
      "artCb.ep.seriesBtn": "前往《矿业术语精讲》系列页面 →",

      "artCb.guides.title": "《矿业术语精讲》已上线前四篇技术长文",
      "artCb.guides.lead": "串联阅读采场几何、稳定数、贫化指标与资源储量分类四篇深度技术长文：",
      "artCb.guides.calcAll": "浏览全部 5 款互动计算器 →",
      "artCb.guides.ep01En": "第 01 集 · 什么是水力半径（HR）与 ERF？",
      "artCb.guides.ep01Sub": "采场暴露面几何、跨度尺度与矿柱尺寸",
      "artCb.guides.ep02En": "第 02 集 · 什么是稳定数（N′）？",
      "artCb.guides.ep02Sub": "岩体质量 Q′、应力、节理产状与重力因子",
      "artCb.guides.ep03En": "第 03 集 · 什么是 ELOS 与采场贫化？",
      "artCb.guides.ep03Sub": "壁面超挖厚度、双贫化分母口径与品位稀释",
      "artCb.guides.ep04En": "第 04 集 · 矿产资源量与矿石储量有什么区别？",
      "artCb.guides.ep04Sub": "JORC 分类阶梯、转换因素与 10.0 → 6.0 Mt 漏斗",

      "artCb.gloss.title": "相关双语术语词条",
      "artCb.gloss.lead": "点击下方词条，直接跳转至 800 词双语术语表对应条目：",
      "artCb.gloss.allBtn": "浏览完整 800 条双语术语表 →",

      "artCb.refs.kicker": "公开岩石力学与支护经典教材",
      "artCb.refs.title": "延伸阅读与参考文献",
      "artCb.refs.disclaimer": "免责声明：本文为独立教育科普文章，仅整理公开岩石力学教材与通用地下支护原理；所有图形均为非按比例示意，悬吊算例数字全部为虚构教学数字，不包含任何公司、矿山或内部设计标准，不得作为现场岩土工程设计依据。"
    }
  };

  /**
   * Trusted static HTML strings for prose paragraphs and FAQ answers that include
   * semantic inline emphasis, code spans, and verified internal links.
   */
  var ARTICLE_HTML = {
    en: {
      "artCb.side.refLine":
        "W = L × B × h × γ → n = ⌈W ÷ T<sub>w</sub>⌉",
      "artCb.s1.tileCountMath":
        "n = ⌈ W ÷ T<sub>w</sub> ⌉",
      "artCb.s1.p1":
        "In underground hard-rock mining, a <strong><a href=\"../../mining-terms.html#term-cable-bolt\">cable bolt</a></strong> is a long, flexible, high-tensile steel strand grouted into a drilled borehole to provide deep <strong><a href=\"../../mining-terms.html#term-ground-reinforcement\">ground reinforcement</a></strong>. Unlike rigid <strong><a href=\"../../mining-terms.html#term-rock-bolt\">rock bolts</a></strong> — whose practical length is restricted by the height of the heading or drive — a coiled steel cable strand can bend around tight headroom and be pushed deep into boreholes extending far beyond the immediate fractured skin of an excavation.",
      "artCb.s1.p2":
        "Because of this deep reach, cable bolting is the standard form of <strong><a href=\"../../mining-terms.html#term-secondary-support\">secondary support</a></strong> (and pre-support before production blasting) wherever standard <a href=\"../../mining-terms.html#term-primary-support\">primary support</a> rock bolts are too short to anchor past a loosened zone or large structural block. Textbook underground applications include wide open-<strong><a href=\"../../mining-terms.html#term-stope\">stope</a></strong> <strong><a href=\"../../mining-terms.html#term-back\">backs</a></strong> (roofs), three-way and four-way haulage intersections where effective span widens, heavily loaded <strong><a href=\"../../mining-terms.html#term-drawpoint\">drawpoint</a></strong> <strong><a href=\"../../mining-terms.html#term-brow\">brows</a></strong> exposed to <a href=\"../../mining-terms.html#term-stress-concentration\">stress concentration</a> and blast damage, and inclined stope <strong><a href=\"../../mining-terms.html#term-hangingwall\">hangingwalls</a></strong> reinforced to limit <a href=\"../../mining-terms.html#term-dilution\">dilution</a> and prevent a <strong><a href=\"../../mining-terms.html#term-fall-of-ground\">fall of ground</a></strong>.",

      "artCb.s2.p1":
        "At the heart of most mining cable bolts is high-tensile prestressing steel made as a <strong>7-wire steel strand</strong> — one straight central king wire wrapped helically by six outer wires, most commonly in a nominal <strong>15.2 mm</strong> diameter. Because seven individual steel wires twist together around a common axis, the strand combines high axial tensile strength with enough bending flexibility to be spooled onto a reel and pushed into long overhead boreholes.",
      "artCb.s2.li1":
        "<strong>Plain strand vs. <a href=\"../../mining-terms.html#term-bulbed-cable-bolt\">bulbed (birdcage) strand</a>:</strong> Plain strand has a smooth external profile and develops bond mainly through cement adhesion and radial clamping against the borehole wall — making its pull-out resistance sensitive to stress relaxation and grout quality. A <strong>bulbed strand</strong> (often described as a <em>birdcage</em> or modified-geometry strand) mechanically opens the six outer wires at regular intervals along the tendon, letting cured cement grout fill and mechanically interlock with each bulb for markedly higher bond stiffness and load transfer in jointed ground.",
      "artCb.s2.li2":
        "<strong>Single strand vs. twin strand:</strong> A single-strand installation places one 15.2 mm cable in each borehole. Where higher capacity is required per drilled hole — such as major haulage intersections or heavily loaded <a href=\"../../mining-terms.html#term-drawpoint\">drawpoint</a> <a href=\"../../mining-terms.html#term-brow\">brows</a> — two strands are installed together in a slightly larger borehole as a <strong>twin-strand cable bolt</strong>, doubling the steel tensile capacity per borehole.",
      "artCb.s2.li3":
        "<strong>Collar hardware (<a href=\"../../mining-terms.html#term-bearing-plate\">bearing plate</a> + <a href=\"../../mining-terms.html#term-barrel-and-wedge\">barrel &amp; wedge</a> or nut):</strong> Where cable bolts are plated at the excavation face, a steel bearing plate sits flush against the rock (or over <a href=\"../../mining-terms.html#term-wire-mesh\">wire mesh</a> and <a href=\"../../mining-terms.html#term-shotcrete\">shotcrete</a>) and is locked by a tapered steel barrel containing segmented gripping wedges — or a threaded nut assembly on specialty threaded anchors. Under tension or collar jacking, the wedges draw deeper into the tapered barrel and clamp the strand tightly against the plate.",
      "artCb.s2.p2":
        "Full-column <strong><a href=\"../../mining-terms.html#term-grouting\">grouting</a></strong> with Portland cement slurry is what turns a loose steel wire inside a hole into a load-carrying rock reinforcement element. The single most decisive quality variable in textbook cable bolting is the <strong><a href=\"../../mining-terms.html#term-water-cement-ratio\">water-cement ratio</a></strong> (the mass of mixing water divided by the mass of cement). A controlled, lower water-cement ratio yields a thick, creamy paste with minimal bleed water, higher cured strength, and superior grout-to-strand bond; adding excess water to make pumping easier creates bleed channels, shrinkage voids, and sharp losses in bond capacity.",
      "artCb.s2.p3":
        "In practice, a positive-displacement <strong><a href=\"../../mining-terms.html#term-grout-pump\">grout pump</a></strong> delivers the cement mix through tubing taped along the cable. Two classic textbook grouting setups are used depending on grout thickness and hole orientation:",

      "artCb.s3.p1":
        "Most underground cable bolts act primarily as untensioned, <strong><a href=\"../../mining-terms.html#term-passive-support\">passive support</a></strong> (though they can also be post-tensioned at the collar once grout cures to provide <a href=\"../../mining-terms.html#term-active-support\">active</a> clamping). When an excavation opens and fractured rock along <strong><a href=\"../../mining-terms.html#term-discontinuity\">discontinuities</a></strong> begins to relax or separate downward, movement across the open cracks stretches the embedded cable strand. Shear bond along the cement grout transfers that downward deadweight from the loosened block into the steel strand, and then back out through the grout into the <strong>competent, stable rock</strong> above — the classic <strong>suspension</strong> principle.",
      "artCb.s3.p2":
        "Because load travels along the grout column, a cable bolt only works when <strong>all three links in the load path</strong> hold together. In rock mechanics textbooks, cable bolt failures fall into three classic modes:",
      "artCb.s3.f1":
        "<strong>1. Strand tensile rupture:</strong> Axial tensile demand exceeds the steel strand’s ultimate tensile capacity — for example, under severe rock-mass deformation, heavy wedge deadweight, shear kinking across a sharp joint, or corrosion loss of steel cross-section.",
      "artCb.s3.f2":
        "<strong>2. Grout bond slip:</strong> Shear bond breaks down along the steel–grout interface (most common in plain strand, overly watery grout, or stress-relaxed rock) or the grout–rock interface, allowing the strand to pull through the grout column before the steel reaches full capacity. Adequate embedment length on <em>both</em> sides of a fracture — inside the loosened block and deep inside the stable anchorage zone — is critical.",
      "artCb.s3.f3":
        "<strong>3. Collar / plate failure:</strong> Failure at the exposed rock face — including an unseated or corroded <a href=\"../../mining-terms.html#term-barrel-and-wedge\">barrel and wedge</a>, bent or undersized <a href=\"../../mining-terms.html#term-bearing-plate\">bearing plate</a>, or rock <a href=\"../../mining-terms.html#term-unravelling\">unravelling</a> behind the plate — permitting near-face slabs to detach around the collar even while the deeper grouted tendon remains intact.",
      "artCb.s3.insightBody":
        "In underground open-stope engineering, cable bolting links directly back to the earlier guides in this series: widening an exposed stope back or wall raises its <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR)</a> (Episode 01), while weaker jointed rock lowers its <a href=\"../what-is-stability-number/\">Modified Stability Number (N′)</a> (Episode 02) — pushing the surface into the supported (cable-bolted) zone of the empirical Stability Graph. Pre-supporting hangingwalls and brows with cable bolts helps curb wall sloughage and <a href=\"../what-is-elos/\">ELOS / Stope Dilution</a> (Episode 03), and those ground support requirements feed straight into the Mining Modifying Factor that converts <a href=\"../resource-vs-reserve/\">Mineral Resources into Ore Reserves</a> (Episode 04).",

      "artCb.s4.p1":
        "To illustrate how the <strong>suspension principle</strong> translates into a conceptual cable bolt count, consider a <strong>purely fictional teaching example</strong> (not from any real mine, company, or site standard). Suppose an underground excavation back has a loosened roof zone measuring <strong>4 m × 4 m</strong> in plan and <strong>2 m</strong> in depth, with a host-rock unit weight of <strong>27 kN/m³</strong>, and each single cable bolt is assigned a conceptual working load of <strong>180 kN</strong>.",
      "artCb.s4.step1Eq":
        "V = 4 m × 4 m × 2 m = <span class=\"eq-result\">32 m³</span> (plan area A = 16 m²)",
      "artCb.s4.step2Eq":
        "W = 32 m³ × 27 kN/m³ = <span class=\"eq-result\">864 kN</span>",
      "artCb.s4.step3Title":
        "Divide by single-bolt working load (T<sub>w</sub> = 180 kN) and round up",
      "artCb.s4.step3Eq":
        "n = 864 kN ÷ 180 kN = 4.8 → <span class=\"eq-result\">5 cable bolts</span>",
      "artCb.s4.step4Eq":
        "Approximate spacing <span class=\"eq-result\">~1.8 m × 1.8 m</span> (3.24 m²/bolt × 5 = 16.2 m² ≥ 16 m²)",
      "artCb.s4.workedNote":
        "<strong>Important engineering caveat:</strong> This fictional calculation illustrates only the basic <em>deadweight suspension principle</em>. Real underground <a href=\"../../mining-terms.html#term-support-pattern\">support pattern</a> design must additionally evaluate mapped <a href=\"../../mining-terms.html#term-discontinuity\">discontinuities</a>, kinematically feasible <a href=\"../../mining-terms.html#term-wedge-failure\">wedge failure</a> blocks, stress redistribution, dynamic/blast demand, anchorage embedment length above the failure horizon, grout quality control, and site <a href=\"../../mining-terms.html#term-pull-test\">pull tests</a> under the mine’s <a href=\"../../mining-terms.html#term-ground-control-management-plan\">Ground Control Management Plan (GCMP)</a>.",

      "artCb.s5.m1Body":
        "Cable bolts are installed on wider spacings to reinforce deep blocks, not to retain small fragments between collars. Without <a href=\"../../mining-terms.html#term-primary-support\">primary support</a> (<a href=\"../../mining-terms.html#term-rock-bolt\">rock bolts</a>) and continuous <a href=\"../../mining-terms.html#term-surface-support\">surface support</a> (<a href=\"../../mining-terms.html#term-wire-mesh\">wire mesh</a> or <a href=\"../../mining-terms.html#term-shotcrete\">shotcrete</a>), jointed rock can still unravel between cables and undermine bearing plates.",
      "artCb.s5.m2Body":
        "Because cable bolt performance relies on shear transfer along the grout column, raising the <a href=\"../../mining-terms.html#term-water-cement-ratio\">water-cement ratio</a> for easier pumping is one of the fastest ways to degrade capacity. Excess water creates bleed pockets, shrinkage, and weak grout that lets the strand slip far below its steel strength.",
      "artCb.s5.m3Body":
        "Although both use high-tensile 7-wire steel strand, their bond mechanics differ sharply. When excavation stress relaxes around a stope wall or brow, plain strand can lose radial confinement and slip, whereas a <a href=\"../../mining-terms.html#term-bulbed-cable-bolt\">bulbed cable bolt</a> maintains mechanical interlock with the surrounding cement grout.",
      "artCb.s5.m4Body":
        "Even strong steel strand fails to protect an excavation if trapped air voids leave part of the borehole ungrouted, or if a poorly seated <a href=\"../../mining-terms.html#term-bearing-plate\">bearing plate</a> and <a href=\"../../mining-terms.html#term-barrel-and-wedge\">barrel-and-wedge</a> lock allow shallow rock slabs to detach right at the collar.",
      "artCb.s5.m5Title":
        "Treating simple deadweight arithmetic (W ÷ T<sub>w</sub>) as a complete support design",
      "artCb.s5.m5Body":
        "Dividing a block’s deadweight by a single-bolt working load explains the suspension concept, but real design also checks <a href=\"../../mining-terms.html#term-discontinuity\">discontinuity</a> orientations, asymmetric <a href=\"../../mining-terms.html#term-wedge-failure\">wedge failure</a> kinematics, adequate embedment length into competent rock, installation QA/QC, and field <a href=\"../../mining-terms.html#term-pull-test\">pull tests</a>.",

      "artCb.s6.a1":
        "A <a href=\"../../mining-terms.html#term-rock-bolt\">rock bolt</a> is a relatively short, rigid steel bar or tube installed as <a href=\"../../mining-terms.html#term-primary-support\">primary support</a>, with length restricted by excavation headroom. A <a href=\"../../mining-terms.html#term-cable-bolt\">cable bolt</a> is a long, flexible multi-wire steel strand (commonly 15.2 mm seven-wire strand) that can be coiled and fed into deep boreholes across stope <a href=\"../../mining-terms.html#term-back\">backs</a>, intersections, and <a href=\"../../mining-terms.html#term-brow\">brows</a>. Cable bolts are typically fully encapsulated in cement grout as <a href=\"../../mining-terms.html#term-passive-support\">passive</a> <a href=\"../../mining-terms.html#term-secondary-support\">secondary reinforcement</a>, though they can also be post-tensioned at the collar where required.",
      "artCb.s6.a2":
        "Plain-strand cable bolts rely primarily on cement-steel adhesion and radial confinement, so their bond resistance can drop significantly if the surrounding rock mass relaxes or grout quality varies. <a href=\"../../mining-terms.html#term-bulbed-cable-bolt\">Bulbed (birdcage) cable bolts</a> mechanically open the outer steel wires at intervals along the strand so the cured cement grout forms a positive mechanical interlock, delivering higher bond stiffness and pull-out resistance in jointed or low-confinement ground.",
      "artCb.s6.a3":
        "Full-column cement <a href=\"../../mining-terms.html#term-grouting\">grout</a> bonds the steel strand continuously to the borehole wall so that as loosened rock moves downward, load transfers through shear along the grout-rock and grout-steel interfaces into stable rock deeper above. Controlling the <a href=\"../../mining-terms.html#term-water-cement-ratio\">water-cement ratio</a> is critical: too much water produces bleed, shrinkage voids, and weak bond strength, whereas too little water makes the mix difficult to pump cleanly through the grout tube and breather tube system.",
      "artCb.s6.a4":
        "The three primary failure modes are steel strand tensile rupture, bond slip along the grout interface, and collar failure at the <a href=\"../../mining-terms.html#term-bearing-plate\">bearing plate</a> or <a href=\"../../mining-terms.html#term-barrel-and-wedge\">barrel-and-wedge</a> lock. Simple deadweight suspension arithmetic only illustrates force equilibrium; real underground <a href=\"../../mining-terms.html#term-ground-support\">ground support</a> design must also evaluate geological <a href=\"../../mining-terms.html#term-discontinuity\">discontinuities</a>, structural <a href=\"../../mining-terms.html#term-wedge-failure\">wedge</a> geometry, required embedment length into competent rock, stress changes, and field <a href=\"../../mining-terms.html#term-pull-test\">pull tests</a>.",

      "artCb.ep.summary":
        "Companion episode in the <strong>Mining Terms Masterclass</strong> series — visually breaking down flexible 15.2 mm seven-wire steel strands, plain vs. bulbed geometry, cement grouting, suspension load transfer across wide backs and brows, and three classic failure modes."
    },

    "zh-Hans": {
      "artCb.side.refLine":
        "W = L × B × h × γ → n = ⌈W ÷ T<sub>w</sub>⌉",
      "artCb.s1.tileCountMath":
        "n = ⌈ W ÷ T<sub>w</sub> ⌉",
      "artCb.s1.p1":
        "在地下硬岩矿山中，<strong><a href=\"../../mining-terms.html#term-cable-bolt\">锚索（Cable Bolt）</a></strong>是指注浆锚固在深钻孔中的长尺寸、高强度柔性钢绞线支护构件，用于提供深部<strong><a href=\"../../mining-terms.html#term-ground-reinforcement\">围岩加固</a></strong>。常规刚性<strong><a href=\"../../mining-terms.html#term-rock-bolt\">锚杆（Rock Bolt）</a></strong>的可用长度往往受巷道净高限制，而盘卷成盘的柔性钢绞线能够在有限空间内弯曲送入深孔，轻松穿透开挖面附近的松动圈，锚固到深部完整稳定岩层中。",
      "artCb.s1.p2":
        "正因具备深部锚固能力，锚索广泛用作<strong><a href=\"../../mining-terms.html#term-secondary-support\">二次支护</a></strong>（或在回采爆破前实施超前预支护），专门解决普通<a href=\"../../mining-terms.html#term-primary-support\">一次支护</a>锚杆长度不够的场景。经典应用包括大跨度<strong><a href=\"../../mining-terms.html#term-stope\">采场</a></strong><strong><a href=\"../../mining-terms.html#term-back\">顶板（back）</a></strong>、等效跨度显著放大的巷道交叉口、承受<a href=\"../../mining-terms.html#term-stress-concentration\">应力集中</a>与爆破扰动的<strong><a href=\"../../mining-terms.html#term-drawpoint\">出矿口</a></strong><strong><a href=\"../../mining-terms.html#term-brow\">眉线（brow）</a></strong>，以及需要控制围岩垮落与<a href=\"../../mining-terms.html#term-dilution\">贫化</a>、防范<strong><a href=\"../../mining-terms.html#term-fall-of-ground\">冒顶片帮</a></strong>的倾斜采场<strong><a href=\"../../mining-terms.html#term-hangingwall\">上盘</a></strong>。",

      "artCb.s2.p1":
        "矿用锚索的核心受力构件通常是预应力高强<strong>七股钢绞线</strong>——由 1 根直中心钢丝与 6 根螺旋缠绕的外层钢丝捻合而成，行业常用公称直径为 <strong>15.2 mm</strong>。七根细钢丝捻合成股，使锚索同时兼顾高轴向抗拉能力与良好的盘卷弯曲柔性，便于在井下净空受限的巷道内推入深孔。",
      "artCb.s2.li1":
        "<strong>光面钢绞线（plain strand）与<a href=\"../../mining-terms.html#term-bulbed-cable-bolt\">球节 / 鸟笼型钢绞线（bulbed strand）</a>：</strong>光面钢绞线外表平滑，主要依靠水泥浆黏结与孔壁径向围压提供的摩擦力传力，在围岩应力松弛或注浆质量波动时握裹力容易下降；<strong>球节锚索</strong>（行业常称“鸟笼型”）则沿长度间隔将外层钢丝机械撑开形成鼓包，使养护后的水泥浆与钢绞线形成明显的机械咬合，在节理发育或松弛围岩中显著提高握裹刚度与抗拔能力。",
      "artCb.s2.li2":
        "<strong>单股与双股锚索：</strong>单孔内安设 1 根 15.2 mm 钢绞线称为单股锚索；在大型交叉口或高荷载<a href=\"../../mining-terms.html#term-drawpoint\">出矿口</a><a href=\"../../mining-terms.html#term-brow\">眉线</a>等承载需求更高的部位，可在略大孔径的同一钻孔内并排安设 2 根钢绞线组成<strong>双股锚索</strong>，使单孔钢材抗拉能力翻倍。",
      "artCb.s2.li3":
        "<strong>孔口配件（<a href=\"../../mining-terms.html#term-bearing-plate\">托盘</a> + <a href=\"../../mining-terms.html#term-barrel-and-wedge\">锚索锁具</a>或螺母）：</strong>需要在岩面配装孔口构件时，先将钢托盘紧贴岩面（或压在<a href=\"../../mining-terms.html#term-wire-mesh\">金属网</a>与<a href=\"../../mining-terms.html#term-shotcrete\">喷射混凝土</a>外侧），再以锥形套筒和分瓣夹片（barrel &amp; wedge）锁固——部分特种螺纹锚具也采用螺母锁紧。当锚索受力或进行孔口张拉时，夹片沿锥筒向内楔紧，把钢绞线牢牢锁在托盘上。",
      "artCb.s2.p2":
        "沿钻孔全长实施水泥<strong><a href=\"../../mining-terms.html#term-grouting\">注浆</a></strong>，是把穿在孔里的柔性钢绞线变成有效加固构件的关键一步。教材反复强调的首要质量控制指标是<strong><a href=\"../../mining-terms.html#term-water-cement-ratio\">水灰比</a></strong>（拌合水质量与水泥质量之比）：受控的低水灰比浆液稠度高、泌水少，养护后抗压强度和水泥浆对钢绞线的握裹力都明显更好；若为图省力泵送而随意多加水，浆液会产生泌水通道、收缩空腔并导致握裹力大幅折损。",
      "artCb.s2.p3":
        "施工时通常由容积式<strong><a href=\"../../mining-terms.html#term-grout-pump\">注浆泵</a></strong>经绑扎在钢绞线上的管路向孔内灌浆。依据浆液稠度与钻孔倾角，教科书中最常见的灌浆方式分为两类：",

      "artCb.s3.p1":
        "井下多数全长注浆锚索属于无预紧的<strong><a href=\"../../mining-terms.html#term-passive-support\">被动支护</a></strong>（也可在水泥浆养护达标后于孔口施加后张拉，以提供<a href=\"../../mining-terms.html#term-active-support\">主动</a>夹紧力）。当开挖后受<strong><a href=\"../../mining-terms.html#term-discontinuity\">结构面</a></strong>切割的顶板岩块开始向下松弛或离层时，裂隙张开带动孔内钢绞线受拉；荷载通过水泥浆握裹的剪力先从松动岩体传入钢绞线，再经上段水泥浆传递到深部<strong>稳定完整岩层</strong>中——这就是经典的<strong>悬吊（suspension）</strong>工作原理。",
      "artCb.s3.p2":
        "由于荷载沿全长注浆体连续传递，锚索能否可靠工作取决于整个传力链条上的<strong>三个环节</strong>是否完好。公开教材将锚索的典型破坏归纳为三种模式：",
      "artCb.s3.f1":
        "<strong>1. 钢绞线拉断（strand 拉断）：</strong>锚索承受的轴向拉力超过钢绞线极限抗拉承载力，例如松动块体自重过大、围岩持续大变形、锋利结构面错动弯折，或腐蚀削弱钢丝有效截面。",
      "artCb.s3.f2":
        "<strong>2. 注浆握裹滑移（grout 握裹滑移）：</strong>钢绞线与水泥浆界面（在光面钢绞线、水灰比偏高或围岩卸荷松弛条件下尤为常见）或水泥浆与孔壁界面发生剪切滑移，导致钢绞线在达到自身抗拉强度之前就被拔出。因此，锚索在裂隙<em>两侧</em>（松动块体内与上方稳定岩层内）都必须具备足够的有效锚固段长度。",
      "artCb.s3.f3":
        "<strong>3. 孔口托盘处失效（plate 处失效）：</strong>包括<a href=\"../../mining-terms.html#term-barrel-and-wedge\">锚索锁具（套筒与夹片）</a>未楔紧或锈蚀滑脱、<a href=\"../../mining-terms.html#term-bearing-plate\">托盘</a>偏心屈曲变形，或托盘后方表层岩块发生<a href=\"../../mining-terms.html#term-unravelling\">松散垮落</a>，即便深部注浆段仍完好，孔口附近的浅层碎块依然可能脱落。",
      "artCb.s3.insightBody":
        "在地下空场采矿岩土体系中，锚索支护与本系列前四篇长文紧密衔接：暴露顶板或侧帮跨度增大，会推高<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）</a>（第 01 集）；而节理破碎与不利应力会拉低<a href=\"../what-is-stability-number/\">修正稳定数（N′）</a>（第 02 集），使暴露面落入经验稳定图中的“需锚索支护过渡区”。对上盘与眉线实施锚索预支护，有助于抑制壁面超挖垮落与 <a href=\"../what-is-elos/\">ELOS / 采场贫化</a>（第 03 集）；而这些支护投入与采场稳定性，又直接构成<a href=\"../resource-vs-reserve/\">矿产资源量转换为矿石储量</a>（第 04 集）时的采矿转换因素。",

      "artCb.s4.p1":
        "为了直观说明<strong>悬吊原理</strong>如何对应到概念上的锚索数量，下面给出一组<strong>明确标注为虚构（Fictional）的教学算例</strong>（不对应任何真实矿山、公司或现场标准）。假设某井下顶板存在一块平面尺寸 <strong>4 m × 4 m</strong>、松动深度 <strong>2 m</strong> 的松动区，岩石容重取 <strong>27 kN/m³</strong>，单根锚索工作荷载取 <strong>180 kN</strong>：",
      "artCb.s4.step1Eq":
        "V = 4 m × 4 m × 2 m = <span class=\"eq-result\">32 m³</span>（平面面积 A = 16 m²）",
      "artCb.s4.step2Eq":
        "W = 32 m³ × 27 kN/m³ = <span class=\"eq-result\">864 kN</span>",
      "artCb.s4.step3Title":
        "除以单根锚索工作荷载（T<sub>w</sub> = 180 kN）并向上取整",
      "artCb.s4.step3Eq":
        "n = 864 kN ÷ 180 kN = 4.8 → <span class=\"eq-result\">向上取整为 5 根锚索</span>",
      "artCb.s4.step4Eq":
        "按约 <span class=\"eq-result\">1.8 m × 1.8 m</span> 间距布置覆盖该区域（单根控制 3.24 m² × 5 = 16.2 m² ≥ 16 m²）",
      "artCb.s4.workedNote":
        "<strong>重要工程提示：</strong>以上虚构算例仅用于演示<em>松动自重悬吊原理</em>的力学平衡逻辑，绝不等同于真实支护设计。现场编制<a href=\"../../mining-terms.html#term-support-pattern\">支护布置</a>方案时，还必须综合考虑实测<a href=\"../../mining-terms.html#term-discontinuity\">结构面</a>产状、可动<a href=\"../../mining-terms.html#term-wedge-failure\">楔形体</a>几何与滑移机制、应力重分布、爆破动载、进入稳定岩层的有效锚固长度、注浆质量检测以及依据矿山<a href=\"../../mining-terms.html#term-ground-control-management-plan\">地压控制管理计划（GCMP）</a>开展的现场<a href=\"../../mining-terms.html#term-pull-test\">拉拔试验</a>。",

      "artCb.s5.m1Body":
        "锚索布置间距通常比一次锚杆更宽，作用是悬吊和加固深部岩块，并不能托住锚索孔口之间的细碎表岩。如果缺少<a href=\"../../mining-terms.html#term-primary-support\">一次支护</a>（<a href=\"../../mining-terms.html#term-rock-bolt\">锚杆</a>）与连续<a href=\"../../mining-terms.html#term-surface-support\">表面支护</a>（<a href=\"../../mining-terms.html#term-wire-mesh\">金属网</a>或<a href=\"../../mining-terms.html#term-shotcrete\">喷射混凝土</a>），节理碎块仍会在锚索之间持续剥落，甚至掏空托盘后方岩面。",
      "artCb.s5.m2Body":
        "锚索依靠全长注浆体剪力传递荷载，为了图好泵送而人为调高<a href=\"../../mining-terms.html#term-water-cement-ratio\">水灰比</a>，是削弱锚索承载力的最常见隐患。过量拌合水会导致浆液泌水、干缩留缝，使钢绞线在远低于其抗拉强度时就发生握裹滑移。",
      "artCb.s5.m3Body":
        "虽然两者都采用高强七股钢绞线，但握裹机理差异显著。当采场侧帮或眉线附近出现围岩卸荷松弛时，光面钢绞线易因径向围压下降而滑移，而<a href=\"../../mining-terms.html#term-bulbed-cable-bolt\">球节（鸟笼型）锚索</a>仍可通过鼓包与水泥浆的机械咬合保持较高握裹刚度。",
      "artCb.s5.m4Body":
        "即便钢绞线本身强度充足，只要上向孔排气不畅留下注浆空腔，或者孔口<a href=\"../../mining-terms.html#term-bearing-plate\">托盘</a>与<a href=\"../../mining-terms.html#term-barrel-and-wedge\">锚索锁具</a>未正确贴合楔紧，都会让表层岩块在孔口处率先失效。",
      "artCb.s5.m5Title":
        "把简单自重悬吊算式（W ÷ T<sub>w</sub>）当成完整工程支护设计",
      "artCb.s5.m5Body":
        "用松动自重除以单根工作荷载（<code>W ÷ T<sub>w</sub></code>）可以清楚展示悬吊受力平衡，但真实工程设计还必须核验<a href=\"../../mining-terms.html#term-discontinuity\">结构面</a>组合、非对称<a href=\"../../mining-terms.html#term-wedge-failure\">楔体失稳</a>、进入稳定岩层的锚固长度、施工质控以及现场<a href=\"../../mining-terms.html#term-pull-test\">拉拔试验</a>结果。",

      "artCb.s6.a1":
        "<a href=\"../../mining-terms.html#term-rock-bolt\">锚杆</a>是较短的刚性钢筋或管状构件，常作<a href=\"../../mining-terms.html#term-primary-support\">一次支护</a>，长度受巷道净高制约；<a href=\"../../mining-terms.html#term-cable-bolt\">锚索</a>则是长尺寸、可盘卷弯曲的柔性多股钢绞线（常用 15.2 mm 七股钢绞线），可送入深孔加固采场<a href=\"../../mining-terms.html#term-back\">顶板</a>、交叉口与<a href=\"../../mining-terms.html#term-brow\">眉线</a>。锚索通常全长水泥注浆作为无预紧<a href=\"../../mining-terms.html#term-passive-support\">被动</a><a href=\"../../mining-terms.html#term-secondary-support\">二次加固</a>，也可按需在养护后进行孔口后张拉。",
      "artCb.s6.a2":
        "光面钢绞线锚索主要依靠水泥浆黏结与围岩径向夹紧传力，一旦周边围岩卸荷松弛或浆液质量波动，握裹阻力容易明显下降；<a href=\"../../mining-terms.html#term-bulbed-cable-bolt\">球节（鸟笼型）锚索</a>沿钢绞线间隔将外层钢丝撑开成鼓包，与固化水泥浆形成机械咬合，在节理发育或低围压岩体中提供更高的握裹刚度与抗拔力。",
      "artCb.s6.a3":
        "全长水泥<a href=\"../../mining-terms.html#term-grouting\">注浆</a>把钢绞线连续锚固在钻孔内，当松动岩体下沉趋势出现时，荷载经浆—岩与浆—钢界面的剪力传递至上方深部稳定岩层。控制<a href=\"../../mining-terms.html#term-water-cement-ratio\">水灰比</a>至关重要：水分过多会引起泌水、收缩空腔和握裹力骤降；水分过少则难以经注浆管与排气管顺畅泵送灌满。",
      "artCb.s6.a4":
        "锚索的三种核心破坏模式为钢绞线拉断、水泥浆握裹滑移，以及孔口<a href=\"../../mining-terms.html#term-bearing-plate\">托盘</a>或<a href=\"../../mining-terms.html#term-barrel-and-wedge\">锁具</a>处失效。仅按松动区自重做除法只能示意悬吊受力平衡；真实地下<a href=\"../../mining-terms.html#term-ground-support\">围岩支护</a>设计还必须结合地质<a href=\"../../mining-terms.html#term-discontinuity\">结构面</a>、三维<a href=\"../../mining-terms.html#term-wedge-failure\">楔形体</a>分析、稳定段锚固深度、应力变化及现场<a href=\"../../mining-terms.html#term-pull-test\">拉拔试验</a>。",

      "artCb.ep.summary":
        "配套<strong>《矿业术语精讲》</strong>第 06 集英文视频讲解——直观拆解 15.2 mm 七股柔性钢绞线、光面与球节（鸟笼型）构造、水泥注浆与水灰比、大跨顶板与眉线悬吊传力原理，以及三种典型破坏模式。"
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

  function getEpisode06Config() {
    var cfg = window.SITE_CONFIG || {};
    var embeds = cfg.embeds || {};
    var links = cfg.links || {};
    var ep06Obj = null;

    if (Array.isArray(cfg.episodes)) {
      for (var i = 0; i < cfg.episodes.length; i++) {
        if (cfg.episodes[i] && cfg.episodes[i].key === "ep06") {
          ep06Obj = cfg.episodes[i];
          break;
        }
      }
    }

    var embedVal = (typeof embeds.ep06 === "string" ? embeds.ep06.trim() : "") ||
      (ep06Obj && typeof ep06Obj.embed === "string" ? ep06Obj.embed.trim() : "");
    var ytVal = (typeof links.ep06Youtube === "string" ? links.ep06Youtube.trim() : "") ||
      (ep06Obj && typeof ep06Obj.youtubeUrl === "string" ? ep06Obj.youtubeUrl.trim() : "");
    var liVal = (typeof links.ep06Linkedin === "string" ? links.ep06Linkedin.trim() : "") ||
      (ep06Obj && typeof ep06Obj.linkedinUrl === "string" ? ep06Obj.linkedinUrl.trim() : "");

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

    // Sync Episode 06 dynamic launch status badge from SITE_CONFIG
    var statusEl = document.querySelector("[data-ep06-status]");
    if (statusEl) {
      var ep06 = getEpisode06Config();
      statusEl.classList.toggle("is-live", ep06.isLive);
      if (ep06.isLive) {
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
