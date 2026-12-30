/**
 * Cable Bolt Length & Geometry Quick-Reference Calculator (Mining Terms Masterclass Episode 6)
 *
 * Pure vanilla JavaScript, zero external dependencies.
 * Registers bilingual (EN / zh-Hans) strings into window.I18N before main.js runs
 * and listens for language switches via MutationObserver on <html lang="...">.
 *
 * Pure Geometry & Arithmetic Quick-Reference Only (NOT for ground support design):
 *   Module 1: Angled cable length L = (d + a) / cos(theta) + t, compared vs. theta = 0 deg & Ep 6 10 m example
 *   Module 2: Support band coverage = w_b / S_b, uncabled gap = S_b - w_b, illustrative Ep 1 HR = LW / [2(L+W)]
 *   Module 3: Borehole annular grout volume V = (pi/4) * (D^2 - n * d_s^2) * L (litres), linked to M1 or manual
 *   Module 4: Support pressure arithmetic P_sup = (n * C) / (S_r * S_h) vs. deadweight P_dead = gamma * z
 *
 * Defaults reflect the published Sunrise Dam (WA) worked example cited in Episode 6 — NOT recommended values.
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Register Bilingual Dictionary into window.I18N
     ======================================================================== */
  var CALC_I18N = {
    en: {
      "meta.title.calcCableBolt": "Cable Bolt Length & Geometry Calculator — Length, Bands, Grout Volume & Support Pressure | Zhi (Alex) Yang",
      "meta.desc.calcCableBolt": "Interactive educational cable bolt geometry and arithmetic quick-reference calculator paired with Mining Terms Masterclass Episode 6 (Cable Bolting) — angled cable length, support band span splitting, borehole grout annulus volume, and order-of-magnitude support pressure arithmetic.",

      "cb.intro.kicker": "Interactive Quick-Reference · Mining Terms Masterclass Episode 6",
      "cb.intro.title": "Cable Bolt Length & Geometry Calculator",
      "cb.intro.lead": "A pure geometry and arithmetic companion for Episode 6 (Cable Bolting): inspect how drilling angle increases required cable length, how cabled bands split a tall hangingwall span, how borehole annulus volume responds to single vs. twin strand, and how nominal support density compares against deadweight order of magnitude.",

      "cb.disclaimer.aria": "Schematic and not-for-design disclaimer",
      "cb.disclaimer.primary": "Schematic geometry & arithmetic reference only — NOT for engineering or ground support design.",
      "cb.disclaimer.r1Lead": "No design conclusions:",
      "cb.disclaimer.r1Body": "Teaching schematic and arithmetic check only — this page never outputs a ground support design or pass/fail verdict.",
      "cb.disclaimer.r2Lead": "Site-specific (no “typical layout”):",
      "cb.disclaimer.r2Body": "Cable bolt design is strictly site-specific; there is no universal layout or default pattern to copy across mines.",
      "cb.disclaimer.r3Lead": "Secondary support supplement only:",
      "cb.disclaimer.r3Body": "Cable bolts supplement secondary support and never replace primary support (rock bolts, mesh, shotcrete).",
      "cb.disclaimer.r4Lead": "Cabled stope remains non-entry:",
      "cb.disclaimer.r4Body": "Installing cable bolts never makes an unsupported stope or open void safe for personnel entry.",
      "cb.disclaimer.exBadge": "EP 6 PUBLISHED EXAMPLE · NOT RECOMMENDED VALUES",
      "cb.disclaimer.exText": "All default values reflect the published Sunrise Dam (WA) worked example cited in Episode 6 (10 m twin-strand cables, rings at 2.5 m spacing, bands ~10 m deep × 10 m wide repeated every 25 m along an 80 m hangingwall) for arithmetic illustration only.",

      "cb.nav.aria": "Calculator modules",
      "cb.nav.m1": "Length Geometry",
      "cb.nav.m2": "Bands & Span",
      "cb.nav.m3": "Grout Volume",
      "cb.nav.m4": "Density Arithmetic",
      "cb.nav.reset": "Reset Ep 6 Example Defaults",

      "cb.common.notToScale": "Schematic · Not to scale",

      // Module 1
      "cb.m1.kicker": "Module 01 · Angled Cable Length Trigonometry",
      "cb.m1.title": "Cable Bolt Length Geometry",
      "cb.m1.pill": "L = (d + a) / cos θ + t",
      "cb.m1.takeaway": "Because cable bolts are drilled at an angle θ from the wall normal out of a drill drive, the slant length needed to reach perpendicular depth (d + a) grows by 1 / cos θ. The anchorage length a must extend into competent rock beyond the failure surface — its required length is determined by site-specific engineering, not recommended here.",
      "cb.m1.inputsHeader": "Geometry Inputs (Ep 6 Example Defaults)",
      "cb.m1.dLabel": "Unstable Zone Depth (d)",
      "cb.m1.dHint": "Perpendicular to hangingwall face · Ep 6 example: 6 m",
      "cb.m1.dSliderAria": "Unstable zone depth slider in metres",
      "cb.m1.aLabel": "Anchorage Length Beyond Failure Plane (a)",
      "cb.m1.aHint": "Site design parameter — not recommended by this page (example: 3 m)",
      "cb.m1.aSliderAria": "Anchorage length slider in metres",
      "cb.m1.thetaLabel": "Angle to Wall Normal (θ)",
      "cb.m1.thetaHint": "0° = perpendicular to wall · Ep 6 example: 20°",
      "cb.m1.thetaSliderAria": "Angle between cable and wall normal slider in degrees",
      "cb.m1.tLabel": "Collar Allowance / Tail (t)",
      "cb.m1.tHint": "Collar protrusion for plate & barrel and wedge · example: 0.5 m",
      "cb.m1.tSliderAria": "Collar allowance slider in metres",
      "cb.m1.resultsHeader": "Length Comparison & Angle Effect",
      "cb.m1.lenOutLabel": "Calculated Cable Length (L)",
      "cb.m1.perpOutLabel": "At θ = 0° (Perpendicular)",
      "cb.m1.ep6CompareLabel": "Ep 6 Published Example (Sunrise Dam, WA)",
      "cb.m1.diagTitle": "Cross-Section · Looking Along Strike (60° Dip Left)",
      "cb.m1.svgAria": "Cross-section looking along strike showing a 60-degree left-dipping orebody with upper-left hangingwall, lower-right footwall, drill drive, failure surface, unstable depth d, anchorage length a in competent rock, angle theta, and angled cable bolt",
      "cb.m1.notesTitle": "Geometric Takeaways",
      "cb.m1.note1": "Larger installation angle θ increases the cable length required to achieve the same perpendicular reach (d + a) — at 0° the default inputs need 9.5 m, at 20° they need ~10.1 m, and at 45° they exceed 13.2 m.",
      "cb.m1.note2": "Anchorage length a must lie inside competent rock beyond the potential failure surface. Required embedment depends on bond strength, grout quality, strand type, and rock mass structure — determined by site design, never recommended here.",
      "cb.m1.note3": "Collar tail t allows for face plate and barrel and wedge hardware at the drill drive collar (schematic only; exact allowance depends on site installation procedure).",

      // Module 2
      "cb.m2.kicker": "Module 02 · Support Bands & Span Arithmetic",
      "cb.m2.title": "Support Band & Span Splitting",
      "cb.m2.pill": "HR = L × W / [2(L + W)] · Illustrative Only",
      "cb.m2.takeaway": "Instead of cabling an entire tall hangingwall continuously, some mines install periodic cabled bands from sublevel drill drives to break a large vertical span into smaller sub-spans. The Hydraulic Radius (HR) numbers below use Episode 1’s rectangular formula strictly as illustrative arithmetic — never as a stability verdict (stability requires the Episode 2 N′ graph).",
      "cb.m2.inputsHeader": "Hangingwall & Band Parameters",
      "cb.m2.exTag": "Ep 6 Example",
      "cb.m2.hLabel": "Wall Height (H)",
      "cb.m2.hHint": "Sunrise Dam Ep 6 hangingwall example: 80 m",
      "cb.m2.hSliderAria": "Wall height slider in metres",
      "cb.m2.strikeLabel": "Strike Length",
      "cb.m2.strikeHint": "Exposed hangingwall length along strike · example: 30 m",
      "cb.m2.strikeSliderAria": "Strike length slider in metres",
      "cb.m2.bandWLabel": "Support Band Width",
      "cb.m2.bandWHint": "Vertical width of cabled band · Ep 6 example: 10 m",
      "cb.m2.bandWSliderAria": "Support band width slider in metres",
      "cb.m2.spacingLabel": "Band Centre Spacing",
      "cb.m2.spacingHint": "Centre-to-centre repeat interval · Ep 6 example: 25 m",
      "cb.m2.spacingSliderAria": "Band centre spacing slider in metres",
      "cb.m2.formulaSym": "Coverage = w_b / S_b · Gap = S_b − w_b · HR = (L × W) / [2(L + W)]",
      "cb.m2.summaryHeader": "Band Coverage & Uncabled Gap",
      "cb.m2.covOutLabel": "Band Coverage Ratio",
      "cb.m2.gapOutLabel": "Uncabled Gap Between Bands",
      "cb.m2.diagTitle": "Wall Front Elevation · Looking Perpendicular to Hangingwall",
      "cb.m2.svgAria": "Wall front elevation looking perpendicular to the hangingwall showing horizontal cabled support bands, uncabled gaps between bands, wall height H, strike length, band width, and centre-to-centre spacing",
      "cb.m2.hrHeader": "Illustrative Span-Splitting Arithmetic (Ep 1 HR Formula)",
      "cb.m2.hrDisclaimerLead": "Illustrative span-splitting arithmetic only — NOT a stability assessment.",
      "cb.m2.hrDisclaimerBody": "Breaking a tall wall into bands conceptually reduces sub-panel HR, but actual hangingwall stability depends on rock mass quality, stress, structure, and excavation geometry. For empirical stability assessment, refer to Episode 2’s Stability Number (N′) chart:",
      "cb.m2.nPrimeLink": "Open Stability Number (N′) Calculator →",

      // Module 3
      "cb.m3.kicker": "Module 03 · Borehole Annular Grout Volume",
      "cb.m3.title": "Grout Volume per Hole",
      "cb.m3.strandAria": "Strands per hole in grout calculation",
      "cb.m3.singleBtn": "Single Strand (n = 1)",
      "cb.m3.twinBtn": "Twin Strand (n = 2)",
      "cb.m3.takeaway": "Theoretical grout volume fills the annular space between the drilled borehole wall (diameter D) and the steel strand(s) (diameter d). Adding a second strand displaces a small volume of steel, reducing the theoretical annulus slightly — but field performance lives or dies on hole flushing and confirmed grout return.",
      "cb.m3.inputsHeader": "Borehole & Strand Parameters",
      "cb.m3.dHoleLabel": "Borehole Diameter (D)",
      "cb.m3.dHoleHint": "Worked example: 64 mm · verify actual bit size & site spec",
      "cb.m3.dHoleSliderAria": "Borehole diameter slider in millimetres",
      "cb.m3.dStrandLabel": "Steel Strand Diameter",
      "cb.m3.dStrandHint": "Worked example: 15.2 mm strand · verify product datasheet",
      "cb.m3.dStrandSliderAria": "Steel strand diameter slider in millimetres",
      "cb.m3.lenLabel": "Cable / Hole Length (L)",
      "cb.m3.syncBtn": "Use M1 L",
      "cb.m3.lenHint": "Defaults to Ep 6 10 m example; updates when Module 1 changes, or edit manually",
      "cb.m3.lenSliderAria": "Cable length slider for grout volume in metres",
      "cb.m3.formulaUnit": "(in litres)",
      "cb.m3.resultsHeader": "Theoretical Annular Grout Volume",
      "cb.m3.activeVolLabel": "Active Volume (Twin)",
      "cb.m3.twinVolLabel": "Twin Strand (n = 2)",
      "cb.m3.singleVolLabel": "Single Strand (n = 1)",
      "cb.m3.diagTitle": "Borehole Annulus Cross-Section",
      "cb.m3.svgAria": "Borehole cross-section schematic showing borehole diameter D, steel strand diameter d, grout annulus fill, and steel versus grout area proportion",
      "cb.m3.qcTitle": "Field QC Critical Point (Episode 6): Flush Clean & Confirm Grout Return",
      "cb.m3.qc1": "Diameters shown (64 mm borehole, 15.2 mm strand) are worked-example values only — always follow site product datasheets and ground support standards. Actual batch grout usage also depends on fracture take, breather/grout tubes, and pumping wastage.",
      "cb.m3.qc2": "Holes must be flushed clean before strand installation, and grouting must achieve confirmed grout return. A dirty hole or incomplete grouting without return leaves a cable bolt that looks completely normal at the collar (with plate and barrel and wedge in place), yet develops very low load-carrying capacity.",

      // Module 4
      "cb.m4.kicker": "Module 04 · Order-of-Magnitude Pattern Arithmetic",
      "cb.m4.title": "Support Density & Pressure Arithmetic",
      "cb.m4.warnPill": "Order-of-Magnitude Arithmetic Only · NOT a Factor of Safety",
      "cb.m4.takeaway": "Dividing nominal single-hole strand capacity by tributary area (ring spacing × hole spacing) gives a simple order-of-magnitude support pressure to compare against a hypothetical rock slab weight (γ × thickness). This ratio is strictly illustrative arithmetic — NOT a Factor of Safety and NOT a support design check.",
      "cb.m4.inputsHeader": "Pattern & Hypothetical Slab Inputs",
      "cb.m4.exTag": "Ep 6 Example",
      "cb.m4.capLabel": "Single Strand Nominal Capacity",
      "cb.m4.capHint": "Common order-of-magnitude example for 15.2 mm strand (260 kN) — MUST use manufacturer datasheet",
      "cb.m4.capSliderAria": "Single strand nominal capacity slider in kilonewtons",
      "cb.m4.strandLabel": "Strands per Hole (n)",
      "cb.m4.strandHint": "Ep 6 Sunrise Dam example: Twin strand (n = 2)",
      "cb.m4.n1": "Single (1)",
      "cb.m4.n2": "Twin (2)",
      "cb.m4.srLabel": "Ring Spacing",
      "cb.m4.srHint": "Ep 6 example: 2.5 m along strike",
      "cb.m4.srSliderAria": "Ring spacing slider in metres",
      "cb.m4.shLabel": "In-Ring Hole Spacing",
      "cb.m4.shHint": "Example toe/burden spacing within ring: 2.5 m",
      "cb.m4.shSliderAria": "Hole spacing within ring slider in metres",
      "cb.m4.gammaLabel": "Rock Unit Weight (γ)",
      "cb.m4.gammaHint": "Example hard-rock unit weight: 27 kN/m³",
      "cb.m4.gammaSliderAria": "Rock unit weight slider in kilonewtons per cubic metre",
      "cb.m4.zLabel": "Hypothetical Loosened Layer Thickness (z)",
      "cb.m4.zHint": "Assumed deadweight slab thickness for arithmetic contrast · example: 3 m",
      "cb.m4.zSliderAria": "Hypothetical loosened layer thickness slider in metres",
      "cb.m4.resultsHeader": "Order-of-Magnitude Arithmetic Comparison",
      "cb.m4.holeCapLabel": "Single-Hole Nominal Capacity",
      "cb.m4.supPressLabel": "Equivalent Support Pressure",
      "cb.m4.deadPressLabel": "Loosened-Layer Deadweight",
      "cb.m4.ratioLabel": "Arithmetic Ratio (NOT FoS)",
      "cb.m4.ratioSub": "P_sup ÷ P_dead · arithmetic only, not a design check",
      "cb.m4.barTitle": "Order-of-Magnitude Contrast (kPa)",
      "cb.m4.barSupName": "Equivalent Support Pressure · (n × C) / (S_r × S_h)",
      "cb.m4.barDeadName": "Hypothetical Loosened Slab Deadweight · γ × z",
      "cb.m4.redlineTitle": "Arithmetic Contrast Only — Not a Factor of Safety or Design Check",
      "cb.m4.chipsAria": "Key cable bolting design and operational constraints",
      "cb.m4.chip1": "Not a Factor of Safety",
      "cb.m4.chip2": "Bond & QC Govern Load",
      "cb.m4.chip3": "Access Sets the Deadline",
      "cb.m4.chip4": "Non-Entry Stope",
      "cb.m4.redlineBody1": "Real cable bolt design must evaluate grout–strand and grout–rock bond capacity, rock mass structure and wedge geometry, blast dynamic loading, grout curing time, and installation QC — and must be signed off by a site competent person.",
      "cb.m4.redlineTiming": "Untensioned cable bolts only develop load after rock mass movement begins — installation must finish BEFORE stope firing (access sets the deadline).",
      "cb.m4.redlineNoEntry": "Cable bolts supplement secondary support and never replace primary support (bolts, mesh, shotcrete). A cabled stope remains strictly non-entry.",

      // Bottom & References
      "cb.safety.kicker": "Engineering Scope & Safety Red Line",
      "cb.safety.title": "Geometry & Arithmetic Quick-Reference Only — Site-Specific Design Required",
      "cb.safety.p1": "This page provides schematic geometry and arithmetic checks only for Episode 6 (Cable Bolting). Default inputs reflect the published Sunrise Dam (WA) worked example cited in the episode and are never recommended design values or a “typical layout” to copy.",
      "cb.safety.p2": "Cable bolts are a secondary support supplement that cannot replace primary support (bolts, mesh, shotcrete), and a cabled stope remains non-entry. All ground support designs, bond requirements, and installation QA/QC procedures must be specified by a qualified site competent person.",

      "cb.ep.badge": "EP 06",
      "cb.ep.series": "MINING TERMS MASTERCLASS",
      "cb.ep.title": "Mining Terms Masterclass — Episode 6",
      "cb.ep.desc": "Companion interactive calculator for Episode 6 (Cable Bolting) on the Mining Terms Masterclass page — unpacking cable length geometry, support bands, borehole grouting & QC return, and why access sets the deadline.",
      "cb.ep.cta": "Explore Mining Terms Masterclass (Episode 6: Cable Bolting)",

      "cb.related.kicker": "Related Calculators",
      "cb.related.hrTitle": "HR / ERF Calculator",
      "cb.related.hrDesc": "Episode 1 · Hydraulic Radius & Effective Radius Factor",
      "cb.related.snTitle": "Stability Number (N′) Calculator",
      "cb.related.snDesc": "Episode 2 · Empirical Stope Stability Graph (N′ vs. HR)",

      "cb.refs.kicker": "References",
      "cb.refs.title": "Key Cable Bolting & Rock Support Literature"
    },

    "zh-Hans": {
      "meta.title.calcCableBolt": "锚索长度与几何速查计算器 — 锚索支护（Cable Bolting）| 杨志 Zhi (Alex) Yang",
      "meta.desc.calcCableBolt": "配套《矿业术语精讲》第 06 集（锚索支护 Cable Bolting）的锚索长度与几何算术速查计算器：斜孔锚索长度几何、支护带与跨度拆分、钻孔环空注浆量及支护密度量级算术对照（仅教学示意，非工程设计）。",

      "cb.intro.kicker": "互动速查工具 · 《矿业术语精讲》第 06 集",
      "cb.intro.title": "锚索长度与几何速查计算器",
      "cb.intro.lead": "配套第 06 集（锚索支护 Cable Bolting）的纯几何与算术速查工具：直观查看钻孔夹角如何拉长所需锚索、支护带（band）如何拆分上盘大跨度、单/双绞线如何影响钻孔环空注浆量，以及等效支护压力与松动层自重的量级算术对照。",

      "cb.disclaimer.aria": "教学示意与非工程设计红线声明",
      "cb.disclaimer.primary": "本页仅作教学示意与几何算术速查（Schematic）——绝不给出支护设计结论，不得用于工程设计。",
      "cb.disclaimer.r1Lead": "不给设计结论：",
      "cb.disclaimer.r1Body": "仅作几何与算术原理演示，绝不输出支护设计方案或安全/合格判定。",
      "cb.disclaimer.r2Lead": "完全矿山现场特定（site-specific）：",
      "cb.disclaimer.r2Body": "锚索支护设计因岩体、应力与采场条件而异，不存在可照抄的「典型布置」。",
      "cb.disclaimer.r3Lead": "仅作二级支护补充：",
      "cb.disclaimer.r3Body": "锚索是二级支护（secondary support）的深层补充，绝不能替代一级支护（锚杆、金属网、喷射混凝土）。",
      "cb.disclaimer.r4Lead": "锚索采场仍是禁入区（non-entry）：",
      "cb.disclaimer.r4Body": "打设锚索不会让无支护空区变得可站人，cabled stope 依然严禁人员进入。",
      "cb.disclaimer.exBadge": "第 6 集公开算例默认值 · 非推荐设计值",
      "cb.disclaimer.exText": "页面全部默认输入均取自第 6 集引用的公开算例（澳大利亚西澳 Sunrise Dam 金矿：10 m 双绞线锚索、环间距 2.5 m、支护带约 10 m 深 × 10 m 宽、沿 80 m 上盘每 25 m 重复布置），仅用于算术对照，绝非推荐取值。",

      "cb.nav.aria": "计算器模块导航",
      "cb.nav.m1": "锚索长度几何",
      "cb.nav.m2": "支护带与跨度拆分",
      "cb.nav.m3": "注浆量估算",
      "cb.nav.m4": "布置密度算术",
      "cb.nav.reset": "恢复第 6 集算例默认值",

      "cb.common.notToScale": "教学示意 · 非按比例",

      // Module 1
      "cb.m1.kicker": "模块 01 · 斜孔锚索长度三角几何",
      "cb.m1.title": "锚索长度几何",
      "cb.m1.pill": "L = (d + a) / cos θ + t",
      "cb.m1.takeaway": "从钻孔巷道（drill drive）向上盘斜向打孔时，锚索与墙面法线夹角 θ 越大，达到相同垂直深度 (d + a) 所需的锚索越长（按 1 / cos θ 增长）。锚固段 a 必须落在破坏面以外的完整岩体中，a 的取值由现场设计决定，本页不作推荐。",
      "cb.m1.inputsHeader": "几何参数输入（第 6 集算例默认值）",
      "cb.m1.dLabel": "不稳定区深度 (d)",
      "cb.m1.dHint": "垂直上盘墙面量测 · 第 6 集算例：6 m",
      "cb.m1.dSliderAria": "不稳定区深度滑杆（单位：米）",
      "cb.m1.aLabel": "破坏面以外锚固段 (a)",
      "cb.m1.aHint": "须落在完整岩体中；取值由现场设计决定，本页不推荐（算例：3 m）",
      "cb.m1.aSliderAria": "锚固段长度滑杆（单位：米）",
      "cb.m1.thetaLabel": "锚索与墙面法线夹角 (θ)",
      "cb.m1.thetaHint": "0° 表示垂直墙面 · 第 6 集算例：20°",
      "cb.m1.thetaSliderAria": "锚索与墙面法线夹角滑杆（单位：度）",
      "cb.m1.tLabel": "孔口外露 / 尾段预留 (t)",
      "cb.m1.tHint": "用于托盘与锚具（套筒与楔块）安装的孔口尾段 · 算例：0.5 m",
      "cb.m1.tSliderAria": "孔口尾段预留滑杆（单位：米）",
      "cb.m1.resultsHeader": "锚索长度对比与角度影响",
      "cb.m1.lenOutLabel": "计算锚索长度 (L)",
      "cb.m1.perpOutLabel": "垂直墙面基准（θ = 0°）",
      "cb.m1.ep6CompareLabel": "第 6 集公开算例对照（Sunrise Dam, WA）",
      "cb.m1.diagTitle": "剖面视图：沿走向观察（矿体 60° 向左倾）",
      "cb.m1.svgAria": "沿走向观察的剖面示意图：展示 60 度向左倾斜的矿体、左上方的上盘、右下方的下盘、钻孔巷道、破坏面、不稳定区深度 d、完整岩体锚固段 a、夹角 theta 与斜向锚索",
      "cb.m1.notesTitle": "几何要点提示",
      "cb.m1.note1": "锚索与墙面法线夹角 θ 越大，达到同样垂深 (d + a) 所需的锚索就越长：默认参数下 θ = 0° 需 9.5 m，θ = 20° 需约 10.1 m，而 θ = 45° 时将超过 13.2 m。",
      "cb.m1.note2": "锚固段 a 必须落在潜在破坏面以外的完整岩体中；所需锚固长度取决于注浆粘结力、岩体结构与钢绞线类型，由矿山现场设计确定，本页不推荐取值。",
      "cb.m1.note3": "孔口尾段 t 为钻孔巷道口安装托盘与锚具（套筒与楔块 / barrel and wedge）的示意预留长度，实际预留以现场施工规范为准。",

      // Module 2
      "cb.m2.kicker": "模块 02 · 支护带（Band）与跨度拆分算术",
      "cb.m2.title": "支护带（Band）与跨度拆分",
      "cb.m2.pill": "HR = L × W / [2(L + W)] · 仅示意算术",
      "cb.m2.takeaway": "面对高大上盘墙面，矿山常依托各分段钻孔巷道周期性布置锚索支护带（band），在概念上把大跨度拆分成较小的子跨度。下方借用第 1 集矩形水力半径（HR）公式作「把大跨度拆成小跨度」的示意算术对照，绝不是稳定性判定——稳定性判定请看第 2 集 N′ 稳定图。",
      "cb.m2.inputsHeader": "上盘墙面与支护带参数",
      "cb.m2.exTag": "第 6 集算例",
      "cb.m2.hLabel": "墙面高度 (H)",
      "cb.m2.hHint": "Sunrise Dam 第 6 集上盘高度算例：80 m",
      "cb.m2.hSliderAria": "墙面高度滑杆（单位：米）",
      "cb.m2.strikeLabel": "走向长度",
      "cb.m2.strikeHint": "上盘沿走向暴露长度 · 算例：30 m",
      "cb.m2.strikeSliderAria": "走向长度滑杆（单位：米）",
      "cb.m2.bandWLabel": "支护带宽度",
      "cb.m2.bandWHint": "单个锚索支护带（band）覆盖宽度 · 第 6 集算例：10 m",
      "cb.m2.bandWSliderAria": "支护带宽度滑杆（单位：米）",
      "cb.m2.spacingLabel": "支护带中心间距",
      "cb.m2.spacingHint": "相邻支护带中心重复间距 · 第 6 集算例：25 m",
      "cb.m2.spacingSliderAria": "支护带中心间距滑杆（单位：米）",
      "cb.m2.formulaSym": "覆盖率 = w_b / S_b · 无锚索间隔 = S_b − w_b · HR = (L × W) / [2(L + W)]",
      "cb.m2.summaryHeader": "支护带覆盖率与无锚索间隔",
      "cb.m2.covOutLabel": "支护带覆盖率",
      "cb.m2.gapOutLabel": "支护带间无锚索间隔",
      "cb.m2.diagTitle": "墙面正视图：垂直上盘面观察",
      "cb.m2.svgAria": "垂直上盘面观察的墙面正视图示意图：展示横向锚索支护带、支护带之间的无锚索间隔、墙面高度 H、走向长度、支护带宽度与中心间距",
      "cb.m2.hrHeader": "跨度拆分示意算术对照（借用第 1 集 HR 公式）",
      "cb.m2.hrDisclaimerLead": "以上仅为「支护带把大跨度拆成小跨度」的示意算术，不是稳定性判定。",
      "cb.m2.hrDisclaimerBody": "真实采场墙面是否稳定取决于岩体质量、地应力、结构面与采场几何，稳定性判定请参见第 2 集修正稳定数（N′）经验稳定图：",
      "cb.m2.nPrimeLink": "打开稳定数（N′）计算器 →",

      // Module 3
      "cb.m3.kicker": "模块 03 · 钻孔环空理论注浆量",
      "cb.m3.title": "单孔注浆量（Grout Volume）",
      "cb.m3.strandAria": "注浆计算每孔钢绞线数量切换",
      "cb.m3.singleBtn": "单绞线（n = 1）",
      "cb.m3.twinBtn": "双绞线（n = 2）",
      "cb.m3.takeaway": "理论注浆浆液（grout）体积按钻孔（直径 D）扣除钢绞线（直径 d）后的环形空隙计算。双绞线多占一根钢绞线截面积，理论环空注浆量略少于单绞线——但现场承载能力的关键在于清孔与返浆质量控制。",
      "cb.m3.inputsHeader": "钻孔、钢绞线与孔长参数",
      "cb.m3.dHoleLabel": "钻孔直径 (D)",
      "cb.m3.dHoleHint": "算例值：64 mm · 实际以现场钻头规格与设计为准",
      "cb.m3.dHoleSliderAria": "钻孔直径滑杆（单位：毫米）",
      "cb.m3.dStrandLabel": "钢绞线直径",
      "cb.m3.dStrandHint": "算例值：15.2 mm 钢绞线 · 实际以产品手册为准",
      "cb.m3.dStrandSliderAria": "钢绞线直径滑杆（单位：毫米）",
      "cb.m3.lenLabel": "锚索 / 钻孔长度 (L)",
      "cb.m3.syncBtn": "同步模块 1",
      "cb.m3.lenHint": "默认采用第 6 集 10 m 算例；调整模块 1 时自动联动，也可手动修改",
      "cb.m3.lenSliderAria": "注浆计算锚索长度滑杆（单位：米）",
      "cb.m3.formulaUnit": "（单位：升 L）",
      "cb.m3.resultsHeader": "理论环空注浆量结果",
      "cb.m3.activeVolLabel": "当前单孔注浆量（双绞线）",
      "cb.m3.twinVolLabel": "双绞线（n = 2）",
      "cb.m3.singleVolLabel": "单绞线（n = 1）",
      "cb.m3.diagTitle": "钻孔环空横截面示意图",
      "cb.m3.svgAria": "钻孔横截面示意图：展示钻孔直径 D、钢绞线直径 d、注浆浆液环空区域以及钢绞线与浆液截面积比例",
      "cb.m3.qcTitle": "第 6 集现场施工质量控制要点：必须清孔与返浆",
      "cb.m3.qc1": "钻孔直径（64 mm）与钢绞线直径（15.2 mm）均为教学算例值，实际工程必须以现场产品规格与支护设计为准；现场配浆还需计入裂隙漏浆、排气管/注浆管占位与管路损耗。",
      "cb.m3.qc2": "安装前钻孔必须冲洗干净，注浆必须确认返浆（grout return）。脏孔或未返浆的锚索在孔口装上托盘与锚具（套筒与楔块）后外观完全正常，但实际承载力极低。",

      // Module 4
      "cb.m4.kicker": "模块 04 · 布置密度量级算术对照",
      "cb.m4.title": "布置密度与等效支护压力算术",
      "cb.m4.warnPill": "仅为量级算术对照 · 不是安全系数 / 不是设计校核",
      "cb.m4.takeaway": "将单孔钢绞线额定承载力除以单孔分担面积（环间距 × 环内孔距），即可得到等效支护压力，并与假想松动层自重压力（γ × 厚度）做量级算术对照。两者比值绝不是安全系数（FoS），也绝不能替代支护设计校核。",
      "cb.m4.inputsHeader": "布置间距与假想松动层输入",
      "cb.m4.exTag": "第 6 集算例",
      "cb.m4.capLabel": "单根绞线额定承载力",
      "cb.m4.capHint": "15.2 mm 钢绞线常见量级算例（260 kN），必须以厂家实测技术数据为准",
      "cb.m4.capSliderAria": "单根钢绞线额定承载力滑杆（单位：千牛）",
      "cb.m4.strandLabel": "每孔绞线数 (n)",
      "cb.m4.strandHint": "Sunrise Dam 第 6 集算例：双绞线（n = 2）",
      "cb.m4.n1": "单绞线 (1)",
      "cb.m4.n2": "双绞线 (2)",
      "cb.m4.srLabel": "环间距",
      "cb.m4.srHint": "第 6 集沿走向排距算例：2.5 m",
      "cb.m4.srSliderAria": "环间距滑杆（单位：米）",
      "cb.m4.shLabel": "环内孔距",
      "cb.m4.shHint": "环内锚索孔距算例：2.5 m",
      "cb.m4.shSliderAria": "环内孔距滑杆（单位：米）",
      "cb.m4.gammaLabel": "岩层容重 (γ)",
      "cb.m4.gammaHint": "硬岩容重常见算例：27 kN/m³",
      "cb.m4.gammaSliderAria": "岩层容重滑杆（单位：千牛每立方米）",
      "cb.m4.zLabel": "假想松动层厚度 (z)",
      "cb.m4.zHint": "仅用于量级算术对照的假想松动板厚 · 算例：3 m",
      "cb.m4.zSliderAria": "假想松动层厚度滑杆（单位：米）",
      "cb.m4.resultsHeader": "量级算术对照结果",
      "cb.m4.holeCapLabel": "单孔名义承载力",
      "cb.m4.supPressLabel": "等效支护压力",
      "cb.m4.deadPressLabel": "松动层自重压力",
      "cb.m4.ratioLabel": "算术比值（非安全系数）",
      "cb.m4.ratioSub": "等效支护压力 ÷ 自重压力 · 仅作量级对照，非设计校核",
      "cb.m4.barTitle": "压力量级直观对比（kPa）",
      "cb.m4.barSupName": "等效支护压力 · (n × C) / (S_r × S_h)",
      "cb.m4.barDeadName": "假想松动层自重压力 · γ × z",
      "cb.m4.redlineTitle": "红线声明：仅为量级算术对照——不是安全系数、不是设计校核",
      "cb.m4.chipsAria": "锚索支护设计与施工关键约束",
      "cb.m4.chip1": "不是安全系数",
      "cb.m4.chip2": "锚固粘结与 QC 决定真实承载",
      "cb.m4.chip3": "通行窗口决定截止时间",
      "cb.m4.chip4": "采场仍为禁入空区",
      "cb.m4.redlineBody1": "真实锚索设计必须综合考虑浆液-钢绞线与浆液-围岩锚固粘结、岩体结构与楔体、爆破动载、注浆养护龄期与施工质量控制（QC），并由矿山现场具资质专业人员（competent person）决策签认。",
      "cb.m4.redlineTiming": "非预应力（untensioned）锚索需要岩体先发生变形移动才会受力；安装与养护必须在采场爆破（stope firing）之前完成——通行窗口决定了施工截止时间（access sets the deadline）。",
      "cb.m4.redlineNoEntry": "锚索是二级支护的补充，绝不能替代一级支护（锚杆、金属网、喷射混凝土）；打了锚索的采场依然是禁入区（non-entry），不可站人。",

      // Bottom & References
      "cb.safety.kicker": "适用边界与安全红线",
      "cb.safety.title": "仅作几何与算术速查 — 锚索支护必须现场专项设计",
      "cb.safety.p1": "本页面仅配合《矿业术语精讲》第 06 集（锚索支护 Cable Bolting）提供几何与算术原理演示；所有默认参数取自第 6 集引用的 Sunrise Dam（西澳）公开算例，绝非推荐设计值或可照搬的「典型布置」。",
      "cb.safety.p2": "锚索属于二级支护补充手段，不能替代一级支护（锚杆、金属网、喷射混凝土），且锚索采场仍是禁入空区（non-entry）。全部支护方案、锚固要求与施工质控规程必须由现场具资质专业人员（competent person）审定。",

      "cb.ep.badge": "第 06 集",
      "cb.ep.series": "矿业术语精讲",
      "cb.ep.title": "矿业术语精讲 — 第 06 集",
      "cb.ep.desc": "前往站内「矿业术语精讲」页面浏览配套第 06 集内容，系统讲解锚索支护（Cable Bolting）、斜孔长度几何、支护带布置、清孔返浆 QC 与为何必须在采场爆破前完成施工。",
      "cb.ep.cta": "查看矿业术语精讲（第 06 集：锚索支护 Cable Bolting）",

      "cb.related.kicker": "相关互动计算器",
      "cb.related.hrTitle": "HR / ERF 互动计算器",
      "cb.related.hrDesc": "第 01 集 · 水力半径与有效半径系数",
      "cb.related.snTitle": "稳定数（N′）计算器",
      "cb.related.snDesc": "第 02 集 · 修正稳定数与经验稳定图（N′ vs. HR）",

      "cb.refs.kicker": "参考文献",
      "cb.refs.title": "锚索支护与岩体加固经典文献"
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
     2. Defaults (Ep 6 Sunrise Dam Worked Example — NOT Recommended Values),
        Limits & Formatting / Validation Helpers
     ======================================================================== */
  var EP6_EXAMPLE_LENGTH = 10;

  var DEFAULTS = {
    m1D: 6,
    m1A: 3,
    m1Theta: 20,
    m1T: 0.5,

    m2H: 80,
    m2Strike: 30,
    m2BandW: 10,
    m2Spacing: 25,

    m3D: 64,
    m3Ds: 15.2,
    m3N: 2,
    m3L: 10,
    m3LMode: "ep6-linked", // "ep6-linked" | "linked" | "custom"

    m4Cap: 260,
    m4N: 2,
    m4Sr: 2.5,
    m4Sh: 2.5,
    m4Gamma: 27,
    m4Z: 3
  };

  var LIMITS = {
    m1D: { min: 0.1, max: 50, allowZero: false, sliderMin: 1, sliderMax: 20 },
    m1A: { min: 0.1, max: 30, allowZero: false, sliderMin: 0.5, sliderMax: 10 },
    m1Theta: { min: 0, max: 75, allowZero: true, sliderMin: 0, sliderMax: 60, isAngle: true },
    m1T: { min: 0, max: 5, allowZero: true, sliderMin: 0, sliderMax: 2 },

    m2H: { min: 2, max: 300, allowZero: false, sliderMin: 20, sliderMax: 150 },
    m2Strike: { min: 2, max: 200, allowZero: false, sliderMin: 5, sliderMax: 80 },
    m2BandW: { min: 0.5, max: 150, allowZero: false, sliderMin: 2, sliderMax: 30 },
    m2Spacing: { min: 1, max: 200, allowZero: false, sliderMin: 5, sliderMax: 60 },

    m3D: { min: 25, max: 150, allowZero: false, sliderMin: 38, sliderMax: 102 },
    m3Ds: { min: 5, max: 28, allowZero: false, sliderMin: 10, sliderMax: 22 },
    m3L: { min: 0.5, max: 60, allowZero: false, sliderMin: 2, sliderMax: 30 },

    m4Cap: { min: 10, max: 1000, allowZero: false, sliderMin: 100, sliderMax: 400 },
    m4Sr: { min: 0.2, max: 20, allowZero: false, sliderMin: 1.0, sliderMax: 6.0 },
    m4Sh: { min: 0.2, max: 20, allowZero: false, sliderMin: 1.0, sliderMax: 6.0 },
    m4Gamma: { min: 10, max: 45, allowZero: false, sliderMin: 20, sliderMax: 35 },
    m4Z: { min: 0.1, max: 25, allowZero: false, sliderMin: 0.5, sliderMax: 10 }
  };

  function isZh() {
    return document.documentElement.lang === "zh-Hans";
  }

  function formatInt(val) {
    if (!isFinite(val)) return "0";
    return Math.round(val).toLocaleString("en-US");
  }

  function formatFixed(val, dec) {
    if (!isFinite(val)) return (0).toFixed(dec);
    return val.toFixed(dec);
  }

  function formatSmart(val, maxDec) {
    if (!isFinite(val)) return "0";
    var dec = typeof maxDec === "number" ? maxDec : 1;
    if (Math.abs(val - Math.round(val)) < 1e-6) {
      return Math.round(val).toLocaleString("en-US");
    }
    return Number(val.toFixed(dec)).toLocaleString("en-US", {
      minimumFractionDigits: 1,
      maximumFractionDigits: dec
    });
  }

  function formatHR(val) {
    if (!isFinite(val) || val <= 0) return "0.0";
    if (Math.abs(val * 10 - Math.round(val * 10)) < 1e-6) {
      return val.toFixed(1);
    }
    if (val >= 10) {
      return val.toFixed(1);
    }
    return val.toFixed(2);
  }

  function formatInputPlain(val, fixedDec) {
    if (!isFinite(val)) return "0";
    if (typeof fixedDec === "number") return val.toFixed(fixedDec);
    if (Math.abs(val - Math.round(val)) < 1e-6) return String(Math.round(val));
    return String(Number(val.toFixed(2)));
  }

  function validateRaw(raw, limit) {
    var trimmed = String(raw == null ? "" : raw).trim().replace(/,/g, "");
    if (trimmed === "") {
      return { valid: false, code: "empty" };
    }
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(trimmed)) {
      return { valid: false, code: "nan" };
    }
    var num = Number(trimmed);
    if (!isFinite(num)) {
      return { valid: false, code: "nan" };
    }
    if (num < 0) {
      return { valid: false, code: "negative" };
    }
    if (!limit.allowZero && num <= 0) {
      return { valid: false, code: "zero" };
    }
    if (limit.isAngle && num >= 90) {
      return { valid: false, code: "angle90", max: limit.max };
    }
    if (num < limit.min) {
      return { valid: false, code: "min", min: limit.min };
    }
    if (num > limit.max) {
      return { valid: false, code: "max", max: limit.max };
    }
    return { valid: true, value: num };
  }

  function getErrorText(err) {
    if (!err) return "";
    if (isZh()) {
      if (err.code === "empty") return "请输入有效数值（保持上次有效计算结果）。";
      if (err.code === "nan") return "输入无效：请输入纯数字，不可包含字母或非法符号。";
      if (err.code === "negative") return "该参数不可为负数。";
      if (err.code === "zero") return "该参数必须大于 0（防止除零或无效几何）。";
      if (err.code === "angle90") return "夹角 θ 须小于 90°（允许范围 0°–" + err.max + "°），以防止 cos θ 为 0 或负值。";
      if (err.code === "annulus") return "钻孔截面积必须大于钢绞线总面积（D² > n·d²），防止环空体积为负或零。";
      if (err.code === "min") return "数值过小，最小允许值：" + formatSmart(err.min, 2) + "。";
      if (err.code === "max") return "数值超出允许范围，最大值：" + formatSmart(err.max, 2) + "。";
      return "输入无效。";
    }
    if (err.code === "empty") return "Enter a valid number (holding previous result).";
    if (err.code === "nan") return "Invalid input: enter numeric digits only.";
    if (err.code === "negative") return "Value cannot be negative.";
    if (err.code === "zero") return "Value must be greater than 0 (prevents divide-by-zero).";
    if (err.code === "angle90") return "Angle θ must be below 90° (allowed 0°–" + err.max + "°) to keep cos θ > 0.";
    if (err.code === "annulus") return "Borehole area must exceed steel strand area (D² > n·d²) to prevent zero/negative volume.";
    if (err.code === "min") return "Value is below minimum (" + formatSmart(err.min, 2) + ").";
    if (err.code === "max") return "Value exceeds maximum (" + formatSmart(err.max, 2) + ").";
    return "Invalid input.";
  }

  function clampSlider(val, limit) {
    return Math.max(limit.sliderMin, Math.min(limit.sliderMax, val));
  }

  function svgEl(tag, attrs, text) {
    var ns = "http://www.w3.org/2000/svg";
    var node = document.createElementNS(ns, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function calcRectHR(a, b) {
    if (!isFinite(a) || !isFinite(b) || a <= 0 || b <= 0) return 0;
    return (a * b) / (2 * (a + b));
  }

  /* ========================================================================
     3. Pure Calculation Engine
     ======================================================================== */
  function computeAll(st) {
    // Module 1: Cable Length Geometry L = (d + a) / cos(theta) + t
    var thetaRad = (st.m1Theta * Math.PI) / 180;
    var cosTheta = Math.max(1e-6, Math.cos(thetaRad));
    var perpTotalDepth = st.m1D + st.m1A;
    var holeLength = perpTotalDepth / cosTheta;
    var cableLength = holeLength + st.m1T;
    var cableLengthPerp = perpTotalDepth + st.m1T; // at theta = 0 deg
    var extraAngleLen = cableLength - cableLengthPerp;
    var slantFactor = 1 / cosTheta;
    var deltaVsEp6 = cableLength - EP6_EXAMPLE_LENGTH;

    // Module 2: Support Band & Span Splitting
    var rawCovPct = st.m2Spacing > 0 ? (st.m2BandW / st.m2Spacing) * 100 : 100;
    var bandsOverlap = st.m2BandW >= st.m2Spacing - 1e-9;
    var coveragePct = Math.min(100, rawCovPct);
    var gapSpan = Math.max(0, st.m2Spacing - st.m2BandW);
    var approxBands = st.m2Spacing > 0 ? st.m2H / st.m2Spacing : 1;

    var hrFull = calcRectHR(st.m2H, st.m2Strike);
    var hrBand = calcRectHR(st.m2BandW, st.m2Strike);
    var hrGap = gapSpan > 0 ? calcRectHR(gapSpan, st.m2Strike) : 0;

    // Module 3: Borehole Annular Grout Volume V = (pi/4) * (D^2 - n * d_s^2) * L / 1000 (litres)
    var holeArea = (Math.PI / 4) * st.m3D * st.m3D;
    var singleStrandArea = (Math.PI / 4) * st.m3Ds * st.m3Ds;
    var annulusAreaTwin = Math.max(0, holeArea - 2 * singleStrandArea);
    var annulusAreaSingle = Math.max(0, holeArea - singleStrandArea);
    var activeAnnulusArea = st.m3N === 2 ? annulusAreaTwin : annulusAreaSingle;
    var activeSteelArea = st.m3N * singleStrandArea;

    var groutPerMTwin = annulusAreaTwin / 1000;
    var groutPerMSingle = annulusAreaSingle / 1000;
    var groutVolTwin = groutPerMTwin * st.m3L;
    var groutVolSingle = groutPerMSingle * st.m3L;
    var groutVolActive = st.m3N === 2 ? groutVolTwin : groutVolSingle;
    var groutPerMActive = st.m3N === 2 ? groutPerMTwin : groutPerMSingle;
    var annulusSharePct = holeArea > 0 ? (activeAnnulusArea / holeArea) * 100 : 0;
    var steelSharePct = holeArea > 0 ? Math.min(100, (activeSteelArea / holeArea) * 100) : 0;
    var minPracticalD = st.m3N === 2 ? (2 * st.m3Ds + 10) : (st.m3Ds + 8);
    var tightClearance = st.m3D < minPracticalD;

    // Module 4: Support Density & Pressure Arithmetic (order-of-magnitude only)
    var holeCapacity = st.m4Cap * st.m4N;
    var tribArea = st.m4Sr * st.m4Sh;
    var supportPressure = tribArea > 0 ? holeCapacity / tribArea : 0;
    var deadweightPressure = st.m4Gamma * st.m4Z;
    var pressureRatio = deadweightPressure > 0 ? supportPressure / deadweightPressure : 0;

    return {
      // M1
      cosTheta: cosTheta,
      perpTotalDepth: perpTotalDepth,
      holeLength: holeLength,
      cableLength: cableLength,
      cableLengthPerp: cableLengthPerp,
      extraAngleLen: extraAngleLen,
      slantFactor: slantFactor,
      deltaVsEp6: deltaVsEp6,

      // M2
      rawCovPct: rawCovPct,
      coveragePct: coveragePct,
      bandsOverlap: bandsOverlap,
      gapSpan: gapSpan,
      approxBands: approxBands,
      hrFull: hrFull,
      hrBand: hrBand,
      hrGap: hrGap,

      // M3
      holeArea: holeArea,
      singleStrandArea: singleStrandArea,
      annulusAreaTwin: annulusAreaTwin,
      annulusAreaSingle: annulusAreaSingle,
      activeAnnulusArea: activeAnnulusArea,
      activeSteelArea: activeSteelArea,
      groutPerMTwin: groutPerMTwin,
      groutPerMSingle: groutPerMSingle,
      groutPerMActive: groutPerMActive,
      groutVolTwin: groutVolTwin,
      groutVolSingle: groutVolSingle,
      groutVolActive: groutVolActive,
      annulusSharePct: annulusSharePct,
      steelSharePct: steelSharePct,
      tightClearance: tightClearance,

      // M4
      holeCapacity: holeCapacity,
      tribArea: tribArea,
      supportPressure: supportPressure,
      deadweightPressure: deadweightPressure,
      pressureRatio: pressureRatio
    };
  }

  /* ========================================================================
     4. SVG Diagram Renderers
     ======================================================================== */

  /**
   * Module 1 SVG: Cross-Section Looking Along Strike
   * Orebody dipping 60 deg LEFT (consistent with Ep 2 / Ep 3 / Ep 6),
   * Hangingwall upper-left, Footwall lower-right, Drill Drive, Failure Surface,
   * unstable depth d, anchorage length a in competent rock, angle theta, cable bolt.
   */
  function renderCrossSectionSvg(svg, st, c) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 680;
    var H = 420;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var defs = svgEl("defs");

    // Unstable zone subtle hatch (warm amber-red)
    var patUnstable = svgEl("pattern", {
      id: "cb-pat-unstable", width: 9, height: 9,
      patternUnits: "userSpaceOnUse", patternTransform: "rotate(-35)"
    });
    patUnstable.appendChild(svgEl("rect", { width: 9, height: 9, fill: "rgba(224, 90, 90, 0.14)" }));
    patUnstable.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 9, stroke: "rgba(248, 113, 113, 0.28)", "stroke-width": 1.4 }));
    defs.appendChild(patUnstable);

    // Orebody hatch
    var patOre = svgEl("pattern", {
      id: "cb-pat-ore", width: 12, height: 12,
      patternUnits: "userSpaceOnUse"
    });
    patOre.appendChild(svgEl("rect", { width: 12, height: 12, fill: "#2E2410" }));
    patOre.appendChild(svgEl("circle", { cx: 3, cy: 4, r: 1.0, fill: "#E8A317", "fill-opacity": 0.42 }));
    patOre.appendChild(svgEl("circle", { cx: 9, cy: 9, r: 0.9, fill: "#F5C451", "fill-opacity": 0.32 }));
    defs.appendChild(patOre);

    // Arrowhead markers
    var mkRed = svgEl("marker", { id: "cb-arr-red", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5.5, markerHeight: 5.5, orient: "auto-start-reverse" });
    mkRed.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#F87171" }));
    defs.appendChild(mkRed);

    var mkGreen = svgEl("marker", { id: "cb-arr-green", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5.5, markerHeight: 5.5, orient: "auto-start-reverse" });
    mkGreen.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#34D399" }));
    defs.appendChild(mkGreen);

    var mkGold = svgEl("marker", { id: "cb-arr-gold", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: "auto" });
    mkGold.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#E8A317" }));
    defs.appendChild(mkGold);

    svg.appendChild(defs);

    // Background & Border
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header Bar (View Direction + Not to Scale)
    svg.appendChild(svgEl("text", {
      x: 16, y: 23, fill: "#B4BCC9",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700, "letter-spacing": "0.5"
    }, zh ? "剖面视图：沿走向观察（CROSS-SECTION · LOOKING ALONG STRIKE）" : "CROSS-SECTION · LOOKING ALONG STRIKE"));

    svg.appendChild(svgEl("text", {
      x: W - 16, y: 23, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700
    }, zh ? "教学示意 · 非按比例" : "SCHEMATIC · NOT TO SCALE"));

    svg.appendChild(svgEl("line", { x1: 16, y1: 33, x2: W - 16, y2: 33, stroke: "#1F2631", "stroke-width": 1 }));

    // Subtle horizontal host-rock texture ticks
    var strataG = svgEl("g", { stroke: "#171D26", "stroke-width": 1 });
    var strataYs = [72, 118, 164, 210, 256, 302, 344];
    for (var si = 0; si < strataYs.length; si++) {
      strataG.appendChild(svgEl("line", { x1: 22, y1: strataYs[si], x2: 145, y2: strataYs[si] }));
      strataG.appendChild(svgEl("line", { x1: 552, y1: strataYs[si], x2: 658, y2: strataYs[si] }));
    }
    svg.appendChild(strataG);

    // Orthonormal vectors for 60 deg left-dipping hangingwall
    // Down-dip along wall: (-cos 60, +sin 60) = (-0.5, +0.8660254)
    // Outward normal into Hangingwall (upper-left): (-sin 60, -cos 60) = (-0.8660254, -0.5)
    var uxDip = -0.5;
    var uyDip = 0.8660254;
    var uxNorm = -0.8660254;
    var uyNorm = -0.5;

    // Hangingwall line endpoints: top (456, 72) -> bottom (306, 332) (exact 60 deg left dip)
    var hwTopX = 456, hwTopY = 72;
    var hwBotX = 306, hwBotY = 332;
    var stopeSpanX = 96; // horizontal orebody width
    var fwTopX = hwTopX + stopeSpanX, fwTopY = hwTopY;
    var fwBotX = hwBotX + stopeSpanX, fwBotY = hwBotY;

    // Collar point C on Hangingwall at drill drive level (s = 112 px down from hwTop)
    var cx = hwTopX + 112 * uxDip; // 400
    var cy = hwTopY + 112 * uyDip; // 169

    function hwPt(p, s) {
      return {
        x: cx + p * uxNorm + s * uxDip,
        y: cy + p * uyNorm + s * uyDip
      };
    }

    // Visual scaling for d and a (kept clean inside viewBox for all slider combinations)
    var thetaVisDeg = Math.min(st.m1Theta, 62);
    var thetaVisRad = (thetaVisDeg * Math.PI) / 180;
    var tanVis = Math.tan(thetaVisRad);
    var pTotal = Math.max(82, Math.min(136, 136 / (1 + 0.34 * tanVis)));
    var fracD = st.m1D / (st.m1D + st.m1A);
    var pD = Math.max(30, Math.min(pTotal - 28, pTotal * fracD));
    var pA = pTotal - pD;

    // 1. Orebody continuation above & below stope
    svg.appendChild(svgEl("polygon", {
      points: (hwTopX + 14) + ",48 " + (fwTopX + 14) + ",48 " + fwTopX + "," + fwTopY + " " + hwTopX + "," + hwTopY,
      fill: "rgba(232, 163, 23, 0.10)", stroke: "rgba(232, 163, 23, 0.36)", "stroke-width": 1, "stroke-dasharray": "4 3"
    }));
    svg.appendChild(svgEl("polygon", {
      points: hwBotX + "," + hwBotY + " " + fwBotX + "," + fwBotY + " " + (fwBotX - 14) + ",356 " + (hwBotX - 14) + ",356",
      fill: "rgba(232, 163, 23, 0.10)", stroke: "rgba(232, 163, 23, 0.36)", "stroke-width": 1, "stroke-dasharray": "4 3"
    }));

    // 2. Potential Unstable Zone inside Hangingwall (between HW face and failure surface at depth pD)
    // Smooth arch passing through p = pD across the full cable span so both normal and angled cable cross cleanly
    var failTop = hwPt(0, -104);
    var failP1 = hwPt(pD, -48);
    var failP2 = hwPt(pD, Math.max(66, pD * tanVis + 24));
    var failBot = hwPt(0, 180);

    var unstableZoneD =
      "M " + failTop.x.toFixed(1) + "," + failTop.y.toFixed(1) +
      " Q " + (failP1.x + 12).toFixed(1) + "," + (failP1.y - 26).toFixed(1) + " " + failP1.x.toFixed(1) + "," + failP1.y.toFixed(1) +
      " L " + failP2.x.toFixed(1) + "," + failP2.y.toFixed(1) +
      " Q " + (failP2.x - 10).toFixed(1) + "," + (failP2.y + 30).toFixed(1) + " " + failBot.x.toFixed(1) + "," + failBot.y.toFixed(1) +
      " Z";

    svg.appendChild(svgEl("path", {
      d: unstableZoneD,
      fill: "url(#cb-pat-unstable)",
      stroke: "none"
    }));

    // Failure Surface dashed red curve (separate open path along outer HW boundary of unstable zone)
    var failCurveD =
      "M " + failTop.x.toFixed(1) + "," + failTop.y.toFixed(1) +
      " Q " + (failP1.x + 12).toFixed(1) + "," + (failP1.y - 26).toFixed(1) + " " + failP1.x.toFixed(1) + "," + failP1.y.toFixed(1) +
      " L " + failP2.x.toFixed(1) + "," + failP2.y.toFixed(1) +
      " Q " + (failP2.x - 10).toFixed(1) + "," + (failP2.y + 30).toFixed(1) + " " + failBot.x.toFixed(1) + "," + failBot.y.toFixed(1);

    svg.appendChild(svgEl("path", {
      d: failCurveD,
      fill: "none",
      stroke: "#F87171",
      "stroke-width": 2,
      "stroke-dasharray": "6 4"
    }));

    // Subtle anchorage depth reference line parallel to wall at p = pTotal
    var anchRefTop = hwPt(pTotal, -46);
    var anchRefBot = hwPt(pTotal, Math.max(42, pTotal * tanVis + 18));
    svg.appendChild(svgEl("line", {
      x1: anchRefTop.x.toFixed(1), y1: anchRefTop.y.toFixed(1),
      x2: anchRefBot.x.toFixed(1), y2: anchRefBot.y.toFixed(1),
      stroke: "rgba(52, 211, 153, 0.38)", "stroke-width": 1.2, "stroke-dasharray": "3 4"
    }));

    // 3. Planned Stope Outline (orebody pre-firing context)
    svg.appendChild(svgEl("polygon", {
      points: hwTopX + "," + hwTopY + " " + fwTopX + "," + fwTopY + " " + fwBotX + "," + fwBotY + " " + hwBotX + "," + hwBotY,
      fill: "url(#cb-pat-ore)",
      stroke: "#E8A317",
      "stroke-width": 1.8,
      "stroke-dasharray": "7 4"
    }));

    // Crisp solid Hangingwall face line
    svg.appendChild(svgEl("line", {
      x1: hwTopX, y1: hwTopY, x2: hwBotX, y2: hwBotY,
      stroke: "#E2E8F0", "stroke-width": 2.2
    }));

    // 4. Drill Drive (at collar horizon on stope side of HW)
    var ddX = cx + 2;
    var ddY = cy - 12;
    var ddW = 36;
    var ddH = 26;
    var ddPath =
      "M " + ddX.toFixed(1) + "," + (ddY + ddH).toFixed(1) +
      " L " + ddX.toFixed(1) + "," + (ddY + 8).toFixed(1) +
      " Q " + (ddX + ddW / 2).toFixed(1) + "," + (ddY - 4).toFixed(1) + " " + (ddX + ddW).toFixed(1) + "," + (ddY + 8).toFixed(1) +
      " L " + (ddX + ddW).toFixed(1) + "," + (ddY + ddH).toFixed(1) + " Z";
    svg.appendChild(svgEl("path", {
      d: ddPath,
      fill: "#0B0D10",
      stroke: "#CBD5E1",
      "stroke-width": 1.8
    }));

    // Subtle secondary fan context rays (ghost cables showing a cable ring installed from drill drive)
    var ghostAngles = [Math.max(0, thetaVisDeg - 16), Math.min(62, thetaVisDeg + 18)];
    for (var g = 0; g < ghostAngles.length; g++) {
      if (Math.abs(ghostAngles[g] - thetaVisDeg) < 6) continue;
      var gRad = (ghostAngles[g] * Math.PI) / 180;
      var gEnd = hwPt(pTotal * 0.92, pTotal * 0.92 * Math.tan(gRad));
      svg.appendChild(svgEl("line", {
        x1: cx.toFixed(1), y1: cy.toFixed(1),
        x2: gEnd.x.toFixed(1), y2: gEnd.y.toFixed(1),
        stroke: "rgba(232, 163, 23, 0.22)", "stroke-width": 1.3, "stroke-dasharray": "4 4"
      }));
    }

    // 5. Wall Normal Reference Line (C -> normal at pD -> normal at pTotal)
    var normD = hwPt(pD, 0);
    var normEnd = hwPt(pTotal, 0);
    svg.appendChild(svgEl("line", {
      x1: cx.toFixed(1), y1: cy.toFixed(1),
      x2: normEnd.x.toFixed(1), y2: normEnd.y.toFixed(1),
      stroke: "#949EAD", "stroke-width": 1.4, "stroke-dasharray": "4 3"
    }));

    // Right-angle 90 deg indicator at collar between HW and wall normal
    var sq = 11;
    var r1 = hwPt(sq, 0);
    var r2 = hwPt(sq, -sq);
    var r3 = hwPt(0, -sq);
    svg.appendChild(svgEl("polyline", {
      points: r1.x.toFixed(1) + "," + r1.y.toFixed(1) + " " + r2.x.toFixed(1) + "," + r2.y.toFixed(1) + " " + r3.x.toFixed(1) + "," + r3.y.toFixed(1),
      fill: "none", stroke: "#949EAD", "stroke-width": 1.2
    }));

    // Perpendicular Depth Dimension Brackets (offset slightly up-dip at s = -22 px so clear of cable)
    var dimOffS = -22;
    var dStart = hwPt(2, dimOffS);
    var dMid = hwPt(pD, dimOffS);
    var aEnd = hwPt(pTotal, dimOffS);

    // Extension ticks from normal up to dimension line
    svg.appendChild(svgEl("line", { x1: normD.x.toFixed(1), y1: normD.y.toFixed(1), x2: dMid.x.toFixed(1), y2: dMid.y.toFixed(1), stroke: "rgba(248,113,113,0.5)", "stroke-width": 1 }));
    svg.appendChild(svgEl("line", { x1: normEnd.x.toFixed(1), y1: normEnd.y.toFixed(1), x2: aEnd.x.toFixed(1), y2: aEnd.y.toFixed(1), stroke: "rgba(52,211,153,0.5)", "stroke-width": 1 }));

    // Segment d bracket (red)
    svg.appendChild(svgEl("line", {
      x1: dStart.x.toFixed(1), y1: dStart.y.toFixed(1),
      x2: dMid.x.toFixed(1), y2: dMid.y.toFixed(1),
      stroke: "#F87171", "stroke-width": 1.5,
      "marker-start": "url(#cb-arr-red)", "marker-end": "url(#cb-arr-red)"
    }));
    var dLblPt = hwPt(pD * 0.5, dimOffS - 13);
    svg.appendChild(svgEl("text", {
      x: dLblPt.x.toFixed(1), y: dLblPt.y.toFixed(1), "text-anchor": "middle",
      fill: "#FCA5A5", "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, "d=" + formatSmart(st.m1D, 1) + "m"));

    // Segment a bracket (emerald)
    svg.appendChild(svgEl("line", {
      x1: dMid.x.toFixed(1), y1: dMid.y.toFixed(1),
      x2: aEnd.x.toFixed(1), y2: aEnd.y.toFixed(1),
      stroke: "#34D399", "stroke-width": 1.5,
      "marker-start": "url(#cb-arr-green)", "marker-end": "url(#cb-arr-green)"
    }));
    var aLblPt = hwPt(pD + pA * 0.5, dimOffS - 13);
    svg.appendChild(svgEl("text", {
      x: aLblPt.x.toFixed(1), y: aLblPt.y.toFixed(1), "text-anchor": "middle",
      fill: "#6EE7B7", "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, "a=" + formatSmart(st.m1A, 1) + "m"));

    // 6. Active Angled Cable Bolt (C -> cross failure plane -> end in competent rock + collar tail t)
    var cabFail = hwPt(pD, pD * tanVis);
    var cabEnd = hwPt(pTotal, pTotal * tanVis);

    // Direction unit vector along cable (from C toward cabEnd)
    var dxCab = cabEnd.x - cx;
    var dyCab = cabEnd.y - cy;
    var lenCabPx = Math.sqrt(dxCab * dxCab + dyCab * dyCab) || 1;
    var uCabX = dxCab / lenCabPx;
    var uCabY = dyCab / lenCabPx;

    // Collar tail t protruding inside drill drive
    var tailPx = st.m1T > 0 ? Math.max(9, Math.min(20, st.m1T * 16)) : 0;
    if (tailPx > 0) {
      var tailEndX = cx - uCabX * tailPx;
      var tailEndY = cy - uCabY * tailPx;
      svg.appendChild(svgEl("line", {
        x1: cx.toFixed(1), y1: cy.toFixed(1),
        x2: tailEndX.toFixed(1), y2: tailEndY.toFixed(1),
        stroke: "#F5C451", "stroke-width": 2.4, "stroke-linecap": "round"
      }));
      // Barrel & wedge nut dot on collar
      svg.appendChild(svgEl("circle", {
        cx: (cx - uCabX * 4).toFixed(1), cy: (cy - uCabY * 4).toFixed(1),
        r: 3.4, fill: "#E2E8F0", stroke: "#0B0D10", "stroke-width": 1
      }));
    }

    // Cable segment in unstable zone (gold)
    svg.appendChild(svgEl("line", {
      x1: cx.toFixed(1), y1: cy.toFixed(1),
      x2: cabFail.x.toFixed(1), y2: cabFail.y.toFixed(1),
      stroke: "#E8A317", "stroke-width": 3.0, "stroke-linecap": "round"
    }));

    // Cable anchorage segment in competent rock (bright emerald-bordered gold sleeve)
    svg.appendChild(svgEl("line", {
      x1: cabFail.x.toFixed(1), y1: cabFail.y.toFixed(1),
      x2: cabEnd.x.toFixed(1), y2: cabEnd.y.toFixed(1),
      stroke: "#34D399", "stroke-width": 5.4, "stroke-opacity": 0.35, "stroke-linecap": "round"
    }));
    svg.appendChild(svgEl("line", {
      x1: cabFail.x.toFixed(1), y1: cabFail.y.toFixed(1),
      x2: cabEnd.x.toFixed(1), y2: cabEnd.y.toFixed(1),
      stroke: "#34D399", "stroke-width": 2.6, "stroke-linecap": "round"
    }));
    svg.appendChild(svgEl("circle", {
      cx: cabEnd.x.toFixed(1), cy: cabEnd.y.toFixed(1),
      r: 3.8, fill: "#34D399", stroke: "#0B0D10", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("circle", {
      cx: cabFail.x.toFixed(1), cy: cabFail.y.toFixed(1),
      r: 3.2, fill: "#F87171", stroke: "#0B0D10", "stroke-width": 1
    }));

    // Angle theta arc between wall normal and angled cable bolt
    if (st.m1Theta > 0.5) {
      var arcR = 46;
      var a1x = cx + arcR * uxNorm;
      var a1y = cy + arcR * uyNorm;
      var a2x = cx + arcR * uCabX;
      var a2y = cy + arcR * uCabY;
      svg.appendChild(svgEl("path", {
        d: "M " + a1x.toFixed(1) + "," + a1y.toFixed(1) + " A " + arcR + "," + arcR + " 0 0 0 " + a2x.toFixed(1) + "," + a2y.toFixed(1),
        fill: "none", stroke: "#E8A317", "stroke-width": 1.8
      }));
      // Label theta midway outside arc
      var midAngX = (uxNorm + uCabX);
      var midAngY = (uyNorm + uCabY);
      var midNorm = Math.sqrt(midAngX * midAngX + midAngY * midAngY) || 1;
      var thLblX = cx + (arcR + 24) * (midAngX / midNorm);
      var thLblY = cy + (arcR + 24) * (midAngY / midNorm) + 4;
      svg.appendChild(svgEl("text", {
        x: thLblX.toFixed(1), y: thLblY.toFixed(1), "text-anchor": "middle",
        fill: "#F2B22E", "font-family": "Consolas, monospace", "font-size": 11, "font-weight": 700
      }, "θ=" + formatSmart(st.m1Theta, 1) + "°"));
    } else {
      svg.appendChild(svgEl("text", {
        x: (cx - 56).toFixed(1), y: (cy - 10).toFixed(1), "text-anchor": "end",
        fill: "#F2B22E", "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
      }, "θ = 0°"));
    }

    // Floating crisp pill badge for Cable Length L near cable end
    var pillW = 94;
    var pillX = Math.max(22, Math.min(cabEnd.x - pillW - 10, 210));
    var pillY = Math.max(92, Math.min(cabEnd.y - 11, 290));
    svg.appendChild(svgEl("line", {
      x1: (pillX + pillW).toFixed(1), y1: (pillY + 11).toFixed(1),
      x2: cabEnd.x.toFixed(1), y2: cabEnd.y.toFixed(1),
      stroke: "#E8A317", "stroke-width": 1.1, "stroke-dasharray": "3 2"
    }));
    svg.appendChild(svgEl("rect", {
      x: pillX.toFixed(1), y: pillY.toFixed(1), width: pillW, height: 22, rx: 3,
      fill: "#14171C", stroke: "#E8A317", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("text", {
      x: (pillX + pillW / 2).toFixed(1), y: (pillY + 14.5).toFixed(1), "text-anchor": "middle",
      fill: "#F2B22E", "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, "L ≈ " + formatFixed(c.cableLength, 1) + " m"));

    // --- Structured Zone & Feature Labels (non-overlapping dedicated lanes) ---

    // Upper-Left: HANGINGWALL (HW)
    svg.appendChild(svgEl("rect", {
      x: 18, y: 46, width: zh ? 142 : 154, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: 26, y: 62, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.8, "font-weight": 700
    }, zh ? "上盘 HANGINGWALL" : "HANGINGWALL (HW)"));

    // Competent Rock label (upper-left below HW badge)
    svg.appendChild(svgEl("text", {
      x: 22, y: 88, fill: "#6EE7B7",
      "font-family": "Consolas, monospace", "font-size": 9.8, "font-weight": 700
    }, zh ? "完整岩体（锚固段所在）" : "COMPETENT ROCK (ANCHORAGE)"));

    // Failure surface label (lower-left pointing to red dashed curve)
    var failPtr = hwPt(pD, 76);
    svg.appendChild(svgEl("polyline", {
      points: "152,324 228,324 " + Math.min(failPtr.x, 286).toFixed(1) + "," + Math.min(failPtr.y, 316).toFixed(1),
      fill: "none", stroke: "#F87171", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("text", {
      x: 20, y: 320, fill: "#FCA5A5",
      "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "潜在破坏面（FAILURE）" : "FAILURE SURFACE"));
    svg.appendChild(svgEl("text", {
      x: 20, y: 335, fill: "#949EAD",
      "font-family": "Inter, 'Segoe UI', sans-serif", "font-size": 9.8
    }, zh ? "红色阴影为不稳定区深度 d" : "Shaded = unstable zone (d)"));

    // Right-Upper Callout: DRILL DRIVE
    svg.appendChild(svgEl("polyline", {
      points: (ddX + ddW).toFixed(1) + "," + (ddY + 13).toFixed(1) + " 508," + (ddY + 13).toFixed(1) + " 522,126",
      fill: "none", stroke: "#CBD5E1", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("circle", { cx: (ddX + ddW).toFixed(1), cy: (ddY + 13).toFixed(1), r: 2.8, fill: "#CBD5E1" }));
    svg.appendChild(svgEl("text", {
      x: 528, y: 123, fill: "#F2F4F7",
      "font-family": "Consolas, monospace", "font-size": 10.8, "font-weight": 700
    }, zh ? "钻孔巷道" : "DRILL DRIVE"));
    svg.appendChild(svgEl("text", {
      x: 528, y: 138, fill: "#949EAD",
      "font-family": "Inter, sans-serif", "font-size": 9.8
    }, zh ? "孔口尾段 t 与锚具" : "Collar tail t & barrel/wedge"));

    // Inside stope label (exact centerline at y=272 is x=384, cleanly inside the 96 px wide stope)
    svg.appendChild(svgEl("rect", {
      x: 344, y: 252, width: 80, height: 34, rx: 3,
      fill: "rgba(11, 13, 16, 0.72)", stroke: "rgba(232, 163, 23, 0.35)", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: 384, y: 266, "text-anchor": "middle", fill: "#FFF3D1",
      "font-family": "Consolas, monospace", "font-size": 10.2, "font-weight": 700
    }, zh ? "矿体 / 采场" : "ORE / STOPE"));
    svg.appendChild(svgEl("text", {
      x: 384, y: 279, "text-anchor": "middle", fill: "#D4B97A",
      "font-family": "Inter, sans-serif", "font-size": 9
    }, zh ? "爆破前施工" : "Pre-firing"));

    // Dip Direction Arrow & 60 deg label on right of footwall
    svg.appendChild(svgEl("line", { x1: 504, y1: 218, x2: 484, y2: 252, stroke: "#E8A317", "stroke-width": 1.8, "marker-end": "url(#cb-arr-gold)" }));
    svg.appendChild(svgEl("text", {
      x: 512, y: 234, fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 10.2, "font-weight": 700
    }, zh ? "矿体 60° 向左倾" : "OREBODY DIPS 60° LEFT"));

    // Lower-Right: FOOTWALL (FW)
    svg.appendChild(svgEl("rect", {
      x: zh ? 526 : 532, y: 326, width: zh ? 136 : 130, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: zh ? 534 : 540, y: 342, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.8, "font-weight": 700
    }, zh ? "下盘 FOOTWALL" : "FOOTWALL (FW)"));

    // Bottom Compact Legend Bar (explicit x-slots sized to each label width)
    svg.appendChild(svgEl("rect", {
      x: 16, y: 374, width: W - 32, height: 34, rx: 4,
      fill: "#111418", stroke: "#252B35", "stroke-width": 1
    }));
    var legend = zh
      ? [
          { x: 26, color: "#E8A317", type: "line", label: "锚索（不稳定区段）" },
          { x: 184, color: "#34D399", type: "line", label: "锚固段 a（完整岩体）" },
          { x: 372, color: "#F87171", type: "dash", label: "潜在破坏面" },
          { x: 494, color: "#949EAD", type: "dash", label: "墙面法线（θ=0°）" }
        ]
      : [
          { x: 24, color: "#E8A317", type: "line", label: "Cable (in zone d)" },
          { x: 168, color: "#34D399", type: "line", label: "Anchorage a (competent rock)" },
          { x: 386, color: "#F87171", type: "dash", label: "Failure Surface" },
          { x: 516, color: "#949EAD", type: "dash", label: "Wall Normal (θ=0°)" }
        ];
    for (var li = 0; li < legend.length; li++) {
      var lx = legend[li].x;
      var lineAttrs = { x1: lx, y1: 391, x2: lx + 16, y2: 391, stroke: legend[li].color, "stroke-width": 2.4 };
      if (legend[li].type === "dash") lineAttrs["stroke-dasharray"] = "4 3";
      svg.appendChild(svgEl("line", lineAttrs));
      svg.appendChild(svgEl("text", {
        x: lx + 21, y: 395, fill: "#B4BCC9",
        "font-family": "Inter, 'Segoe UI', sans-serif", "font-size": 9.8
      }, legend[li].label));
    }
  }

  /**
   * Module 2 SVG: Wall Front Elevation Looking Perpendicular to Hangingwall
   * Shows horizontal cabled bands + uncabled gaps, labeled with H, strike, band width, spacing, gap.
   */
  function renderBandsSvg(svg, st, c) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 680;
    var H = 350;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var defs = svgEl("defs");

    // Gold hatch for Cabled Support Bands
    var patBand = svgEl("pattern", {
      id: "cb-pat-band", width: 10, height: 10,
      patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)"
    });
    patBand.appendChild(svgEl("rect", { width: 10, height: 10, fill: "rgba(232, 163, 23, 0.24)" }));
    patBand.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: "#E8A317", "stroke-width": 1.4, "stroke-opacity": 0.55 }));
    defs.appendChild(patBand);

    // Subtle slate hatch for uncabled hangingwall rock
    var patWall = svgEl("pattern", {
      id: "cb-pat-wall", width: 14, height: 14,
      patternUnits: "userSpaceOnUse"
    });
    patWall.appendChild(svgEl("rect", { width: 14, height: 14, fill: "#131720" }));
    patWall.appendChild(svgEl("circle", { cx: 4, cy: 4, r: 0.8, fill: "#2D3645" }));
    patWall.appendChild(svgEl("circle", { cx: 11, cy: 10, r: 0.8, fill: "#2D3645" }));
    defs.appendChild(patWall);

    var mkGold = svgEl("marker", { id: "cb-b-gold", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5.5, markerHeight: 5.5, orient: "auto-start-reverse" });
    mkGold.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#E8A317" }));
    defs.appendChild(mkGold);

    var mkBlue = svgEl("marker", { id: "cb-b-blue", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5.5, markerHeight: 5.5, orient: "auto-start-reverse" });
    mkBlue.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#5BA4CF" }));
    defs.appendChild(mkBlue);

    var mkSlate = svgEl("marker", { id: "cb-b-slate", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5.5, markerHeight: 5.5, orient: "auto-start-reverse" });
    mkSlate.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#CBD5E1" }));
    defs.appendChild(mkSlate);

    svg.appendChild(defs);

    // Background & Border
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header Bar
    svg.appendChild(svgEl("text", {
      x: 16, y: 23, fill: "#B4BCC9",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700, "letter-spacing": "0.5"
    }, zh ? "墙面正视图：垂直上盘面观察（FRONT ELEVATION · HANGINGWALL）" : "WALL FRONT ELEVATION · LOOKING PERPENDICULAR TO HANGINGWALL"));

    svg.appendChild(svgEl("text", {
      x: W - 16, y: 23, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700
    }, zh ? "教学示意 · 非按比例" : "SCHEMATIC · NOT TO SCALE"));

    svg.appendChild(svgEl("line", { x1: 16, y1: 33, x2: W - 16, y2: 33, stroke: "#1F2631", "stroke-width": 1 }));

    // Wall rectangle geometry (cleanly bounded so middle annotation lane & right summary box never collide)
    var wallH = 224;
    var wallY = 74;
    var aspect = st.m2Strike / st.m2H;
    var wallW = Math.round(Math.max(146, Math.min(198, wallH * Math.max(0.65, Math.min(0.88, aspect * 1.85)))));
    var wallX = 108;

    // Hangingwall base rectangle
    svg.appendChild(svgEl("rect", {
      x: wallX, y: wallY, width: wallW, height: wallH,
      fill: "url(#cb-pat-wall)", stroke: "#475569", "stroke-width": 1.8
    }));

    // Compute symmetric horizontal bands spaced by S_b along wall height H
    var pxPerM = wallH / st.m2H;
    var bandCenterMs = [];
    if (c.bandsOverlap) {
      // Continuous coverage across the wall
      svg.appendChild(svgEl("rect", {
        x: wallX + 1, y: wallY + 1, width: wallW - 2, height: wallH - 2,
        fill: "url(#cb-pat-band)", stroke: "#E8A317", "stroke-width": 1.6
      }));
      svg.appendChild(svgEl("text", {
        x: wallX + wallW / 2, y: wallY + wallH / 2 + 4, "text-anchor": "middle",
        fill: "#FFF3D1", "font-family": "Consolas, monospace", "font-size": 10.6, "font-weight": 700
      }, zh ? "支护带连续覆盖（100%）" : "CONTINUOUS BANDS (100%)"));
    } else {
      var nBands = Math.max(1, Math.min(8, Math.floor(st.m2H / st.m2Spacing)));
      var totalSpanCenters = (nBands - 1) * st.m2Spacing;
      var firstCenterM = (st.m2H - totalSpanCenters) / 2;
      for (var bi = 0; bi < nBands; bi++) {
        bandCenterMs.push(firstCenterM + bi * st.m2Spacing);
      }

      // Draw each horizontal support band
      for (var b = 0; b < bandCenterMs.length; b++) {
        var topM = Math.max(0, bandCenterMs[b] - st.m2BandW / 2);
        var botM = Math.min(st.m2H, bandCenterMs[b] + st.m2BandW / 2);
        var by = wallY + topM * pxPerM;
        var bh = Math.max(4, (botM - topM) * pxPerM);
        var bMidY = wallY + bandCenterMs[b] * pxPerM;

        svg.appendChild(svgEl("rect", {
          x: wallX + 1, y: by, width: wallW - 2, height: bh,
          fill: "url(#cb-pat-band)", stroke: "#E8A317", "stroke-width": 1.5
        }));

        // Band centreline (drill horizon)
        svg.appendChild(svgEl("line", {
          x1: wallX, y1: bMidY, x2: wallX + wallW, y2: bMidY,
          stroke: "rgba(242, 178, 46, 0.72)", "stroke-width": 1, "stroke-dasharray": "4 3"
        }));

        // Schematic ring dots along strike inside band
        var dotCols = Math.max(5, Math.min(10, Math.round(wallW / 22)));
        for (var dc = 1; dc <= dotCols; dc++) {
          var dx = wallX + (dc / (dotCols + 1)) * wallW;
          svg.appendChild(svgEl("circle", { cx: dx, cy: bMidY, r: 2.0, fill: "#E8A317" }));
        }

        if (bh >= 18) {
          svg.appendChild(svgEl("rect", {
            x: wallX + wallW / 2 - 42, y: bMidY - 8, width: 84, height: 16, rx: 2,
            fill: "rgba(11, 13, 16, 0.84)"
          }));
          svg.appendChild(svgEl("text", {
            x: wallX + wallW / 2, y: bMidY + 3.5, "text-anchor": "middle",
            fill: "#F2B22E", "font-family": "Consolas, monospace", "font-size": 9.3, "font-weight": 700
          }, (zh ? "支护带 " : "BAND ") + (b + 1)));
        }
      }

      // Label first uncabled gap inside wall if tall enough
      if (bandCenterMs.length >= 2) {
        var gTopY = wallY + (bandCenterMs[0] + st.m2BandW / 2) * pxPerM;
        var gBotY = wallY + (bandCenterMs[1] - st.m2BandW / 2) * pxPerM;
        var gH = gBotY - gTopY;
        if (gH >= 18) {
          svg.appendChild(svgEl("text", {
            x: wallX + wallW / 2, y: (gTopY + gBotY) / 2 + 3.5, "text-anchor": "middle",
            fill: "#93D0F5", "font-family": "Consolas, monospace", "font-size": 9.4, "font-weight": 600
          }, zh ? ("无锚索间隔 " + formatSmart(c.gapSpan, 1) + " m") : ("Uncabled Gap " + formatSmart(c.gapSpan, 1) + " m")));
        }
      }
    }

    // Left vertical dimension: Wall Height H
    var dimLX = wallX - 22;
    svg.appendChild(svgEl("line", {
      x1: dimLX, y1: wallY + 2, x2: dimLX, y2: wallY + wallH - 2,
      stroke: "#CBD5E1", "stroke-width": 1.3,
      "marker-start": "url(#cb-b-slate)", "marker-end": "url(#cb-b-slate)"
    }));
    svg.appendChild(svgEl("line", { x1: dimLX - 5, y1: wallY, x2: wallX - 4, y2: wallY, stroke: "#475569", "stroke-width": 1 }));
    svg.appendChild(svgEl("line", { x1: dimLX - 5, y1: wallY + wallH, x2: wallX - 4, y2: wallY + wallH, stroke: "#475569", "stroke-width": 1 }));
    svg.appendChild(svgEl("text", {
      x: dimLX - 7, y: wallY + wallH / 2 - 4, "text-anchor": "end", fill: "#F2F4F7",
      "font-family": "Consolas, monospace", "font-size": 10.8, "font-weight": 700
    }, "H = " + formatSmart(st.m2H, 1) + " m"));
    svg.appendChild(svgEl("text", {
      x: dimLX - 7, y: wallY + wallH / 2 + 10, "text-anchor": "end", fill: "#949EAD",
      "font-family": "Inter, sans-serif", "font-size": 9.3
    }, zh ? "上盘高" : "Wall height"));

    // Top horizontal dimension: Strike Length (proper SVG subscript)
    var dimTY = wallY - 16;
    svg.appendChild(svgEl("line", {
      x1: wallX + 2, y1: dimTY, x2: wallX + wallW - 2, y2: dimTY,
      stroke: "#E8A317", "stroke-width": 1.3,
      "marker-start": "url(#cb-b-gold)", "marker-end": "url(#cb-b-gold)"
    }));
    var strikeText = svgEl("text", {
      x: wallX + wallW / 2, y: dimTY - 6, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 10.8, "font-weight": 700
    });
    if (zh) {
      strikeText.appendChild(document.createTextNode("走向长度 W"));
      strikeText.appendChild(svgEl("tspan", { "baseline-shift": "sub", "font-size": 8 }, "s"));
      strikeText.appendChild(document.createTextNode(" = " + formatSmart(st.m2Strike, 1) + " m"));
    } else {
      strikeText.appendChild(document.createTextNode("Strike Length = " + formatSmart(st.m2Strike, 1) + " m"));
    }
    svg.appendChild(strikeText);

    // Middle Annotation Lane (right of wall: Band width, Gap, and non-overlapping Centre Spacing S)
    var rightBaseX = wallX + wallW + 16;
    if (!c.bandsOverlap && bandCenterMs.length >= 1) {
      var b0TopY = wallY + Math.max(0, bandCenterMs[0] - st.m2BandW / 2) * pxPerM;
      var b0BotY = wallY + Math.min(st.m2H, bandCenterMs[0] + st.m2BandW / 2) * pxPerM;

      // Band width bracket on Band 1
      svg.appendChild(svgEl("line", { x1: wallX + wallW + 3, y1: b0TopY, x2: rightBaseX + 5, y2: b0TopY, stroke: "#E8A317", "stroke-width": 1 }));
      svg.appendChild(svgEl("line", { x1: wallX + wallW + 3, y1: b0BotY, x2: rightBaseX + 5, y2: b0BotY, stroke: "#E8A317", "stroke-width": 1 }));
      svg.appendChild(svgEl("line", { x1: rightBaseX, y1: b0TopY, x2: rightBaseX, y2: b0BotY, stroke: "#E8A317", "stroke-width": 1.6 }));
      svg.appendChild(svgEl("text", {
        x: rightBaseX + 9, y: (b0TopY + b0BotY) / 2 + 3.5, fill: "#F2B22E",
        "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
      }, (zh ? "支护带 " : "Band ") + formatSmart(st.m2BandW, 1) + " m"));

      if (bandCenterMs.length >= 2) {
        var b1TopY = wallY + Math.max(0, bandCenterMs[1] - st.m2BandW / 2) * pxPerM;
        var b1MidY = wallY + bandCenterMs[1] * pxPerM;

        // Gap bracket between Band 1 and Band 2
        svg.appendChild(svgEl("line", { x1: wallX + wallW + 3, y1: b1TopY, x2: rightBaseX + 5, y2: b1TopY, stroke: "#5BA4CF", "stroke-width": 1 }));
        svg.appendChild(svgEl("line", {
          x1: rightBaseX, y1: b0BotY + 2, x2: rightBaseX, y2: b1TopY - 2,
          stroke: "#5BA4CF", "stroke-width": 1.4,
          "marker-start": "url(#cb-b-blue)", "marker-end": "url(#cb-b-blue)"
        }));
        svg.appendChild(svgEl("text", {
          x: rightBaseX + 9, y: (b0BotY + b1TopY) / 2 + 3.5, fill: "#93D0F5",
          "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
        }, (zh ? "间隔 " : "Gap ") + formatSmart(c.gapSpan, 1) + " m"));

        // Centre-to-centre Spacing S bracket placed cleanly with zero text intersections
        if (bandCenterMs.length >= 3) {
          // Place between Band 2 centreline and Band 3 centreline along the same clean track
          var b2MidY = wallY + bandCenterMs[2] * pxPerM;
          svg.appendChild(svgEl("line", { x1: wallX + wallW + 3, y1: b1MidY, x2: rightBaseX + 5, y2: b1MidY, stroke: "rgba(203,213,225,0.6)", "stroke-width": 1, "stroke-dasharray": "3 2" }));
          svg.appendChild(svgEl("line", { x1: wallX + wallW + 3, y1: b2MidY, x2: rightBaseX + 5, y2: b2MidY, stroke: "rgba(203,213,225,0.6)", "stroke-width": 1, "stroke-dasharray": "3 2" }));
          svg.appendChild(svgEl("line", {
            x1: rightBaseX, y1: b1MidY + 2, x2: rightBaseX, y2: b2MidY - 2,
            stroke: "#CBD5E1", "stroke-width": 1.4,
            "marker-start": "url(#cb-b-slate)", "marker-end": "url(#cb-b-slate)"
          }));
          svg.appendChild(svgEl("text", {
            x: rightBaseX + 9, y: (b1MidY + b2MidY) / 2 + 3.5, fill: "#F2F4F7",
            "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
          }, (zh ? "中心距 " : "S = ") + formatSmart(st.m2Spacing, 1) + " m"));
        } else {
          // With 2 bands, show spacing badge neatly below Band 2 without crossing Band 1 / Gap labels
          var b1BotY = wallY + Math.min(st.m2H, bandCenterMs[1] + st.m2BandW / 2) * pxPerM;
          svg.appendChild(svgEl("text", {
            x: rightBaseX + 9, y: Math.min(wallY + wallH - 6, b1BotY + 14), fill: "#CBD5E1",
            "font-family": "Consolas, monospace", "font-size": 9.8, "font-weight": 700
          }, (zh ? "中心距 S = " : "Spacing S = ") + formatSmart(st.m2Spacing, 1) + " m"));
        }
      }
    }

    // Right-hand summary card cleanly separated from the middle annotation lane
    var boxX = 434;
    var boxW = W - boxX - 16; // 230 px
    var boxY = 74;
    var boxH = 128;
    svg.appendChild(svgEl("rect", {
      x: boxX, y: boxY, width: boxW, height: boxH, rx: 4,
      fill: "#111418", stroke: "#252B35", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: boxX + 12, y: boxY + 20, fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 9.4, "font-weight": 700
    }, zh ? "示意跨度拆分（非稳定性判定）" : "SPAN SPLIT (NOT STABILITY)"));

    svg.appendChild(svgEl("line", { x1: boxX + 12, y1: boxY + 28, x2: boxX + boxW - 12, y2: boxY + 28, stroke: "#1F2631", "stroke-width": 1 }));

    var rows = [
      { label: zh ? "整面墙 HR" : "Full wall HR", val: formatHR(c.hrFull) + " m", color: "#CBD5E1" },
      { label: zh ? "无锚索间隔 HR" : "Uncabled gap HR", val: c.bandsOverlap ? "—" : (formatHR(c.hrGap) + " m"), color: "#93D0F5" },
      { label: zh ? "支护带条带 HR" : "Band strip HR", val: formatHR(c.hrBand) + " m", color: "#F2B22E" },
      { label: zh ? "支护带覆盖率" : "Band coverage", val: formatSmart(c.coveragePct, 1) + "%", color: "#F2F4F7" },
      { label: zh ? "中心间距 S" : "Band spacing S", val: formatSmart(st.m2Spacing, 1) + " m", color: "#B4BCC9" }
    ];
    for (var ri = 0; ri < rows.length; ri++) {
      var ry = boxY + 46 + ri * 17;
      svg.appendChild(svgEl("text", {
        x: boxX + 12, y: ry, fill: "#949EAD",
        "font-family": "Inter, sans-serif", "font-size": 9.8
      }, rows[ri].label));
      svg.appendChild(svgEl("text", {
        x: boxX + boxW - 12, y: ry, "text-anchor": "end", fill: rows[ri].color,
        "font-family": "Consolas, monospace", "font-size": 10.2, "font-weight": 700
      }, rows[ri].val));
    }

    // Subtle Ep 2 reminder note cleanly underneath summary box
    svg.appendChild(svgEl("text", {
      x: boxX + 2, y: boxY + boxH + 18, fill: "#7E8899",
      "font-family": "Inter, sans-serif", "font-size": 9.3
    }, zh ? "提示：HR 对比仅演示跨度拆分，" : "Note: HR shows span-splitting arithmetic"));
    svg.appendChild(svgEl("text", {
      x: boxX + 2, y: boxY + boxH + 32, fill: "#7E8899",
      "font-family": "Inter, sans-serif", "font-size": 9.3
    }, zh ? "稳定性评估请参见第 2 集 N′ 稳定图。" : "only — see Ep 2 N′ graph for stability."));

    // Bottom Legend Strip
    svg.appendChild(svgEl("rect", {
      x: 16, y: 312, width: W - 32, height: 28, rx: 3,
      fill: "#111418", stroke: "#252B35", "stroke-width": 1
    }));
    var bLegend = zh
      ? [
          { fill: "rgba(232,163,23,0.45)", stroke: "#E8A317", label: "锚索支护带（band）" },
          { fill: "#131720", stroke: "#475569", label: "带间无锚索墙面" },
          { dash: true, stroke: "#E8A317", label: "钻孔巷道 / 支护带中心线" }
        ]
      : [
          { fill: "rgba(232,163,23,0.45)", stroke: "#E8A317", label: "Cabled Support Band" },
          { fill: "#131720", stroke: "#475569", label: "Uncabled Wall Gap" },
          { dash: true, stroke: "#E8A317", label: "Band Centreline / Ring Horizon" }
        ];
    var blStep = (W - 48) / bLegend.length;
    for (var bi2 = 0; bi2 < bLegend.length; bi2++) {
      var bx = 28 + bi2 * blStep;
      if (bLegend[bi2].dash) {
        svg.appendChild(svgEl("line", { x1: bx, y1: 326, x2: bx + 16, y2: 326, stroke: bLegend[bi2].stroke, "stroke-width": 1.6, "stroke-dasharray": "4 3" }));
      } else {
        svg.appendChild(svgEl("rect", { x: bx, y: 320, width: 12, height: 12, rx: 2, fill: bLegend[bi2].fill, stroke: bLegend[bi2].stroke, "stroke-width": 1.2 }));
      }
      svg.appendChild(svgEl("text", {
        x: bx + 20, y: 330, fill: "#B4BCC9",
        "font-family": "Inter, sans-serif", "font-size": 10
      }, bLegend[bi2].label));
    }
  }

  /**
   * Module 3 SVG: Borehole Cross-Section & Annular Grout Volume Breakdown
   */
  function renderGroutSvg(svg, st, c) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 680;
    var H = 215;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var defs = svgEl("defs");
    var patRock = svgEl("pattern", { id: "cb-m3-rock", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(-35)" });
    patRock.appendChild(svgEl("rect", { width: 10, height: 10, fill: "#13171E" }));
    patRock.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: "#232B38", "stroke-width": 1.2 }));
    defs.appendChild(patRock);

    var mkG = svgEl("marker", { id: "cb-g-arr", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5, markerHeight: 5, orient: "auto-start-reverse" });
    mkG.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#93D0F5" }));
    defs.appendChild(mkG);

    svg.appendChild(defs);

    // Background & Border
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header
    svg.appendChild(svgEl("text", {
      x: 16, y: 22, fill: "#B4BCC9",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "钻孔横截面示意：沿孔轴观察（单/双绞线环空）" : "BOREHOLE CROSS-SECTION · LOOKING ALONG HOLE AXIS"));

    svg.appendChild(svgEl("text", {
      x: W - 16, y: 22, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "教学示意 · 非按比例" : "SCHEMATIC · NOT TO SCALE"));

    svg.appendChild(svgEl("line", { x1: 16, y1: 31, x2: W - 16, y2: 31, stroke: "#1F2631", "stroke-width": 1 }));

    // Left: Host rock box + circular borehole + grout annulus + 7-wire strand(s)
    var rockX = 24, rockY = 44, rockW = 244, rockH = 154;
    svg.appendChild(svgEl("rect", {
      x: rockX, y: rockY, width: rockW, height: rockH, rx: 4,
      fill: "url(#cb-m3-rock)", stroke: "#2B3442", "stroke-width": 1.2
    }));

    var cx = 146;
    var cy = 122;
    var R = 52;

    // Borehole filled with grout annulus
    svg.appendChild(svgEl("circle", {
      cx: cx, cy: cy, r: R,
      fill: "#1B3B50", stroke: "#5BA4CF", "stroke-width": 2.2
    }));

    // Draw 7-wire steel strand cross-section helper
    var rStrand = Math.max(8, Math.min(20, R * (st.m3Ds / st.m3D)));
    function drawStrand(sx, sy, rad) {
      svg.appendChild(svgEl("circle", { cx: sx, cy: sy, r: rad, fill: "#2B220F", stroke: "#E8A317", "stroke-width": 1.5 }));
      var wr = rad / 3.1;
      svg.appendChild(svgEl("circle", { cx: sx, cy: sy, r: wr, fill: "#E8A317" }));
      for (var w = 0; w < 6; w++) {
        var ang = (w * Math.PI) / 3;
        svg.appendChild(svgEl("circle", {
          cx: (sx + Math.cos(ang) * wr * 2.02).toFixed(1),
          cy: (sy + Math.sin(ang) * wr * 2.02).toFixed(1),
          r: wr * 0.92,
          fill: "#F2C45A",
          stroke: "#14171C",
          "stroke-width": 0.6
        }));
      }
    }

    if (st.m3N === 2) {
      var sep = Math.min(R - rStrand - 4, rStrand * 1.25);
      drawStrand(cx - sep, cy + 4, rStrand);
      drawStrand(cx + sep, cy + 4, rStrand);
    } else {
      drawStrand(cx, cy + 4, rStrand);
    }

    // Conceptual breather/grout tube dot at top of borehole (dashed, not subtracted in formula)
    svg.appendChild(svgEl("circle", {
      cx: cx, cy: cy - R + 13, r: 5.5,
      fill: "#0B0D10", stroke: "#949EAD", "stroke-width": 1.1, "stroke-dasharray": "2 2"
    }));

    // Borehole diameter D dimension line
    svg.appendChild(svgEl("line", {
      x1: cx - R, y1: rockY + 14, x2: cx + R, y2: rockY + 14,
      stroke: "#93D0F5", "stroke-width": 1.2,
      "marker-start": "url(#cb-g-arr)", "marker-end": "url(#cb-g-arr)"
    }));
    svg.appendChild(svgEl("text", {
      x: cx, y: rockY + 10, "text-anchor": "middle", fill: "#93D0F5",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, "D = " + formatSmart(st.m3D, 1) + " mm"));

    // Bottom strand diameter caption inside left box (proper SVG subscript)
    var dsCaption = svgEl("text", {
      x: cx, y: rockY + rockH - 8, "text-anchor": "middle", fill: "#F2B22E",
      "font-family": "Consolas, monospace", "font-size": 9.8, "font-weight": 700
    });
    dsCaption.appendChild(document.createTextNode("n = " + st.m3N + " × d"));
    dsCaption.appendChild(svgEl("tspan", { "baseline-shift": "sub", "font-size": 7.5 }, "s"));
    dsCaption.appendChild(document.createTextNode(" = " + formatFixed(st.m3Ds, 1) + " mm"));
    svg.appendChild(dsCaption);

    // Right: Area & Volume Proportion Breakdown
    var rx = 290;
    var rw = W - rx - 20;

    svg.appendChild(svgEl("text", {
      x: rx, y: 58, fill: "#F2F4F7",
      "font-family": "Consolas, monospace", "font-size": 11, "font-weight": 700
    }, zh ? "钻孔截面积组成与单孔注浆量" : "BOREHOLE AREA SPLIT & PER-HOLE GROUT"));

    // Stacked bar: Grout Annulus vs Steel Strand
    var barY = 70;
    var barH = 22;
    var groutW = (c.annulusSharePct / 100) * rw;
    var steelW = Math.max(0, rw - groutW);
    svg.appendChild(svgEl("rect", { x: rx, y: barY, width: rw, height: barH, rx: 3, fill: "#14171C", stroke: "#2B3442", "stroke-width": 1 }));
    if (groutW > 1) {
      svg.appendChild(svgEl("rect", { x: rx, y: barY, width: groutW, height: barH, rx: 3, fill: "#285A7A" }));
    }
    if (steelW > 1) {
      svg.appendChild(svgEl("rect", { x: rx + groutW, y: barY, width: steelW, height: barH, rx: 2, fill: "#E8A317" }));
    }
    svg.appendChild(svgEl("text", {
      x: rx + 8, y: barY + 14.5, fill: "#E0F2FE",
      "font-family": "Consolas, monospace", "font-size": 9.8, "font-weight": 700
    }, (zh ? "注浆浆液环空 " : "Grout Annulus ") + formatFixed(c.annulusSharePct, 1) + "%"));
    if (steelW > 64) {
      svg.appendChild(svgEl("text", {
        x: rx + rw - 6, y: barY + 14.5, "text-anchor": "end", fill: "#0E1012",
        "font-family": "Consolas, monospace", "font-size": 9.5, "font-weight": 700
      }, formatFixed(c.steelSharePct, 1) + "%"));
    }

    // Structured readout rows
    var infoRows = [
      { k: zh ? "钻孔总截面积" : "Full borehole area (πD²/4)", v: formatInt(c.holeArea) + " mm²", col: "#CBD5E1" },
      { k: zh ? ("钢绞线截面积（n=" + st.m3N + "）") : ("Steel area (n=" + st.m3N + " × πd²/4)"), v: formatInt(c.activeSteelArea) + " mm² (" + formatFixed(c.steelSharePct, 1) + "%)", col: "#F2B22E" },
      { k: zh ? "有效注浆环空面积" : "Net grout annulus area", v: formatInt(c.activeAnnulusArea) + " mm² (" + formatFixed(c.groutPerMActive, 2) + " L/m)", col: "#93D0F5" },
      { k: zh ? ("理论单孔注浆量（L=" + formatSmart(st.m3L, 1) + " m）") : ("Theoretical volume (L=" + formatSmart(st.m3L, 1) + " m)"), v: formatFixed(c.groutVolActive, 1) + " L / " + (zh ? "孔" : "hole"), col: "#E8A317", bold: true }
    ];
    for (var ir = 0; ir < infoRows.length; ir++) {
      var iy = 114 + ir * 22;
      svg.appendChild(svgEl("text", {
        x: rx, y: iy, fill: infoRows[ir].bold ? "#F2F4F7" : "#949EAD",
        "font-family": "Inter, sans-serif", "font-size": infoRows[ir].bold ? 10.6 : 10,
        "font-weight": infoRows[ir].bold ? 700 : 500
      }, infoRows[ir].k));
      svg.appendChild(svgEl("text", {
        x: rx + rw, y: iy, "text-anchor": "end", fill: infoRows[ir].col,
        "font-family": "Consolas, monospace", "font-size": infoRows[ir].bold ? 11.4 : 10.2,
        "font-weight": 700
      }, infoRows[ir].v));
    }

    svg.appendChild(svgEl("text", {
      x: rx, y: 201, fill: "#7E8899",
      "font-family": "Inter, sans-serif", "font-size": 9.3
    }, zh ? "注：虚线小圆仅示意注浆/排气管占位，纯公式未扣除管体与裂隙漏浆。" : "Note: Dashed circle illustrates breather/grout tube; pure formula omits tube & fracture take."));
  }

  /* ========================================================================
     5. Interactive Initialization, Validation & Real-Time Sync
     ======================================================================== */
  function initCalculator() {
    var state = {};
    Object.keys(DEFAULTS).forEach(function (k) {
      state[k] = DEFAULTS[k];
    });
    state.errors = {};

    var controls = {
      m1D: { input: document.getElementById("input-m1-d"), slider: document.getElementById("slider-m1-d"), group: document.getElementById("group-m1-d"), error: document.getElementById("error-m1-d") },
      m1A: { input: document.getElementById("input-m1-a"), slider: document.getElementById("slider-m1-a"), group: document.getElementById("group-m1-a"), error: document.getElementById("error-m1-a") },
      m1Theta: { input: document.getElementById("input-m1-theta"), slider: document.getElementById("slider-m1-theta"), group: document.getElementById("group-m1-theta"), error: document.getElementById("error-m1-theta") },
      m1T: { input: document.getElementById("input-m1-t"), slider: document.getElementById("slider-m1-t"), group: document.getElementById("group-m1-t"), error: document.getElementById("error-m1-t"), fixed: 1 },

      m2H: { input: document.getElementById("input-m2-h"), slider: document.getElementById("slider-m2-h"), group: document.getElementById("group-m2-h"), error: document.getElementById("error-m2-h") },
      m2Strike: { input: document.getElementById("input-m2-strike"), slider: document.getElementById("slider-m2-strike"), group: document.getElementById("group-m2-strike"), error: document.getElementById("error-m2-strike") },
      m2BandW: { input: document.getElementById("input-m2-bandw"), slider: document.getElementById("slider-m2-bandw"), group: document.getElementById("group-m2-bandw"), error: document.getElementById("error-m2-bandw") },
      m2Spacing: { input: document.getElementById("input-m2-spacing"), slider: document.getElementById("slider-m2-spacing"), group: document.getElementById("group-m2-spacing"), error: document.getElementById("error-m2-spacing") },

      m3D: { input: document.getElementById("input-m3-D"), slider: document.getElementById("slider-m3-D"), group: document.getElementById("group-m3-D"), error: document.getElementById("error-m3-D") },
      m3Ds: { input: document.getElementById("input-m3-ds"), slider: document.getElementById("slider-m3-ds"), group: document.getElementById("group-m3-ds"), error: document.getElementById("error-m3-ds"), fixed: 1 },
      m3L: { input: document.getElementById("input-m3-L"), slider: document.getElementById("slider-m3-L"), group: document.getElementById("group-m3-L"), error: document.getElementById("error-m3-L") },

      m4Cap: { input: document.getElementById("input-m4-cap"), slider: document.getElementById("slider-m4-cap"), group: document.getElementById("group-m4-cap"), error: document.getElementById("error-m4-cap") },
      m4Sr: { input: document.getElementById("input-m4-sr"), slider: document.getElementById("slider-m4-sr"), group: document.getElementById("group-m4-sr"), error: document.getElementById("error-m4-sr"), fixed: 1 },
      m4Sh: { input: document.getElementById("input-m4-sh"), slider: document.getElementById("slider-m4-sh"), group: document.getElementById("group-m4-sh"), error: document.getElementById("error-m4-sh"), fixed: 1 },
      m4Gamma: { input: document.getElementById("input-m4-gamma"), slider: document.getElementById("slider-m4-gamma"), group: document.getElementById("group-m4-gamma"), error: document.getElementById("error-m4-gamma") },
      m4Z: { input: document.getElementById("input-m4-z"), slider: document.getElementById("slider-m4-z"), group: document.getElementById("group-m4-z"), error: document.getElementById("error-m4-z") }
    };

    var svgCrossSection = document.getElementById("svg-cross-section");
    var svgBands = document.getElementById("svg-bands");
    var svgGrout = document.getElementById("svg-grout");

    var btnM3Single = document.getElementById("btn-m3-single");
    var btnM3Twin = document.getElementById("btn-m3-twin");
    var btnM3SyncM1 = document.getElementById("btn-m3-sync-m1");
    var btnM4Single = document.getElementById("btn-m4-single");
    var btnM4Twin = document.getElementById("btn-m4-twin");
    var btnResetAll = document.getElementById("btn-reset-all");

    function syncControlDisplay(key, val) {
      var ctrl = controls[key];
      if (!ctrl) return;
      ctrl.input.value = formatInputPlain(val, ctrl.fixed);
      ctrl.slider.value = String(clampSlider(val, LIMITS[key]));
    }

    function renderErrors() {
      Object.keys(controls).forEach(function (key) {
        var ctrl = controls[key];
        var err = state.errors[key];
        if (err) {
          ctrl.group.classList.add("has-error");
          ctrl.error.textContent = getErrorText(err);
          ctrl.error.classList.remove("is-hidden");
        } else {
          ctrl.group.classList.remove("has-error");
          ctrl.error.textContent = "";
          ctrl.error.classList.add("is-hidden");
        }
      });
    }

    function checkAnnulusValid(D, ds, n) {
      return (D * D) > (n * ds * ds + 1e-6);
    }

    function setM3Strands(n) {
      var targetN = n === 1 ? 1 : 2;
      if (!checkAnnulusValid(state.m3D, state.m3Ds, targetN)) {
        state.errors.m3D = { code: "annulus" };
        renderErrors();
        return;
      }
      state.errors.m3D = null;
      state.errors.m3Ds = null;
      state.m3N = targetN;
      var isTwin = state.m3N === 2;
      btnM3Single.classList.toggle("is-active", !isTwin);
      btnM3Single.setAttribute("aria-pressed", !isTwin ? "true" : "false");
      btnM3Twin.classList.toggle("is-active", isTwin);
      btnM3Twin.setAttribute("aria-pressed", isTwin ? "true" : "false");
      renderAll();
    }

    function setM4Strands(n) {
      state.m4N = n === 1 ? 1 : 2;
      var isTwin = state.m4N === 2;
      btnM4Single.classList.toggle("is-active", !isTwin);
      btnM4Single.setAttribute("aria-pressed", !isTwin ? "true" : "false");
      btnM4Twin.classList.toggle("is-active", isTwin);
      btnM4Twin.setAttribute("aria-pressed", isTwin ? "true" : "false");
      renderAll();
    }

    function renderAll() {
      renderErrors();
      var zh = isZh();
      var c = computeAll(state);

      /* ---------- MODULE 1 DOM ---------- */
      document.getElementById("out-m1-formula-live").textContent =
        "(" + formatSmart(state.m1D, 1) + " + " + formatSmart(state.m1A, 1) + ") / cos(" +
        formatSmart(state.m1Theta, 1) + "°) + " + formatSmart(state.m1T, 1) +
        " = " + formatFixed(c.holeLength, 2) + " + " + formatSmart(state.m1T, 1) +
        " = " + formatFixed(c.cableLength, 1) + " m";

      document.getElementById("out-m1-cos-pill").textContent =
        "1 / cos(" + formatSmart(state.m1Theta, 1) + "°) = " + formatFixed(c.slantFactor, 3) + "×";

      document.getElementById("out-m1-len").textContent = formatFixed(c.cableLength, 1) + " m";
      document.getElementById("out-m1-len-sub").textContent = zh
        ? ("精确 " + formatFixed(c.cableLength, 2) + " m · 孔深 " + formatFixed(c.holeLength, 2) + " m + 尾段 " + formatSmart(state.m1T, 1) + " m")
        : ("exact " + formatFixed(c.cableLength, 2) + " m · hole " + formatFixed(c.holeLength, 2) + " m + " + formatSmart(state.m1T, 1) + " m tail");

      document.getElementById("out-m1-perp").textContent = formatFixed(c.cableLengthPerp, 1) + " m";
      var anglePct = c.perpTotalDepth > 0 ? ((c.slantFactor - 1) * 100) : 0;
      document.getElementById("out-m1-perp-sub").textContent = state.m1Theta > 0.05
        ? (zh
          ? ("因 " + formatSmart(state.m1Theta, 1) + "° 夹角多出 +" + formatFixed(c.extraAngleLen, 2) + " m（孔内 +" + formatFixed(anglePct, 1) + "%）")
          : ("+" + formatFixed(c.extraAngleLen, 2) + " m added by " + formatSmart(state.m1Theta, 1) + "° angle (+" + formatFixed(anglePct, 1) + "% in-rock)"))
        : (zh ? "垂直打孔（θ = 0°）：无角度增长" : "Perpendicular hole (θ = 0°): zero angle penalty");

      var signDelta = c.deltaVsEp6 >= 0 ? "+" : "−";
      document.getElementById("out-m1-ep6-val").textContent = zh ? "10 m 算例" : "10 m";
      document.getElementById("out-m1-ep6-delta").textContent = zh
        ? ("Sunrise Dam 10 m 双绞线算例 · 与当前几何结果差值 " + signDelta + formatFixed(Math.abs(c.deltaVsEp6), 1) + " m（非设计推荐）")
        : ("10 m twin strand example · Δ " + signDelta + formatFixed(Math.abs(c.deltaVsEp6), 1) + " m vs. " + formatFixed(c.cableLength, 1) + " m geometric check");

      document.getElementById("out-m1-diag-pill").textContent =
        "θ = " + formatSmart(state.m1Theta, 1) + "° · L ≈ " + formatFixed(c.cableLength, 1) + " m";

      document.getElementById("out-m1-live-note").textContent = zh
        ? ("当前几何需要垂直进入上盘 " + formatSmart(c.perpTotalDepth, 1) + " m（不稳定区 " + formatSmart(state.m1D, 1) + " m + 锚固段 " + formatSmart(state.m1A, 1) + " m）：当 θ = 0° 时锚索长 " + formatFixed(c.cableLengthPerp, 1) + " m；在当前 θ = " + formatSmart(state.m1Theta, 1) + "° 下拉长至约 " + formatFixed(c.cableLength, 1) + " m（第 6 集算例为 10 m）。")
        : ("To reach " + formatSmart(c.perpTotalDepth, 1) + " m perpendicular into the hangingwall (d = " + formatSmart(state.m1D, 1) + " m + a = " + formatSmart(state.m1A, 1) + " m), a perpendicular cable (θ = 0°) takes " + formatFixed(c.cableLengthPerp, 1) + " m, whereas θ = " + formatSmart(state.m1Theta, 1) + "° extends total length to ~" + formatFixed(c.cableLength, 1) + " m (Ep 6 worked example: 10 m).");

      renderCrossSectionSvg(svgCrossSection, state, c);

      /* ---------- MODULE 2 DOM ---------- */
      document.getElementById("out-m2-formula-live").textContent = c.bandsOverlap
        ? (zh
          ? ("w_b (" + formatSmart(state.m2BandW, 1) + " m) ≥ S_b (" + formatSmart(state.m2Spacing, 1) + " m) → 覆盖率 100% · 无锚索间隔 0 m")
          : ("w_b (" + formatSmart(state.m2BandW, 1) + " m) ≥ S_b (" + formatSmart(state.m2Spacing, 1) + " m) → 100% coverage · Gap = 0 m"))
        : (formatSmart(state.m2BandW, 1) + " / " + formatSmart(state.m2Spacing, 1) + " = " + formatSmart(c.coveragePct, 1) +
          "% · " + (zh ? "间隔 = " : "Gap = ") + formatSmart(state.m2Spacing, 1) + " − " + formatSmart(state.m2BandW, 1) + " = " + formatSmart(c.gapSpan, 1) + " m");

      var bandCountDisp = Math.max(1, Math.floor(c.approxBands));
      document.getElementById("out-m2-bands-count").textContent = zh
        ? ("沿 " + formatSmart(state.m2H, 1) + " m 约 " + bandCountDisp + " 条支护带")
        : ("~" + bandCountDisp + (bandCountDisp === 1 ? " band" : " bands") + " along " + formatSmart(state.m2H, 1) + " m");

      document.getElementById("out-m2-cov").textContent = formatSmart(c.coveragePct, 1) + "%";
      document.getElementById("out-m2-cov-sub").textContent = zh
        ? (formatSmart(state.m2BandW, 1) + " m 支护带 ÷ " + formatSmart(state.m2Spacing, 1) + " m 中心间距")
        : (formatSmart(state.m2BandW, 1) + " m band ÷ " + formatSmart(state.m2Spacing, 1) + " m spacing");

      document.getElementById("out-m2-gap").textContent = formatSmart(c.gapSpan, 1) + " m";
      document.getElementById("out-m2-gap-sub").textContent = c.bandsOverlap
        ? (zh ? "支护带相接或重叠 · 无未支护间隔" : "Bands meet/overlap · 0 m uncabled gap")
        : (zh
          ? (formatSmart(state.m2Spacing, 1) + " m − " + formatSmart(state.m2BandW, 1) + " m 带间无锚索跨度")
          : (formatSmart(state.m2Spacing, 1) + " m − " + formatSmart(state.m2BandW, 1) + " m uncabled strip"));

      var overlapEl = document.getElementById("out-m2-overlap-note");
      if (c.bandsOverlap) {
        overlapEl.classList.remove("is-hidden");
        overlapEl.textContent = zh
          ? "提示：当前支护带宽度 ≥ 中心间距，相当于连续覆盖整个墙面（覆盖率按 100% 封顶、带间无锚索间隔为 0 m）。"
          : "Note: Band width ≥ centre spacing, giving continuous 100% wall coverage with 0 m uncabled gap between bands.";
      } else {
        overlapEl.classList.add("is-hidden");
        overlapEl.textContent = "";
      }

      document.getElementById("out-m2-wall-dim").textContent =
        "H = " + formatSmart(state.m2H, 1) + " m × " + formatSmart(state.m2Strike, 1) + " m";

      // HR Comparison Bars
      var maxHR = Math.max(c.hrFull, c.hrGap, c.hrBand, 0.1);
      document.getElementById("out-m2-hr-full-label").textContent = zh
        ? ("整面墙（" + formatSmart(state.m2H, 1) + " m × " + formatSmart(state.m2Strike, 1) + " m）")
        : ("Full Hangingwall (" + formatSmart(state.m2H, 1) + " m × " + formatSmart(state.m2Strike, 1) + " m)");
      document.getElementById("out-m2-hr-full").textContent = formatHR(c.hrFull) + " m";
      document.getElementById("bar-m2-hr-full").style.width = ((c.hrFull / maxHR) * 100).toFixed(1) + "%";
      document.getElementById("out-m2-hr-full-note").textContent =
        "(" + formatSmart(state.m2H, 1) + " × " + formatSmart(state.m2Strike, 1) + ") / [2 × (" +
        formatSmart(state.m2H, 1) + " + " + formatSmart(state.m2Strike, 1) + ")] = " + formatHR(c.hrFull) + " m" +
        (zh ? " · 未拆分整墙参考" : " · unsplit wall reference");

      document.getElementById("out-m2-hr-gap-label").textContent = zh
        ? ("无锚索间隔条带（" + formatSmart(c.gapSpan, 1) + " m × " + formatSmart(state.m2Strike, 1) + " m）")
        : ("Uncabled Gap Strip (" + formatSmart(c.gapSpan, 1) + " m × " + formatSmart(state.m2Strike, 1) + " m)");
      document.getElementById("out-m2-hr-gap").textContent = c.bandsOverlap ? (zh ? "0 m（无间隔）" : "0.0 m (no gap)") : (formatHR(c.hrGap) + " m");
      document.getElementById("bar-m2-hr-gap").style.width = c.bandsOverlap ? "0%" : ((c.hrGap / maxHR) * 100).toFixed(1) + "%";
      document.getElementById("out-m2-hr-gap-note").textContent = c.bandsOverlap
        ? (zh ? "支护带连续覆盖，无带间未支护间隔。" : "Continuous band coverage — no uncabled gap strip.")
        : ("(" + formatSmart(c.gapSpan, 1) + " × " + formatSmart(state.m2Strike, 1) + ") / [2 × (" +
          formatSmart(c.gapSpan, 1) + " + " + formatSmart(state.m2Strike, 1) + ")] = " + formatHR(c.hrGap) + " m" +
          (zh ? " · 相邻支护带之间的无锚索区间" : " · uncabled strip between adjacent bands"));

      document.getElementById("out-m2-hr-band-label").textContent = zh
        ? ("支护带条带（" + formatSmart(state.m2BandW, 1) + " m × " + formatSmart(state.m2Strike, 1) + " m）")
        : ("Cabled Band Strip (" + formatSmart(state.m2BandW, 1) + " m × " + formatSmart(state.m2Strike, 1) + " m)");
      document.getElementById("out-m2-hr-band").textContent = formatHR(c.hrBand) + " m";
      document.getElementById("bar-m2-hr-band").style.width = ((c.hrBand / maxHR) * 100).toFixed(1) + "%";
      document.getElementById("out-m2-hr-band-note").textContent =
        "(" + formatSmart(state.m2BandW, 1) + " × " + formatSmart(state.m2Strike, 1) + ") / [2 × (" +
        formatSmart(state.m2BandW, 1) + " + " + formatSmart(state.m2Strike, 1) + ")] = " + formatHR(c.hrBand) + " m" +
        (zh ? " · 锚索支护带自身条带几何" : " · cabled support band strip geometry");

      renderBandsSvg(svgBands, state, c);

      /* ---------- MODULE 3 DOM ---------- */
      var m1Rounded = Number(c.cableLength.toFixed(1));
      var linkStatusEl = document.getElementById("m3-link-status");
      if (state.m3LMode === "ep6-linked") {
        linkStatusEl.textContent = zh ? "自动联动模块 1（默认 10 m）" : "Auto-linked to M1 (Ep 6: 10 m)";
        btnM3SyncM1.textContent = zh ? ("取模块 1（" + formatFixed(m1Rounded, 1) + " m）") : ("Use M1 (" + formatFixed(m1Rounded, 1) + " m)");
        btnM3SyncM1.classList.remove("is-hidden");
      } else if (state.m3LMode === "linked") {
        linkStatusEl.textContent = zh ? ("已联动模块 1（" + formatFixed(m1Rounded, 1) + " m）") : ("Synced to M1 (" + formatFixed(m1Rounded, 1) + " m)");
        btnM3SyncM1.classList.add("is-hidden");
      } else {
        linkStatusEl.textContent = zh ? "自定义锚索长度" : "Custom Cable Length";
        btnM3SyncM1.textContent = zh ? ("同步模块 1（" + formatFixed(m1Rounded, 1) + " m）") : ("Sync M1 (" + formatFixed(m1Rounded, 1) + " m)");
        btnM3SyncM1.classList.remove("is-hidden");
      }

      var clearanceEl = document.getElementById("out-m3-clearance-warn");
      if (c.tightClearance) {
        clearanceEl.classList.remove("is-hidden");
        clearanceEl.textContent = zh
          ? ("几何间隙提示：当前钻孔直径 D = " + formatSmart(state.m3D, 1) + " mm 对 " + state.m3N + " 根 " + formatFixed(state.m3Ds, 1) + " mm 钢绞线（另需排气管/注浆管）偏紧，实际钻孔规格须核对现场工具与厂家要求。")
          : ("Clearance note: D = " + formatSmart(state.m3D, 1) + " mm is tight for " + state.m3N + " × " + formatFixed(state.m3Ds, 1) + " mm strand(s) plus breather/grout tube — verify actual bit size and installation specs.");
      } else {
        clearanceEl.classList.add("is-hidden");
        clearanceEl.textContent = "";
      }

      document.getElementById("out-m3-formula-live").textContent =
        "π/4 × (" + formatSmart(state.m3D, 1) + "² − " + state.m3N + " × " + formatFixed(state.m3Ds, 1) + "²) × " +
        formatSmart(state.m3L, 1) + " / 1000 = " + formatFixed(c.groutVolActive, 1) + (zh ? " L / 孔" : " L / hole");

      var isM3Twin = state.m3N === 2;
      document.getElementById("out-m3-active-pill").textContent = isM3Twin
        ? (zh ? "双绞线 · n = 2" : "Twin Strand · n = 2")
        : (zh ? "单绞线 · n = 1" : "Single Strand · n = 1");
      document.getElementById("out-m3-active-label").textContent = isM3Twin
        ? (zh ? "当前理论注浆量（双绞线）" : "Active Volume (Twin)")
        : (zh ? "当前理论注浆量（单绞线）" : "Active Volume (Single)");
      document.getElementById("out-m3-vol-active").textContent = formatFixed(c.groutVolActive, 1) + " L";
      document.getElementById("out-m3-vol-active-sub").textContent =
        (zh ? "每孔 · " : "per hole · ") + formatFixed(c.groutPerMActive, 2) + " L/m × " + formatSmart(state.m3L, 1) + " m";

      document.getElementById("out-m3-vol-twin").textContent = formatFixed(c.groutVolTwin, 1) + " L";
      document.getElementById("out-m3-vol-twin-sub").textContent =
        formatFixed(c.groutPerMTwin, 2) + " L/m · " + (zh ? "环空 " : "annulus ") + formatInt(c.annulusAreaTwin) + " mm²";
      document.getElementById("tile-m3-twin").classList.toggle("is-active-strand", isM3Twin);

      document.getElementById("out-m3-vol-single").textContent = formatFixed(c.groutVolSingle, 1) + " L";
      document.getElementById("out-m3-vol-single-sub").textContent =
        formatFixed(c.groutPerMSingle, 2) + " L/m · " + (zh ? "环空 " : "annulus ") + formatInt(c.annulusAreaSingle) + " mm²";
      document.getElementById("tile-m3-single").classList.toggle("is-active-strand", !isM3Twin);

      document.getElementById("out-m3-annulus-pct").textContent = zh
        ? ("注浆环空占钻孔截面积 " + formatFixed(c.annulusSharePct, 1) + "%")
        : ("Annulus " + formatFixed(c.annulusSharePct, 1) + "% of borehole area");

      renderGroutSvg(svgGrout, state, c);

      /* ---------- MODULE 4 DOM ---------- */
      document.getElementById("out-m4-formula-live").textContent =
        formatInt(c.holeCapacity) + " / (" + formatFixed(state.m4Sr, 1) + " × " + formatFixed(state.m4Sh, 1) + ") = " +
        formatFixed(c.supportPressure, 1) + " kPa vs. " + formatSmart(state.m4Gamma, 1) + " × " + formatSmart(state.m4Z, 1) +
        " = " + formatSmart(c.deadweightPressure, 1) + " kPa (" + (zh ? "比值 " : "ratio ") + formatFixed(c.pressureRatio, 2) + ")";

      document.getElementById("out-m4-area-pill").textContent = zh
        ? ("单孔分担面积：" + formatFixed(c.tribArea, 2) + " m² / 孔")
        : ("Tributary Area: " + formatFixed(c.tribArea, 2) + " m² / hole");

      document.getElementById("out-m4-hole-cap").textContent = formatInt(c.holeCapacity) + " kN";
      document.getElementById("out-m4-hole-cap-sub").textContent = zh
        ? (state.m4N + " 根 × " + formatSmart(state.m4Cap, 1) + " kN（额定算例）")
        : (state.m4N + (state.m4N === 1 ? " strand × " : " strands × ") + formatSmart(state.m4Cap, 1) + " kN");

      document.getElementById("out-m4-sup-press").textContent = formatFixed(c.supportPressure, 1) + " kPa";
      document.getElementById("out-m4-sup-press-sub").textContent =
        formatInt(c.holeCapacity) + " kN ÷ (" + formatFixed(state.m4Sr, 1) + " m × " + formatFixed(state.m4Sh, 1) + " m)";

      document.getElementById("out-m4-dead-press").textContent = formatSmart(c.deadweightPressure, 1) + " kPa";
      document.getElementById("out-m4-dead-press-sub").textContent =
        formatSmart(state.m4Gamma, 1) + " kN/m³ × " + formatSmart(state.m4Z, 1) + (zh ? " m 假想松动层" : " m slab");

      document.getElementById("out-m4-ratio").textContent = formatFixed(c.pressureRatio, 2);

      // Magnitude contrast bars (pure neutral arithmetic scaling)
      var maxP = Math.max(c.supportPressure, c.deadweightPressure, 1);
      document.getElementById("out-m4-bar-sup-val").textContent = formatFixed(c.supportPressure, 1) + " kPa";
      document.getElementById("bar-m4-sup").style.width = ((c.supportPressure / maxP) * 100).toFixed(1) + "%";
      document.getElementById("out-m4-bar-sup-note").textContent = zh
        ? ("钢绞线名义承载力按 " + formatFixed(c.tribArea, 2) + " m² 单孔面积均摊（未计入锚固粘结与岩体结构）")
        : ("Nominal strand steel capacity spread over " + formatFixed(c.tribArea, 2) + " m² tributary area (ignores bond & rock structure)");

      document.getElementById("out-m4-bar-dead-val").textContent = formatSmart(c.deadweightPressure, 1) + " kPa";
      document.getElementById("bar-m4-dead").style.width = ((c.deadweightPressure / maxP) * 100).toFixed(1) + "%";
      document.getElementById("out-m4-bar-dead-note").textContent = zh
        ? (formatSmart(state.m4Z, 1) + " m 假想松动层在 " + formatSmart(state.m4Gamma, 1) + " kN/m³ 下的简单自重（未计入地应力、倾角、楔体与爆破动载）")
        : ("Simple deadweight of a " + formatSmart(state.m4Z, 1) + " m slab at " + formatSmart(state.m4Gamma, 1) + " kN/m³ (ignores stress, dip, wedges & blast loading)");
    }

    /* ======================================================================
       6. Bidirectional Control Binding & Cross-Module Sync
       ====================================================================== */
    function onValueChanged(key, val) {
      // Cross-field guard for Module 3 annulus D^2 > n * d_s^2
      if (key === "m3D" && !checkAnnulusValid(val, state.m3Ds, state.m3N)) {
        state.errors.m3D = { code: "annulus" };
        renderErrors();
        return;
      }
      if (key === "m3Ds" && !checkAnnulusValid(state.m3D, val, state.m3N)) {
        state.errors.m3Ds = { code: "annulus" };
        renderErrors();
        return;
      }

      if (key === "m3D" || key === "m3Ds") {
        state.errors.m3D = null;
        state.errors.m3Ds = null;
      }

      state[key] = val;

      // Auto-sync Module 3 length when Module 1 changes (unless user customized M3 length)
      if ((key === "m1D" || key === "m1A" || key === "m1Theta" || key === "m1T") && state.m3LMode !== "custom") {
        var cNow = computeAll(state);
        var syncedL = Math.max(LIMITS.m3L.min, Math.min(LIMITS.m3L.max, Number(cNow.cableLength.toFixed(1))));
        state.m3L = syncedL;
        state.m3LMode = "linked";
        state.errors.m3L = null;
        syncControlDisplay("m3L", state.m3L);
      } else if (key === "m3L") {
        state.m3LMode = "custom";
      }

      renderAll();
    }

    Object.keys(controls).forEach(function (key) {
      var ctrl = controls[key];
      var limit = LIMITS[key];

      ctrl.input.addEventListener("input", function (ev) {
        var res = validateRaw(ev.target.value, limit);
        if (!res.valid) {
          state.errors[key] = res;
          renderErrors();
          return;
        }
        state.errors[key] = null;
        ctrl.slider.value = String(clampSlider(res.value, limit));
        onValueChanged(key, res.value);
      });

      ctrl.slider.addEventListener("input", function (ev) {
        var val = Number(ev.target.value);
        if (!isFinite(val)) return;
        state.errors[key] = null;
        ctrl.input.value = formatInputPlain(val, ctrl.fixed);
        onValueChanged(key, val);
      });
    });

    // Module 3 strand toggle & M1 length sync button
    btnM3Single.addEventListener("click", function () { setM3Strands(1); });
    btnM3Twin.addEventListener("click", function () { setM3Strands(2); });
    btnM3SyncM1.addEventListener("click", function () {
      var cNow = computeAll(state);
      var syncedL = Math.max(LIMITS.m3L.min, Math.min(LIMITS.m3L.max, Number(cNow.cableLength.toFixed(1))));
      state.m3L = syncedL;
      state.m3LMode = "linked";
      state.errors.m3L = null;
      syncControlDisplay("m3L", state.m3L);
      renderAll();
    });

    // Module 4 strand toggle
    btnM4Single.addEventListener("click", function () { setM4Strands(1); });
    btnM4Twin.addEventListener("click", function () { setM4Strands(2); });

    // Global Reset to Episode 6 Sunrise Dam Worked Example Defaults
    btnResetAll.addEventListener("click", function () {
      Object.keys(DEFAULTS).forEach(function (k) {
        state[k] = DEFAULTS[k];
      });
      state.errors = {};
      Object.keys(controls).forEach(function (k) {
        syncControlDisplay(k, state[k]);
      });
      setM3Strands(DEFAULTS.m3N);
      setM4Strands(DEFAULTS.m4N);
    });

    // Re-render dynamic copy and SVG diagrams whenever main.js toggles <html lang="...">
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
    setM3Strands(DEFAULTS.m3N);
    setM4Strands(DEFAULTS.m4N);
    setTimeout(renderAll, 0);
  }

  document.addEventListener("DOMContentLoaded", initCalculator);
})();
