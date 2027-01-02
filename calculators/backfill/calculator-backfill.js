/**
 * Backfill (CRF / Paste Fill) Interactive Calculator (Mining Terms Episode 8)
 *
 * Pure vanilla JavaScript, zero external dependencies.
 * Registers bilingual (EN / zh-Hans) strings into window.I18N before main.js runs
 * and listens for language switches via MutationObserver on <html lang="...">.
 *
 * Textbook / Published Literature Formulas Only:
 *   Module 1: Stope Volume V = L * W * H, Ore = V * rho_ore, 5-stope row (P1-P5: 60% Primary / 40% Secondary)
 *   Module 2: Placed Fill Vol = V * Fill%, Fill Mass = Vol * (gamma / 10), Binder = Fill Mass * Binder% (simplified dry-mass basis)
 *   Module 3: Mitchell, Olsen & Smith (1982) UCS_req = (gamma * H) / (1 + H / L), compared vs. gamma*H and 0.5*gamma*H
 *   Module 4: Full-liquid hydrostatic pressure upper bound p = gamma * h
 */
(function () {
  "use strict";

  /* ========================================================================
     1. Register Bilingual Dictionary into window.I18N
     ======================================================================== */
  var CALC_I18N = {
    en: {
      "meta.title.calcBackfill": "Backfill (CRF / Paste Fill) Calculator — Stope Sequence, Binder, Mitchell UCS & Fresh Fill Pressure | Zhi (Alex) Yang",
      "meta.desc.calcBackfill": "Interactive educational underground mine backfill calculator (CRF / Paste Fill) paired with Mining Terms Masterclass Episode 8 — stope volume & primary/secondary extraction sequence, fill tonnage & binder savings, Mitchell et al. (1982) exposed-face UCS, and fresh liquid backfill pressure.",

      "bf.intro.kicker": "Interactive Calculator · Mining Terms Episode 8",
      "bf.intro.title": "Backfill (CRF / Paste Fill) Calculator",
      "bf.intro.lead": "Explore why underground mines backfill stopes: trace primary–secondary ore recovery across a five-stope row, estimate backfill and binder tonnage, evaluate Mitchell’s exposed-face strength model, and visualize fresh liquid backfill pressure on barricades.",

      "bf.disclaimer.aria": "Educational and engineering disclaimer",
      "bf.disclaimer.primary": "Schematic educational tool only — not for engineering design.",
      "bf.disclaimer.detail": "All formulas are standard textbook models for conceptual learning only. Backfill strength targets, binder recipes, filling rates, barricade designs, and exclusion zones are strictly site-specific and must be verified by a qualified competent person.",

      "bf.pressure.diagramAria": "Interactive fresh backfill hydrostatic pressure diagram. Drag the depth handle up or down, or use Up and Down arrow keys to adjust fresh fill depth.",
      "bf.nav.aria": "Calculator modules",
      "bf.nav.m1": "Volume & Sequence",
      "bf.nav.m2": "Fill & Binder",
      "bf.nav.m3": "Mitchell UCS",
      "bf.nav.m4": "Fresh Fill Pressure",
      "bf.nav.reset": "Reset Ep 8 Defaults",

      "bf.common.notToScale": "Schematic · Not to scale",

      // Module 1
      "bf.m1.kicker": "Module 01 · Stope Geometry & Ore Recovery",
      "bf.m1.title": "Stope Volume & Primary–Secondary Sequence",
      "bf.m1.stageAria": "Backfill sequence stage",
      "bf.m1.stageBefore": "Before Backfill (60%)",
      "bf.m1.stageAfter": "After Backfill · Mining Secondaries (100%)",
      "bf.m1.takeaway": "In a five-stope row (P1–P5), mining primaries (P1, P3, P5) without backfill forces the two secondaries (P2, P4) to remain permanently as ore pillars — leaving 40% of the panel in the ground. Backfilling primaries with cemented fill allows secondaries to be safely extracted.",
      "bf.m1.inputsHeader": "Single Stope Dimensions",
      "bf.m1.lenLabel": "Stope Length along Row (L)",
      "bf.m1.lenSliderAria": "Stope length slider in metres",
      "bf.m1.widLabel": "Stope Width (W)",
      "bf.m1.widSliderAria": "Stope width slider in metres",
      "bf.m1.hgtLabel": "Stope Height (H)",
      "bf.m1.hgtSliderAria": "Stope height slider in metres",
      "bf.m1.rhoLabel": "Ore Density (ρ)",
      "bf.m1.rhoSliderAria": "Ore density slider in tonnes per cubic metre",
      "bf.m1.formulaSym": "V = L × W × H · Stope Ore = V × ρ_ore",
      "bf.m1.summaryHeader": "Single Stope & 5-Stope Panel",
      "bf.m1.panelPill": "P1–P5 · 3P + 2S",
      "bf.m1.volOutLabel": "Single Stope Volume",
      "bf.m1.oreOutLabel": "Single Stope Ore",
      "bf.m1.panelTotalLabel": "Five-Stope Total Ore (P1–P5)",
      "bf.m1.diagTitle": "Long-Section · Looking at the Hangingwall",
      "bf.m1.svgAria": "Long-section looking at the hangingwall showing five stopes P1 to P5 in primary and secondary extraction sequence",
      "bf.m1.noFillTag": "NO BACKFILL",
      "bf.m1.noFillTitle": "Primaries Only (P1, P3, P5)",
      "bf.m1.lostDesc": "permanently left behind",
      "bf.m1.minedPrimLabel": "Mined (60% · P1, P3, P5)",
      "bf.m1.leftSecLabel": "Left Behind (40% · P2, P4)",
      "bf.m1.withFillTag": "WITH BACKFILL",
      "bf.m1.withFillTitle": "Primaries Filled → Extract Secondaries",
      "bf.m1.recoveredDesc": "panel extraction (nominal)",
      "bf.m1.totalRecLabel": "Total Recovered (P1–P5)",
      "bf.m1.unlockedLabel": "Unlocked from Secondaries",

      // Module 2
      "bf.m2.kicker": "Module 02 · Material Mass & Cementitious Binder",
      "bf.m2.title": "Backfill Tonnage & Binder Strategy",
      "bf.m2.roleAria": "Stope exposure role for binder",
      "bf.m2.rolePrimary": "Primary (Exposed · Needs Binder)",
      "bf.m2.roleSecondary": "Secondary (Unexposed · No Binder)",
      "bf.m2.ruleBanner": "Core rule: Fill that will be exposed needs binder. Primaries stand as unsupported fill walls when adjacent secondaries are mined, so they require cemented fill; secondaries that will never be exposed can often be filled without binder, saving substantial cement cost.",
      "bf.m2.inputsHeader": "Backfill Mix & Volume Inputs",
      "bf.m2.linkedM1": "Synced to Module 1",
      "bf.m2.volLabel": "Stope Volume (V)",
      "bf.m2.syncBtn": "Sync M1",
      "bf.m2.volSliderAria": "Stope volume slider in cubic metres",
      "bf.m2.fillPctLabel": "Fill Ratio (% of Volume)",
      "bf.m2.fillPctSliderAria": "Fill ratio percentage slider",
      "bf.m2.fullNotTight": "Full ≠ tight: even at 100% nominal fill volume, rill angles, settlement, shrinkage, or fill-point geometry can still leave an unfilled gap beneath the stope back (roof).",
      "bf.m2.gammaLabel": "Backfill Unit Weight (γ)",
      "bf.m2.gammaHint": "≈ 2.00 t/m³ · Illustrative example value (not typical)",
      "bf.m2.gammaSliderAria": "Backfill unit weight slider in kilonewtons per cubic metre",
      "bf.m2.binderLabel": "Binder Content (Primary)",
      "bf.m2.binderLitHint": "Literature range: 3–6% (cemented fill reviews, not site design)",
      "bf.m2.binderSliderAria": "Binder content percentage slider",
      "bf.m2.litRangeTick": "3–6% literature range",
      "bf.m2.resultsHeader": "Backfill & Binder Output (Single Stope)",
      "bf.m2.fillVolLabel": "Placed Fill Volume",
      "bf.m2.fillMassLabel": "Backfill Tonnage",
      "bf.m2.binderOutPrimary": "Required Binder (Primary)",
      "bf.m2.compareTitle": "Primary vs. Secondary Binder Comparison",
      "bf.m2.primCode": "PRIMARY",
      "bf.m2.primStatus": "Will be exposed",
      "bf.m2.secCode": "SECONDARY",
      "bf.m2.secStatus": "Never exposed",
      "bf.m2.saveSingleLabel": "Binder Saved per Secondary Stope",
      "bf.m2.savePanelLabel": "Saved Across 2 Secondaries (P2 & P4)",
      "bf.m2.assumpTitle": "Simplified Educational Assumptions",
      "bf.m2.assump1": "Density conversion uses ρ ≈ γ ÷ 10 (taking g ≈ 10 m/s², so γ = 20 kN/m³ corresponds to 2.0 t/m³ — an illustrative example value, not a typical site value).",
      "bf.m2.assump2": "Binder tonnes = Fill dry mass × Binder % (simplified assumption treating placed fill tonnage on a dry-mass basis; real plants distinguish dry-solids vs. wet-total definitions and account for water content).",
      "bf.m2.assump3": "Literature cemented-fill binder ranges of 3–6% come from general industry reviews (e.g., Grice, 1998; Potvin et al., 2005; Belem & Benzaazoua, 2008) and are never site design recipes.",

      // Module 3
      "bf.m3.kicker": "Module 03 · Free-Standing Backfill Stability",
      "bf.m3.title": "Exposed Face Strength — Mitchell Formula (1982)",
      "bf.m3.matchM1": "Match M1 Stope Face (W × H)",
      "bf.m3.takeaway": "When a secondary stope is extracted, the cured primary backfill wall must stand unsupported across height H and strike span L. Mitchell, Olsen & Smith (1982) account for side-wall arching along the confining rock abutments — predicting a much lower required UCS than simple self-weight (γH) or 2D vertical-cut (½γH) estimates.",
      "bf.m3.inputsHeader": "Exposed Wall Parameters",
      "bf.m3.lenLabel": "Exposed Face Length / Span (L)",
      "bf.m3.lenSliderAria": "Exposed face length slider in metres",
      "bf.m3.hgtLabel": "Exposed Face Height (H)",
      "bf.m3.hgtSliderAria": "Exposed face height slider in metres",
      "bf.m3.gammaLabel": "Backfill Unit Weight (γ)",
      "bf.m3.gammaSliderAria": "Backfill unit weight slider for Mitchell formula",
      "bf.m3.fsLabel": "Factor of Safety (FS)",
      "bf.m3.fsNoRec": "FS is site-specific — this page does not recommend a value",
      "bf.m3.fsSliderAria": "Factor of safety slider",
      "bf.m3.fsTickMin": "1.0 (limit)",
      "bf.m3.ratioCheckLabel": "Geometry Check (L / H ≤ 1.5)",
      "bf.m3.resultsHeader": "Required Unconfined Compressive Strength (UCS)",
      "bf.m3.mitchellCriticalPrefix": "Mitchell",
      "bf.m3.mitchellCriticalSuffix": "(FS = 1.0 Critical)",
      "bf.m3.factoredPrefix": "Factored Strength",
      "bf.m3.histCompareTitle": "Comparison vs. Historical Estimates (FS = 1.0)",
      "bf.m3.mSelfWeight": "Self-Weight Overburden (γH)",
      "bf.m3.mSelfWeightNote": "Full column weight · ignores shear geometry & side-wall arching",
      "bf.m3.mHalfWeight": "2D Vertical Free-Standing Face (½γH)",
      "bf.m3.mHalfWeightNote": "Classic 2D vertical cut (φ = 0) · ignores confining side walls",
      "bf.m3.mMitchell": "Mitchell et al. (1982) · γH / (1 + H/L)",
      "bf.m3.diagTitle": "Exposed Primary Fill Walls · After Secondary Mining",
      "bf.m3.svgAria": "Schematic cutaway looking into a mined-out secondary stope flanked by two standing cemented primary backfill walls with exposed length L and height H",
      "bf.m3.limitsTitle": "Model Assumptions, Limits & Field Reality",
      "bf.m3.lim1Lead": "Geometry limit (L ≤ 1.5H):",
      "bf.m3.lim1Body": "Mitchell’s simplified formula loses accuracy when exposed length L exceeds 1.5H and side-wall arching diminishes.",
      "bf.m3.lim2Lead": "Core assumptions (φ = 0, c_b = ½ UCS):",
      "bf.m3.lim2Body": "Assumes zero internal friction (φ = 0) and full side-wall bond strength c_b = ½ UCS along the two confining rock walls.",
      "bf.m3.lim3Lead": "Strength is only one factor:",
      "bf.m3.lim3Body": "Exposure type (vertical side exposure vs. horizontal undercut), curing time, placement quality, cold joints, and plant QC equally govern whether a fill wall stands.",
      "bf.m3.lim4Lead": "No “typical strength”:",
      "bf.m3.lim4Body": "Published backfill strength examples span from a few hundred kPa to several MPa depending on geometry, exposure type, and site conditions.",

      // Module 4
      "bf.m4.kicker": "Module 04 · Hydrostatic Load & Barricade Safety",
      "bf.m4.title": "Fresh Backfill Pressure (Liquid Load Upper Bound)",
      "bf.m4.upperBoundBadge": "Full-Liquid Hydrostatic Upper-Bound Schematic",
      "bf.m4.takeaway": "Freshly placed paste or slurry behaves initially like a heavy liquid: hydrostatic pressure grows linearly with depth as p = γ × h. Real cured or arched paste pressures are usually lower, yet late-stage pouring remains a well-known risk period for fill barricades.",
      "bf.m4.inputsHeader": "Fresh Fill Column Parameters",
      "bf.m4.quickDepths": "Quick Depth",
      "bf.m4.quickDepthsAria": "Quick depth presets",
      "bf.m4.depthLabel": "Fresh Fill Depth (h)",
      "bf.m4.depthSliderAria": "Fresh fill depth slider in metres",
      "bf.m4.gammaLabel": "Fresh Fill Unit Weight (γ)",
      "bf.m4.gammaSliderAria": "Fresh fill unit weight slider",
      "bf.m4.formulaSym": "p = γ × h (full liquid hydrostatic upper bound)",
      "bf.m4.resultHeader": "Liquid Pressure Upper Bound",
      "bf.m4.bottomPLabel": "Pressure at Depth h",
      "bf.m4.inMpaLabel": "In Megapascals",
      "bf.m4.ref10mLabel": "At 10 m Depth",
      "bf.m4.upperBoundNote": "Upper-bound schematic only: real paste pressures are normally lower due to stope arching and binder hydration/setting — however the final stages of filling remain a known risk period for barricades. Filling rate, barricade design, and exclusion zones are site-engineered; this page provides no design values.",
      "bf.m4.diagTitle": "Linear Liquid Pressure Profile (Triangular)",
      "bf.m4.svgAria": "Interactive fresh backfill hydrostatic pressure diagram. Drag the depth handle up or down, or use Up and Down arrow keys to adjust fresh fill depth.",
      "bf.m4.dragHint": "Drag the gold depth handle up or down (mouse or touch), click anywhere along the column, or focus the diagram and press Up / Down Arrow keys (Shift for fine 0.5 m steps).",
      "bf.m4.safetyTitle": "Barricade Warning Signs & Exclusion Zone Safety",
      "bf.m4.signsAria": "Barricade warning signs",
      "bf.m4.signLeaks": "Leaks",
      "bf.m4.signCracks": "Cracks",
      "bf.m4.signBulging": "Bulging",
      "bf.m4.signPonding": "Ponding",
      "bf.m4.safetyBody": "Leaks, cracks, bulging, or water ponding around a fill barricade are critical warning signs of potential instability.",
      "bf.m4.safetyProtocol": "Stop first, report immediately, and let a competent person decide.",
      "bf.m4.safetyNoEntry": "Never enter the exclusion zone to inspect a barricade.",

      // Bottom & References
      "bf.safety.kicker": "Engineering Scope & Safety Notice",
      "bf.safety.title": "Educational Schematic Only — Site-Specific Engineering Required",
      "bf.safety.p1": "This calculator uses published textbook relationships only (no site-specific or proprietary mine data) to illustrate backfill concepts from Episode 8. It must never be used for stope fill strength specification, binder recipes, or barricade engineering.",
      "bf.safety.p2": "Required fill strength, curing schedules, filling rates, barricade structures, and exclusion zones are all site-specific and must be determined and signed off by a qualified competent person in accordance with site procedures.",

      "bf.ep.badge": "EP 08",
      "bf.ep.series": "MINING TERMS SERIES",
      "bf.ep.title": "Mining Terms Masterclass — Episode 8",
      "bf.ep.desc": "Companion interactive calculator for Episode 8 on the Mining Terms Masterclass page — covering CRF and paste fill, primary–secondary extraction, binder trade-offs, Mitchell exposed-face strength, and barricade safety.",
      "bf.ep.cta": "Explore Mining Terms Masterclass (Episode 8: Backfill)",

      "bf.related.kicker": "Related Calculators",
      "bf.related.hrTitle": "HR / ERF Calculator",
      "bf.related.hrDesc": "Episode 1 · Hydraulic Radius & Effective Radius Factor",
      "bf.related.elosTitle": "ELOS & Dilution Calculator",
      "bf.related.elosDesc": "Episode 3 · Wall Overbreak, Dilution & Grade Impact",

      "bf.refs.kicker": "References",
      "bf.refs.title": "Key Backfill Engineering Literature"
    },

    "zh-Hans": {
      "meta.title.calcBackfill": "充填（CRF / 膏体充填）互动计算器 | 杨志 Zhi (Alex) Yang",
      "meta.desc.calcBackfill": "配套《矿业术语精讲》第 08 集的地下矿山充填（胶结废石充填 CRF / 膏体充填 Paste Fill）互动教学计算器：演示采场体积与一期/二期回采顺序、充填吨数与胶结剂配比对比、Mitchell (1982) 暴露面所需强度及鲜充填液态静水压力。",

      "bf.intro.kicker": "互动计算器 · Mining Terms 第 08 集",
      "bf.intro.title": "充填（CRF / 膏体充填）计算器",
      "bf.intro.lead": "动手理解地下矿山为何充填：通过五采场一排对比一期/二期回采率、估算充填量与胶结剂（binder）消耗、用 Mitchell 公式分析暴露面所需强度，并直观查看鲜充填液态静水压力与充填挡墙安全警示。",

      "bf.disclaimer.aria": "教学与工程免责声明",
      "bf.disclaimer.primary": "本工具仅为教学示意（Schematic），不得用于工程设计。",
      "bf.disclaimer.detail": "页面全部公式均取自公开教材与经典文献，仅作概念演示。充填体目标强度、胶结剂配方、充填速率、充填挡墙（barricade）设计及禁入区（exclusion zone）划定均为矿山现场特定工程问题（site-specific），须由具资质专业人员（competent person）确认。",

      "bf.pressure.diagramAria": "新鲜充填体静水压力互动示意图。上下拖动手柄，或用上下方向键调整新鲜充填深度。",
      "bf.nav.aria": "计算器模块导航",
      "bf.nav.m1": "体积与回采顺序",
      "bf.nav.m2": "充填量与胶结剂",
      "bf.nav.m3": "Mitchell 暴露面强度",
      "bf.nav.m4": "鲜充填压力",
      "bf.nav.reset": "恢复第 8 集默认算例",

      "bf.common.notToScale": "教学示意 · 非按比例",

      // Module 1
      "bf.m1.kicker": "模块 01 · 采场几何与回采顺序",
      "bf.m1.title": "采场体积与一期 / 二期回采顺序",
      "bf.m1.stageAria": "充填与回采阶段切换",
      "bf.m1.stageBefore": "充填前（不充填 · 60%）",
      "bf.m1.stageAfter": "充填后 · 回采二期采场（100%）",
      "bf.m1.takeaway": "五个采场排成一列（P1–P5）：若不充填，先采一期采场（P1、P3、P5，占 60%）后，两个二期采场（P2、P4，占 40%）必须作为矿柱永久留矿；对一期采场进行胶结充填并养护后，即可安全回采二期采场，实现整排 100% 名义回采。",
      "bf.m1.inputsHeader": "单采场尺寸与矿石密度",
      "bf.m1.lenLabel": "采场长度 L（沿排列方向）",
      "bf.m1.lenSliderAria": "采场长度滑杆（单位：米）",
      "bf.m1.widLabel": "采场宽度 W",
      "bf.m1.widSliderAria": "采场宽度滑杆（单位：米）",
      "bf.m1.hgtLabel": "采场高度 H",
      "bf.m1.hgtSliderAria": "采场高度滑杆（单位：米）",
      "bf.m1.rhoLabel": "矿石密度 (ρ)",
      "bf.m1.rhoSliderAria": "矿石密度滑杆（单位：吨每立方米）",
      "bf.m1.formulaSym": "单采场体积 V = L × W × H · 单采场矿石 = V × ρ",
      "bf.m1.summaryHeader": "单采场与五采场汇总",
      "bf.m1.panelPill": "P1–P5 · 3 个一期 + 2 个二期",
      "bf.m1.volOutLabel": "单采场体积",
      "bf.m1.oreOutLabel": "单采场矿石量",
      "bf.m1.panelTotalLabel": "五采场总矿石量（P1–P5）",
      "bf.m1.diagTitle": "长剖面示意图 · 面向 Hangingwall（上盘）",
      "bf.m1.svgAria": "面向 Hangingwall 的长剖面示意图：展示 P1 至 P5 一排五个采场在一期与二期回采顺序下的充填与留矿状态",
      "bf.m1.noFillTag": "不充填",
      "bf.m1.noFillTitle": "仅回采一期（P1、P3、P5）",
      "bf.m1.lostDesc": "永久留作矿柱无法回采",
      "bf.m1.minedPrimLabel": "已采一期（60% · P1/P3/P5）",
      "bf.m1.leftSecLabel": "永久留矿二期（40% · P2/P4）",
      "bf.m1.withFillTag": "充填一期后",
      "bf.m1.withFillTitle": "一期充填养护 → 回采二期",
      "bf.m1.recoveredDesc": "整排五采场名义回采率",
      "bf.m1.totalRecLabel": "总回采矿石（P1–P5）",
      "bf.m1.unlockedLabel": "释放二期采场矿量",

      // Module 2
      "bf.m2.kicker": "模块 02 · 充填质量与胶结剂（Binder）",
      "bf.m2.title": "充填量与胶结剂配比策略",
      "bf.m2.roleAria": "采场暴露角色对比切换",
      "bf.m2.rolePrimary": "一期采场（需暴露 · 必须加胶结剂）",
      "bf.m2.roleSecondary": "二期采场（永不暴露 · 可不加胶结剂）",
      "bf.m2.ruleBanner": "核心原则：将会暴露的充填体必须加胶结剂（Fill that will be exposed needs binder）。一期采场在邻近二期采场回采时会形成无支护暴露面，必须胶结充填；二期采场永不暴露，通常可不加胶结剂，从而显著节省胶结剂用量与成本。",
      "bf.m2.inputsHeader": "充填体积与配比输入",
      "bf.m2.linkedM1": "已联动模块 1",
      "bf.m2.volLabel": "采场体积 (V)",
      "bf.m2.syncBtn": "同步模块 1",
      "bf.m2.volSliderAria": "采场体积滑杆（单位：立方米）",
      "bf.m2.fillPctLabel": "充填率（占采场体积 %）",
      "bf.m2.fillPctSliderAria": "充填率百分比滑杆",
      "bf.m2.fullNotTight": "填满 ≠ 接顶（full ≠ tight）：即便按名义采场体积 100% 充填，受料堆安息角、沉降收缩、泌水或放料点位置影响，采场顶部仍可能留有未接顶空隙。",
      "bf.m2.gammaLabel": "充填体重度 (γ)",
      "bf.m2.gammaHint": "约 2.00 t/m³ · 教学算例值（非现场典型值）",
      "bf.m2.gammaSliderAria": "充填体重度滑杆（单位：千牛每立方米）",
      "bf.m2.binderLabel": "胶结剂含量（一期采场）",
      "bf.m2.binderLitHint": "文献常见范围：3–6%（胶结充填综述一般范围，非本矿设计值）",
      "bf.m2.binderSliderAria": "胶结剂含量百分比滑杆",
      "bf.m2.litRangeTick": "文献常见范围 3–6%",
      "bf.m2.resultsHeader": "单采场充填量与胶结剂结果",
      "bf.m2.fillVolLabel": "实际充填体积",
      "bf.m2.fillMassLabel": "充填体吨数",
      "bf.m2.binderOutPrimary": "所需胶结剂（一期）",
      "bf.m2.compareTitle": "一期采场 vs 二期采场胶结剂对比",
      "bf.m2.primCode": "一期采场",
      "bf.m2.primStatus": "后续将被暴露",
      "bf.m2.secCode": "二期采场",
      "bf.m2.secStatus": "永不暴露",
      "bf.m2.saveSingleLabel": "单个二期采场省下胶结剂",
      "bf.m2.savePanelLabel": "五采场中两个二期（P2、P4）共省下",
      "bf.m2.assumpTitle": "教学简化假设说明",
      "bf.m2.assump1": "密度换算采用教学近似 ρ ≈ γ ÷ 10（取 g ≈ 10 m/s²，故 γ = 20 kN/m³ 对应约 2.0 t/m³）；20 kN/m³ 为第 8 集算例值，不代表任何具体矿山的典型值。",
      "bf.m2.assump2": "胶结剂吨数按「充填干重 × 胶结剂含量%」简化估算（假设充填吨数为干重口径；实际充填站需区分干尾矿基与湿料总重基并计入含水率）。",
      "bf.m2.assump3": "3–6% 为胶结充填（CRF / 膏体充填）文献综述中常见的一般范围（见 Grice, 1998；Potvin 等, 2005；Belem & Benzaazoua, 2008），不可直接用作任何矿山的现场配比设计值。",

      // Module 3
      "bf.m3.kicker": "模块 03 · 充填体暴露面自稳强度",
      "bf.m3.title": "暴露面所需强度 — Mitchell 公式 (1982)",
      "bf.m3.matchM1": "匹配模块 1 采场墙面（W × H）",
      "bf.m3.takeaway": "二期采场采空后，两侧已养护的一期充填体墙面须在无支护状态下直立自稳。Mitchell, Olsen & Smith (1982) 计入了两侧围岩对充填体的侧壁拱效应（side-wall arching），因此所需无侧限抗压强度 UCS 显著低于纯自重法（γH）和二维垂直面法（½γH）。",
      "bf.m3.inputsHeader": "暴露面参数输入",
      "bf.m3.lenLabel": "暴露面走向长度 / 跨度 (L)",
      "bf.m3.lenSliderAria": "暴露面走向长度滑杆（单位：米）",
      "bf.m3.hgtLabel": "暴露面高度 (H)",
      "bf.m3.hgtSliderAria": "暴露面高度滑杆（单位：米）",
      "bf.m3.gammaLabel": "充填体重度 (γ)",
      "bf.m3.gammaSliderAria": "Mitchell 公式充填体重度滑杆",
      "bf.m3.fsLabel": "安全系数 (FS)",
      "bf.m3.fsNoRec": "FS 由现场设计决定，本页不推荐取值",
      "bf.m3.fsSliderAria": "安全系数滑杆",
      "bf.m3.fsTickMin": "1.0（临界）",
      "bf.m3.ratioCheckLabel": "适用几何检查（L / H ≤ 1.5）",
      "bf.m3.resultsHeader": "所需无侧限抗压强度（UCS）计算结果",
      "bf.m3.mitchellCriticalPrefix": "Mitchell 临界值",
      "bf.m3.mitchellCriticalSuffix": "（FS = 1.0）",
      "bf.m3.factoredPrefix": "计入 FS 强度",
      "bf.m3.histCompareTitle": "与两种历史估算对比（FS = 1.0）",
      "bf.m3.mSelfWeight": "自重法（γH）",
      "bf.m3.mSelfWeightNote": "按全柱自重估算 · 未计入剪切破坏面与侧壁拱效应",
      "bf.m3.mHalfWeight": "垂直面法（½γH）",
      "bf.m3.mHalfWeightNote": "经典二维直立土坡/墙面（φ = 0）· 未计入两侧围岩约束",
      "bf.m3.mMitchell": "Mitchell 等 (1982) · γH / (1 + H/L)",
      "bf.m3.diagTitle": "暴露面示意图 · 二期采空后两侧一期充填体墙面",
      "bf.m3.svgAria": "二期采场采空后两侧一期充填体直立暴露面示意图，标注走向跨度 L、高度 H、视图方向与侧壁拱效应",
      "bf.m3.limitsTitle": "公式假设、适用限制与现场现实",
      "bf.m3.lim1Lead": "几何比例限制（L 不宜超过 1.5H）：",
      "bf.m3.lim1Body": "当暴露面跨度 L 大于 1.5H 时，侧壁拱效应显著减弱，简化 Mitchell 公式不再适用。",
      "bf.m3.lim2Lead": "公式核心假设（φ = 0、c_b = ½ UCS）：",
      "bf.m3.lim2Body": "公式假设充填体内摩擦角 φ = 0，且充填体与两侧围岩的侧壁粘结强度 c_b = ½ UCS。",
      "bf.m3.lim3Lead": "强度只是决定成败的因素之一：",
      "bf.m3.lim3Body": "暴露类型（侧帮暴露 side exposure vs 下向揭露 undercut）、养护时间（curing）、充填施工质量、冷缝及充填站质量控制（QC）同样决定暴露面是否稳定。",
      "bf.m3.lim4Lead": "不存在统一的「典型强度」：",
      "bf.m3.lim4Body": "公开文献中的充填强度实例从几百 kPa 到几 MPa 跨度极大，具体取决于采场几何、暴露方式、采矿方法与矿山条件。",

      // Module 4
      "bf.m4.kicker": "模块 04 · 液态静水载荷与充填挡墙安全",
      "bf.m4.title": "鲜充填压力（液态载荷上限）",
      "bf.m4.upperBoundBadge": "全液态静水压力上限示意",
      "bf.m4.takeaway": "新拌入采场的鲜充填料（如膏体充填初期或富水料浆）在凝结前呈现类液态受力：全液态静水压力随深度按 p = γ × h 线性递增。真实膏体因拱效应与凝结固化通常压力更低，但充填末期依然是充填挡墙的已知高风险期。",
      "bf.m4.inputsHeader": "鲜充填液柱参数",
      "bf.m4.quickDepths": "常用深度",
      "bf.m4.quickDepthsAria": "快速选择鲜充填深度",
      "bf.m4.depthLabel": "鲜充填深度 (h)",
      "bf.m4.depthSliderAria": "鲜充填深度滑杆（单位：米）",
      "bf.m4.gammaLabel": "鲜充填重度 (γ)",
      "bf.m4.gammaSliderAria": "鲜充填重度滑杆",
      "bf.m4.formulaSym": "p = γ × h（全液态静水压力上限）",
      "bf.m4.resultHeader": "全液态静水压力上限",
      "bf.m4.bottomPLabel": "深度 h 处静水压力",
      "bf.m4.inMpaLabel": "折合兆帕 (MPa)",
      "bf.m4.ref10mLabel": "10 m 深度处压力",
      "bf.m4.upperBoundNote": "本图为全液态静水压力上限示意：真实膏体充填因拱效应（arching）和凝结水化，作用在挡墙上的实际压力通常更低；但充填末期是充填挡墙的已知风险期。充填速率（filling rate）、充填挡墙（barricade）设计与禁入区（exclusion zone）均由现场工程决定，本页不给设计值。",
      "bf.m4.diagTitle": "压力随深度线性分布图（三角形分布 · 可拖动深度）",
      "bf.m4.svgAria": "可交互鲜充填静水压力三角形分布图：上下拖动金色深度滑块或使用键盘上下方向键调节鲜充填深度",
      "bf.m4.dragHint": "用鼠标或手指上下拖动金色深度手柄、点击采场液柱任意高度，或聚焦图示后按键盘 ↑ / ↓ 方向键（按住 Shift 以 0.5 m 微调）。",
      "bf.m4.safetyTitle": "充填挡墙警示信号与禁入区安全红线",
      "bf.m4.signsAria": "充填挡墙警示信号",
      "bf.m4.signLeaks": "渗漏 (Leaks)",
      "bf.m4.signCracks": "裂缝 (Cracks)",
      "bf.m4.signBulging": "鼓胀 (Bulging)",
      "bf.m4.signPonding": "积水 (Ponding)",
      "bf.m4.safetyBody": "充填挡墙周边一旦出现渗漏（leaks）、裂缝（cracks）、鼓胀变形（bulging）或表面积水（ponding），均属于必须立即响应的关键警示信号。",
      "bf.m4.safetyProtocol": "先停充并撤离、立即上报，由具资质专业人员（competent person）决策（Stop first, report, competent person decides）。",
      "bf.m4.safetyNoEntry": "严禁进入禁入区（exclusion zone）查看充填挡墙。",

      // Bottom & References
      "bf.safety.kicker": "适用边界与安全声明",
      "bf.safety.title": "仅作教学示意 — 充填与挡墙须由现场专业工程设计",
      "bf.safety.p1": "本计算器全部采用公开教材与文献公式（不含任何具体矿山或公司内部参数），仅配合 Mining Terms 第 08 集进行原理教学，绝不可直接用于采场充填强度指标制定、胶结剂配比或挡墙设计。",
      "bf.safety.p2": "充填体强度要求、养护龄期、充填速率、充填挡墙结构及禁入区管理均为矿山现场特定（site-specific）工程事项，必须依据现场安全规程并由具资质专业人员（competent person）审核确认。",

      "bf.ep.badge": "第 08 集",
      "bf.ep.series": "MINING TERMS 系列",
      "bf.ep.title": "矿业术语精讲 — 第 08 集",
      "bf.ep.desc": "前往站内「矿业术语精讲」页面浏览配套第 08 集内容，系统梳理胶结废石充填（CRF）与膏体充填（Paste Fill）、一期/二期回采、胶结剂原则、Mitchell 暴露面强度与充填挡墙安全。",
      "bf.ep.cta": "查看矿业术语精讲（第 08 集：充填 Backfill）",

      "bf.related.kicker": "相关互动计算器",
      "bf.related.hrTitle": "HR / ERF 互动计算器",
      "bf.related.hrDesc": "第 01 集 · 水力半径与有效半径系数",
      "bf.related.elosTitle": "ELOS 与贫化率计算器",
      "bf.related.elosDesc": "第 03 集 · 墙面超挖、贫化口径与品位影响",

      "bf.refs.kicker": "参考文献",
      "bf.refs.title": "经典矿山充填工程文献"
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
     2. Defaults, Limits & Pure Formatting / Validation Helpers
     ======================================================================== */
  var DEFAULTS = {
    m1Len: 20,
    m1Wid: 15,
    m1Hgt: 30,
    m1Rho: 3.0,
    m1Stage: "after",

    m2Vol: 9000,
    m2VolCustom: false,
    m2FillPct: 100,
    m2Gamma: 20,
    m2Binder: 5.0,
    m2Role: "primary",

    m3Len: 15,
    m3Hgt: 30,
    m3Gamma: 20,
    m3Fs: 1.0,

    m4Depth: 30,
    m4Gamma: 20
  };

  var LIMITS = {
    m1Len: { min: 0.5, max: 200, allowZero: false, sliderMin: 5, sliderMax: 60 },
    m1Wid: { min: 0.5, max: 200, allowZero: false, sliderMin: 3, sliderMax: 50 },
    m1Hgt: { min: 0.5, max: 200, allowZero: false, sliderMin: 10, sliderMax: 80 },
    m1Rho: { min: 0.5, max: 10, allowZero: false, sliderMin: 2.0, sliderMax: 4.5 },

    m2Vol: { min: 1, max: 5000000, allowZero: false, sliderMin: 1000, sliderMax: 30000 },
    m2FillPct: { min: 1, max: 100, allowZero: false, sliderMin: 50, sliderMax: 100 },
    m2Gamma: { min: 5, max: 40, allowZero: false, sliderMin: 14, sliderMax: 25 },
    m2Binder: { min: 0, max: 20, allowZero: true, sliderMin: 0, sliderMax: 8 },

    m3Len: { min: 0.5, max: 200, allowZero: false, sliderMin: 3, sliderMax: 60 },
    m3Hgt: { min: 0.5, max: 200, allowZero: false, sliderMin: 5, sliderMax: 80 },
    m3Gamma: { min: 5, max: 40, allowZero: false, sliderMin: 14, sliderMax: 25 },
    m3Fs: { min: 1.0, max: 5.0, allowZero: false, sliderMin: 1.0, sliderMax: 2.5 },

    m4Depth: { min: 0, max: 200, allowZero: true, sliderMin: 0, sliderMax: 60 },
    m4Gamma: { min: 5, max: 40, allowZero: false, sliderMin: 14, sliderMax: 25 }
  };

  function isZh() {
    return document.documentElement.lang === "zh-Hans";
  }

  function formatInt(val) {
    if (!isFinite(val)) return "0";
    return Math.round(val).toLocaleString("en-US");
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

  function formatFixed(val, decimals) {
    if (!isFinite(val)) return (0).toFixed(decimals);
    return val.toFixed(decimals);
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
      if (err.code === "min") return "数值过小，最小允许值：" + formatSmart(err.min, 2) + "。";
      if (err.code === "max") return "数值超出允许范围，最大值：" + formatInt(err.max) + "。";
      return "输入无效。";
    }
    if (err.code === "empty") return "Enter a valid number (holding previous result).";
    if (err.code === "nan") return "Invalid input: enter numeric digits only.";
    if (err.code === "negative") return "Value cannot be negative.";
    if (err.code === "zero") return "Value must be greater than 0 (prevents divide-by-zero).";
    if (err.code === "min") return "Value is below minimum (" + formatSmart(err.min, 2) + ").";
    if (err.code === "max") return "Value exceeds maximum (" + formatInt(err.max) + ").";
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

  /* ========================================================================
     3. Pure Calculation Engine
     ======================================================================== */
  function computeAll(st) {
    // Module 1: Stope Volume & 5-Stope Row (P1-P5: 3 Primaries = 60%, 2 Secondaries = 40%)
    var stopeVol = st.m1Len * st.m1Wid * st.m1Hgt;
    var stopeOre = stopeVol * st.m1Rho;
    var panelOre = stopeOre * 5;
    var primOre = stopeOre * 3;
    var secOre = stopeOre * 2;

    // Module 2: Fill Tonnage & Binder (density rho ~= gamma / 10 per Ep 8 arithmetic)
    var placedVol = st.m2Vol * (st.m2FillPct / 100);
    var fillDensity = st.m2Gamma / 10;
    var fillMass = placedVol * fillDensity;
    var primBinder = fillMass * (st.m2Binder / 100);
    var secBinder = 0;
    var activeBinder = st.m2Role === "primary" ? primBinder : secBinder;
    var primPanelBinder = primBinder * 3;
    var savedTwoSec = primBinder * 2;

    // Module 3: Mitchell et al. (1982) Exposed Face UCS
    var gammaH = st.m3Gamma * st.m3Hgt;
    var halfGammaH = 0.5 * gammaH;
    var hOverL = st.m3Hgt / st.m3Len;
    var lOverH = st.m3Len / st.m3Hgt;
    var mitchellDenom = 1 + hOverL;
    var mitchellUcs = gammaH / mitchellDenom;
    var mitchellFactored = mitchellUcs * st.m3Fs;
    var exceedsLimit = lOverH > 1.5 + 1e-9;

    // Module 4: Fresh Backfill Full-Liquid Hydrostatic Pressure
    var pressure = st.m4Gamma * st.m4Depth;
    var pressureMpa = pressure / 1000;
    var pressureAt10m = st.m4Gamma * 10;

    return {
      stopeVol: stopeVol,
      stopeOre: stopeOre,
      panelOre: panelOre,
      primOre: primOre,
      secOre: secOre,

      placedVol: placedVol,
      fillDensity: fillDensity,
      fillMass: fillMass,
      primBinder: primBinder,
      secBinder: secBinder,
      activeBinder: activeBinder,
      primPanelBinder: primPanelBinder,
      savedTwoSec: savedTwoSec,

      gammaH: gammaH,
      halfGammaH: halfGammaH,
      hOverL: hOverL,
      lOverH: lOverH,
      mitchellDenom: mitchellDenom,
      mitchellUcs: mitchellUcs,
      mitchellFactored: mitchellFactored,
      exceedsLimit: exceedsLimit,

      pressure: pressure,
      pressureMpa: pressureMpa,
      pressureAt10m: pressureAt10m
    };
  }

  /* ========================================================================
     4. SVG Diagram Renderers
     ======================================================================== */

  /**
   * Module 1 SVG: Long-Section Looking at the Hangingwall (P1-P5 row)
   * Toggleable between "before" (no fill: primaries open void, secondaries locked pillars)
   * and "after" (primaries cemented fill, secondaries extracted ore with exposed fill walls).
   */
  function renderSequenceSvg(svg, st, c) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 680;
    var H = 330;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    // Defs: hatch patterns for Cemented Fill, Ore, Open Void, Host Rock
    var defs = svgEl("defs");

    var patFill = svgEl("pattern", { id: "bf-pat-fill", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    patFill.appendChild(svgEl("rect", { width: 10, height: 10, fill: "#1B3344" }));
    patFill.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: "#5BA4CF", "stroke-width": 1.3, "stroke-opacity": 0.42 }));
    patFill.appendChild(svgEl("circle", { cx: 5, cy: 5, r: 1.0, fill: "#8AC4E8", "fill-opacity": 0.45 }));
    defs.appendChild(patFill);

    var patOre = svgEl("pattern", { id: "bf-pat-ore", width: 12, height: 12, patternUnits: "userSpaceOnUse" });
    patOre.appendChild(svgEl("rect", { width: 12, height: 12, fill: "#38290C" }));
    patOre.appendChild(svgEl("circle", { cx: 3, cy: 3, r: 1.1, fill: "#E8A317", "fill-opacity": 0.52 }));
    patOre.appendChild(svgEl("circle", { cx: 9, cy: 8, r: 0.9, fill: "#F5C451", "fill-opacity": 0.4 }));
    defs.appendChild(patOre);

    var patOreMine = svgEl("pattern", { id: "bf-pat-ore-mine", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(-45)" });
    patOreMine.appendChild(svgEl("rect", { width: 10, height: 10, fill: "#2B210B" }));
    patOreMine.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: "#E8A317", "stroke-width": 1.5, "stroke-opacity": 0.5 }));
    defs.appendChild(patOreMine);

    var patVoid = svgEl("pattern", { id: "bf-pat-void", width: 12, height: 12, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    patVoid.appendChild(svgEl("rect", { width: 12, height: 12, fill: "#0F1218" }));
    patVoid.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 12, stroke: "#2B3340", "stroke-width": 1 }));
    defs.appendChild(patVoid);

    svg.appendChild(defs);

    // Background frame
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top View Direction Header
    svg.appendChild(svgEl("text", {
      x: 18, y: 23, fill: "#B4BCC9",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 11, "font-weight": 700, "letter-spacing": "0.5"
    }, zh ? "长剖面示意图 · 面向 Hangingwall（上盘）" : "LONG-SECTION · LOOKING AT THE HANGINGWALL"));

    svg.appendChild(svgEl("text", {
      x: W - 18, y: 23, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700
    }, zh ? "教学示意 · 非按比例" : "SCHEMATIC · NOT TO SCALE"));

    // Host rock top & bottom strips (Levels)
    var rowX = 56;
    var rowW = 500; // 5 stopes * 100 px
    var stopeW = 100;
    var stopeY = 82;
    var stopeH = 148;

    // Upper & Lower level drive bands
    svg.appendChild(svgEl("rect", { x: rowX - 24, y: stopeY - 14, width: rowW + 48, height: 14, fill: "#171C24", stroke: "#293240", "stroke-width": 1 }));
    svg.appendChild(svgEl("text", {
      x: rowX - 18, y: stopeY - 4, fill: "#7E8899",
      "font-family": "Consolas, monospace", "font-size": 9
    }, zh ? "上部充填/凿岩中段" : "UPPER LEVEL (FILL / DRILL)"));

    svg.appendChild(svgEl("rect", { x: rowX - 24, y: stopeY + stopeH, width: rowW + 48, height: 14, fill: "#171C24", stroke: "#293240", "stroke-width": 1 }));
    svg.appendChild(svgEl("text", {
      x: rowX - 18, y: stopeY + stopeH + 10, fill: "#7E8899",
      "font-family": "Consolas, monospace", "font-size": 9
    }, zh ? "下部出矿中段" : "LOWER LEVEL (EXTRACTION)"));

    // Stope Length dimension line over P1
    var dimTopY = 50;
    svg.appendChild(svgEl("line", { x1: rowX + 2, y1: dimTopY, x2: rowX + stopeW - 2, y2: dimTopY, stroke: "#949EAD", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("line", { x1: rowX + 2, y1: dimTopY - 4, x2: rowX + 2, y2: dimTopY + 4, stroke: "#949EAD", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("line", { x1: rowX + stopeW - 2, y1: dimTopY - 4, x2: rowX + stopeW - 2, y2: dimTopY + 4, stroke: "#949EAD", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("text", {
      x: rowX + stopeW / 2, y: dimTopY - 5, "text-anchor": "middle", fill: "#F2F4F7",
      "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, "L = " + formatSmart(st.m1Len, 1) + " m"));

    // Overall 5-stope strike dimension
    svg.appendChild(svgEl("text", {
      x: rowX + rowW, y: dimTopY - 5, "text-anchor": "end", fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 10
    }, (zh ? "五采场总长：" : "5-Stope Row: ") + formatSmart(st.m1Len * 5, 1) + " m  ·  W = " + formatSmart(st.m1Wid, 1) + (zh ? " m（进深）" : " m (depth)")));

    var isAfter = st.m1Stage === "after";
    var stopes = [
      { id: "P1", isPrimary: true },
      { id: "P2", isPrimary: false },
      { id: "P3", isPrimary: true },
      { id: "P4", isPrimary: false },
      { id: "P5", isPrimary: true }
    ];

    for (var i = 0; i < stopes.length; i++) {
      var s = stopes[i];
      var sx = rowX + i * stopeW;
      var fillAttr;
      var strokeAttr;
      var dashAttr = "";
      var roleLabel;
      var statusLabel;
      var idColor;

      if (s.isPrimary) {
        if (isAfter) {
          fillAttr = "url(#bf-pat-fill)";
          strokeAttr = "#5BA4CF";
          roleLabel = zh ? "一期 Primary" : "PRIMARY";
          statusLabel = zh ? "胶结充填体" : "BACKFILLED";
          idColor = "#93D0F5";
        } else {
          fillAttr = "url(#bf-pat-void)";
          strokeAttr = "#616D80";
          dashAttr = "5 3";
          roleLabel = zh ? "一期 Primary" : "PRIMARY";
          statusLabel = zh ? "已采空区（未充）" : "OPEN VOID";
          idColor = "#B4BCC9";
        }
      } else {
        if (isAfter) {
          fillAttr = "url(#bf-pat-ore-mine)";
          strokeAttr = "#E8A317";
          dashAttr = "6 3";
          roleLabel = zh ? "二期 Secondary" : "SECONDARY";
          statusLabel = zh ? "正在回采矿石" : "EXTRACTED ORE";
          idColor = "#F2B22E";
        } else {
          fillAttr = "url(#bf-pat-ore)";
          strokeAttr = "#E8A317";
          roleLabel = zh ? "二期 Secondary" : "SECONDARY";
          statusLabel = zh ? "永久留矿柱" : "LOCKED PILLAR";
          idColor = "#F2B22E";
        }
      }

      var rectAttrs = {
        x: sx + 2,
        y: stopeY,
        width: stopeW - 4,
        height: stopeH,
        fill: fillAttr,
        stroke: strokeAttr,
        "stroke-width": s.isPrimary && isAfter ? 1.8 : 1.6
      };
      if (dashAttr) rectAttrs["stroke-dasharray"] = dashAttr;
      svg.appendChild(svgEl("rect", rectAttrs));

      // Stope badge (P1..P5)
      svg.appendChild(svgEl("text", {
        x: sx + stopeW / 2,
        y: stopeY + 38,
        "text-anchor": "middle",
        fill: idColor,
        "font-family": "Consolas, monospace",
        "font-size": 19,
        "font-weight": 700
      }, s.id));

      // Role text
      svg.appendChild(svgEl("text", {
        x: sx + stopeW / 2,
        y: stopeY + 60,
        "text-anchor": "middle",
        fill: "#D5DCE6",
        "font-family": "Inter, 'Segoe UI', sans-serif",
        "font-size": 10.5,
        "font-weight": 600
      }, roleLabel));

      // Status pill inside block
      var pillBg = s.isPrimary
        ? (isAfter ? "rgba(91,164,207,0.22)" : "rgba(148,158,173,0.14)")
        : (isAfter ? "rgba(52,211,153,0.2)" : "rgba(224,90,90,0.24)");
      var pillTextColor = s.isPrimary
        ? (isAfter ? "#BAE6FD" : "#949EAD")
        : (isAfter ? "#6EE7B7" : "#FCA5A5");

      svg.appendChild(svgEl("rect", {
        x: sx + 9,
        y: stopeY + 74,
        width: stopeW - 18,
        height: 22,
        rx: 3,
        fill: pillBg
      }));

      svg.appendChild(svgEl("text", {
        x: sx + stopeW / 2,
        y: stopeY + 89,
        "text-anchor": "middle",
        fill: pillTextColor,
        "font-family": "Inter, 'Segoe UI', sans-serif",
        "font-size": 9.8,
        "font-weight": 700
      }, statusLabel));

      // Ore tonnage per stope
      svg.appendChild(svgEl("text", {
        x: sx + stopeW / 2,
        y: stopeY + 118,
        "text-anchor": "middle",
        fill: "#B4BCC9",
        "font-family": "Consolas, monospace",
        "font-size": 10
      }, formatInt(c.stopeOre) + " t"));

      // Visual state sub-indicator
      if (!s.isPrimary && !isAfter) {
        svg.appendChild(svgEl("text", {
          x: sx + stopeW / 2,
          y: stopeY + 135,
          "text-anchor": "middle",
          fill: "#FCA5A5",
          "font-family": "Consolas, monospace",
          "font-size": 9.5,
          "font-weight": 700
        }, zh ? "留矿 20%" : "20% LOST"));
      } else if (!s.isPrimary && isAfter) {
        svg.appendChild(svgEl("text", {
          x: sx + stopeW / 2,
          y: stopeY + 135,
          "text-anchor": "middle",
          fill: "#6EE7B7",
          "font-family": "Consolas, monospace",
          "font-size": 9.5,
          "font-weight": 700
        }, zh ? "↑ 可回采 20%" : "↑ +20% MINED"));
      } else if (s.isPrimary && isAfter) {
        svg.appendChild(svgEl("text", {
          x: sx + stopeW / 2,
          y: stopeY + 135,
          "text-anchor": "middle",
          fill: "#93D0F5",
          "font-family": "Consolas, monospace",
          "font-size": 9.5
        }, zh ? "已采 · 已充" : "MINED & FILLED"));
      } else {
        svg.appendChild(svgEl("text", {
          x: sx + stopeW / 2,
          y: stopeY + 135,
          "text-anchor": "middle",
          fill: "#949EAD",
          "font-family": "Consolas, monospace",
          "font-size": 9.5
        }, zh ? "已采 20%" : "20% MINED"));
      }
    }

    // Highlight exposed vertical fill walls when mining secondaries
    if (isAfter) {
      var wallXs = [rowX + stopeW, rowX + stopeW * 2, rowX + stopeW * 3, rowX + stopeW * 4];
      for (var w = 0; w < wallXs.length; w++) {
        svg.appendChild(svgEl("line", {
          x1: wallXs[w], y1: stopeY + 2, x2: wallXs[w], y2: stopeY + stopeH - 2,
          stroke: "#34D399", "stroke-width": 2.6
        }));
      }
    }

    // Right vertical H dimension arrow
    var dimRightX = rowX + rowW + 38;
    svg.appendChild(svgEl("line", { x1: dimRightX, y1: stopeY + 2, x2: dimRightX, y2: stopeY + stopeH - 2, stroke: "#949EAD", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("line", { x1: dimRightX - 5, y1: stopeY + 2, x2: dimRightX + 5, y2: stopeY + 2, stroke: "#949EAD", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("line", { x1: dimRightX - 5, y1: stopeY + stopeH - 2, x2: dimRightX + 5, y2: stopeY + stopeH - 2, stroke: "#949EAD", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("text", {
      x: dimRightX + 8, y: stopeY + stopeH / 2 + 4, fill: "#F2F4F7",
      "font-family": "Consolas, monospace", "font-size": 11, "font-weight": 700
    }, "H=" + formatSmart(st.m1Hgt, 1) + "m"));

    // Bottom Recovery Progress Bar inside SVG
    var barY = 264;
    svg.appendChild(svgEl("rect", { x: 20, y: barY, width: W - 40, height: 22, rx: 3, fill: "#14171C", stroke: "#252B35", "stroke-width": 1 }));
    var recWidth = isAfter ? (W - 42) : Math.round((W - 42) * 0.6);
    svg.appendChild(svgEl("rect", {
      x: 21, y: barY + 1, width: recWidth, height: 20, rx: 2,
      fill: isAfter ? "rgba(232,163,23,0.22)" : "rgba(91,164,207,0.22)"
    }));
    if (!isAfter) {
      svg.appendChild(svgEl("rect", {
        x: 21 + recWidth, y: barY + 1, width: (W - 42) - recWidth, height: 20, rx: 2,
        fill: "rgba(224,90,90,0.22)"
      }));
    }
    svg.appendChild(svgEl("text", {
      x: W / 2, y: barY + 14.5, "text-anchor": "middle",
      fill: isAfter ? "#F2B22E" : "#F2F4F7",
      "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, isAfter
      ? (zh
        ? ("充填一期后回采率：100%（" + formatInt(c.panelOre) + " t）· 绿线为二期采空后的充填体暴露面")
        : ("Recovery with Backfill: 100% (" + formatInt(c.panelOre) + " t) · Green lines = exposed fill faces"))
      : (zh
        ? ("不充填回采率：60%（" + formatInt(c.primOre) + " t）· 40% 永久留矿（" + formatInt(c.secOre) + " t）")
        : ("Recovery without Backfill: 60% (" + formatInt(c.primOre) + " t) · 40% Left Behind (" + formatInt(c.secOre) + " t)"))));

    // Compact Legend at Bottom
    var legY = 308;
    var items = [
      { color: "#5BA4CF", label: zh ? "一期充填体（Primary Fill）" : "Primary Cemented Fill" },
      { color: "#E8A317", label: zh ? "二期矿石（Secondary Ore）" : "Secondary Ore" },
      { color: "#616D80", label: zh ? "未充填空区（Open Void）" : "Unfilled Open Void" }
    ];
    var lx = 24;
    for (var j = 0; j < items.length; j++) {
      svg.appendChild(svgEl("rect", { x: lx, y: legY - 9, width: 11, height: 11, rx: 2, fill: items[j].color }));
      svg.appendChild(svgEl("text", {
        x: lx + 16, y: legY, fill: "#949EAD",
        "font-family": "Inter, 'Segoe UI', sans-serif", "font-size": 10.5
      }, items[j].label));
      lx += zh ? 205 : 210;
    }
  }

  /**
   * Module 3 SVG: Dual-Panel Exposed Primary Fill Wall Schematic
   * Left Panel: Secondary (P2) mined out between two standing Primary fill walls (P1 & P3)
   * Right Panel: Face-on view of one exposed fill wall (L x H) clamped by FW/HW rock walls with arching arrows
   */
  function renderExposureSvg(svg, st, c) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 680;
    var H = 340;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var defs = svgEl("defs");

    // Fill wall hatch
    var patFill = svgEl("pattern", { id: "bf-m3-fill", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    patFill.appendChild(svgEl("rect", { width: 10, height: 10, fill: "#1B3344" }));
    patFill.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: "#5BA4CF", "stroke-width": 1.3, "stroke-opacity": 0.45 }));
    defs.appendChild(patFill);

    // Host rock hatch
    var patRock = svgEl("pattern", { id: "bf-m3-rock", width: 14, height: 14, patternUnits: "userSpaceOnUse", patternTransform: "rotate(-30)" });
    patRock.appendChild(svgEl("rect", { width: 14, height: 14, fill: "#171B22" }));
    patRock.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 14, stroke: "#2D3645", "stroke-width": 1.2 }));
    defs.appendChild(patRock);

    // Arrowhead markers
    var mkGold = svgEl("marker", { id: "bf-arr-gold", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" });
    mkGold.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#E8A317" }));
    defs.appendChild(mkGold);

    var mkGreen = svgEl("marker", { id: "bf-arr-green", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: "auto" });
    mkGreen.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#34D399" }));
    defs.appendChild(mkGreen);

    var mkRed = svgEl("marker", { id: "bf-arr-red", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: "auto" });
    mkRed.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#F87171" }));
    defs.appendChild(mkRed);

    svg.appendChild(defs);

    // Background & divider
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));
    svg.appendChild(svgEl("line", { x1: 300, y1: 38, x2: 300, y2: H - 16, stroke: "#252B35", "stroke-width": 1, "stroke-dasharray": "4 4" }));

    // Top Header
    svg.appendChild(svgEl("text", {
      x: 16, y: 23, fill: "#B4BCC9",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700
    }, zh ? "视图：二期采空后两侧充填墙面（左）与单面暴露正视（右）" : "VIEW: MINED SECONDARY BETWEEN 2 FILL WALLS (L) & FACE-ON (R)"));

    svg.appendChild(svgEl("text", {
      x: W - 16, y: 23, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "示意 · 非按比例" : "SCHEMATIC · NOT TO SCALE"));

    /* ----- LEFT PANEL: Context of Secondary Mined Out (P1 Fill | P2 Void | P3 Fill) ----- */
    svg.appendChild(svgEl("text", {
      x: 150, y: 52, "text-anchor": "middle", fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "长剖面视角（面向 Hangingwall）" : "CONTEXT · LOOKING AT HANGINGWALL"));

    var ctxY = 74;
    var ctxH = 186;
    // P1 Primary Fill (Left)
    svg.appendChild(svgEl("rect", { x: 24, y: ctxY, width: 78, height: ctxH, fill: "url(#bf-m3-fill)", stroke: "#5BA4CF", "stroke-width": 1.6 }));
    svg.appendChild(svgEl("text", { x: 63, y: ctxY + 84, "text-anchor": "middle", fill: "#93D0F5", "font-family": "Consolas, monospace", "font-size": 13, "font-weight": 700 }, "P1"));
    svg.appendChild(svgEl("text", { x: 63, y: ctxY + 102, "text-anchor": "middle", fill: "#B4BCC9", "font-family": "Inter, sans-serif", "font-size": 10 }, zh ? "一期充填体" : "Primary Fill"));

    // P2 Secondary Void (Center)
    svg.appendChild(svgEl("rect", { x: 104, y: ctxY, width: 92, height: ctxH, fill: "#0F1218", stroke: "#374050", "stroke-width": 1.2, "stroke-dasharray": "4 3" }));
    svg.appendChild(svgEl("text", { x: 150, y: ctxY + 72, "text-anchor": "middle", fill: "#F2F4F7", "font-family": "Consolas, monospace", "font-size": 13, "font-weight": 700 }, "P2"));
    svg.appendChild(svgEl("text", { x: 150, y: ctxY + 90, "text-anchor": "middle", fill: "#949EAD", "font-family": "Inter, sans-serif", "font-size": 10 }, zh ? "二期已采空" : "Secondary"));
    svg.appendChild(svgEl("text", { x: 150, y: ctxY + 105, "text-anchor": "middle", fill: "#949EAD", "font-family": "Inter, sans-serif", "font-size": 10 }, zh ? "（空区）" : "(Mined Void)"));

    // View direction arrow pointing at right exposed fill wall
    svg.appendChild(svgEl("line", {
      x1: 122, y1: ctxY + 144, x2: 186, y2: ctxY + 144,
      stroke: "#E8A317", "stroke-width": 1.8, "marker-end": "url(#bf-arr-gold)"
    }));
    svg.appendChild(svgEl("text", {
      x: 152, y: ctxY + 136, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 9.5, "font-weight": 700
    }, zh ? "观察方向 →" : "VIEW FACE →"));

    // P3 Primary Fill (Right)
    svg.appendChild(svgEl("rect", { x: 198, y: ctxY, width: 78, height: ctxH, fill: "url(#bf-m3-fill)", stroke: "#5BA4CF", "stroke-width": 1.6 }));
    svg.appendChild(svgEl("text", { x: 237, y: ctxY + 84, "text-anchor": "middle", fill: "#93D0F5", "font-family": "Consolas, monospace", "font-size": 13, "font-weight": 700 }, "P3"));
    svg.appendChild(svgEl("text", { x: 237, y: ctxY + 102, "text-anchor": "middle", fill: "#B4BCC9", "font-family": "Inter, sans-serif", "font-size": 10 }, zh ? "一期充填体" : "Primary Fill"));

    // Highlight both exposed walls in gold
    svg.appendChild(svgEl("line", { x1: 102, y1: ctxY, x2: 102, y2: ctxY + ctxH, stroke: "#E8A317", "stroke-width": 3 }));
    svg.appendChild(svgEl("line", { x1: 198, y1: ctxY, x2: 198, y2: ctxY + ctxH, stroke: "#E8A317", "stroke-width": 3 }));

    svg.appendChild(svgEl("text", {
      x: 150, y: ctxY + ctxH + 22, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Inter, sans-serif", "font-size": 10.5, "font-weight": 600
    }, zh ? "两侧金色面 = 无支护充填体暴露面" : "Gold faces = 2 exposed fill walls"));
    svg.appendChild(svgEl("text", {
      x: 150, y: ctxY + ctxH + 38, "text-anchor": "middle", fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 9.8
    }, zh ? "每面跨度 L × 高 H" : "Each wall: L wide × H high"));

    /* ----- RIGHT PANEL: Face-On View of Exposed Fill Wall (L x H) + Side-Wall Arching ----- */
    svg.appendChild(svgEl("text", {
      x: 490, y: 50, "text-anchor": "middle", fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "正视单个暴露充填墙面（夹于上下盘围岩间）" : "FACE-ON VIEW OF EXPOSED WALL (FW ↔ HW)"));

    // Proportioned box for exposed face inside right zone (clear of top subtitle & bottom notes)
    var maxFaceW = 168;
    var maxFaceH = 152;
    var ratio = st.m3Len / st.m3Hgt;
    var faceW, faceH;
    if (ratio >= maxFaceW / maxFaceH) {
      faceW = maxFaceW;
      faceH = Math.max(64, Math.min(maxFaceH, faceW / ratio));
    } else {
      faceH = maxFaceH;
      faceW = Math.max(76, Math.min(maxFaceW, faceH * ratio));
    }

    var faceCenterX = 470;
    var faceY = 104 + (maxFaceH - faceH) / 2;
    var faceX = faceCenterX - faceW / 2;

    // Left & Right confining rock walls (Footwall & Hangingwall)
    var rockW = 36;
    svg.appendChild(svgEl("rect", {
      x: faceX - rockW, y: faceY - 6, width: rockW, height: faceH + 12,
      fill: "url(#bf-m3-rock)", stroke: "#374050", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("rect", {
      x: faceX + faceW, y: faceY - 6, width: rockW, height: faceH + 12,
      fill: "url(#bf-m3-rock)", stroke: "#374050", "stroke-width": 1.2
    }));

    // Rock abutment labels
    svg.appendChild(svgEl("text", {
      x: faceX - rockW / 2, y: faceY + faceH / 2 + 4, "text-anchor": "middle", fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "下盘" : "FW"));
    svg.appendChild(svgEl("text", {
      x: faceX + faceW + rockW / 2, y: faceY + faceH / 2 + 4, "text-anchor": "middle", fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "上盘" : "HW"));

    // Exposed Fill Face rectangle
    svg.appendChild(svgEl("rect", {
      x: faceX, y: faceY, width: faceW, height: faceH,
      fill: "url(#bf-m3-fill)",
      stroke: c.exceedsLimit ? "#F87171" : "#E8A317",
      "stroke-width": 2.2
    }));

    // Conceptual arching transfer arrows pointing upward along both side walls
    var arrowStep = Math.max(38, faceH / 3.1);
    for (var ay = faceY + faceH - 18; ay > faceY + 22; ay -= arrowStep) {
      svg.appendChild(svgEl("line", {
        x1: faceX + 7, y1: ay, x2: faceX + 7, y2: ay - 18,
        stroke: "#34D399", "stroke-width": 1.7, "marker-end": "url(#bf-arr-green)"
      }));
      svg.appendChild(svgEl("line", {
        x1: faceX + faceW - 7, y1: ay, x2: faceX + faceW - 7, y2: ay - 18,
        stroke: "#34D399", "stroke-width": 1.7, "marker-end": "url(#bf-arr-green)"
      }));
    }

    // Center self-weight arrow + crisp dark pill badge for UCS readout
    var midY = faceY + faceH / 2;
    svg.appendChild(svgEl("line", {
      x1: faceCenterX, y1: midY + 4, x2: faceCenterX, y2: midY + 28,
      stroke: "#F87171", "stroke-width": 2, "marker-end": "url(#bf-arr-red)"
    }));
    var ucsBadgeText = formatInt(c.mitchellUcs) + " kPa";
    var ucsPillW = Math.max(58, Math.min(faceW - 22, 86));
    svg.appendChild(svgEl("rect", {
      x: faceCenterX - ucsPillW / 2, y: midY - 22, width: ucsPillW, height: 20, rx: 3,
      fill: "rgba(11,13,16,0.88)", stroke: "#E8A317", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: faceCenterX, y: midY - 8.5, "text-anchor": "middle", fill: "#F2F4F7",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, ucsBadgeText));

    // Top dimension L (well clear of subtitle at y = 50)
    var lDimY = faceY - 14;
    svg.appendChild(svgEl("line", {
      x1: faceX + 2, y1: lDimY, x2: faceX + faceW - 2, y2: lDimY,
      stroke: "#E8A317", "stroke-width": 1.3, "marker-start": "url(#bf-arr-gold)", "marker-end": "url(#bf-arr-gold)"
    }));
    svg.appendChild(svgEl("text", {
      x: faceCenterX, y: lDimY - 6, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 11, "font-weight": 700
    }, "L = " + formatSmart(st.m3Len, 1) + " m"));

    // Right dimension H (outside HW rock strip)
    var hDimX = faceX + faceW + rockW + 14;
    svg.appendChild(svgEl("line", {
      x1: hDimX, y1: faceY + 2, x2: hDimX, y2: faceY + faceH - 2,
      stroke: "#E8A317", "stroke-width": 1.3, "marker-start": "url(#bf-arr-gold)", "marker-end": "url(#bf-arr-gold)"
    }));
    svg.appendChild(svgEl("text", {
      x: hDimX + 6, y: faceY + faceH / 2 + 4, fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, "H=" + formatSmart(st.m3Hgt, 1) + "m"));

    // Bottom status line on right panel
    var statusY = 296;
    if (c.exceedsLimit) {
      svg.appendChild(svgEl("rect", { x: 318, y: statusY - 14, width: 344, height: 26, rx: 3, fill: "rgba(224,90,90,0.2)", stroke: "rgba(224,90,90,0.5)" }));
      svg.appendChild(svgEl("text", {
        x: 490, y: statusY + 3, "text-anchor": "middle", fill: "#FCA5A5",
        "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
      }, zh
        ? ("⚠ L/H = " + formatFixed(c.lOverH, 2) + " > 1.50（超出 Mitchell 建议范围）")
        : ("⚠ L/H = " + formatFixed(c.lOverH, 2) + " > 1.50 (Exceeds Mitchell L ≤ 1.5H)")));
    } else {
      svg.appendChild(svgEl("text", {
        x: 490, y: statusY, "text-anchor": "middle", fill: "#6EE7B7",
        "font-family": "Inter, sans-serif", "font-size": 10.5, "font-weight": 600
      }, zh
        ? ("绿色箭头 = 侧壁拱效应剪力（c_b = ½UCS）· L/H = " + formatFixed(c.lOverH, 2) + " ≤ 1.50")
        : ("Green arrows = side-wall arching shear (c_b = ½UCS) · L/H = " + formatFixed(c.lOverH, 2))));
      svg.appendChild(svgEl("text", {
        x: 490, y: statusY + 18, "text-anchor": "middle", fill: "#949EAD",
        "font-family": "Inter, sans-serif", "font-size": 10
      }, zh ? "红色箭头 = 充填体自重（γH 被拱效应分担）" : "Red arrow = fill self-weight (partially arched to side walls)"));
    }
  }

  /**
   * Module 4 SVG: Interactive Triangular Liquid Pressure Profile (Draggable Depth)
   * Returns layout metrics so pointer/keyboard drag handlers map Y cleanly to depth h.
   */
  var PRESSURE_LAYOUT = {
    W: 680,
    H: 370,
    yTop: 62,
    yBot: 294,
    maxScaleDepth: 60
  };

  function renderPressureSvg(svg, st, c) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = PRESSURE_LAYOUT.W;
    var H = PRESSURE_LAYOUT.H;
    var yTop = PRESSURE_LAYOUT.yTop;
    var yBot = PRESSURE_LAYOUT.yBot;
    var colH = yBot - yTop;
    var maxDepth = Math.max(60, Math.ceil(st.m4Depth / 10) * 10);
    PRESSURE_LAYOUT.maxScaleDepth = maxDepth;

    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var defs = svgEl("defs");

    // Fresh liquid paste gradient
    var gradPaste = svgEl("linearGradient", { id: "bf-m4-paste", x1: "0%", y1: "0%", x2: "0%", y2: "100%" });
    gradPaste.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#387296", "stop-opacity": 0.72 }));
    gradPaste.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#1E4259", "stop-opacity": 0.96 }));
    defs.appendChild(gradPaste);

    // Triangular pressure load gradient
    var gradTri = svgEl("linearGradient", { id: "bf-m4-tri", x1: "0%", y1: "0%", x2: "100%", y2: "100%" });
    gradTri.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#E8A317", "stop-opacity": 0.14 }));
    gradTri.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#E05A5A", "stop-opacity": 0.34 }));
    defs.appendChild(gradTri);

    // Exclusion zone red hazard stripe pattern
    var patExcl = svgEl("pattern", { id: "bf-m4-excl", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    patExcl.appendChild(svgEl("rect", { width: 10, height: 10, fill: "rgba(224,90,90,0.14)" }));
    patExcl.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: "#E05A5A", "stroke-width": 2, "stroke-opacity": 0.48 }));
    defs.appendChild(patExcl);

    // Pressure arrow marker
    var mkP = svgEl("marker", { id: "bf-arr-p", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5.5, markerHeight: 5.5, orient: "auto" });
    mkP.appendChild(svgEl("path", { d: "M1 1L7 4L1 7Z", fill: "#F87171" }));
    defs.appendChild(mkP);

    svg.appendChild(defs);

    // Background frame
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header
    svg.appendChild(svgEl("text", {
      x: 16, y: 23, fill: "#B4BCC9",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 10.5, "font-weight": 700
    }, zh ? "剖面示意 · 采场液柱、充填挡墙与线性静水压力分布" : "CROSS-SECTION · STOPE COLUMN, BARRICADE & LINEAR PRESSURE"));

    svg.appendChild(svgEl("text", {
      x: W - 16, y: 23, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "示意 · 非按比例" : "SCHEMATIC · NOT TO SCALE"));

    /* ----- LEFT SIDE: Stope Column, Drawpoint, Barricade & Exclusion Zone ----- */
    var stopeX = 148;
    var stopeW = 112;
    var fillRatio = Math.max(0, Math.min(1, st.m4Depth / maxDepth));
    var fillPx = fillRatio * colH;
    var ySurface = yBot - fillPx;

    // Empty stope shell (full 0..maxDepth)
    svg.appendChild(svgEl("rect", {
      x: stopeX, y: yTop, width: stopeW, height: colH,
      fill: "#11151C", stroke: "#374050", "stroke-width": 1.6
    }));

    // Fresh liquid backfill fill rectangle
    if (fillPx > 0.5) {
      svg.appendChild(svgEl("rect", {
        x: stopeX + 1, y: ySurface, width: stopeW - 2, height: fillPx - 1,
        fill: "url(#bf-m4-paste)"
      }));
      // Liquid top surface wave/line
      svg.appendChild(svgEl("line", {
        x1: stopeX, y1: ySurface, x2: stopeX + stopeW, y2: ySurface,
        stroke: "#E8A317", "stroke-width": 2.4
      }));
    }

    // Drawpoint drift exiting left at stope base + Fill Barricade + Exclusion Zone
    var dpY = yBot - 32;
    var dpH = 32;
    // Drawpoint rock passage
    svg.appendChild(svgEl("rect", {
      x: 22, y: dpY, width: stopeX - 22, height: dpH,
      fill: "#13171F", stroke: "#374050", "stroke-width": 1.4
    }));
    // Exclusion zone hatched area outside barricade
    svg.appendChild(svgEl("rect", {
      x: 24, y: dpY + 2, width: 84, height: dpH - 4,
      fill: "url(#bf-m4-excl)", stroke: "#E05A5A", "stroke-width": 1, "stroke-dasharray": "3 2"
    }));
    svg.appendChild(svgEl("text", {
      x: 66, y: dpY + 15, "text-anchor": "middle", fill: "#FCA5A5",
      "font-family": "Consolas, monospace", "font-size": 8.6, "font-weight": 700
    }, zh ? "禁入区" : "EXCLUSION"));
    svg.appendChild(svgEl("text", {
      x: 66, y: dpY + 26, "text-anchor": "middle", fill: "#FCA5A5",
      "font-family": "Consolas, monospace", "font-size": 8.4, "font-weight": 700
    }, zh ? "严禁进入" : "ZONE"));

    // Fill Barricade Wall across drawpoint
    var barX = 112;
    svg.appendChild(svgEl("rect", {
      x: barX, y: dpY + 1, width: 12, height: dpH - 2,
      fill: "#E05A5A", stroke: "#FEE2E2", "stroke-width": 1.2
    }));
    // Fill reaching into drawpoint brow up to barricade if h > 0
    if (st.m4Depth > 0) {
      svg.appendChild(svgEl("rect", {
        x: barX + 12, y: Math.max(dpY + 2, ySurface), width: stopeX - (barX + 12), height: Math.max(0, yBot - Math.max(dpY + 2, ySurface) - 1),
        fill: "#224B65", "fill-opacity": 0.9
      }));
    }

    // Barricade pointer callout
    svg.appendChild(svgEl("line", { x1: barX + 6, y1: dpY - 2, x2: barX + 6, y2: dpY - 22, stroke: "#FCA5A5", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("text", {
      x: barX + 6, y: dpY - 27, "text-anchor": "middle", fill: "#FCA5A5",
      "font-family": "Inter, sans-serif", "font-size": 9.8, "font-weight": 700
    }, zh ? "充填挡墙" : "Barricade"));

    // Stope column text inside
    svg.appendChild(svgEl("text", {
      x: stopeX + stopeW / 2, y: yTop - 9, "text-anchor": "middle", fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "充填采场" : "STOPE COLUMN"));

    if (fillPx >= 34) {
      svg.appendChild(svgEl("text", {
        x: stopeX + stopeW / 2, y: ySurface + fillPx / 2 + 4, "text-anchor": "middle", fill: "#E0F2FE",
        "font-family": "Inter, sans-serif", "font-size": 10.5, "font-weight": 700
      }, zh ? "鲜充填料" : "Fresh Fill"));
    }

    /* ----- RIGHT SIDE: Triangular Linear Hydrostatic Pressure Distribution ----- */
    var axX = 324;
    var axW = 320;
    var maxScaleP = Math.max(1200, Math.ceil((maxDepth * st.m4Gamma) / 300) * 300);

    // Subtle horizontal depth grid lines
    var depthTicks = 6;
    for (var t = 0; t <= depthTicks; t++) {
      var tickDepth = (maxDepth / depthTicks) * t;
      var ty = yBot - (t / depthTicks) * colH;
      svg.appendChild(svgEl("line", {
        x1: axX, y1: ty, x2: axX + axW, y2: ty,
        stroke: "#1C222B", "stroke-width": 1
      }));
      // Depth scale tick label between stope & plot
      svg.appendChild(svgEl("text", {
        x: axX - 10, y: ty + 3.5, "text-anchor": "end", fill: "#7E8899",
        "font-family": "Consolas, monospace", "font-size": 9.5
      }, formatInt(tickDepth) + " m"));
    }

    // Vertical pressure grid lines
    var pTicks = 4;
    for (var pt = 0; pt <= pTicks; pt++) {
      var pVal = (maxScaleP / pTicks) * pt;
      var px = axX + (pt / pTicks) * axW;
      svg.appendChild(svgEl("line", {
        x1: px, y1: yTop, x2: px, y2: yBot,
        stroke: pt === 0 ? "#616D80" : "#1C222B", "stroke-width": pt === 0 ? 1.5 : 1
      }));
      svg.appendChild(svgEl("text", {
        x: px, y: yBot + 17, "text-anchor": "middle", fill: "#949EAD",
        "font-family": "Consolas, monospace", "font-size": 9.8
      }, formatInt(pVal)));
    }

    // Bottom axis title
    svg.appendChild(svgEl("line", { x1: axX, y1: yBot, x2: axX + axW, y2: yBot, stroke: "#616D80", "stroke-width": 1.5 }));
    svg.appendChild(svgEl("text", {
      x: axX + axW / 2, y: yBot + 34, "text-anchor": "middle", fill: "#B4BCC9",
      "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "全液态静水压力上限 p = γ × h (kPa)" : "FULL-LIQUID PRESSURE UPPER BOUND p = γ × h (kPa)"));

    svg.appendChild(svgEl("text", {
      x: axX, y: yTop - 9, fill: "#949EAD",
      "font-family": "Consolas, monospace", "font-size": 10, "font-weight": 700
    }, zh ? "三角形线性压力分布" : "LINEAR TRIANGULAR PROFILE"));

    // Draw Pressure Triangle from (axX, ySurface) down to (axX + pPx, yBot)
    var pPx = Math.min(axW, (c.pressure / maxScaleP) * axW);

    if (fillPx > 0.5 && pPx > 0.5) {
      var pts = axX + "," + ySurface + " " + axX + "," + yBot + " " + (axX + pPx) + "," + yBot;
      svg.appendChild(svgEl("polygon", {
        points: pts,
        fill: "url(#bf-m4-tri)",
        stroke: "none"
      }));

      // Hypotenuse: Full liquid upper bound line
      svg.appendChild(svgEl("line", {
        x1: axX, y1: ySurface, x2: axX + pPx, y2: yBot,
        stroke: "#F87171", "stroke-width": 2.4
      }));

      // Conceptual arched / hydrating paste dashed curve (illustrative only: visually lower than linear upper bound)
      var ctrlX = axX + pPx * 0.52;
      var ctrlY = ySurface + fillPx * 0.55;
      var endArchedX = axX + pPx * 0.42;
      svg.appendChild(svgEl("path", {
        d: "M " + axX + " " + ySurface + " Q " + ctrlX + " " + ctrlY + " " + endArchedX + " " + yBot,
        fill: "none",
        stroke: "#5BA4CF",
        "stroke-width": 1.6,
        "stroke-dasharray": "5 4"
      }));

      // Horizontal pressure load arrows inside triangle
      var arrowCount = Math.max(2, Math.min(7, Math.round(fillPx / 32)));
      for (var k = 1; k <= arrowCount; k++) {
        var frac = k / arrowCount;
        var arrY = ySurface + frac * fillPx;
        var arrEnd = axX + frac * pPx;
        if (arrEnd - axX > 12) {
          svg.appendChild(svgEl("line", {
            x1: axX + 2, y1: arrY, x2: arrEnd - 3, y2: arrY,
            stroke: "#F87171", "stroke-width": 1.35, "stroke-opacity": 0.85,
            "marker-end": "url(#bf-arr-p)"
          }));
        }
      }

      // Benchmark 10 m below surface marker when h >= 10 m
      if (st.m4Depth >= 10 && st.m4Depth > 10.5) {
        var y10 = ySurface + (10 / maxDepth) * colH;
        var p10Px = Math.min(axW, (c.pressureAt10m / maxScaleP) * axW);
        svg.appendChild(svgEl("line", {
          x1: axX, y1: y10, x2: axX + p10Px, y2: y10,
          stroke: "#E8A317", "stroke-width": 1.2, "stroke-dasharray": "3 3"
        }));
        svg.appendChild(svgEl("circle", { cx: axX + p10Px, cy: y10, r: 3.5, fill: "#E8A317" }));
        svg.appendChild(svgEl("text", {
          x: Math.min(axX + axW - 6, axX + p10Px + 8),
          y: y10 + 3.5,
          fill: "#F2B22E",
          "font-family": "Consolas, monospace", "font-size": 9.8, "font-weight": 700
        }, "z=10m → " + formatInt(c.pressureAt10m) + " kPa"));
      }

      // Bottom peak readout dot & label
      svg.appendChild(svgEl("circle", { cx: axX + pPx, cy: yBot, r: 5, fill: "#F87171", stroke: "#0B0D10", "stroke-width": 1.5 }));
      var peakLabelX = axX + pPx + 8;
      var peakAnchor = "start";
      if (peakLabelX > axX + axW - 84) {
        peakLabelX = axX + pPx - 10;
        peakAnchor = "end";
      }
      svg.appendChild(svgEl("text", {
        x: peakLabelX, y: yBot - 10, "text-anchor": peakAnchor,
        fill: "#FEE2E2", "font-family": "Consolas, monospace", "font-size": 11.5, "font-weight": 700
      }, formatInt(c.pressure) + " kPa"));
    }

    // Horizontal guide connecting stope liquid surface to triangle apex + Draggable Gold Handle
    svg.appendChild(svgEl("line", {
      x1: stopeX + stopeW, y1: ySurface, x2: axX, y2: ySurface,
      stroke: "#E8A317", "stroke-width": 1.4, "stroke-dasharray": "4 3"
    }));

    // Draggable Gold Handle Pill (on stope surface)
    var handleW = 104;
    var handleH = 22;
    var handleX = stopeX + (stopeW - handleW) / 2;
    var handleY = Math.max(yTop - 10, Math.min(yBot - handleH + 4, ySurface - handleH / 2));

    var handleGroup = svgEl("g", { class: "pressure-drag-handle" });
    handleGroup.appendChild(svgEl("rect", {
      x: handleX, y: handleY, width: handleW, height: handleH, rx: 11,
      fill: "#E8A317", stroke: "#0E1012", "stroke-width": 1.6
    }));
    handleGroup.appendChild(svgEl("text", {
      x: handleX + handleW / 2, y: handleY + 14.5, "text-anchor": "middle",
      fill: "#0E1012", "font-family": "Consolas, monospace", "font-size": 10.5, "font-weight": 700
    }, "↕ h = " + formatSmart(st.m4Depth, 1) + " m"));
    svg.appendChild(handleGroup);

    // Bottom Legend inside SVG
    var legY = 353;
    svg.appendChild(svgEl("line", { x1: 22, y1: legY - 4, x2: 42, y2: legY - 4, stroke: "#F87171", "stroke-width": 2.4 }));
    svg.appendChild(svgEl("text", {
      x: 48, y: legY, fill: "#B4BCC9", "font-family": "Inter, sans-serif", "font-size": 10
    }, zh ? "实线：全液态上限 p = γh" : "Solid: Full-liquid upper bound (p = γh)"));

    svg.appendChild(svgEl("line", { x1: zh ? 236 : 292, y1: legY - 4, x2: zh ? 256 : 312, y2: legY - 4, stroke: "#5BA4CF", "stroke-width": 1.8, "stroke-dasharray": "4 3" }));
    svg.appendChild(svgEl("text", {
      x: zh ? 262 : 318, y: legY, fill: "#949EAD", "font-family": "Inter, sans-serif", "font-size": 10
    }, zh ? "虚线：拱效应/凝结后示意趋势（仅概念示意）" : "Dashed: Conceptual arched/cured paste trend (illustrative only)"));
  }

  /* ========================================================================
     5. Interactive Initialization, Validation & Rendering
     ======================================================================== */
  function initCalculator() {
    var state = {};
    Object.keys(DEFAULTS).forEach(function (k) {
      state[k] = DEFAULTS[k];
    });
    state.errors = {};

    // Map all numeric + slider controls
    var controls = {
      m1Len: { input: document.getElementById("input-m1-len"), slider: document.getElementById("slider-m1-len"), group: document.getElementById("group-m1-len"), error: document.getElementById("error-m1-len") },
      m1Wid: { input: document.getElementById("input-m1-wid"), slider: document.getElementById("slider-m1-wid"), group: document.getElementById("group-m1-wid"), error: document.getElementById("error-m1-wid") },
      m1Hgt: { input: document.getElementById("input-m1-hgt"), slider: document.getElementById("slider-m1-hgt"), group: document.getElementById("group-m1-hgt"), error: document.getElementById("error-m1-hgt") },
      m1Rho: { input: document.getElementById("input-m1-rho"), slider: document.getElementById("slider-m1-rho"), group: document.getElementById("group-m1-rho"), error: document.getElementById("error-m1-rho"), fixed: 1 },

      m2Vol: { input: document.getElementById("input-m2-vol"), slider: document.getElementById("slider-m2-vol"), group: document.getElementById("group-m2-vol"), error: document.getElementById("error-m2-vol") },
      m2FillPct: { input: document.getElementById("input-m2-fillpct"), slider: document.getElementById("slider-m2-fillpct"), group: document.getElementById("group-m2-fillpct"), error: document.getElementById("error-m2-fillpct") },
      m2Gamma: { input: document.getElementById("input-m2-gamma"), slider: document.getElementById("slider-m2-gamma"), group: document.getElementById("group-m2-gamma"), error: document.getElementById("error-m2-gamma") },
      m2Binder: { input: document.getElementById("input-m2-binder"), slider: document.getElementById("slider-m2-binder"), group: document.getElementById("group-m2-binder"), error: document.getElementById("error-m2-binder"), fixed: 1 },

      m3Len: { input: document.getElementById("input-m3-len"), slider: document.getElementById("slider-m3-len"), group: document.getElementById("group-m3-len"), error: document.getElementById("error-m3-len") },
      m3Hgt: { input: document.getElementById("input-m3-hgt"), slider: document.getElementById("slider-m3-hgt"), group: document.getElementById("group-m3-hgt"), error: document.getElementById("error-m3-hgt") },
      m3Gamma: { input: document.getElementById("input-m3-gamma"), slider: document.getElementById("slider-m3-gamma"), group: document.getElementById("group-m3-gamma"), error: document.getElementById("error-m3-gamma") },
      m3Fs: { input: document.getElementById("input-m3-fs"), slider: document.getElementById("slider-m3-fs"), group: document.getElementById("group-m3-fs"), error: document.getElementById("error-m3-fs"), fixed: 1 },

      m4Depth: { input: document.getElementById("input-m4-depth"), slider: document.getElementById("slider-m4-depth"), group: document.getElementById("group-m4-depth"), error: document.getElementById("error-m4-depth") },
      m4Gamma: { input: document.getElementById("input-m4-gamma"), slider: document.getElementById("slider-m4-gamma"), group: document.getElementById("group-m4-gamma"), error: document.getElementById("error-m4-gamma") }
    };

    var svgSequence = document.getElementById("svg-sequence");
    var svgExposure = document.getElementById("svg-exposure");
    var svgPressure = document.getElementById("svg-pressure");

    var btnStageBefore = document.getElementById("btn-stage-before");
    var btnStageAfter = document.getElementById("btn-stage-after");
    var btnRolePrimary = document.getElementById("btn-role-primary");
    var btnRoleSecondary = document.getElementById("btn-role-secondary");
    var btnM2SyncVol = document.getElementById("btn-m2-sync-vol");
    var btnM3MatchM1 = document.getElementById("btn-m3-match-m1");
    var btnResetAll = document.getElementById("btn-reset-all");
    var depthPresetBtns = document.querySelectorAll("[data-depth-preset]");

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

    function setSeqStage(stage) {
      state.m1Stage = stage === "before" ? "before" : "after";
      var isAfter = state.m1Stage === "after";
      btnStageBefore.classList.toggle("is-active", !isAfter);
      btnStageBefore.setAttribute("aria-pressed", !isAfter ? "true" : "false");
      btnStageAfter.classList.toggle("is-active", isAfter);
      btnStageAfter.setAttribute("aria-pressed", isAfter ? "true" : "false");

      document.getElementById("card-seq-nofill").classList.toggle("is-selected", !isAfter);
      document.getElementById("card-seq-withfill").classList.toggle("is-selected", isAfter);
      renderAll();
    }

    function setStopeRole(role) {
      state.m2Role = role === "secondary" ? "secondary" : "primary";
      var isPrim = state.m2Role === "primary";
      btnRolePrimary.classList.toggle("is-active", isPrim);
      btnRolePrimary.setAttribute("aria-pressed", isPrim ? "true" : "false");
      btnRoleSecondary.classList.toggle("is-active", !isPrim);
      btnRoleSecondary.setAttribute("aria-pressed", !isPrim ? "true" : "false");

      document.getElementById("card-role-primary").classList.toggle("is-highlighted", isPrim);
      document.getElementById("card-role-secondary").classList.toggle("is-highlighted", !isPrim);
      renderAll();
    }

    function updateDepthPresetChips() {
      for (var i = 0; i < depthPresetBtns.length; i++) {
        var presetVal = Number(depthPresetBtns[i].getAttribute("data-depth-preset"));
        depthPresetBtns[i].classList.toggle("is-active", Math.abs(state.m4Depth - presetVal) < 1e-6);
      }
    }

    function renderAll() {
      renderErrors();
      var zh = isZh();
      var c = computeAll(state);

      /* ---------- MODULE 1 DOM ---------- */
      document.getElementById("out-m1-formula-live").textContent =
        formatSmart(state.m1Len, 1) + " × " + formatSmart(state.m1Wid, 1) + " × " + formatSmart(state.m1Hgt, 1) +
        " = " + formatInt(c.stopeVol) + " m³ · " + formatInt(c.stopeOre) + (zh ? " t / 采场" : " t / stope");

      document.getElementById("out-m1-vol").textContent = formatInt(c.stopeVol) + " m³";
      document.getElementById("out-m1-dim-sub").textContent =
        formatSmart(state.m1Len, 1) + " m × " + formatSmart(state.m1Wid, 1) + " m × " + formatSmart(state.m1Hgt, 1) + " m";
      document.getElementById("out-m1-stope-ore").textContent = formatInt(c.stopeOre) + " t";
      document.getElementById("out-m1-rho-sub").textContent =
        (zh ? "矿石密度 " : "at ") + formatFixed(state.m1Rho, 1) + " t/m³";
      document.getElementById("out-m1-panel-ore").textContent = formatInt(c.panelOre) + " t";

      document.getElementById("out-m1-prim-ore").textContent = formatInt(c.primOre) + " t";
      document.getElementById("out-m1-sec-ore").textContent = formatInt(c.secOre) + " t";
      document.getElementById("out-m1-total-rec").textContent = formatInt(c.panelOre) + " t";
      document.getElementById("out-m1-unlocked").textContent = "+" + formatInt(c.secOre) + " t";

      var isAfter = state.m1Stage === "after";
      document.getElementById("out-m1-stage-pill").textContent = isAfter
        ? (zh ? "充填后回采二期 · 100%" : "Mining Secondaries · 100%")
        : (zh ? "充填前（不充填）· 60%" : "Before Backfill · 60%");

      document.getElementById("out-m1-live-note").textContent = isAfter
        ? (zh
          ? ("一期采场（P1、P3、P5）经胶结充填并养护后，二期采场（P2、P4）额外释放 " + formatInt(c.secOre) + " t 矿石，五采场总回采达到 " + formatInt(c.panelOre) + " t（100% 名义回采，不含实际顶底柱或回收损失）。")
          : ("After primaries (P1, P3, P5) are cemented and cured, extracting secondaries (P2, P4) unlocks +" + formatInt(c.secOre) + " t — reaching " + formatInt(c.panelOre) + " t nominal panel extraction (100%, excluding sill pillars or operational losses)."))
        : (zh
          ? ("若不对一期采场充填，P2 与 P4 必须永久留作矿柱，40% 矿量（" + formatInt(c.secOre) + " t）留在井下，五采场仅能采出 " + formatInt(c.primOre) + " t（60%）。")
          : ("Without backfilling primaries, P2 and P4 must stay permanently as pillars — leaving 40% (" + formatInt(c.secOre) + " t) in the ground and recovering only " + formatInt(c.primOre) + " t (60%)."));

      renderSequenceSvg(svgSequence, state, c);

      /* ---------- MODULE 2 DOM ---------- */
      var linkStatusEl = document.getElementById("m2-link-status");
      if (state.m2VolCustom) {
        linkStatusEl.textContent = zh ? "自定义体积" : "Custom Volume";
        btnM2SyncVol.classList.remove("is-hidden");
      } else {
        linkStatusEl.textContent = zh ? "已联动模块 1" : "Synced to Module 1";
        btnM2SyncVol.classList.add("is-hidden");
      }

      document.getElementById("out-m2-gamma-hint").textContent = zh
        ? ("约 " + formatFixed(c.fillDensity, 2) + " t/m³（按 ρ ≈ γ÷10）· 教学算例值非典型值")
        : ("≈ " + formatFixed(c.fillDensity, 2) + " t/m³ (using ρ ≈ γ÷10) · Illustrative example value, not typical");

      document.getElementById("out-m2-fill-vol").textContent = formatInt(c.placedVol) + " m³";
      document.getElementById("out-m2-fill-vol-sub").textContent = zh
        ? (formatSmart(state.m2FillPct, 1) + "% × " + formatInt(state.m2Vol) + " m³ 空区")
        : (formatSmart(state.m2FillPct, 1) + "% of " + formatInt(state.m2Vol) + " m³ void");

      document.getElementById("out-m2-fill-mass").textContent = formatInt(c.fillMass) + " t";
      document.getElementById("out-m2-fill-mass-sub").textContent =
        formatInt(c.placedVol) + " m³ × " + formatFixed(c.fillDensity, 2) + " t/m³";

      var isPrim = state.m2Role === "primary";
      document.getElementById("out-m2-role-badge").textContent = isPrim
        ? (zh ? "一期采场 · 必须加胶结剂" : "Primary · Binder Required")
        : (zh ? "二期采场 · 可不加胶结剂" : "Secondary · No Binder Needed");

      var tileBinder = document.getElementById("tile-m2-binder");
      var binderValEl = document.getElementById("out-m2-binder-mass");
      tileBinder.classList.toggle("metric-tile-gold", isPrim);
      tileBinder.classList.toggle("metric-tile-good", !isPrim);
      binderValEl.classList.toggle("tile-val-gold", isPrim);
      binderValEl.classList.toggle("tile-val-good", !isPrim);

      document.getElementById("out-m2-binder-label").textContent = isPrim
        ? (zh ? "所需胶结剂（一期）" : "Required Binder (Primary)")
        : (zh ? "所需胶结剂（二期）" : "Required Binder (Secondary)");
      binderValEl.textContent = formatInt(c.activeBinder) + " t";
      document.getElementById("out-m2-binder-sub").textContent = isPrim
        ? (formatInt(c.fillMass) + " t × " + formatFixed(state.m2Binder, 1) + "%")
        : (zh
          ? ("永不暴露 · 单采场省下 " + formatInt(c.primBinder) + " t")
          : ("Never exposed · saves " + formatInt(c.primBinder) + " t / stope"));

      document.getElementById("out-m2-prim-binder").textContent = formatInt(c.primBinder) + " t";
      document.getElementById("out-m2-prim-meta").textContent = zh
        ? (formatFixed(state.m2Binder, 1) + "% 胶结剂 · 3 个一期合计 " + formatInt(c.primPanelBinder) + " t")
        : (formatFixed(state.m2Binder, 1) + "% binder · " + formatInt(c.primPanelBinder) + " t across 3 primaries");
      document.getElementById("bar-m2-prim").style.width = state.m2Binder > 0 ? "100%" : "0%";

      document.getElementById("out-m2-sec-binder").textContent = "0 t";
      document.getElementById("out-m2-sec-meta").textContent = zh
        ? ("0% 胶结剂 · 单采场省 " + formatInt(c.primBinder) + " t")
        : ("0% binder · saves " + formatInt(c.primBinder) + " t per stope");

      document.getElementById("out-m2-save-stope").textContent = formatInt(c.primBinder) + " t";
      document.getElementById("out-m2-save-panel").textContent = zh
        ? (formatInt(c.savedTwoSec) + " t（比 5 采场全胶结省 40%）")
        : (formatInt(c.savedTwoSec) + " t (40% less vs. cementing all 5)");

      /* ---------- MODULE 3 DOM ---------- */
      document.getElementById("out-m3-ratio").textContent = "L / H = " + formatFixed(c.lOverH, 2);
      var aspectBox = document.getElementById("m3-aspect-box");
      aspectBox.classList.toggle("is-warn", c.exceedsLimit);
      document.getElementById("out-m3-ratio-note").textContent = c.exceedsLimit
        ? (zh
          ? ("警告：L = " + formatSmart(state.m3Len, 1) + " m 超过 1.5H（" + formatSmart(1.5 * state.m3Hgt, 1) + " m），侧壁拱效应大幅减弱，简化 Mitchell 公式不再适用。")
          : ("Warning: L = " + formatSmart(state.m3Len, 1) + " m exceeds 1.5H (" + formatSmart(1.5 * state.m3Hgt, 1) + " m). Side-wall arching diminishes and simplified Mitchell is outside its guideline."))
        : (zh
          ? ("满足 L ≤ 1.5H（上限 " + formatSmart(1.5 * state.m3Hgt, 1) + " m），侧壁拱效应可将部分自重传递至两侧围岩。")
          : ("Within L ≤ 1.5H guideline (limit " + formatSmart(1.5 * state.m3Hgt, 1) + " m): side-wall arching transfers load to confining rock walls."));

      document.getElementById("out-m3-formula-live").textContent =
        formatSmart(state.m3Gamma, 1) + " × " + formatSmart(state.m3Hgt, 1) +
        " / (1 + " + formatSmart(state.m3Hgt, 1) + "/" + formatSmart(state.m3Len, 1) + ") = " +
        formatInt(c.gammaH) + " / " + formatFixed(c.mitchellDenom, 2) + " = " + formatInt(c.mitchellUcs) + " kPa";

      document.getElementById("out-m3-arch-pill").textContent = zh
        ? ("拱效应折减分母：1 + H/L = " + formatFixed(c.mitchellDenom, 2))
        : ("Arching divisor: 1 + H/L = " + formatFixed(c.mitchellDenom, 2));

      document.getElementById("out-m3-ucs").textContent = formatInt(c.mitchellUcs) + " kPa";
      document.getElementById("out-m3-ucs-mpa").textContent =
        formatFixed(c.mitchellUcs / 1000, 2) + (zh ? " MPa · FS = 1 临界平衡" : " MPa · limit equilibrium");

      document.getElementById("out-m3-ucs-fs").textContent = formatInt(c.mitchellFactored) + " kPa";
      document.getElementById("out-m3-ucs-fs-sub").textContent = zh
        ? ("FS = " + formatFixed(state.m3Fs, 1) + "（" + formatFixed(c.mitchellFactored / 1000, 2) + " MPa · 仅按用户输入，非推荐值）")
        : ("at FS = " + formatFixed(state.m3Fs, 1) + " (" + formatFixed(c.mitchellFactored / 1000, 2) + " MPa · user input only)");

      // Historical 3-method comparison bars
      var maxBarRef = Math.max(c.gammaH, c.halfGammaH, c.mitchellUcs, 1);
      document.getElementById("out-m3-gh").textContent = formatInt(c.gammaH) + " kPa";
      document.getElementById("out-m3-halfgh").textContent = formatInt(c.halfGammaH) + " kPa";
      document.getElementById("out-m3-mitchell-bar-val").textContent = formatInt(c.mitchellUcs) + " kPa";

      document.getElementById("bar-m3-gh").style.width = ((c.gammaH / maxBarRef) * 100).toFixed(1) + "%";
      document.getElementById("bar-m3-halfgh").style.width = ((c.halfGammaH / maxBarRef) * 100).toFixed(1) + "%";
      document.getElementById("bar-m3-mitchell").style.width = ((c.mitchellUcs / maxBarRef) * 100).toFixed(1) + "%";

      var pctOfGh = c.gammaH > 0 ? (c.mitchellUcs / c.gammaH) * 100 : 0;
      document.getElementById("out-m3-mitchell-note").textContent = c.mitchellUcs < c.halfGammaH
        ? (zh
          ? ("仅为自重法 γH 的 " + formatFixed(pctOfGh, 0) + "%，也低于垂直面法 ½γH（侧壁拱效应分担了自重）。")
          : (formatFixed(pctOfGh, 0) + "% of γH and lower than ½γH — side-wall arching transfers load to adjacent rock walls."))
        : (zh
          ? ("占自重法 γH 的 " + formatFixed(pctOfGh, 0) + "%（暴露跨度 L ≥ H 时侧壁拱效应显著减弱）。")
          : (formatFixed(pctOfGh, 0) + "% of γH (when L ≥ H, side-wall arching loses its advantage over a 2D cut)."));

      document.getElementById("out-m3-face-dim").textContent =
        "L = " + formatSmart(state.m3Len, 1) + " m × H = " + formatSmart(state.m3Hgt, 1) + " m";

      renderExposureSvg(svgExposure, state, c);

      /* ---------- MODULE 4 DOM ---------- */
      document.getElementById("out-m4-formula-live").textContent =
        formatSmart(state.m4Gamma, 1) + " × " + formatSmart(state.m4Depth, 1) +
        " = " + formatInt(c.pressure) + " kPa (" + formatFixed(c.pressureMpa, 2) + " MPa)";

      document.getElementById("out-m4-grad-pill").textContent = formatFixed(state.m4Gamma, 1) + " kPa / m";
      document.getElementById("out-m4-p").textContent = formatInt(c.pressure) + " kPa";
      document.getElementById("out-m4-p-sub").textContent = zh
        ? ("深度 h = " + formatSmart(state.m4Depth, 1) + " m · γ = " + formatSmart(state.m4Gamma, 1) + " kN/m³")
        : ("at h = " + formatSmart(state.m4Depth, 1) + " m · γ = " + formatSmart(state.m4Gamma, 1) + " kN/m³");

      document.getElementById("out-m4-mpa").textContent = formatFixed(c.pressureMpa, 2) + " MPa";
      document.getElementById("out-m4-p10").textContent = formatInt(c.pressureAt10m) + " kPa";
      document.getElementById("out-m4-drag-readout").textContent =
        "h = " + formatSmart(state.m4Depth, 1) + " m → " + formatInt(c.pressure) + " kPa";

      // Sync SVG slider ARIA attributes
      svgPressure.setAttribute("aria-valuemax", String(PRESSURE_LAYOUT.maxScaleDepth));
      svgPressure.setAttribute("aria-valuenow", formatSmart(state.m4Depth, 1));
      svgPressure.setAttribute(
        "aria-valuetext",
        zh
          ? ("鲜充填深度 " + formatSmart(state.m4Depth, 1) + " 米，全液态压力上限 " + formatInt(c.pressure) + " 千帕")
          : (formatSmart(state.m4Depth, 1) + " metres depth, " + formatInt(c.pressure) + " kilopascals")
      );

      updateDepthPresetChips();
      renderPressureSvg(svgPressure, state, c);
    }

    /* ======================================================================
       6. Bidirectional Control Binding & Interactive Dragging
       ====================================================================== */
    function onValueChanged(key, val) {
      state[key] = val;

      // Keep Module 2 volume synced with Module 1 L*W*H unless user customized M2 volume
      if ((key === "m1Len" || key === "m1Wid" || key === "m1Hgt") && !state.m2VolCustom) {
        state.m2Vol = state.m1Len * state.m1Wid * state.m1Hgt;
        state.errors.m2Vol = null;
        syncControlDisplay("m2Vol", state.m2Vol);
      } else if (key === "m2Vol") {
        var m1Vol = state.m1Len * state.m1Wid * state.m1Hgt;
        state.m2VolCustom = Math.abs(state.m2Vol - m1Vol) > 1e-6;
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

    // Module 1 sequence toggle
    btnStageBefore.addEventListener("click", function () { setSeqStage("before"); });
    btnStageAfter.addEventListener("click", function () { setSeqStage("after"); });

    // Module 2 role toggle & M1 volume resync
    btnRolePrimary.addEventListener("click", function () { setStopeRole("primary"); });
    btnRoleSecondary.addEventListener("click", function () { setStopeRole("secondary"); });
    btnM2SyncVol.addEventListener("click", function () {
      state.m2VolCustom = false;
      state.m2Vol = state.m1Len * state.m1Wid * state.m1Hgt;
      state.errors.m2Vol = null;
      syncControlDisplay("m2Vol", state.m2Vol);
      renderAll();
    });

    // Module 3 one-click match to Module 1 (W x H)
    btnM3MatchM1.addEventListener("click", function () {
      state.m3Len = state.m1Wid;
      state.m3Hgt = state.m1Hgt;
      state.errors.m3Len = null;
      state.errors.m3Hgt = null;
      syncControlDisplay("m3Len", state.m3Len);
      syncControlDisplay("m3Hgt", state.m3Hgt);
      renderAll();
    });

    // Module 4 quick depth presets (10 m, 20 m, 30 m)
    for (var d = 0; d < depthPresetBtns.length; d++) {
      depthPresetBtns[d].addEventListener("click", function (ev) {
        var targetDepth = Number(ev.currentTarget.getAttribute("data-depth-preset"));
        if (!isFinite(targetDepth)) return;
        state.m4Depth = targetDepth;
        state.errors.m4Depth = null;
        syncControlDisplay("m4Depth", state.m4Depth);
        renderAll();
      });
    }

    // Module 4 SVG Pointer Drag + Keyboard Arrow Controls for Fresh Fill Depth h
    var isDraggingPressure = false;

    function updateDepthFromClientY(clientY) {
      var rect = svgPressure.getBoundingClientRect();
      if (!rect || rect.height <= 0) return;
      var svgY = ((clientY - rect.top) / rect.height) * PRESSURE_LAYOUT.H;
      var colH = PRESSURE_LAYOUT.yBot - PRESSURE_LAYOUT.yTop;
      var rawRatio = (PRESSURE_LAYOUT.yBot - svgY) / colH;
      var clampedRatio = Math.max(0, Math.min(1, rawRatio));
      var depth = Math.round(clampedRatio * PRESSURE_LAYOUT.maxScaleDepth * 2) / 2;
      depth = Math.max(LIMITS.m4Depth.min, Math.min(LIMITS.m4Depth.max, depth));
      state.m4Depth = depth;
      state.errors.m4Depth = null;
      syncControlDisplay("m4Depth", depth);
      renderAll();
    }

    svgPressure.addEventListener("pointerdown", function (ev) {
      if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === "mouse") return;
      isDraggingPressure = true;
      svgPressure.classList.add("is-dragging");
      if (svgPressure.setPointerCapture) {
        try { svgPressure.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      }
      updateDepthFromClientY(ev.clientY);
    });

    svgPressure.addEventListener("pointermove", function (ev) {
      if (!isDraggingPressure) return;
      updateDepthFromClientY(ev.clientY);
    });

    function endPressureDrag(ev) {
      if (!isDraggingPressure) return;
      isDraggingPressure = false;
      svgPressure.classList.remove("is-dragging");
      if (svgPressure.releasePointerCapture && ev && ev.pointerId !== undefined) {
        try { svgPressure.releasePointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      }
    }

    svgPressure.addEventListener("pointerup", endPressureDrag);
    svgPressure.addEventListener("pointercancel", endPressureDrag);

    svgPressure.addEventListener("keydown", function (ev) {
      var step = ev.shiftKey ? 0.5 : 2;
      var next = null;
      if (ev.key === "ArrowUp" || ev.key === "ArrowRight") {
        next = Math.min(LIMITS.m4Depth.sliderMax, state.m4Depth + step);
      } else if (ev.key === "ArrowDown" || ev.key === "ArrowLeft") {
        next = Math.max(LIMITS.m4Depth.sliderMin, state.m4Depth - step);
      } else if (ev.key === "Home") {
        next = 0;
      } else if (ev.key === "End") {
        next = LIMITS.m4Depth.sliderMax;
      }
      if (next !== null) {
        ev.preventDefault();
        state.m4Depth = Math.round(next * 2) / 2;
        state.errors.m4Depth = null;
        syncControlDisplay("m4Depth", state.m4Depth);
        renderAll();
      }
    });

    // Global Reset to Episode 8 Defaults
    btnResetAll.addEventListener("click", function () {
      Object.keys(DEFAULTS).forEach(function (k) {
        state[k] = DEFAULTS[k];
      });
      state.errors = {};
      Object.keys(controls).forEach(function (k) {
        syncControlDisplay(k, state[k]);
      });
      setSeqStage(DEFAULTS.m1Stage);
      setStopeRole(DEFAULTS.m2Role);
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
    setSeqStage(DEFAULTS.m1Stage);
    setStopeRole(DEFAULTS.m2Role);
    setTimeout(renderAll, 0);
  }

  document.addEventListener("DOMContentLoaded", initCalculator);
})();
