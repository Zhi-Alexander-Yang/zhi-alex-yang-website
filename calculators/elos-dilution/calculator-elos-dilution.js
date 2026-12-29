/**
 * ELOS & Dilution Interactive Calculator (Mining Terms Episode 3)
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
      "meta.title.calcElos": "ELOS & Dilution Calculator — Equivalent Linear Overbreak Slough | Zhi (Alex) Yang",
      "meta.desc.calcElos": "Interactive educational calculator for Equivalent Linear Overbreak Slough (ELOS), planned vs. unplanned dilution denominators, grade dilution and metal conservation, and orebody width sensitivity — companion to Mining Terms Episode 3.",

      "elos.intro.kicker": "Interactive Calculator · Mining Terms Episode 3",
      "elos.intro.title": "ELOS & Dilution Calculator",
      "elos.intro.lead": "Explore Equivalent Linear Overbreak Slough (ELOS), compare dilution denominator conventions side by side, trace grade dilution under metal conservation, and see why identical wall overbreak hits narrow stopes far harder than wide ones.",
      "elos.disclaimer.primary": "Schematic educational tool only — not for design.",
      "elos.disclaimer.safety": "ELOS is a wall-performance metric, not a safety clearance. Non-entry zones, barricades, and site procedures always take precedence.",

      "elos.nav.aria": "Calculator modules",
      "elos.nav.m1": "ELOS",
      "elos.nav.m2": "Dilution",
      "elos.nav.m3": "Grade Impact",
      "elos.nav.m4": "Width Sensitivity",
      "elos.nav.reset": "Reset Ep 3 Defaults",

      // Module 1
      "elos.m1.kicker": "Module 01 · Wall Overbreak Thickness",
      "elos.m1.title": "ELOS — Equivalent Linear Overbreak Slough",
      "elos.m1.modeAria": "ELOS calculation mode",
      "elos.m1.modeForward": "Forward: V & A → ELOS",
      "elos.m1.modeReverse": "Reverse: ELOS & A → V",
      "elos.m1.takeaway": "ELOS (Equivalent Linear Overbreak Slough) spreads the overbreak volume evenly across the entire exposed wall as an equivalent average thickness — calculated one wall at a time (hangingwall, footwall, and back separately).",
      "elos.m1.inputsHeader": "Wall A Parameters",
      "elos.m1.volLabel": "Overbreak Volume (V)",
      "elos.m1.volSliderAria": "Overbreak volume slider in cubic metres",
      "elos.m1.elosInputLabel": "ELOS Thickness",
      "elos.m1.elosSliderAria": "ELOS slider in metres",
      "elos.m1.strikeLabel": "Strike Length (L)",
      "elos.m1.strikeSliderAria": "Strike length slider in metres",
      "elos.m1.heightLabel": "Height Up Dip (H)",
      "elos.m1.heightSliderAria": "Height up dip slider in metres",
      "elos.m1.areaLabel": "Wall Area (A)",
      "elos.m1.areaSliderAria": "Wall area slider in square metres",
      "elos.m1.syncArea": "Sync L × H",
      "elos.m1.singleWallNote": "One number per wall: evaluate hangingwall, footwall, and back separately rather than summing faces together.",
      "elos.m1.resultHeaderFwd": "Wall A Result — ELOS",
      "elos.m1.resultHeaderRev": "Wall A Result — Overbreak Volume",
      "elos.m1.wallABadge": "WALL A",
      "elos.m1.primaryLabelFwd": "Wall A ELOS",
      "elos.m1.primarySubFwd": "Overbreak Volume ÷ Wall Area",
      "elos.m1.primaryLabelRev": "Overbreak Volume (V)",
      "elos.m1.primarySubRev": "ELOS × Wall Area",
      "elos.m1.diagTitle": "Long-Section (Face-On) · Wall A vs. Wall B",
      "elos.m1.diagScale": "True Scale",
      "elos.m1.svgAria": "True-scale face-on long-section comparing Wall A and Wall B",
      "elos.m1.wallBDim": "Wall B · 20 m × 15 m (300 m²)",
      "elos.m1.trapHeader": "Localised-Failure Trap Check",
      "elos.m1.localLabel": "Localised Failure Area",
      "elos.m1.localSliderAria": "Localised failure area slider in square metres",
      "elos.m1.localOutLabel": "Local Avg Depth (if all V comes from patch)",
      "elos.m1.trapWarn": "ELOS is an average across the full wall. A low ELOS does not prove there is no deep localised failure — and is never a safety clearance to approach a stope brow.",

      // Module 2
      "elos.m2.kicker": "Module 02 · Planned vs. Unplanned & Denominator Choice",
      "elos.m2.title": "Dilution & The Denominator Trap",
      "elos.m2.poorStopeBadge": "Default Example: Poor-Performing Stope (Not Typical)",
      "elos.m2.takeaway": "A dilution percentage without its denominator is meaningless. Many Australian mines report waste ÷ ore — always verify the convention before comparing. Planned dilution is not free: planned and unplanned waste lower grade in the exact same way.",
      "elos.m2.inputsHeader": "Stope Tonnage Breakdown",
      "elos.m2.inputsNote": "Linked to Module 3",
      "elos.m2.oreLabel": "Ore Tonnes",
      "elos.m2.oreSliderAria": "Ore tonnes slider",
      "elos.m2.plannedLabel": "Planned Dilution Waste",
      "elos.m2.plannedHint": "Inside designed stope shape",
      "elos.m2.plannedSliderAria": "Planned dilution waste slider in tonnes",
      "elos.m2.unplannedLabel": "Unplanned Dilution Waste",
      "elos.m2.unplannedHint": "Outside design (e.g., hangingwall slough)",
      "elos.m2.unplannedSliderAria": "Unplanned dilution waste slider in tonnes",
      "elos.m2.poorStopeNote": "Illustrative note: the default 8,000 t + 1,000 t + 1,500 t example depicts a poor-performing stope, not a typical site benchmark.",
      "elos.m2.dualHeader": "Both Dilution Conventions (Side-by-Side)",
      "elos.m2.denom1Tag": "Waste ÷ Ore",
      "elos.m2.denom2Tag": "Waste ÷ Total Mined",
      "elos.m2.totWasteLabel": "Total Waste",
      "elos.m2.totMinedLabel": "Total Mined",
      "elos.m2.planShareLabel": "Planned Share of Waste",
      "elos.m2.unplanShareLabel": "Unplanned Share of Waste",
      "elos.m2.diagTitle": "Cross-Section Looking Along Strike",
      "elos.m2.diagNotToScale": "Schematic · Not to scale",
      "elos.m2.svgAria": "Schematic cross-section looking along strike showing left-dipping orebody, upper-left hangingwall, lower-right footwall, gold dashed designed stope shape, planned dilution inside design, red unplanned overbreak outside hangingwall, and cyan underbreak on footwall",
      "elos.m2.cmsTitle": "Where Volumes Come From — CMS Laser Scan & The Net-Volume Trap",
      "elos.m2.cmsBody": "Stope overbreak and underbreak volumes come from overlaying a CMS (Cavity Monitoring System) laser scan onto the designed stope wireframe: scan extending outside the design is overbreak; scan falling short of the design is underbreak.",
      "elos.m2.cmsWarn": "Net volume (scan − design) cancels overbreak against underbreak and masks true overbreak — never use net volume to calculate ELOS.",

      // Module 3
      "elos.m3.kicker": "Module 03 · Head Grade & Metal Conservation",
      "elos.m3.title": "Grade Impact of Dilution",
      "elos.m3.takeaway": "The contained gold has not changed — dilution simply forces the mine to bog, haul, and mill extra waste rock to recover the exact same metal.",
      "elos.m3.inputsHeader": "Grade Inputs",
      "elos.m3.oreGradeLabel": "Undiluted Ore Grade",
      "elos.m3.oreGradeSliderAria": "Ore grade slider in grams per tonne",
      "elos.m3.wasteGradeLabel": "Waste Dilution Grade",
      "elos.m3.wasteGradeSliderAria": "Waste grade slider in grams per tonne",
      "elos.m3.formulaSym": "Diluted Grade = (Ore t × Ore Grade + Waste t × Waste Grade) ÷ (Ore t + Waste t)",
      "elos.m3.stagesHeader": "Three-Stage Grade Progression",
      "elos.m3.s1Step": "01 · In-Situ Ore",
      "elos.m3.s2Step": "02 · + Planned Waste",
      "elos.m3.s3Step": "03 · + All Waste",
      "elos.m3.metalOreLabel": "Contained Metal (Ore)",
      "elos.m3.metalTotLabel": "Total Mined Metal",
      "elos.m3.extraWasteLabel": "Extra Waste Handled",

      // Module 4
      "elos.m4.kicker": "Module 04 · Why Geotech Prefers ELOS Over % Dilution",
      "elos.m4.title": "Same ELOS, Different Orebody Width",
      "elos.m4.takeaway": "ELOS describes wall performance alone, whereas dilution % also depends heavily on orebody width — which is why geotechnical engineers prefer ELOS to evaluate stope wall stability.",
      "elos.m4.inputsHeader": "ELOS & Orebody Widths",
      "elos.m4.elosLabel": "Wall ELOS",
      "elos.m4.elosSliderAria": "Wall ELOS slider in metres",
      "elos.m4.narrowLabel": "Narrow Orebody Width (W₁)",
      "elos.m4.narrowSliderAria": "Narrow orebody width slider in metres",
      "elos.m4.wideLabel": "Wide Orebody Width (W₂)",
      "elos.m4.wideSliderAria": "Wide orebody width slider in metres",
      "elos.m4.formulaSym": "Waste ÷ Ore (%) ≈ (ELOS ÷ Orebody Width) × 100%",
      "elos.m4.resultsHeader": "Dilution Impact Comparison (Waste ÷ Ore)",
      "elos.m4.assumpTitle": "Explicit Assumptions",
      "elos.m4.assump1": "Single-wall overbreak only (e.g., hangingwall)",
      "elos.m4.assump2": "Equal ore and waste rock density",
      "elos.m4.assump3": "Planned ore volume = orebody width × wall area",
      "elos.m4.assumpFoot": "If both walls slough or rock densities differ, actual dilution % will diverge from ELOS ÷ Width.",
      "elos.m4.svgAria": "Proportional comparison of identical ELOS overbreak thickness against narrow and wide orebodies",

      // Bottom & Safety
      "elos.safety.kicker": "Safety & Engineering Scope",
      "elos.safety.title": "Educational Schematic Only — Never a Safety Clearance",
      "elos.safety.p1": "Schematic educational tool only — not for design. All calculations use standard public textbook definitions only and contain no site-specific or proprietary mine parameters.",
      "elos.safety.p2": "ELOS is a post-mining or empirical wall-performance metric, never a safety clearance. Non-entry zones, barricades, ground support standards, and site procedures always take precedence.",

      "elos.ep.badge": "EP 03",
      "elos.ep.series": "MINING TERMS SERIES",
      "elos.ep.title": "Mining Terms Video Series — Episode 3",
      "elos.ep.desc": "Explore the companion Episode 3 walkthrough on the Mining Terms Series page covering ELOS, planned vs. unplanned dilution, CMS scanning, and grade impact.",
      "elos.ep.cta": "Watch Episode 3: ELOS & Dilution",

      "elos.related.kicker": "Related Calculators",
      "elos.related.hrTitle": "HR / ERF Calculator",
      "elos.related.hrDesc": "Episode 1 · Hydraulic Radius & Effective Radius Factor",
      "elos.related.nTitle": "Stability Number (N′) Calculator",
      "elos.related.nDesc": "Episode 2 · Modified Stability Number (Q′ × A × B × C)",

      "elos.refs.kicker": "References",
      "elos.refs.title": "Key Geotechnical & Dilution Literature"
    },

    "zh-Hans": {
      "meta.title.calcElos": "ELOS 等效线性超挖厚度与贫化率互动计算器 | 杨志 Zhi (Alex) Yang",
      "meta.desc.calcElos": "配套 Mining Terms 第 03 集的互动教学计算器：直观演示 ELOS 等效线性超挖厚度、计划贫化与非计划贫化双分母对比、品位稀释与金属量守恒，以及矿体宽度对贫化率的影响。",

      "elos.intro.kicker": "互动计算器 · Mining Terms 第 03 集",
      "elos.intro.title": "ELOS 与贫化率计算器",
      "elos.intro.lead": "直观理解等效线性超挖厚度（ELOS）、并排对比两种贫化率分母口径、追踪贫化对出矿品位与金属量守恒的影响，并观察相同墙面超挖在窄矿体与宽矿体中的巨大差异。",
      "elos.disclaimer.primary": "本工具仅为教学示意，不得用于工程设计。",
      "elos.disclaimer.safety": "ELOS 是墙面表现指标而非安全许可；非进入区、隔离屏障（barricade）与现场安全程序始终优先。",

      "elos.nav.aria": "计算器模块导航",
      "elos.nav.m1": "ELOS 超挖厚度",
      "elos.nav.m2": "贫化与分母",
      "elos.nav.m3": "品位影响",
      "elos.nav.m4": "矿体宽度对比",
      "elos.nav.reset": "恢复第 3 集默认算例",

      // Module 1
      "elos.m1.kicker": "模块 01 · 墙面等效超挖厚度",
      "elos.m1.title": "ELOS — 等效线性超挖厚度",
      "elos.m1.modeAria": "ELOS 正算与反算模式切换",
      "elos.m1.modeForward": "正算：体积与面积 → ELOS",
      "elos.m1.modeReverse": "反算：ELOS 与面积 → 体积",
      "elos.m1.takeaway": "ELOS（Equivalent Linear Overbreak Slough，等效线性超挖厚度）将超挖体积均匀摊回整面暴露墙，折算为等效平均厚度——遵循「一面墙一个数」，上盘（hangingwall）、下盘（footwall）与顶板（back）分开计算。",
      "elos.m1.inputsHeader": "墙 A 参数输入",
      "elos.m1.volLabel": "超挖体积 (V)",
      "elos.m1.volSliderAria": "超挖体积滑杆（单位：立方米）",
      "elos.m1.elosInputLabel": "目标 ELOS 厚度",
      "elos.m1.elosSliderAria": "ELOS 滑杆（单位：米）",
      "elos.m1.strikeLabel": "墙面走向长 (L)",
      "elos.m1.strikeSliderAria": "走向长度滑杆（单位：米）",
      "elos.m1.heightLabel": "沿倾斜高度 (H)",
      "elos.m1.heightSliderAria": "沿倾斜高度滑杆（单位：米）",
      "elos.m1.areaLabel": "墙面面积 (A)",
      "elos.m1.areaSliderAria": "墙面面积滑杆（单位：平方米）",
      "elos.m1.syncArea": "恢复 L × H",
      "elos.m1.singleWallNote": "一面墙一个数：上盘、下盘、顶板各自独立计算 ELOS，不合并混算。",
      "elos.m1.resultHeaderFwd": "墙 A 计算结果 — ELOS",
      "elos.m1.resultHeaderRev": "墙 A 反算结果 — 超挖体积",
      "elos.m1.wallABadge": "墙 A",
      "elos.m1.primaryLabelFwd": "墙 A ELOS",
      "elos.m1.primarySubFwd": "超挖体积 ÷ 墙面面积",
      "elos.m1.primaryLabelRev": "对应超挖体积 (V)",
      "elos.m1.primarySubRev": "ELOS × 墙面面积",
      "elos.m1.diagTitle": "长剖面正视图（FACE-ON）· 墙 A 与墙 B 对比",
      "elos.m1.diagScale": "真实比例",
      "elos.m1.svgAria": "按真实比例绘制的墙 A 与墙 B 长剖面正视对比图",
      "elos.m1.wallBDim": "对比墙 B · 20 m × 15 m（300 m²）",
      "elos.m1.trapHeader": "局部破坏深度陷阱检查",
      "elos.m1.localLabel": "局部破坏面积",
      "elos.m1.localSliderAria": "局部破坏面积滑杆（单位：平方米）",
      "elos.m1.localOutLabel": "若全部超挖集中于该局部，平均深度为",
      "elos.m1.trapWarn": "ELOS 只是整面墙的平均值：低 ELOS 不证明没有深部局部破坏，更绝不是靠近采场眉线（brow）的安全许可。",

      // Module 2
      "elos.m2.kicker": "模块 02 · 计划贫化、非计划贫化与分母口径",
      "elos.m2.title": "贫化率与分母陷阱",
      "elos.m2.poorStopeBadge": "默认算例：表现较差的采场（非典型值）",
      "elos.m2.takeaway": "贫化率不说明分母就没有意义；许多澳洲矿山采用「废石 ÷ 矿石」口径，对比不同矿山或采场数据前务必先确认口径。计划贫化也不等于免费，计划贫化与非计划贫化拉低品位的方式完全相同。",
      "elos.m2.inputsHeader": "采场矿岩吨位构成",
      "elos.m2.inputsNote": "实时联动模块 3",
      "elos.m2.oreLabel": "矿石吨位",
      "elos.m2.oreSliderAria": "矿石吨位滑杆（单位：吨）",
      "elos.m2.plannedLabel": "计划贫化废石（Planned）",
      "elos.m2.plannedHint": "位于设计采场形状以内",
      "elos.m2.plannedSliderAria": "计划贫化废石滑杆（单位：吨）",
      "elos.m2.unplannedLabel": "非计划贫化废石（Unplanned）",
      "elos.m2.unplannedHint": "位于设计形状以外（如上盘片帮超挖）",
      "elos.m2.unplannedSliderAria": "非计划贫化废石滑杆（单位：吨）",
      "elos.m2.poorStopeNote": "算例说明：默认 8,000 t 矿 + 1,000 t 计划贫化 + 1,500 t 非计划贫化代表表现较差的采场（poor-performing stope），仅用于教学演示，不是典型矿山值。",
      "elos.m2.dualHeader": "双分母口径并排显示（缺一不可）",
      "elos.m2.denom1Tag": "废石 ÷ 矿石（Waste ÷ Ore）",
      "elos.m2.denom2Tag": "废石 ÷ 总采出（Waste ÷ Total）",
      "elos.m2.totWasteLabel": "总废石量",
      "elos.m2.totMinedLabel": "总采出量",
      "elos.m2.planShareLabel": "计划贫化占总废石比",
      "elos.m2.unplanShareLabel": "非计划贫化占总废石比",
      "elos.m2.diagTitle": "沿走向横剖面示意图（Cross-Section）",
      "elos.m2.diagNotToScale": "示意 · 非按比例",
      "elos.m2.svgAria": "沿走向横剖面示意图：矿体向左倾，上盘位于左上，下盘位于右下，金色虚线为设计采场轮廓，浅色为设计内计划贫化，红色为上盘设计外非计划超挖，青色为下盘设计内欠挖留底",
      "elos.m2.cmsTitle": "体积数据来源 — CMS 激光扫描与净值陷阱",
      "elos.m2.cmsBody": "超挖与欠挖体积来自将 CMS（Cavity Monitoring System，采空区激光扫描系统）实测空区与设计三维形状叠加：扫描超出设计边界的部分为超挖（overbreak），未达到设计边界的部分为欠挖（underbreak）。",
      "elos.m2.cmsWarn": "净体积差（scan − design）会将超挖与欠挖相互抵消、掩盖真实超挖——绝不要用净值计算 ELOS。",

      // Module 3
      "elos.m3.kicker": "模块 03 · 贫化品位与金属量守恒",
      "elos.m3.title": "贫化对品位的影响",
      "elos.m3.takeaway": "矿石里的黄金并没有变少，贫化只是迫使矿山为了拿到同样的金属量，多出矿、多运输、多磨矿大量废石。",
      "elos.m3.inputsHeader": "品位参数输入",
      "elos.m3.oreGradeLabel": "原矿品位",
      "elos.m3.oreGradeSliderAria": "原矿品位滑杆（单位：克每吨）",
      "elos.m3.wasteGradeLabel": "废石品位（可调）",
      "elos.m3.wasteGradeSliderAria": "废石品位滑杆（单位：克每吨）",
      "elos.m3.formulaSym": "贫化后品位 = (矿石吨位 × 原矿品位 + 废石吨位 × 废石品位) ÷ (矿石吨位 + 废石吨位)",
      "elos.m3.stagesHeader": "三段品位变化过程",
      "elos.m3.s1Step": "01 · 原矿（未贫化）",
      "elos.m3.s2Step": "02 · 加计划贫化后",
      "elos.m3.s3Step": "03 · 加全部废石后",
      "elos.m3.metalOreLabel": "原矿含金属量",
      "elos.m3.metalTotLabel": "总采出金属量",
      "elos.m3.extraWasteLabel": "额外搬运废石量",

      // Module 4
      "elos.m4.kicker": "模块 04 · 为何岩土工程师偏好 ELOS",
      "elos.m4.title": "同 ELOS、不同矿体宽度",
      "elos.m4.takeaway": "ELOS 只描述墙面自身的稳定表现，而贫化率同时混入了矿体宽度的影响——因此岩土工程师偏好用 ELOS 来横向评价不同采场的墙面表现。",
      "elos.m4.inputsHeader": "墙面 ELOS 与矿体宽度",
      "elos.m4.elosLabel": "墙面 ELOS",
      "elos.m4.elosSliderAria": "墙面 ELOS 滑杆（单位：米）",
      "elos.m4.narrowLabel": "窄矿体宽度 (W₁)",
      "elos.m4.narrowSliderAria": "窄矿体宽度滑杆（单位：米）",
      "elos.m4.wideLabel": "宽矿体宽度 (W₂)",
      "elos.m4.wideSliderAria": "宽矿体宽度滑杆（单位：米）",
      "elos.m4.formulaSym": "废石 ÷ 矿石 (%) ≈ (ELOS ÷ 矿体宽度) × 100%",
      "elos.m4.resultsHeader": "不同宽度下的贫化率对比（废石 ÷ 矿石）",
      "elos.m4.assumpTitle": "近似计算前提假设",
      "elos.m4.assump1": "仅单面墙发生超挖（例如仅上盘超挖）",
      "elos.m4.assump2": "矿石与废石密度相同",
      "elos.m4.assump3": "矿石体积 = 矿体宽度 × 墙面面积",
      "elos.m4.assumpFoot": "若上下盘同时超挖或矿岩密度存在差异，实际贫化率将偏离 ELOS ÷ 宽度。",
      "elos.m4.svgAria": "相同 ELOS 超挖厚度在窄矿体与宽矿体中的等比例对比示意图",

      // Bottom & Safety
      "elos.safety.kicker": "安全提示与适用边界",
      "elos.safety.title": "仅作教学示意 — 绝非现场安全许可",
      "elos.safety.p1": "本工具仅为教学示意，不得用于工程设计。所有算式均采用公开教科书与文献定义，不涉及任何矿山或公司内部参数。",
      "elos.safety.p2": "ELOS 是采场墙面表现指标，不是安全许可；任何时候均应以非进入区、隔离屏障（barricade）、支护规范与现场安全程序为最高准则。",

      "elos.ep.badge": "第 03 集",
      "elos.ep.series": "MINING TERMS 系列",
      "elos.ep.title": "Mining Terms 矿山术语系列 — 第 03 集",
      "elos.ep.desc": "前往站内「矿山术语系列」页面查看配套第 03 集内容，系统梳理 ELOS、计划与非计划贫化、CMS 激光扫描与品位影响。",
      "elos.ep.cta": "观看第 03 集：ELOS 与贫化",

      "elos.related.kicker": "相关互动计算器",
      "elos.related.hrTitle": "HR / ERF 互动计算器",
      "elos.related.hrDesc": "第 01 集 · 水力半径与有效半径系数",
      "elos.related.nTitle": "稳定数 N′ 计算器",
      "elos.related.nDesc": "第 02 集 · 修正稳定数（Q′ × A × B × C）",

      "elos.refs.kicker": "参考文献",
      "elos.refs.title": "经典岩土与贫化文献"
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
     2. Pure Formatting & Validation Helpers
     ======================================================================== */
  var WALL_B_STRIKE = 20;
  var WALL_B_HEIGHT = 15;
  var WALL_B_AREA = WALL_B_STRIKE * WALL_B_HEIGHT; // 300 m²

  var DEFAULTS = {
    m1Mode: "forward",
    m1Vol: 120,
    m1Elos: 0.20,
    m1Strike: 20,
    m1Height: 30,
    m1Area: 600,
    m1AreaDirect: false,
    m1Local: 100,

    m2Ore: 8000,
    m2Planned: 1000,
    m2Unplanned: 1500,

    m3OreGrade: 5.00,
    m3WasteGrade: 0.00,

    m4Elos: 0.50,
    m4Narrow: 3,
    m4Wide: 10
  };

  var LIMITS = {
    m1Vol: { min: 0, max: 100000, allowZero: true, sliderMin: 0, sliderMax: 1000 },
    m1Elos: { min: 0, max: 50, allowZero: true, sliderMin: 0, sliderMax: 3 },
    m1Strike: { min: 0.1, max: 500, allowZero: false, sliderMin: 5, sliderMax: 80 },
    m1Height: { min: 0.1, max: 500, allowZero: false, sliderMin: 5, sliderMax: 80 },
    m1Area: { min: 1, max: 250000, allowZero: false, sliderMin: 25, sliderMax: 4000 },
    m1Local: { min: 0.5, max: 250000, allowZero: false, sliderMin: 10, sliderMax: 600 },

    m2Ore: { min: 1, max: 5000000, allowZero: false, sliderMin: 1000, sliderMax: 30000 },
    m2Planned: { min: 0, max: 5000000, allowZero: true, sliderMin: 0, sliderMax: 10000 },
    m2Unplanned: { min: 0, max: 5000000, allowZero: true, sliderMin: 0, sliderMax: 10000 },

    m3OreGrade: { min: 0, max: 1000, allowZero: true, sliderMin: 0.5, sliderMax: 20 },
    m3WasteGrade: { min: 0, max: 500, allowZero: true, sliderMin: 0, sliderMax: 3 },

    m4Elos: { min: 0, max: 50, allowZero: true, sliderMin: 0.05, sliderMax: 3 },
    m4Narrow: { min: 0.2, max: 200, allowZero: false, sliderMin: 1, sliderMax: 20 },
    m4Wide: { min: 0.2, max: 200, allowZero: false, sliderMin: 1, sliderMax: 30 }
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

  function formatSigned(val, decimals) {
    if (!isFinite(val)) return (0).toFixed(decimals);
    if (Math.abs(val) < Math.pow(10, -(decimals + 1))) {
      return "0." + "0".repeat(decimals);
    }
    return (val > 0 ? "+" : "−") + Math.abs(val).toFixed(decimals);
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
      if (err.code === "empty") return "请输入有效数值（保持上次有效结果）。";
      if (err.code === "nan") return "输入无效：请输入纯数字，不可包含非数字字符。";
      if (err.code === "negative") return "输入不可为负数。";
      if (err.code === "zero") return "该分母参数必须大于 0。";
      if (err.code === "min") return "数值过小，最小允许值：" + formatSmart(err.min, 2) + "。";
      if (err.code === "max") return "数值超出范围，最大允许值：" + formatInt(err.max) + "。";
      return "输入无效。";
    }
    if (err.code === "empty") return "Enter a valid number (holding previous result).";
    if (err.code === "nan") return "Invalid input: enter a numeric value only.";
    if (err.code === "negative") return "Value cannot be negative.";
    if (err.code === "zero") return "This parameter must be greater than 0.";
    if (err.code === "min") return "Value is too small (minimum: " + formatSmart(err.min, 2) + ").";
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
     3. SVG Diagram Renderers
     ======================================================================== */
  function renderLongSectionSvg(svg, state, computed) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 680;
    var H = 340;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    // Background & hairline frame
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top view-direction bar
    svg.appendChild(svgEl("text", {
      x: 18, y: 24, fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 11, "font-weight": 700, "letter-spacing": "0.6"
    }, zh ? "长剖面正视图（FACE-ON）" : "LONG-SECTION (FACE-ON VIEW)"));

    svg.appendChild(svgEl("text", {
      x: W - 18, y: 24, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 11, "font-weight": 600
    }, zh ? "等比例 · ↑ 沿倾斜 · 走向 →" : "TRUE SCALE · ↑ UP DIP · STRIKE →"));

    svg.appendChild(svgEl("line", { x1: 18, y1: 34, x2: W - 18, y2: 34, stroke: "#1F2631", "stroke-width": 1 }));

    // Compute true-scale visual dimensions for Wall A & Wall B (shared pxPerM!)
    var wAm, hAm;
    if (!state.m1AreaDirect) {
      wAm = state.m1Strike;
      hAm = state.m1Height;
    } else {
      var aspect = state.m1Strike / state.m1Height;
      wAm = Math.sqrt(state.m1Area * aspect);
      hAm = Math.sqrt(state.m1Area / aspect);
    }
    var wBm = WALL_B_STRIKE;
    var hBm = WALL_B_HEIGHT;

    var baseY = 264;
    var topLimit = 72;
    var availH = baseY - topLimit; // 192 px
    var leftMargin = 82;
    var rightMargin = 28;
    var gapPx = 94;
    var availW = W - leftMargin - rightMargin - gapPx; // 476 px

    var scale = Math.min(availW / (wAm + wBm), availH / Math.max(hAm, hBm));
    var wApx = Math.max(4, wAm * scale);
    var hApx = Math.max(4, hAm * scale);
    var wBpx = Math.max(4, wBm * scale);
    var hBpx = Math.max(4, hBm * scale);

    var totalGroupW = wApx + gapPx + wBpx;
    var xA = leftMargin + Math.max(0, (W - leftMargin - rightMargin - totalGroupW) / 2);
    var yA = baseY - hApx;
    var xB = xA + wApx + gapPx;
    var yB = baseY - hBpx;

    // Datum baseline
    svg.appendChild(svgEl("line", {
      x1: xA - 28, y1: baseY, x2: xB + wBpx + 20, y2: baseY,
      stroke: "#2C3442", "stroke-width": 1, "stroke-dasharray": "4 4"
    }));

    // Helper for double-headed dimension line
    function drawHDim(x1, x2, y, label) {
      var g = svgEl("g");
      g.appendChild(svgEl("line", { x1: x1, y1: baseY + 4, x2: x1, y2: y + 5, stroke: "#697589", "stroke-width": 1 }));
      g.appendChild(svgEl("line", { x1: x2, y1: baseY + 4, x2: x2, y2: y + 5, stroke: "#697589", "stroke-width": 1 }));
      g.appendChild(svgEl("line", { x1: x1 + 2, y1: y, x2: x2 - 2, y2: y, stroke: "#949EAD", "stroke-width": 1.2 }));
      g.appendChild(svgEl("polygon", { points: x1 + "," + y + " " + (x1 + 6) + "," + (y - 3) + " " + (x1 + 6) + "," + (y + 3), fill: "#949EAD" }));
      g.appendChild(svgEl("polygon", { points: x2 + "," + y + " " + (x2 - 6) + "," + (y - 3) + " " + (x2 - 6) + "," + (y + 3), fill: "#949EAD" }));
      g.appendChild(svgEl("text", {
        x: (x1 + x2) / 2, y: y + 15, "text-anchor": "middle", fill: "#D5DCE6",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 600
      }, label));
      svg.appendChild(g);
    }

    function drawVDim(xLine, y1, y2, wallLeft, label) {
      var g = svgEl("g");
      g.appendChild(svgEl("line", { x1: wallLeft - 4, y1: y1, x2: xLine - 5, y2: y1, stroke: "#697589", "stroke-width": 1 }));
      g.appendChild(svgEl("line", { x1: wallLeft - 4, y1: y2, x2: xLine - 5, y2: y2, stroke: "#697589", "stroke-width": 1 }));
      g.appendChild(svgEl("line", { x1: xLine, y1: y1 + 2, x2: xLine, y2: y2 - 2, stroke: "#949EAD", "stroke-width": 1.2 }));
      g.appendChild(svgEl("polygon", { points: xLine + "," + y1 + " " + (xLine - 3) + "," + (y1 + 6) + " " + (xLine + 3) + "," + (y1 + 6), fill: "#949EAD" }));
      g.appendChild(svgEl("polygon", { points: xLine + "," + y2 + " " + (xLine - 3) + "," + (y2 - 6) + " " + (xLine + 3) + "," + (y2 - 6), fill: "#949EAD" }));
      g.appendChild(svgEl("text", {
        x: xLine - 7, y: (y1 + y2) / 2 + 4, "text-anchor": "end", fill: "#D5DCE6",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 600
      }, label));
      svg.appendChild(g);
    }

    // Wall A Rectangle
    svg.appendChild(svgEl("rect", {
      x: xA, y: yA, width: wApx, height: hApx,
      fill: "rgba(232, 163, 23, 0.14)", stroke: "#E8A317", "stroke-width": 2
    }));

    // Localised failure patch shaded inside Wall A (proportional true-scale area)
    var patchAreaM2 = Math.min(state.m1Local, state.m1Area);
    var patchRatio = state.m1Area > 0 ? patchAreaM2 / state.m1Area : 0;
    var pWm = Math.sqrt(patchAreaM2);
    var pHm = pWm;
    if (pWm > wAm) {
      pWm = wAm;
      pHm = Math.min(hAm, patchAreaM2 / pWm);
    } else if (pHm > hAm) {
      pHm = hAm;
      pWm = Math.min(wAm, patchAreaM2 / pHm);
    }
    var pWpx = Math.max(3, pWm * scale);
    var pHpx = Math.max(3, pHm * scale);
    var pX = xA + (wApx - pWpx) / 2;
    var pY = baseY - pHpx - Math.min(8, Math.max(0, (hApx - pHpx) * 0.25));

    svg.appendChild(svgEl("rect", {
      x: pX, y: pY, width: pWpx, height: pHpx,
      fill: "rgba(224, 90, 90, 0.30)", stroke: "#F87171", "stroke-width": 1.5,
      "stroke-dasharray": "4 3"
    }));
    if (pWpx >= 46 && pHpx >= 28) {
      svg.appendChild(svgEl("text", {
        x: pX + pWpx / 2, y: pY + pHpx / 2 - 2, "text-anchor": "middle", fill: "#FEE2E2",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10, "font-weight": 700
      }, formatSmart(state.m1Local, 1) + " m²"));
      svg.appendChild(svgEl("text", {
        x: pX + pWpx / 2, y: pY + pHpx / 2 + 11, "text-anchor": "middle", fill: "#FCA5A5",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 9.5, "font-weight": 600
      }, formatFixed(computed.localDepth, 2) + " m"));
    }

    // Wall A Header (safely positioned above top edge)
    var labelAY = Math.max(50, yA - 12);
    svg.appendChild(svgEl("text", {
      x: xA + wApx / 2, y: labelAY - 11, "text-anchor": "middle", fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11.5, "font-weight": 700
    }, (zh ? "墙 A · " : "WALL A · ") + formatSmart(state.m1Area, 1) + " m²"));

    svg.appendChild(svgEl("text", {
      x: xA + wApx / 2, y: labelAY + 3, "text-anchor": "middle", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11.5, "font-weight": 700
    }, "ELOS = " + formatFixed(computed.elosA, 2) + " m"));

    // Wall A Dimension Lines
    var labelAW = state.m1AreaDirect ? ("~" + formatSmart(wAm, 1) + " m") : (formatSmart(state.m1Strike, 1) + " m");
    var labelAH = state.m1AreaDirect ? ("~" + formatSmart(hAm, 1) + " m") : (formatSmart(state.m1Height, 1) + " m");
    drawHDim(xA, xA + wApx, baseY + 18, labelAW);
    drawVDim(xA - 14, yA, baseY, xA, labelAH);

    // Wall B Rectangle (Reference 20 m × 15 m = 300 m²)
    svg.appendChild(svgEl("rect", {
      x: xB, y: yB, width: wBpx, height: hBpx,
      fill: "rgba(148, 163, 184, 0.14)", stroke: "#94A3B8", "stroke-width": 2
    }));

    // Wall B Header (above Wall B)
    var labelBY = Math.max(50, yB - 12);
    svg.appendChild(svgEl("text", {
      x: xB + wBpx / 2, y: labelBY - 11, "text-anchor": "middle", fill: "#D5DCE6",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11.5, "font-weight": 700
    }, (zh ? "墙 B · 300 m²" : "WALL B · 300 m²")));

    svg.appendChild(svgEl("text", {
      x: xB + wBpx / 2, y: labelBY + 3, "text-anchor": "middle", fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11.5, "font-weight": 700
    }, "ELOS = " + formatFixed(computed.elosB, 2) + " m"));

    // Wall B Dimension Lines
    drawHDim(xB, xB + wBpx, baseY + 18, "20 m");
    drawVDim(xB - 14, yB, baseY, xB, "15 m");

    // Bottom Scale Bar & Patch Legend
    svg.appendChild(svgEl("line", { x1: 18, y1: 306, x2: W - 18, y2: 306, stroke: "#1F2631", "stroke-width": 1 }));

    // Pick nice round scale bar length in metres
    var candidates = [2, 5, 10, 20, 50, 100];
    var barM = 10;
    for (var ci = 0; ci < candidates.length; ci++) {
      var pxLen = candidates[ci] * scale;
      if (pxLen >= 42 && pxLen <= 115) {
        barM = candidates[ci];
        break;
      }
      if (pxLen < 42) barM = candidates[ci];
    }
    var barPx = Math.max(24, Math.min(130, barM * scale));
    var sbX = 20;
    var sbY = 325;
    svg.appendChild(svgEl("line", { x1: sbX, y1: sbY, x2: sbX + barPx, y2: sbY, stroke: "#E8A317", "stroke-width": 2 }));
    svg.appendChild(svgEl("line", { x1: sbX, y1: sbY - 4, x2: sbX, y2: sbY + 4, stroke: "#E8A317", "stroke-width": 1.6 }));
    svg.appendChild(svgEl("line", { x1: sbX + barPx, y1: sbY - 4, x2: sbX + barPx, y2: sbY + 4, stroke: "#E8A317", "stroke-width": 1.6 }));
    svg.appendChild(svgEl("text", {
      x: sbX + barPx + 8, y: sbY + 4, fill: "#B4BCC9",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5
    }, (zh ? "比例尺 " : "Scale ") + barM + " m"));

    // Right legend for red dashed local patch
    var legText = zh
      ? ("局部破坏区 " + formatSmart(state.m1Local, 1) + " m²（占墙 A " + formatFixed(Math.min(100, patchRatio * 100), 1) + "%）→ 局部深 " + formatFixed(computed.localDepth, 2) + " m")
      : ("Local patch " + formatSmart(state.m1Local, 1) + " m² (" + formatFixed(Math.min(100, patchRatio * 100), 1) + "% of Wall A) → " + formatFixed(computed.localDepth, 2) + " m depth");
    svg.appendChild(svgEl("text", {
      x: W - 20, y: sbY + 4, "text-anchor": "end", fill: "#FCA5A5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 600
    }, legText));
  }

  function renderCrossSectionSvg(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 680;
    var H = 430;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var defs = svgEl("defs");

    // Subtle diagonal hatch for planned dilution inside design
    var patPlanned = svgEl("pattern", {
      id: "pat-planned", width: 8, height: 8,
      patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)"
    });
    patPlanned.appendChild(svgEl("rect", { width: 8, height: 8, fill: "rgba(203, 213, 225, 0.24)" }));
    patPlanned.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "rgba(226, 232, 240, 0.28)", "stroke-width": 1.5 }));
    defs.appendChild(patPlanned);

    // Subtle cross-hatch for red overbreak
    var patOver = svgEl("pattern", {
      id: "pat-overbreak", width: 8, height: 8,
      patternUnits: "userSpaceOnUse", patternTransform: "rotate(-35)"
    });
    patOver.appendChild(svgEl("rect", { width: 8, height: 8, fill: "rgba(224, 90, 90, 0.28)" }));
    patOver.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "rgba(248, 113, 113, 0.35)", "stroke-width": 1.5 }));
    defs.appendChild(patOver);

    // Subtle hatch for cyan underbreak
    var patUnder = svgEl("pattern", {
      id: "pat-underbreak", width: 8, height: 8,
      patternUnits: "userSpaceOnUse", patternTransform: "rotate(30)"
    });
    patUnder.appendChild(svgEl("rect", { width: 8, height: 8, fill: "rgba(34, 211, 238, 0.26)" }));
    patUnder.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "rgba(103, 232, 249, 0.34)", "stroke-width": 1.5 }));
    defs.appendChild(patUnder);

    svg.appendChild(defs);

    // Background & Border
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    // Top Header Bar
    svg.appendChild(svgEl("text", {
      x: 18, y: 24, fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 11, "font-weight": 700, "letter-spacing": "0.6"
    }, zh ? "沿走向横剖面（LOOKING ALONG STRIKE）" : "CROSS-SECTION · LOOKING ALONG STRIKE"));

    svg.appendChild(svgEl("text", {
      x: W - 18, y: 24, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace",
      "font-size": 11, "font-weight": 600
    }, zh ? "原理示意 · 非按比例" : "SCHEMATIC — NOT TO SCALE"));

    svg.appendChild(svgEl("line", { x1: 18, y1: 34, x2: W - 18, y2: 34, stroke: "#1F2631", "stroke-width": 1 }));

    // Subtle host-rock texture lines (horizontal strata ticks on HW & FW)
    var strataG = svgEl("g", { stroke: "#1A202B", "stroke-width": 1 });
    var strataY = [78, 122, 166, 210, 254, 298, 336];
    for (var si = 0; si < strataY.length; si++) {
      strataG.appendChild(svgEl("line", { x1: 24, y1: strataY[si], x2: 170, y2: strataY[si] }));
      strataG.appendChild(svgEl("line", { x1: 455, y1: strataY[si], x2: 656, y2: strataY[si] }));
    }
    svg.appendChild(strataG);

    // Sublevel horizon lines (upper & lower drill/extraction levels)
    svg.appendChild(svgEl("line", { x1: 176, y1: 104, x2: 454, y2: 104, stroke: "#28303E", "stroke-width": 1, "stroke-dasharray": "3 4" }));
    svg.appendChild(svgEl("line", { x1: 162, y1: 304, x2: 440, y2: 304, stroke: "#28303E", "stroke-width": 1, "stroke-dasharray": "3 4" }));

    // Orebody continuation above & below stope (dipping LEFT: upper-right -> lower-left)
    svg.appendChild(svgEl("polygon", {
      points: "359,62 431,62 408,104 336,104",
      fill: "rgba(232, 163, 23, 0.10)", stroke: "rgba(232, 163, 23, 0.35)", "stroke-width": 1, "stroke-dasharray": "4 3"
    }));
    svg.appendChild(svgEl("polygon", {
      points: "224,304 306,304 285,342 203,342",
      fill: "rgba(232, 163, 23, 0.10)", stroke: "rgba(232, 163, 23, 0.35)", "stroke-width": 1, "stroke-dasharray": "4 3"
    }));

    // 1. Designed Stope Base Fill = Planned Dilution (pale cool slate inside design where waste is blasted)
    svg.appendChild(svgEl("polygon", {
      points: "310,104 416,104 306,304 200,304",
      fill: "url(#pat-planned)"
    }));

    // 2. Natural Orebody inside the stope (opaque warm ore-gold so planned-dilution hatch stays strictly in waste zone)
    svg.appendChild(svgEl("path", {
      d: "M 336,104 L 408,104 Q 388,154 362,204 Q 332,256 306,304 L 224,304 Q 250,252 272,200 Q 300,152 336,104 Z",
      fill: "#4A3A18",
      stroke: "rgba(232, 163, 23, 0.72)",
      "stroke-width": 1.2
    }));

    // 3. Unplanned Overbreak OUTSIDE design on HANGINGWALL (upper-left) side — RED
    // Design HW segment runs from (310,104) to (200,304). Slough spans (294,133) -> (215,277) bulging left into HW.
    var overbreakPath = "M 294,133 C 242,146 195,186 186,222 C 180,248 194,268 215,277 L 294,133 Z";
    svg.appendChild(svgEl("path", {
      d: overbreakPath,
      fill: "url(#pat-overbreak)",
      stroke: "#F87171",
      "stroke-width": 1.8
    }));

    // 4. Underbreak (Ore left behind) INSIDE design on FOOTWALL (lower-right) side — CYAN
    // Design FW segment runs from (416,104) to (306,304). Underbreak spans (379,171) -> (316,286) bulging inward.
    var underbreakPath = "M 379,171 C 344,192 318,220 314,248 C 311,264 313,276 316,286 L 379,171 Z";
    svg.appendChild(svgEl("path", {
      d: underbreakPath,
      fill: "url(#pat-underbreak)",
      stroke: "#22D3EE",
      "stroke-width": 1.8
    }));

    // 5. Actual CMS Laser Scan Profile (solid bright surveyed cavity boundary)
    var cmsPath = "M 310,104 L 416,104 L 379,171 C 344,192 318,220 314,248 C 311,264 313,276 316,286 L 306,304 L 200,304 L 215,277 C 194,268 180,248 186,222 C 195,186 242,146 294,133 Z";
    svg.appendChild(svgEl("path", {
      d: cmsPath,
      fill: "none",
      stroke: "#E2E8F0",
      "stroke-width": 2,
      "stroke-linejoin": "round",
      opacity: "0.95"
    }));

    // 6. Designed Stope Shape — GOLD DASHED WIREFRAME crisply visible around entire design perimeter
    svg.appendChild(svgEl("polygon", {
      points: "310,104 416,104 306,304 200,304",
      fill: "none",
      stroke: "#E8A317",
      "stroke-width": 2.4,
      "stroke-dasharray": "8 5"
    }));

    // Dip direction arrow beside lower vein (clearly showing orebody dips LEFT)
    svg.appendChild(svgEl("line", { x1: 204, y1: 318, x2: 185, y2: 344, stroke: "#E8A317", "stroke-width": 1.8 }));
    svg.appendChild(svgEl("polygon", { points: "182,348 193,343 184,336", fill: "#E8A317" }));
    svg.appendChild(svgEl("text", {
      x: 175, y: 346, "text-anchor": "end", fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "矿体向左倾" : "OREBODY DIPS LEFT"));

    // Internal Orebody label
    svg.appendChild(svgEl("text", {
      x: 306, y: 204, "text-anchor": "middle", fill: "#FFF3D1",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11.5, "font-weight": 700
    }, zh ? "矿体" : "ORE"));

    // --- Zone & Host-Rock Labels (strictly in separated left / top / right lanes: zero overlap) ---

    // Upper-Left: HANGINGWALL (HW)
    svg.appendChild(svgEl("rect", {
      x: 20, y: 54, width: zh ? 148 : 154, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: 28, y: 70, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, zh ? "上盘 HANGINGWALL" : "HANGINGWALL (HW)"));

    // Lower-Right: FOOTWALL (FW)
    svg.appendChild(svgEl("rect", {
      x: zh ? 520 : 532, y: 320, width: zh ? 140 : 128, height: 24, rx: 3,
      fill: "#14171C", stroke: "#374050", "stroke-width": 1
    }));
    svg.appendChild(svgEl("text", {
      x: zh ? 528 : 540, y: 336, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, zh ? "下盘 FOOTWALL" : "FOOTWALL (FW)"));

    // Callout 1 (Left-Upper): PLANNED DILUTION (inside design)
    svg.appendChild(svgEl("polyline", {
      points: "172,118 265,118 312,126",
      fill: "none", stroke: "#CBD5E1", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("circle", { cx: 312, cy: 126, r: 3, fill: "#CBD5E1" }));
    svg.appendChild(svgEl("text", {
      x: 20, y: 114, fill: "#E2E8F0",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, zh ? "计划贫化（浅色）" : "PLANNED DILUTION"));
    svg.appendChild(svgEl("text", {
      x: 20, y: 129, fill: "#949EAD",
      "font-family": "Segoe UI, sans-serif", "font-size": 10.5
    }, zh ? "设计形状以内废石" : "Waste inside design"));

    // Callout 2 (Left-Mid): UNPLANNED OVERBREAK (red, outside HW design)
    svg.appendChild(svgEl("polyline", {
      points: "172,226 196,226 218,220",
      fill: "none", stroke: "#F87171", "stroke-width": 1.3
    }));
    svg.appendChild(svgEl("circle", { cx: 218, cy: 220, r: 3.2, fill: "#F87171" }));
    svg.appendChild(svgEl("text", {
      x: 20, y: 222, fill: "#FCA5A5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, zh ? "非计划超挖（红色）" : "UNPLANNED OVERBREAK"));
    svg.appendChild(svgEl("text", {
      x: 20, y: 237, fill: "#B4BCC9",
      "font-family": "Segoe UI, sans-serif", "font-size": 10.5
    }, zh ? "上盘设计外片帮" : "Outside HW design (slough)"));

    // Callout 3 (Right-Upper): DESIGNED STOPE SHAPE (gold dashed)
    svg.appendChild(svgEl("polyline", {
      points: "468,104 416,104",
      fill: "none", stroke: "#E8A317", "stroke-width": 1.3
    }));
    svg.appendChild(svgEl("circle", { cx: 416, cy: 104, r: 3.2, fill: "#E8A317" }));
    svg.appendChild(svgEl("text", {
      x: 476, y: 100, fill: "#E8A317",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, zh ? "设计采场形状" : "DESIGNED STOPE SHAPE"));
    svg.appendChild(svgEl("text", {
      x: 476, y: 115, fill: "#949EAD",
      "font-family": "Segoe UI, sans-serif", "font-size": 10.5
    }, zh ? "金色虚线边界" : "Gold dashed wireframe"));

    // Callout 4 (Right-Mid): CMS LASER SCAN
    svg.appendChild(svgEl("polyline", {
      points: "468,162 414,162 390,152",
      fill: "none", stroke: "#E2E8F0", "stroke-width": 1.2
    }));
    svg.appendChild(svgEl("circle", { cx: 390, cy: 152, r: 2.8, fill: "#E2E8F0" }));
    svg.appendChild(svgEl("text", {
      x: 476, y: 159, fill: "#F2F4F7",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, zh ? "CMS 激光扫描轮廓" : "CMS LASER SCAN"));
    svg.appendChild(svgEl("text", {
      x: 476, y: 174, fill: "#949EAD",
      "font-family": "Segoe UI, sans-serif", "font-size": 10.5
    }, zh ? "实测采空区边界" : "Actual surveyed void"));

    // Callout 5 (Right-Lower): UNDERBREAK (cyan, inside FW design)
    svg.appendChild(svgEl("polyline", {
      points: "468,244 374,244 338,238",
      fill: "none", stroke: "#22D3EE", "stroke-width": 1.3
    }));
    svg.appendChild(svgEl("circle", { cx: 338, cy: 238, r: 3.2, fill: "#22D3EE" }));
    svg.appendChild(svgEl("text", {
      x: 476, y: 240, fill: "#67E8F9",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
    }, zh ? "欠挖 / 矿石留底（青色）" : "UNDERBREAK (ORE LEFT)"));
    svg.appendChild(svgEl("text", {
      x: 476, y: 255, fill: "#B4BCC9",
      "font-family": "Segoe UI, sans-serif", "font-size": 10.5
    }, zh ? "下盘设计以内未采出矿石" : "Inside FW design (unrecovered)"));

    // Bottom Compact Legend Bar
    svg.appendChild(svgEl("rect", {
      x: 16, y: 368, width: W - 32, height: 48, rx: 4,
      fill: "#111418", stroke: "#252B35", "stroke-width": 1
    }));

    var legendItems = zh
      ? [
          { type: "fill", fill: "rgba(232,163,23,0.45)", stroke: "#E8A317", label: "矿体" },
          { type: "dash", stroke: "#E8A317", label: "设计轮廓" },
          { type: "fill", fill: "rgba(203,213,225,0.34)", stroke: "#CBD5E1", label: "计划贫化" },
          { type: "fill", fill: "rgba(224,90,90,0.42)", stroke: "#F87171", label: "非计划超挖" },
          { type: "fill", fill: "rgba(34,211,238,0.36)", stroke: "#22D3EE", label: "欠挖留底" },
          { type: "line", stroke: "#E2E8F0", label: "CMS 扫描" }
        ]
      : [
          { type: "fill", fill: "rgba(232,163,23,0.45)", stroke: "#E8A317", label: "Orebody" },
          { type: "dash", stroke: "#E8A317", label: "Design" },
          { type: "fill", fill: "rgba(203,213,225,0.34)", stroke: "#CBD5E1", label: "Planned" },
          { type: "fill", fill: "rgba(224,90,90,0.42)", stroke: "#F87171", label: "Overbreak" },
          { type: "fill", fill: "rgba(34,211,238,0.36)", stroke: "#22D3EE", label: "Underbreak" },
          { type: "line", stroke: "#E2E8F0", label: "CMS Scan" }
        ];

    var colStep = (W - 56) / legendItems.length;
    for (var li = 0; li < legendItems.length; li++) {
      var item = legendItems[li];
      var lx = 28 + li * colStep;
      var ly = 392;
      if (item.type === "fill") {
        svg.appendChild(svgEl("rect", { x: lx, y: ly - 6, width: 12, height: 12, rx: 2, fill: item.fill, stroke: item.stroke, "stroke-width": 1.3 }));
      } else if (item.type === "dash") {
        svg.appendChild(svgEl("line", { x1: lx, y1: ly, x2: lx + 14, y2: ly, stroke: item.stroke, "stroke-width": 2.2, "stroke-dasharray": "4 3" }));
      } else {
        svg.appendChild(svgEl("line", { x1: lx, y1: ly, x2: lx + 14, y2: ly, stroke: item.stroke, "stroke-width": 1.8 }));
      }
      svg.appendChild(svgEl("text", {
        x: lx + 18, y: ly + 4, fill: "#D5DCE6",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5
      }, item.label));
    }
  }

  function renderWidthCompareSvg(svg, state, computed) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var zh = isZh();
    var W = 640;
    var H = 190;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0B0D10" }));
    svg.appendChild(svgEl("rect", { x: 1, y: 1, width: W - 2, height: H - 2, rx: 4, fill: "none", stroke: "#1D232D", "stroke-width": 1 }));

    svg.appendChild(svgEl("text", {
      x: 16, y: 22, fill: "#949EAD",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 700
    }, zh ? "等比例截面对比 · 相同单墙 ELOS 超挖厚度" : "PROPORTIONAL SECTION · IDENTICAL SINGLE-WALL ELOS"));

    svg.appendChild(svgEl("line", { x1: 16, y1: 31, x2: W - 16, y2: 31, stroke: "#1F2631", "stroke-width": 1 }));

    var barStartX = 128;
    var maxBarW = 396;
    var maxSpanM = Math.max(state.m4Narrow, state.m4Wide) + state.m4Elos;
    if (maxSpanM <= 0) maxSpanM = 1;
    var pxPerM = maxBarW / maxSpanM;

    var elosPx = Math.max(state.m4Elos > 0 ? 4 : 0, state.m4Elos * pxPerM);
    var narrowPx = Math.max(6, state.m4Narrow * pxPerM);
    var widePx = Math.max(6, state.m4Wide * pxPerM);

    // Vertical alignment dashed line marking the exact shared ELOS thickness
    if (elosPx > 0) {
      svg.appendChild(svgEl("line", {
        x1: barStartX + elosPx, y1: 42, x2: barStartX + elosPx, y2: 152,
        stroke: "#F87171", "stroke-width": 1, "stroke-dasharray": "3 3", opacity: "0.7"
      }));
    }

    function drawRow(yTop, label, widthM, orePx, pct, isNarrow) {
      var barH = 34;
      // Left label
      svg.appendChild(svgEl("text", {
        x: 16, y: yTop + 14, fill: "#F2F4F7",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 700
      }, label));
      svg.appendChild(svgEl("text", {
        x: 16, y: yTop + 29, fill: "#949EAD",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10
      }, (zh ? "宽 " : "Width ") + formatSmart(widthM, 1) + " m"));

      // Red ELOS block
      if (elosPx > 0) {
        svg.appendChild(svgEl("rect", {
          x: barStartX, y: yTop, width: elosPx, height: barH,
          fill: "rgba(224, 90, 90, 0.42)", stroke: "#F87171", "stroke-width": 1.6
        }));
      }

      // Gold Orebody block
      svg.appendChild(svgEl("rect", {
        x: barStartX + elosPx, y: yTop, width: orePx, height: barH,
        fill: "rgba(232, 163, 23, 0.22)", stroke: "#E8A317", "stroke-width": 1.6
      }));

      if (orePx >= 52) {
        svg.appendChild(svgEl("text", {
          x: barStartX + elosPx + orePx / 2, y: yTop + 21, "text-anchor": "middle", fill: "#F2F4F7",
          "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 11, "font-weight": 600
        }, formatSmart(widthM, 1) + " m"));
      }

      // Dedicated right readout column (collision-proof)
      svg.appendChild(svgEl("text", {
        x: W - 16, y: yTop + 16, "text-anchor": "end", fill: isNarrow ? "#F87171" : "#E8A317",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 15, "font-weight": 700
      }, formatFixed(pct, 1) + "%"));
      svg.appendChild(svgEl("text", {
        x: W - 16, y: yTop + 31, "text-anchor": "end", fill: "#949EAD",
        "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 9.5
      }, zh ? "废石 / 矿石" : "waste / ore"));
    }

    drawRow(50, zh ? "窄矿体 W₁" : "Narrow W₁", state.m4Narrow, narrowPx, computed.narrowPct, true);
    drawRow(106, zh ? "宽矿体 W₂" : "Wide W₂", state.m4Wide, widePx, computed.widePct, false);

    // Bottom legend
    svg.appendChild(svgEl("line", { x1: 16, y1: 158, x2: W - 16, y2: 158, stroke: "#1F2631", "stroke-width": 1 }));

    svg.appendChild(svgEl("rect", { x: 16, y: 168, width: 11, height: 11, rx: 2, fill: "rgba(224,90,90,0.45)", stroke: "#F87171", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("text", {
      x: 33, y: 177, fill: "#FCA5A5",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5, "font-weight": 600
    }, (zh ? "相同超挖厚度 ELOS = " : "Identical ELOS = ") + formatFixed(state.m4Elos, 2) + " m"));

    svg.appendChild(svgEl("rect", { x: 318, y: 168, width: 11, height: 11, rx: 2, fill: "rgba(232,163,23,0.28)", stroke: "#E8A317", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("text", {
      x: 335, y: 177, fill: "#D5DCE6",
      "font-family": "Consolas, 'Cascadia Mono', monospace", "font-size": 10.5
    }, zh ? "计划矿体宽度（相同比例尺）" : "Planned orebody width (same scale)"));
  }

  /* ========================================================================
     4. Controller Initialization & Reactive State Sync
     ======================================================================== */
  function initCalculator() {
    var svgLongSection = document.getElementById("svg-long-section");
    var svgCrossSection = document.getElementById("svg-cross-section");
    var svgWidthCompare = document.getElementById("svg-width-compare");
    if (!svgLongSection || !svgCrossSection || !svgWidthCompare) return;

    var state = {
      m1Mode: DEFAULTS.m1Mode,
      m1Vol: DEFAULTS.m1Vol,
      m1Elos: DEFAULTS.m1Elos,
      m1Strike: DEFAULTS.m1Strike,
      m1Height: DEFAULTS.m1Height,
      m1Area: DEFAULTS.m1Area,
      m1AreaDirect: DEFAULTS.m1AreaDirect,
      m1Local: DEFAULTS.m1Local,

      m2Ore: DEFAULTS.m2Ore,
      m2Planned: DEFAULTS.m2Planned,
      m2Unplanned: DEFAULTS.m2Unplanned,

      m3OreGrade: DEFAULTS.m3OreGrade,
      m3WasteGrade: DEFAULTS.m3WasteGrade,

      m4Elos: DEFAULTS.m4Elos,
      m4Narrow: DEFAULTS.m4Narrow,
      m4Wide: DEFAULTS.m4Wide,

      errors: {}
    };

    // DOM control registry
    var controls = {
      m1Vol: { input: document.getElementById("input-m1-vol"), slider: document.getElementById("slider-m1-vol"), group: document.getElementById("group-m1-vol"), err: document.getElementById("error-m1-vol"), fixed: null },
      m1Elos: { input: document.getElementById("input-m1-elos"), slider: document.getElementById("slider-m1-elos"), group: document.getElementById("group-m1-elos"), err: document.getElementById("error-m1-elos"), fixed: 2 },
      m1Strike: { input: document.getElementById("input-m1-strike"), slider: document.getElementById("slider-m1-strike"), group: document.getElementById("group-m1-strike"), err: document.getElementById("error-m1-strike"), fixed: null },
      m1Height: { input: document.getElementById("input-m1-height"), slider: document.getElementById("slider-m1-height"), group: document.getElementById("group-m1-height"), err: document.getElementById("error-m1-height"), fixed: null },
      m1Area: { input: document.getElementById("input-m1-area"), slider: document.getElementById("slider-m1-area"), group: document.getElementById("group-m1-area"), err: document.getElementById("error-m1-area"), fixed: null },
      m1Local: { input: document.getElementById("input-m1-local"), slider: document.getElementById("slider-m1-local"), group: document.getElementById("group-m1-local"), err: document.getElementById("error-m1-local"), fixed: null },

      m2Ore: { input: document.getElementById("input-m2-ore"), slider: document.getElementById("slider-m2-ore"), group: document.getElementById("group-m2-ore"), err: document.getElementById("error-m2-ore"), fixed: null },
      m2Planned: { input: document.getElementById("input-m2-planned"), slider: document.getElementById("slider-m2-planned"), group: document.getElementById("group-m2-planned"), err: document.getElementById("error-m2-planned"), fixed: null },
      m2Unplanned: { input: document.getElementById("input-m2-unplanned"), slider: document.getElementById("slider-m2-unplanned"), group: document.getElementById("group-m2-unplanned"), err: document.getElementById("error-m2-unplanned"), fixed: null },

      m3OreGrade: { input: document.getElementById("input-m3-ore-grade"), slider: document.getElementById("slider-m3-ore-grade"), group: document.getElementById("group-m3-ore-grade"), err: document.getElementById("error-m3-ore-grade"), fixed: 2 },
      m3WasteGrade: { input: document.getElementById("input-m3-waste-grade"), slider: document.getElementById("slider-m3-waste-grade"), group: document.getElementById("group-m3-waste-grade"), err: document.getElementById("error-m3-waste-grade"), fixed: 2 },

      m4Elos: { input: document.getElementById("input-m4-elos"), slider: document.getElementById("slider-m4-elos"), group: document.getElementById("group-m4-elos"), err: document.getElementById("error-m4-elos"), fixed: 2 },
      m4Narrow: { input: document.getElementById("input-m4-narrow"), slider: document.getElementById("slider-m4-narrow"), group: document.getElementById("group-m4-narrow"), err: document.getElementById("error-m4-narrow"), fixed: null },
      m4Wide: { input: document.getElementById("input-m4-wide"), slider: document.getElementById("slider-m4-wide"), group: document.getElementById("group-m4-wide"), err: document.getElementById("error-m4-wide"), fixed: null }
    };

    var btnModeFwd = document.getElementById("mode-forward");
    var btnModeRev = document.getElementById("mode-reverse");
    var btnSyncArea = document.getElementById("btn-sync-area");
    var btnResetAll = document.getElementById("btn-reset-all");
    var areaSourcePill = document.getElementById("m1-area-source");

    function renderErrors() {
      Object.keys(controls).forEach(function (key) {
        var ctrl = controls[key];
        var err = state.errors[key];
        if (!ctrl || !ctrl.group || !ctrl.err) return;
        if (err) {
          ctrl.group.classList.add("has-error");
          ctrl.err.textContent = getErrorText(err);
          ctrl.err.classList.remove("is-hidden");
        } else {
          ctrl.group.classList.remove("has-error");
          ctrl.err.textContent = "";
          ctrl.err.classList.add("is-hidden");
        }
      });
    }

    function syncControlDisplay(key, value) {
      var ctrl = controls[key];
      if (!ctrl) return;
      ctrl.input.value = formatInputPlain(value, ctrl.fixed);
      ctrl.slider.value = String(clampSlider(value, LIMITS[key]));
    }

    function setElosMode(mode) {
      if (mode !== "forward" && mode !== "reverse") return;
      if (state.m1Mode !== mode) {
        if (mode === "reverse") {
          // Seed reverse ELOS from current forward ELOS
          state.m1Elos = state.m1Area > 0 ? state.m1Vol / state.m1Area : DEFAULTS.m1Elos;
          state.errors.m1Elos = null;
          syncControlDisplay("m1Elos", state.m1Elos);
        } else {
          // Seed forward volume from current reverse volume
          state.m1Vol = state.m1Elos * state.m1Area;
          state.errors.m1Vol = null;
          syncControlDisplay("m1Vol", state.m1Vol);
        }
        state.m1Mode = mode;
      }

      var isFwd = state.m1Mode === "forward";
      btnModeFwd.classList.toggle("is-active", isFwd);
      btnModeFwd.setAttribute("aria-pressed", isFwd ? "true" : "false");
      btnModeRev.classList.toggle("is-active", !isFwd);
      btnModeRev.setAttribute("aria-pressed", !isFwd ? "true" : "false");

      controls.m1Vol.group.classList.toggle("is-hidden", !isFwd);
      controls.m1Elos.group.classList.toggle("is-hidden", isFwd);
      renderAll();
    }

    function computeAll() {
      // Module 1
      var effVol, elosA;
      if (state.m1Mode === "forward") {
        effVol = state.m1Vol;
        elosA = state.m1Area > 0 ? effVol / state.m1Area : 0;
      } else {
        elosA = state.m1Elos;
        effVol = elosA * state.m1Area;
      }
      var elosB = WALL_B_AREA > 0 ? effVol / WALL_B_AREA : 0;
      var localDepth = state.m1Local > 0 ? effVol / state.m1Local : 0;

      // Module 2
      var totWaste = state.m2Planned + state.m2Unplanned;
      var totMined = state.m2Ore + totWaste;
      var dilOre = state.m2Ore > 0 ? (totWaste / state.m2Ore) * 100 : 0;
      var dilTotal = totMined > 0 ? (totWaste / totMined) * 100 : 0;
      var planDilOre = state.m2Ore > 0 ? (state.m2Planned / state.m2Ore) * 100 : 0;
      var unplanDilOre = state.m2Ore > 0 ? (state.m2Unplanned / state.m2Ore) * 100 : 0;
      var planDilTot = totMined > 0 ? (state.m2Planned / totMined) * 100 : 0;
      var unplanDilTot = totMined > 0 ? (state.m2Unplanned / totMined) * 100 : 0;
      var planShareWaste = totWaste > 0 ? (state.m2Planned / totWaste) * 100 : 0;
      var unplanShareWaste = totWaste > 0 ? (state.m2Unplanned / totWaste) * 100 : 0;
      var oreShareMined = totMined > 0 ? (state.m2Ore / totMined) * 100 : 0;

      // Module 3
      var g1 = state.m3OreGrade;
      var tAfterPlan = state.m2Ore + state.m2Planned;
      var metalOre = state.m2Ore * state.m3OreGrade;
      var metalPlan = state.m2Planned * state.m3WasteGrade;
      var metalUnplan = state.m2Unplanned * state.m3WasteGrade;
      var metalTotal = metalOre + metalPlan + metalUnplan;
      var g2 = tAfterPlan > 0 ? (metalOre + metalPlan) / tAfterPlan : 0;
      var g3 = totMined > 0 ? metalTotal / totMined : 0;

      // Module 4
      var narrowPct = state.m4Narrow > 0 ? (state.m4Elos / state.m4Narrow) * 100 : 0;
      var widePct = state.m4Wide > 0 ? (state.m4Elos / state.m4Wide) * 100 : 0;

      return {
        effVol: effVol,
        elosA: elosA,
        elosB: elosB,
        localDepth: localDepth,

        totWaste: totWaste,
        totMined: totMined,
        dilOre: dilOre,
        dilTotal: dilTotal,
        planDilOre: planDilOre,
        unplanDilOre: unplanDilOre,
        planDilTot: planDilTot,
        unplanDilTot: unplanDilTot,
        planShareWaste: planShareWaste,
        unplanShareWaste: unplanShareWaste,
        oreShareMined: oreShareMined,

        g1: g1,
        g2: g2,
        g3: g3,
        tAfterPlan: tAfterPlan,
        metalOre: metalOre,
        metalWaste: metalPlan + metalUnplan,
        metalTotal: metalTotal,

        narrowPct: narrowPct,
        widePct: widePct
      };
    }

    function renderAll() {
      var zh = isZh();
      var dict = (window.I18N && (window.I18N[zh ? "zh-Hans" : "en"])) || CALC_I18N.en;
      var c = computeAll();

      renderErrors();

      /* ---------- MODULE 1 DOM ---------- */
      var isFwd = state.m1Mode === "forward";
      document.getElementById("m1-header-formula").textContent = isFwd ? "ELOS = V ÷ A" : "V = ELOS × A";
      document.getElementById("m1-result-header").textContent = dict[isFwd ? "elos.m1.resultHeaderFwd" : "elos.m1.resultHeaderRev"];
      document.getElementById("m1-primary-label").textContent = dict[isFwd ? "elos.m1.primaryLabelFwd" : "elos.m1.primaryLabelRev"];
      document.getElementById("m1-primary-sub").textContent = dict[isFwd ? "elos.m1.primarySubFwd" : "elos.m1.primarySubRev"];

      if (state.m1AreaDirect) {
        areaSourcePill.textContent = zh ? "直接输入" : "Direct";
        areaSourcePill.classList.add("is-direct");
        btnSyncArea.classList.remove("is-hidden");
      } else {
        areaSourcePill.textContent = formatSmart(state.m1Strike, 1) + " × " + formatSmart(state.m1Height, 1);
        areaSourcePill.classList.remove("is-direct");
        btnSyncArea.classList.add("is-hidden");
      }

      if (isFwd) {
        document.getElementById("out-m1-primary").textContent = formatFixed(c.elosA, 2) + " m";
        document.getElementById("out-m1-formula-sym").textContent = zh
          ? "ELOS (m) = 超挖体积 (m³) ÷ 墙面面积 (m²)"
          : "ELOS (m) = Overbreak Volume (m³) ÷ Wall Area (m²)";
        document.getElementById("out-m1-formula-live").textContent =
          formatSmart(c.effVol, 1) + " m³ ÷ " + formatSmart(state.m1Area, 1) + " m² = " + formatFixed(c.elosA, 2) + " m";
      } else {
        document.getElementById("out-m1-primary").textContent = formatSmart(c.effVol, 1) + " m³";
        document.getElementById("out-m1-formula-sym").textContent = zh
          ? "超挖体积 (m³) = ELOS (m) × 墙面面积 (m²)"
          : "Overbreak Volume (m³) = ELOS (m) × Wall Area (m²)";
        document.getElementById("out-m1-formula-live").textContent =
          formatFixed(c.elosA, 2) + " m × " + formatSmart(state.m1Area, 1) + " m² = " + formatSmart(c.effVol, 1) + " m³";
      }

      // Wall A vs Wall B side-by-side cards
      var wallADimStr;
      if (state.m1AreaDirect) {
        wallADimStr = (zh ? "墙 A · 直接面积 " : "Wall A · Direct ") + formatSmart(state.m1Area, 1) + " m²";
      } else {
        wallADimStr = (zh ? "墙 A · " : "Wall A · ") +
          formatSmart(state.m1Strike, 1) + " m × " + formatSmart(state.m1Height, 1) + " m (" + formatSmart(state.m1Area, 1) + " m²)";
      }
      document.getElementById("out-m1-walla-dim").textContent = wallADimStr;
      document.getElementById("out-m1-walla-elos").textContent = formatFixed(c.elosA, 2) + " m";
      document.getElementById("out-m1-walla-sub").textContent = "V = " + formatSmart(c.effVol, 1) + " m³";

      document.getElementById("out-m1-wallb-elos").textContent = formatFixed(c.elosB, 2) + " m";
      document.getElementById("out-m1-wallb-sub").textContent =
        (zh ? "相同超挖体积 V = " : "Same V = ") + formatSmart(c.effVol, 1) + " m³";

      var areaRatio = state.m1Area / WALL_B_AREA;
      var compareNote;
      if (Math.abs(areaRatio - 2) < 0.01) {
        compareNote = zh
          ? ("相同 " + formatSmart(c.effVol, 1) + " m³ 超挖体积：墙 B 面积减半（300 vs. " + formatSmart(state.m1Area, 1) + " m²），ELOS 直接翻倍（" + formatFixed(c.elosB, 2) + " vs. " + formatFixed(c.elosA, 2) + " m）。")
          : ("Same " + formatSmart(c.effVol, 1) + " m³ overbreak volume: halving the wall area (300 vs. " + formatSmart(state.m1Area, 1) + " m²) doubles ELOS (" + formatFixed(c.elosB, 2) + " vs. " + formatFixed(c.elosA, 2) + " m).");
      } else if (Math.abs(areaRatio - 1) < 0.01) {
        compareNote = zh
          ? ("两面墙面积相等（" + formatSmart(state.m1Area, 1) + " m²），相同体积下 ELOS 相同（" + formatFixed(c.elosA, 2) + " m）。")
          : ("Both walls have equal area (" + formatSmart(state.m1Area, 1) + " m²), so identical overbreak volume produces the same ELOS (" + formatFixed(c.elosA, 2) + " m).");
      } else {
        compareNote = zh
          ? ("相同 " + formatSmart(c.effVol, 1) + " m³ 体积下，墙 A 面积为墙 B 的 " + formatFixed(areaRatio, 2) + " 倍 → 墙 B 的 ELOS（" + formatFixed(c.elosB, 2) + " m）为墙 A（" + formatFixed(c.elosA, 2) + " m）的 " + formatFixed(areaRatio, 2) + " 倍。")
          : ("For the same " + formatSmart(c.effVol, 1) + " m³ volume, Wall A has " + formatFixed(areaRatio, 2) + "× Wall B's area → Wall B ELOS (" + formatFixed(c.elosB, 2) + " m) is " + formatFixed(areaRatio, 2) + "× Wall A (" + formatFixed(c.elosA, 2) + " m).");
      }
      document.getElementById("out-m1-compare-note").textContent = compareNote;

      // Localised Failure Trap
      document.getElementById("out-m1-local-depth").textContent = formatFixed(c.localDepth, 2) + " m";
      var depthFactor = c.elosA > 0 ? (c.localDepth / c.elosA) : 0;
      var localExceeds = state.m1Local > state.m1Area;
      var localMeta = formatSmart(c.effVol, 1) + " m³ ÷ " + formatSmart(state.m1Local, 1) + " m²";
      if (localExceeds) {
        localMeta += zh ? " · 提示：大于墙 A 总面积" : " · Note: exceeds Wall A area";
      } else if (c.elosA > 0) {
        localMeta += zh
          ? (" · 达整墙 ELOS 的 " + formatFixed(depthFactor, 1) + " 倍")
          : (" · " + formatFixed(depthFactor, 1) + "× wall-average ELOS");
      }
      document.getElementById("out-m1-local-meta").textContent = localMeta;

      document.getElementById("out-m1-trap-warn").textContent = zh
        ? ("ELOS 是整面墙的平均值：低 ELOS（" + formatFixed(c.elosA, 2) + " m）不证明没有深部局部破坏（集中于 " + formatSmart(state.m1Local, 1) + " m² 时深达 " + formatFixed(c.localDepth, 2) + " m），更绝不是靠近采场眉线（brow）的安全许可。")
        : ("ELOS is a wall-wide average: a low ELOS (" + formatFixed(c.elosA, 2) + " m) does not rule out deep localised failure (" + formatFixed(c.localDepth, 2) + " m over " + formatSmart(state.m1Local, 1) + " m²), and is never a safety clearance to approach a stope brow.");

      renderLongSectionSvg(svgLongSection, state, c);

      /* ---------- MODULE 2 DOM ---------- */
      document.getElementById("out-m2-dil-ore").textContent = formatFixed(c.dilOre, 1) + "%";
      document.getElementById("out-m2-dil-total").textContent = formatFixed(c.dilTotal, 1) + "%";
      document.getElementById("out-m2-dil-ore-f").textContent = formatInt(c.totWaste) + " ÷ " + formatInt(state.m2Ore);
      document.getElementById("out-m2-dil-total-f").textContent = formatInt(c.totWaste) + " ÷ " + formatInt(c.totMined);

      document.getElementById("out-m2-dil-ore-split").textContent = zh
        ? ("计划 " + formatFixed(c.planDilOre, 1) + "% + 非计划 " + formatFixed(c.unplanDilOre, 1) + "%")
        : ("Planned " + formatFixed(c.planDilOre, 1) + "% + Unplanned " + formatFixed(c.unplanDilOre, 1) + "%");
      document.getElementById("out-m2-dil-total-split").textContent = zh
        ? ("计划 " + formatFixed(c.planDilTot, 1) + "% + 非计划 " + formatFixed(c.unplanDilTot, 1) + "%")
        : ("Planned " + formatFixed(c.planDilTot, 1) + "% + Unplanned " + formatFixed(c.unplanDilTot, 1) + "%");

      var spreadPp = c.dilOre - c.dilTotal;
      document.getElementById("out-m2-spread").textContent = zh
        ? ("口径差：" + formatFixed(spreadPp, 1) + " 个百分点")
        : ("Spread: " + formatFixed(spreadPp, 1) + " pp");

      document.getElementById("bar-m2-ore").style.width = c.oreShareMined.toFixed(2) + "%";
      document.getElementById("bar-m2-planned").style.width = c.planDilTot.toFixed(2) + "%";
      document.getElementById("bar-m2-unplanned").style.width = c.unplanDilTot.toFixed(2) + "%";

      document.getElementById("leg-m2-ore").textContent = (zh ? "矿石 " : "Ore ") + formatFixed(c.oreShareMined, 1) + "%";
      document.getElementById("leg-m2-planned").textContent = (zh ? "计划贫化 " : "Planned ") + formatFixed(c.planDilTot, 1) + "%";
      document.getElementById("leg-m2-unplanned").textContent = (zh ? "非计划贫化 " : "Unplanned ") + formatFixed(c.unplanDilTot, 1) + "%";

      document.getElementById("out-m2-tot-waste").textContent = formatInt(c.totWaste) + " t";
      document.getElementById("out-m2-tot-mined").textContent = formatInt(c.totMined) + " t";
      document.getElementById("out-m2-plan-share").textContent =
        formatFixed(c.planShareWaste, 1) + "% (" + formatInt(state.m2Planned) + " t)";
      document.getElementById("out-m2-unplan-share").textContent =
        formatFixed(c.unplanShareWaste, 1) + "% (" + formatInt(state.m2Unplanned) + " t)";

      renderCrossSectionSvg(svgCrossSection);

      /* ---------- MODULE 3 DOM ---------- */
      document.getElementById("m3-linked-summary").textContent = zh
        ? ("联动模块 2：" + formatInt(state.m2Ore) + " t 矿 · " + formatInt(state.m2Planned) + " t 计划废石 · " + formatInt(state.m2Unplanned) + " t 非计划废石 ↑")
        : ("Linked to Module 2: " + formatInt(state.m2Ore) + " t ore · " + formatInt(state.m2Planned) + " t planned · " + formatInt(state.m2Unplanned) + " t unplanned ↑");

      var delta2 = c.g2 - c.g1;
      var delta3 = c.g3 - c.g1;
      var dropPct = c.g1 > 0 ? ((c.g3 - c.g1) / c.g1) * 100 : 0;

      document.getElementById("out-m3-g1").textContent = formatFixed(c.g1, 2) + " g/t";
      document.getElementById("out-m3-g2").textContent = formatFixed(c.g2, 2) + " g/t";
      document.getElementById("out-m3-g3").textContent = formatFixed(c.g3, 2) + " g/t";

      document.getElementById("out-m3-t1").textContent = formatInt(state.m2Ore) + " t";
      document.getElementById("out-m3-t2").textContent =
        formatInt(c.tAfterPlan) + " t (" + formatSigned(delta2, 2) + " g/t)";
      document.getElementById("out-m3-t3").textContent =
        formatInt(c.totMined) + " t (" + formatSigned(delta3, 2) + " g/t)";

      var maxG = Math.max(c.g1, c.g2, c.g3, 0.001);
      document.getElementById("bar-m3-g1").style.width = ((c.g1 / maxG) * 100).toFixed(1) + "%";
      document.getElementById("bar-m3-g2").style.width = ((c.g2 / maxG) * 100).toFixed(1) + "%";
      document.getElementById("bar-m3-g3").style.width = ((c.g3 / maxG) * 100).toFixed(1) + "%";

      document.getElementById("out-m3-drop-pill").textContent = zh
        ? ("总变化：" + formatSigned(delta3, 2) + " g/t (" + formatSigned(dropPct, 1) + "%)")
        : ("Net change: " + formatSigned(delta3, 2) + " g/t (" + formatSigned(dropPct, 1) + "%)");

      document.getElementById("out-m3-formula-live").textContent =
        "(" + formatInt(state.m2Ore) + " × " + formatFixed(state.m3OreGrade, 2) +
        " + " + formatInt(c.totWaste) + " × " + formatFixed(state.m3WasteGrade, 2) +
        ") ÷ " + formatInt(c.totMined) + " = " + formatFixed(c.g3, 2) + " g/t";

      document.getElementById("out-m3-metal-ore").textContent = formatInt(c.metalOre) + " g";
      document.getElementById("out-m3-metal-ore-f").textContent =
        formatInt(state.m2Ore) + " t × " + formatFixed(state.m3OreGrade, 2) + " g/t";

      document.getElementById("out-m3-metal-tot").textContent = formatInt(c.metalTotal) + " g";
      if (state.m3WasteGrade === 0) {
        document.getElementById("out-m3-metal-tot-sub").textContent = zh
          ? "金属量守恒（废石含金 0 g）"
          : "Unchanged (0 g in waste)";
      } else {
        document.getElementById("out-m3-metal-tot-sub").textContent = zh
          ? ("含废石带入 +" + formatInt(c.metalWaste) + " g")
          : ("Includes +" + formatInt(c.metalWaste) + " g from waste");
      }

      document.getElementById("out-m3-extra-waste").textContent = "+" + formatInt(c.totWaste) + " t";
      document.getElementById("out-m3-extra-sub").textContent = zh
        ? "多出矿、多运输、多磨矿"
        : "Extra bogged, hauled & milled";

      var m3Live;
      if (state.m3WasteGrade === 0) {
        m3Live = zh
          ? ("金属量依然是 " + formatInt(c.metalOre) + " g 没变，但为了采出同样的黄金，矿山额外多搬运并磨矿了 " + formatInt(c.totWaste) + " t 废石，综合品位从 " + formatFixed(c.g1, 2) + " g/t 降至 " + formatFixed(c.g3, 2) + " g/t。")
          : ("The same " + formatInt(c.metalOre) + " g of gold — moving and milling " + formatInt(c.totWaste) + " extra tonnes of barren waste cuts head grade from " + formatFixed(c.g1, 2) + " to " + formatFixed(c.g3, 2) + " g/t.");
      } else {
        m3Live = zh
          ? ("废石品位为 " + formatFixed(state.m3WasteGrade, 2) + " g/t，额外 " + formatInt(c.totWaste) + " t 废石仅带入 " + formatInt(c.metalWaste) + " g 金属，综合品位由 " + formatFixed(c.g1, 2) + " g/t 变为 " + formatFixed(c.g3, 2) + " g/t。")
          : ("At " + formatFixed(state.m3WasteGrade, 2) + " g/t waste grade, " + formatInt(c.totWaste) + " extra tonnes add " + formatInt(c.metalWaste) + " g metal while diluting head grade from " + formatFixed(c.g1, 2) + " to " + formatFixed(c.g3, 2) + " g/t.");
      }
      document.getElementById("out-m3-live-summary").textContent = m3Live;

      /* ---------- MODULE 4 DOM ---------- */
      document.getElementById("out-m4-narrow-title").textContent =
        (zh ? "窄矿体（" : "Narrow Stope (") + formatSmart(state.m4Narrow, 1) + " m" + (zh ? "）" : ")");
      document.getElementById("out-m4-wide-title").textContent =
        (zh ? "宽矿体（" : "Wide Stope (") + formatSmart(state.m4Wide, 1) + " m" + (zh ? "）" : ")");

      document.getElementById("out-m4-narrow-pct").textContent = formatFixed(c.narrowPct, 1) + "%";
      document.getElementById("out-m4-wide-pct").textContent = formatFixed(c.widePct, 1) + "%";

      document.getElementById("out-m4-narrow-sub").textContent =
        "ELOS " + formatFixed(state.m4Elos, 2) + " m ÷ " + formatSmart(state.m4Narrow, 1) + " m (" + (zh ? "废石/矿石" : "waste/ore") + ")";
      document.getElementById("out-m4-wide-sub").textContent =
        "ELOS " + formatFixed(state.m4Elos, 2) + " m ÷ " + formatSmart(state.m4Wide, 1) + " m (" + (zh ? "废石/矿石" : "waste/ore") + ")";

      document.getElementById("out-m4-formula-live").textContent =
        formatFixed(state.m4Elos, 2) + " ÷ " + formatSmart(state.m4Narrow, 1) + " = " + formatFixed(c.narrowPct, 1) + "%  ·  " +
        formatFixed(state.m4Elos, 2) + " ÷ " + formatSmart(state.m4Wide, 1) + " = " + formatFixed(c.widePct, 1) + "%";

      var ratioPill;
      if (state.m4Wide > state.m4Narrow) {
        var r = state.m4Wide / state.m4Narrow;
        ratioPill = zh
          ? ("窄矿体贫化率高 " + formatFixed(r, 1) + " 倍")
          : (formatFixed(r, 1) + "× higher in narrow stope");
      } else if (state.m4Narrow > state.m4Wide) {
        var r2 = state.m4Narrow / state.m4Wide;
        ratioPill = zh
          ? ("W₂ 贫化率高 " + formatFixed(r2, 1) + " 倍")
          : (formatFixed(r2, 1) + "× higher in W₂");
      } else {
        ratioPill = zh ? "两矿体同宽 · 贫化率相同" : "Equal width · Equal dilution";
      }
      document.getElementById("out-m4-ratio-pill").textContent = ratioPill;

      renderWidthCompareSvg(svgWidthCompare, state, c);
    }

    /* ======================================================================
       5. Bind Synchronized Sliders & Validated Numeric Text Inputs
       ====================================================================== */
    function onValueChanged(key, val) {
      state[key] = val;
      if (key === "m1Strike" || key === "m1Height") {
        state.m1AreaDirect = false;
        state.m1Area = state.m1Strike * state.m1Height;
        state.errors.m1Area = null;
        syncControlDisplay("m1Area", state.m1Area);
      } else if (key === "m1Area") {
        state.m1AreaDirect = Math.abs(state.m1Area - state.m1Strike * state.m1Height) > 1e-6;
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

    btnModeFwd.addEventListener("click", function () {
      setElosMode("forward");
    });

    btnModeRev.addEventListener("click", function () {
      setElosMode("reverse");
    });

    btnSyncArea.addEventListener("click", function () {
      state.m1AreaDirect = false;
      state.m1Area = state.m1Strike * state.m1Height;
      state.errors.m1Area = null;
      syncControlDisplay("m1Area", state.m1Area);
      renderAll();
    });

    btnResetAll.addEventListener("click", function () {
      Object.keys(DEFAULTS).forEach(function (k) {
        state[k] = DEFAULTS[k];
      });
      state.errors = {};
      Object.keys(controls).forEach(function (k) {
        syncControlDisplay(k, state[k]);
      });
      setElosMode("forward");
    });

    // Re-render dynamic text & SVG diagrams when main.js toggles <html lang="...">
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
    setElosMode("forward");
    setTimeout(renderAll, 0);
  }

  document.addEventListener("DOMContentLoaded", initCalculator);
})();
