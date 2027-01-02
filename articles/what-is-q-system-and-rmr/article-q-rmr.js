/**
 * Bilingual content dictionary and companion status hydration for:
 *   articles/what-is-q-system-and-rmr/index.html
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
      "meta.title.articleQRmr": "What is the Q-System and RMR? Q / Q′ & RMR89 Guide | Zhi (Alex) Yang",
      "meta.desc.articleQRmr": "Textbook guide to Barton's Q-System, Modified Q′ (Jw = SRF = 1), and Bieniawski's RMR89: six Q parameters, 0.001–1000 log scale, five basic RMR parameters + orientation adjustment, Class I–V table, RMR ≈ 9 ln Q + 44 correlation limits, fictional Q = 2.5 / RMR = 54 worked example, and FAQ.",

      // Breadcrumb & Hero
      "artQRmr.bc.aria": "Breadcrumb",
      "artQRmr.bc.home": "Home",
      "artQRmr.bc.series": "Mining Terms Masterclass",
      "artQRmr.bc.current": "Q-System & RMR",

      "artQRmr.hero.kicker": "Technical Guide · Companion to Episode 05",
      "artQRmr.hero.title": "What is the Q-System and RMR?",
      "artQRmr.hero.lead": "A textbook-grounded guide to the two classic rock mass classification systems used in mining and tunnelling — unpacking Barton’s Q and Modified Q′ (0.001–1000 logarithmic scale), Bieniawski’s five-parameter RMR₈₉ plus orientation adjustment (Classes I–V), why the empirical correlation RMR ≈ 9 ln Q + 44 is never an exact conversion, a fictional Q = 2.5 / RMR = 54 worked example, five misconceptions, and FAQs.",

      "artQRmr.meta.authorLabel": "Author",
      "artQRmr.meta.authorVal": "Zhi (Alex) Yang · Senior Geotechnical Engineer",
      "artQRmr.meta.updatedLabel": "Published",
      "artQRmr.meta.updatedVal": "January 2027",
      "artQRmr.meta.readLabel": "Reading Time",
      "artQRmr.meta.readVal": "~11 min read",
      "artQRmr.meta.companion": "EP 05 · Q / Q′ & RMR",

      "artQRmr.disclaimer": "Independent educational guide based strictly on published Barton Q-System (Barton et al., 1974; NGI, 2015) and Bieniawski RMR89 (1989) textbook literature. All schematics are not to scale and all worked numbers are fictional teaching illustrations — containing no company or mine data, and not constituting site-specific geotechnical design or ground support advice.",

      // TOC & Sidebar
      "artQRmr.toc.header": "On This Page",
      "artQRmr.toc.mobileLabel": "Jump to section",
      "artQRmr.toc.01": "Barton’s Q-System & Modified Q′",
      "artQRmr.toc.02": "Bieniawski’s RMR₈₉ & Classes I–V",
      "artQRmr.toc.03": "Q vs. RMR & RMR ≈ 9 ln Q + 44",
      "artQRmr.toc.04": "Fictional Example (Q = 2.5 / RMR = 54)",
      "artQRmr.toc.05": "Common Misconceptions",
      "artQRmr.toc.06": "Frequently Asked Questions",
      "artQRmr.toc.07": "Episode 05 & References",

      "artQRmr.aside.navAria": "Article navigation and tools",

      "artQRmr.side.refHeader": "Quick Reference",
      "artQRmr.side.refStatus": "EP 05",
      "artQRmr.side.refNote": "Q′ sets Jw = SRF = 1. RMR₈₉ sums A1–A5 + A6. Fictional example: Q = Q′ = 2.50 (Poor); Basic RMR 59 − 5 = 54 (Fair).",
      "artQRmr.side.calcCta": "Open Q / Q′ & RMR Calculator →",

      "artQRmr.side.glossaryHeader": "Related Glossary Terms",
      "artQRmr.side.glossaryAll": "Browse all 800 glossary terms →",

      // Section 01: Barton's Q-System & Q'
      "artQRmr.s1.kicker": "Section 01 · Barton’s Q-System & Q′",
      "artQRmr.s1.title": "What Is Barton’s Q-System — and How Does Modified Q′ Differ?",
      "artQRmr.s1.cardHeader": "Barton’s Q-System & Modified Q′ Equations",
      "artQRmr.s1.cardBadge": "LOG SCALE · 0.001–1000",
      "artQRmr.s1.tileQLabel": "Full Q-Value · Tunnelling & Support",
      "artQRmr.s1.tileQpLabel": "Modified Q′ · Intrinsic Rock Quality",
      "artQRmr.s1.varRqd": "Rock Quality Designation (%): percentage of intact core pieces ≥ 100 mm (nominal 10 used if RQD < 10%)",
      "artQRmr.s1.varJn": "Joint set number (0.5 massive to 20 crushed rock) — higher Jn means smaller relative block size",
      "artQRmr.s1.varJr": "Joint roughness number (0.5 slickensided planar to 4 discontinuous) — captures surface friction & dilation",
      "artQRmr.s1.varJa": "Joint alteration number (0.75 tightly healed to 20 thick swelling clay) — captures wall weathering & infill",
      "artQRmr.s1.varJw": "Joint water reduction factor (1.0 dry/minor inflow down to 0.05 extreme sustained inflow & pressure)",
      "artQRmr.s1.varSrf": "Stress Reduction Factor (0.5–1.0 favourable medium stress up to 20+ squeezing/weakness zones or severe rockburst)",

      "artQRmr.s1.figHeader": "Figure 01 · Barton Q-System Logarithmic Classification Scale (0.001 – 1000)",
      "artQRmr.s1.figScale": "SCHEMATIC — NOT TO SCALE",
      "artQRmr.s1.figSvgTitle": "Schematic (not to scale) of Barton's Q-system six-decade logarithmic rock mass classification scale from 0.001 (Exceptionally Poor) to 1000 (Exceptionally Good), with three physical quotients and fictional example marker at Q = Q′ = 2.5 (Poor)",
      "artQRmr.s1.svgTopLabel": "BARTON Q-SYSTEM · LOGARITHMIC ROCK MASS QUALITY SCALE (0.001 – 1000)",
      "artQRmr.s1.svgPinTop": "Fictional Example · Q = Q′ = 2.50",
      "artQRmr.s1.svgPinSub": "Poor Rock Mass Band (1 ≤ Q < 4)",
      "artQRmr.s1.svgB1": "Ex. Poor",
      "artQRmr.s1.svgB2": "Ext. Poor",
      "artQRmr.s1.svgB3": "Very Poor",
      "artQRmr.s1.svgB4": "Poor",
      "artQRmr.s1.svgB5": "Fair",
      "artQRmr.s1.svgB6": "Good",
      "artQRmr.s1.svgB7": "VG",
      "artQRmr.s1.svgB8": "Ext. G",
      "artQRmr.s1.svgB9": "Ex.G",
      "artQRmr.s1.svgDirLeft": "← Exceptionally Poor (heavily crushed / squeezing)",
      "artQRmr.s1.svgDirRight": "Exceptionally Good (massive, intact) →",
      "artQRmr.s1.svgQ1Title": "Relative Block Size",
      "artQRmr.s1.svgQ1Sub": "Core quality ÷ joint sets",
      "artQRmr.s1.svgQ1Ex": "Example: 80 / 12 = 6.67",
      "artQRmr.s1.svgQ2Title": "Joint Shear Strength",
      "artQRmr.s1.svgQ2Sub": "Roughness ÷ alteration/infill",
      "artQRmr.s1.svgQ2Ex": "Example: 1.5 / 4 = 0.375",
      "artQRmr.s1.svgQ3Title": "Active Stress & Water",
      "artQRmr.s1.svgQ3Sub": "Water factor ÷ stress factor",
      "artQRmr.s1.svgQ3Ex": "Example: 1.0 / 1.0 = 1.00",
      "artQRmr.s1.svgQpBar": "MODIFIED Q′ = (RQD / Jn) × (Jr / Ja) · INTRINSIC ROCK MASS QUALITY",
      "artQRmr.s1.svgQOnly": "Set to 1.0 / 1.0 in Q′",
      "artQRmr.s1.svgFooter": "SCHEMATIC — NOT TO SCALE · BARTON, LIEN & LUNDE (1974) / NGI (2015)",
      "artQRmr.s1.figCap": "Figure 1 (schematic, not to scale): Barton’s Q-System nine rock mass quality classes across six logarithmic decades (0.001–1000) and the three physical quotients forming Q and Modified Q′. The fictional worked example (Q = Q′ = 2.50) sits inside the Poor (1–4) band.",

      "artQRmr.s1.t1Header": "Table 1 · Barton Q-System Rock Mass Quality Classes (0.001 – 1000)",
      "artQRmr.s1.t1Badge": "NGI · 9 CLASSES",
      "artQRmr.s1.colRange": "Q / Q′ Range",
      "artQRmr.s1.colClass": "Rock Mass Quality Class",
      "artQRmr.s1.colDesc": "Typical Geological Character (Textbook Context)",
      "artQRmr.s1.c1Name": "Exceptionally Good",
      "artQRmr.s1.c1Desc": "Massive, unjointed or tightly healed hard rock under favourable stress",
      "artQRmr.s1.c2Name": "Extremely Good",
      "artQRmr.s1.c2Desc": "Very sparse, rough, unaltered joints with high intact block interlock",
      "artQRmr.s1.c3Name": "Very Good",
      "artQRmr.s1.c3Desc": "Widely spaced, clean rough discontinuities in competent host rock",
      "artQRmr.s1.c4Name": "Good",
      "artQRmr.s1.c4Desc": "Moderately jointed rock mass with clean or slightly stained joint walls",
      "artQRmr.s1.c5Name": "Fair",
      "artQRmr.s1.c5Desc": "Multiple joint sets or moderate wall alteration / stress conditions",
      "artQRmr.s1.c6Name": "Poor (Fictional example: Q = 2.5)",
      "artQRmr.s1.c6Desc": "Blocky multi-set jointing, low-friction coatings, or elevated stress/water",
      "artQRmr.s1.c7Name": "Very Poor",
      "artQRmr.s1.c7Desc": "Heavily jointed rock, clay-filled shears, high inflow, or high stress",
      "artQRmr.s1.c8Name": "Extremely Poor",
      "artQRmr.s1.c8Desc": "Closely fractured weak zones, thick clay gouge, or squeezing behaviour",
      "artQRmr.s1.c9Name": "Exceptionally Poor",
      "artQRmr.s1.c9Desc": "Crushed fault cores, swelling gouge, or severe squeezing / bursting ground",
      "artQRmr.s1.t1Note": "Standard nine-class boundaries from Barton, Lien & Lunde (1974) and NGI (2015). Because the scale is logarithmic, each order-of-magnitude step reflects a major shift in rock mass structure, joint shear resistance, or stress/water severity.",

      // Section 02: Bieniawski RMR89
      "artQRmr.s2.kicker": "Section 02 · Bieniawski RMR₈₉",
      "artQRmr.s2.title": "Bieniawski’s RMR₈₉: Five Basic Parameters, Orientation Adjustment & Classes I–V",
      "artQRmr.s2.t2Header": "Table 2 · Bieniawski RMR₈₉ Parameters & Rating Weights",
      "artQRmr.s2.t2Badge": "5 BASIC + A6 ADJUSTMENT",
      "artQRmr.s2.colCode": "Code",
      "artQRmr.s2.colParam": "RMR₈₉ Parameter",
      "artQRmr.s2.colWeight": "Rating Range",
      "artQRmr.s2.colMeasure": "What Field Logging Measures",
      "artQRmr.s2.p1Name": "Intact Rock Strength (UCS)",
      "artQRmr.s2.p1Desc": "Uniaxial compressive strength (< 1 MPa to > 250 MPa) or Point Load Index of intact rock",
      "artQRmr.s2.p2Name": "Drill Core Quality (RQD)",
      "artQRmr.s2.p2Desc": "Rock Quality Designation across five bands (< 25% → 3 pts up to 90–100% → 20 pts)",
      "artQRmr.s2.p3Name": "Spacing of Discontinuities",
      "artQRmr.s2.p3Desc": "Average spacing between joints (< 60 mm → 5 pts up to > 2.0 m → 20 pts)",
      "artQRmr.s2.p4Name": "Condition of Discontinuities",
      "artQRmr.s2.p4Desc": "Heaviest-weighted item: persistence, aperture, roughness, infilling/gouge, and wall weathering",
      "artQRmr.s2.p5Name": "Groundwater Conditions",
      "artQRmr.s2.p5Desc": "Inflow per 10 m tunnel length, joint water pressure ratio, or general state (completely dry 15 → flowing 0)",
      "artQRmr.s2.p6Name": "Orientation Adjustment",
      "artQRmr.s2.p6Desc": "Deduction for joint strike/dip relative to excavation axis (*tunnels & mines: 0, −2, −5, −10, −12)",
      "artQRmr.s2.t2Note": "Basic RMR₈₉ = A1 + A2 + A3 + A4 + A5 (maximum 100). Adjusted RMR₈₉ = Basic RMR₈₉ + A6. Larger negative A6 penalties apply in Bieniawski’s (1989) foundation (0 to −25) and slope (0 to −60) tables.",

      "artQRmr.s2.figHeader": "Figure 02 · RMR₈₉ Parameter Composition & Fictional Worked Score Breakdown",
      "artQRmr.s2.figScale": "FICTIONAL · SCHEMATIC — NOT TO SCALE",
      "artQRmr.s2.figSvgTitle": "Schematic (not to scale) comparing the 100-point maximum RMR89 parameter weighting (A1 UCS 15, A2 RQD 20, A3 Spacing 20, A4 Condition 30, A5 Groundwater 15) against the fictional worked rock mass (Basic RMR 59 minus A6 orientation adjustment 5 equals 54, Class III Fair)",
      "artQRmr.s2.svgTopLabel": "BIENIAWSKI RMR₈₉ · FIVE-PARAMETER COMPOSITION (0–100) + ORIENTATION ADJUSTMENT",
      "artQRmr.s2.svgMaxLabel": "MAX BASIC RMR₈₉ BUDGET (100 POINTS TOTAL)",
      "artQRmr.s2.svgMaxA1": "A1 · 15",
      "artQRmr.s2.svgMaxA2": "A2 · 20",
      "artQRmr.s2.svgMaxA3": "A3 · 20",
      "artQRmr.s2.svgMaxA4": "A4 · 30 (Max Weight)",
      "artQRmr.s2.svgMaxA5": "A5 · 15",
      "artQRmr.s2.svgExLabel": "FICTIONAL WORKED EXAMPLE · BASIC 59 − 5 (A6) = 54 (CLASS III · FAIR)",
      "artQRmr.s2.svgBasicVal": "Basic RMR₈₉ = 59 / 100",
      "artQRmr.s2.svgA6Val": "A6 = −5 pts (Fair orientation) → 54",
      "artQRmr.s2.svgC5": "V · Very Poor",
      "artQRmr.s2.svgC4": "IV · Poor",
      "artQRmr.s2.svgC3": "III · Fair",
      "artQRmr.s2.svgC2": "II · Good",
      "artQRmr.s2.svgC1": "I · Very Good",
      "artQRmr.s2.svgK1Top": "A1 · UCS",
      "artQRmr.s2.svgK1Sub": "120 MPa intact",
      "artQRmr.s2.svgK2Top": "A2 · RQD",
      "artQRmr.s2.svgK2Sub": "80% drill core",
      "artQRmr.s2.svgK3Top": "A3 · Spacing",
      "artQRmr.s2.svgK3Sub": "0.40 m (0.2–0.6)",
      "artQRmr.s2.svgK4Top": "A4 · Condition",
      "artQRmr.s2.svgK4Sub": "Clay-coated joints",
      "artQRmr.s2.svgK5Top": "A5 · Water",
      "artQRmr.s2.svgK5Sub": "Damp (<10 L/min)",
      "artQRmr.s2.svgFooter": "FICTIONAL TEACHING NUMBERS · SCHEMATIC — NOT TO SCALE · BIENIAWSKI (1989)",
      "artQRmr.s2.figCap": "Figure 2 (fictional teaching example, schematic — not to scale): Maximum 100-point Basic RMR₈₉ weighting compared with the fictional worked rock mass (A1 = 12, A2 = 17, A3 = 10, A4 = 10, A5 = 10 → Basic RMR₈₉ = 59), followed by a −5 orientation adjustment (A6) to give Adjusted RMR₈₉ = 54 in Class III (Fair, 41–60).",

      "artQRmr.s2.t3Header": "Table 3 · Bieniawski RMR₈₉ Rock Mass Classification (Classes I–V)",
      "artQRmr.s2.t3Badge": "BIENIAWSKI (1989)",
      "artQRmr.s2.colCls": "Class",
      "artQRmr.s2.colScore": "RMR₈₉ Score",
      "artQRmr.s2.colDescName": "Description",
      "artQRmr.s2.colMeaning": "General Textbook Rock Mass Character",
      "artQRmr.s2.r1Cls": "Class I",
      "artQRmr.s2.r1Desc": "Very Good Rock",
      "artQRmr.s2.r1Note": "Strong intact rock, wide spacing, tight rough unweathered joints, dry conditions",
      "artQRmr.s2.r2Cls": "Class II",
      "artQRmr.s2.r2Desc": "Good Rock",
      "artQRmr.s2.r2Note": "Competent jointed rock with good block interlock and limited weathering or seepage",
      "artQRmr.s2.r3Cls": "Class III",
      "artQRmr.s2.r3Desc": "Fair Rock (Example: 54)",
      "artQRmr.s2.r3Note": "Moderately fractured rock mass where joint coatings, spacing, or orientation control stability",
      "artQRmr.s2.r4Cls": "Class IV",
      "artQRmr.s2.r4Desc": "Poor Rock",
      "artQRmr.s2.r4Note": "Closely spaced weathered/clay-bearing discontinuities or significant groundwater inflow",
      "artQRmr.s2.r5Cls": "Class V",
      "artQRmr.s2.r5Desc": "Very Poor Rock",
      "artQRmr.s2.r5Note": "Heavily sheared, weak, or gouge-dominated ground with very short stand-up time",
      "artQRmr.s2.t3Note": "Classes I–V follow Bieniawski (1989). Textbook guidelines also relate RMR classes conceptually to stand-up time and indicative cohesion/friction ranges, but actual excavation support always requires site-specific geotechnical design.",

      // Section 03: Correlation & Comparison
      "artQRmr.s3.kicker": "Section 03 · Cross-System Comparison",
      "artQRmr.s3.title": "Comparing Q and RMR — and the Limits of RMR ≈ 9 ln Q + 44",
      "artQRmr.s3.cardHeader": "Published Empirical Q–RMR Correlation (Wide Scatter)",
      "artQRmr.s3.cardBadge": "APPROXIMATE ONLY",
      "artQRmr.s3.tileB76": "Bieniawski (1976) · Classic Fit",
      "artQRmr.s3.tileB95": "Barton (1995) · Log₁₀ Variant",
      "artQRmr.s3.varLn": "Natural logarithm (base e) — e.g., ln(2.5) ≈ 0.9163, giving 9 × 0.9163 + 44 ≈ 52.2",
      "artQRmr.s3.varScatter": "Typical wide scatter band in published case histories — equivalent to roughly an order of magnitude in Q",
      "artQRmr.s3.insightTitle": "Critical Caveat — Wide-Scatter Empirical Correlation, Never an Exact Conversion",

      "artQRmr.s3.t4Header": "Table 4 · Q-System vs. Modified Q′ vs. Bieniawski RMR₈₉",
      "artQRmr.s3.t4Badge": "STRUCTURAL COMPARISON",
      "artQRmr.s3.colFeat": "Feature",
      "artQRmr.s3.colQ": "Barton Q",
      "artQRmr.s3.colQp": "Modified Q′",
      "artQRmr.s3.colRmr": "Bieniawski RMR₈₉",
      "artQRmr.s3.f1Name": "Scale & math",
      "artQRmr.s3.f1Q": "Logarithmic 0.001–1000 (multiplicative)",
      "artQRmr.s3.f1Qp": "Logarithmic (multiplicative, 4 params)",
      "artQRmr.s3.f1Rmr": "Linear 0–100 (additive points)",
      "artQRmr.s3.f2Name": "Intact UCS",
      "artQRmr.s3.f2Q": "Indirect (via σc/σ1 inside SRF)",
      "artQRmr.s3.f2Qp": "Not inside Q′ (in Factor A of N′)",
      "artQRmr.s3.f2Rmr": "Explicit (A1: 0–15 pts)",
      "artQRmr.s3.f3Name": "Block / jointing",
      "artQRmr.s3.f3Q": "RQD / Jn (joint set count)",
      "artQRmr.s3.f3Qp": "RQD / Jn (joint set count)",
      "artQRmr.s3.f3Rmr": "RQD (A2) + Spacing (A3)",
      "artQRmr.s3.f4Name": "Joint surface",
      "artQRmr.s3.f4Q": "Jr / Ja (roughness & alteration)",
      "artQRmr.s3.f4Qp": "Jr / Ja (roughness & alteration)",
      "artQRmr.s3.f4Rmr": "Discontinuity condition (A4: 0–30 pts)",
      "artQRmr.s3.f5Name": "Stress & water",
      "artQRmr.s3.f5Q": "Both explicit (Jw / SRF)",
      "artQRmr.s3.f5Qp": "Fixed: Jw = 1, SRF = 1",
      "artQRmr.s3.f5Rmr": "Water explicit (A5); no stress term",
      "artQRmr.s3.f6Name": "Orientation",
      "artQRmr.s3.f6Q": "Not explicitly rated",
      "artQRmr.s3.f6Qp": "Not in Q′ (in Factor B of N′)",
      "artQRmr.s3.f6Rmr": "Explicit deduction (A6: 0 to −12*)",
      "artQRmr.s3.f7Name": "Typical mining use",
      "artQRmr.s3.f7Q": "Development ground support (Q-chart)",
      "artQRmr.s3.f7Qp": "Open-stope Stability Number N′",
      "artQRmr.s3.f7Rmr": "General classification, GSI & span estimates",
      "artQRmr.s3.t4Note": "*Tunnels and underground mines A6 range (0 to −12). Both systems connect directly into broader mine planning — feeding ground support patterns, feasible stope spans, and geotechnical Modifying Factors.",

      // Section 04: Fictional Worked Example
      "artQRmr.s4.kicker": "Section 04 · Fictional Worked Example",
      "artQRmr.s4.title": "Same Rock Mass, Two Systems: Q = Q′ = 2.5 (Poor) vs. RMR₈₉ = 54 (Fair)",
      "artQRmr.s4.workedHeader": "Fictional Worked Calculation — Q / Q′ vs. RMR₈₉ (Same Rock Mass)",
      "artQRmr.s4.workedBadge": "FICTIONAL ILLUSTRATION",
      "artQRmr.s4.step1Tag": "Step 01",
      "artQRmr.s4.step1Title": "Compute Q′ from Block Size (RQD / Jn) and Joint Shear (Jr / Ja)",
      "artQRmr.s4.step2Tag": "Step 02",
      "artQRmr.s4.step2Title": "Multiply by Active Water & Stress Quotient (Jw / SRF) for Full Q",
      "artQRmr.s4.step3Tag": "Step 03",
      "artQRmr.s4.step3Title": "Sum Basic RMR₈₉ (A1–A5) and Apply Orientation Adjustment (A6)",
      "artQRmr.s4.step4Tag": "Step 04",
      "artQRmr.s4.step4Title": "Check Empirical Correlation (RMR ≈ 9 ln Q + 44) Against Direct Rating",
      "artQRmr.s4.mQp": "Modified Q′",
      "artQRmr.s4.mQpVal": "2.50 · Poor",
      "artQRmr.s4.mQ": "Barton Q",
      "artQRmr.s4.mQVal": "2.50 · Poor",
      "artQRmr.s4.mBasic": "Basic RMR₈₉",
      "artQRmr.s4.mAdj": "Adjusted RMR₈₉",
      "artQRmr.s4.mAdjVal": "54 · Fair (III)",

      "artQRmr.s4.t5Header": "Table 5 · Fictional Worked Example Parameter Audit Ledger",
      "artQRmr.s4.t5Badge": "FICTIONAL · VERIFIABLE",
      "artQRmr.s4.colSys": "System",
      "artQRmr.s4.colInput": "Parameter & Fictional Field Observation",
      "artQRmr.s4.colVal": "Rating / Value",
      "artQRmr.s4.colContrib": "Resulting Quotient / Subtotal",
      "artQRmr.s4.l1Input": "RQD = 80% (good core) · Jn = 12 (three joint sets + random)",
      "artQRmr.s4.l2Input": "Jr = 1.5 (rough planar) · Ja = 4 (low-friction clay coating)",
      "artQRmr.s4.l3Input": "Jw = 1.0 (minor inflow < 5 L/min) · SRF = 1.0 (medium favourable stress)",
      "artQRmr.s4.l3Out": "Q = Q′ = 2.50 (Poor)",
      "artQRmr.s4.l4Input": "A1 Intact UCS = 120 MPa (100–250 MPa band)",
      "artQRmr.s4.l4Out": "Running sum: 12",
      "artQRmr.s4.l5Input": "A2 Drill core RQD = 80% (75–90% band)",
      "artQRmr.s4.l5Out": "Running sum: 29",
      "artQRmr.s4.l6Input": "A3 Discontinuity spacing = 0.40 m (0.2–0.6 m band)",
      "artQRmr.s4.l6Out": "Running sum: 39",
      "artQRmr.s4.l7Input": "A4 Joint condition: clay-coated / gouge < 5 mm or 1–5 mm continuous",
      "artQRmr.s4.l7Out": "Running sum: 49",
      "artQRmr.s4.l8Input": "A5 Groundwater: damp conditions (< 10 L/min local seepage)",
      "artQRmr.s4.l8Out": "Basic RMR₈₉ = 59",
      "artQRmr.s4.l9Input": "A6 Discontinuity orientation adjustment: Fair orientation for mine drive",
      "artQRmr.s4.l9Val": "−5 pts",
      "artQRmr.s4.l9Out": "Adjusted RMR₈₉ = 54 (Fair)",
      "artQRmr.s4.t5Note": "All parameters are purely fictional educational numbers aligned with the default “Episode 5 Example” preset in the interactive Q / Q′ & RMR Calculator so you can test parameter sensitivity interactively.",

      "artQRmr.s4.ctaKicker": "Interactive Companion Tool · Episode 05 Preset Loaded",
      "artQRmr.s4.ctaTitle": "Test Q = 2.50 & Basic RMR₈₉ = 59 Live in the Q / Q′ & RMR Calculator",
      "artQRmr.s4.ctaDesc": "Adjust RQD, Jn, Jr, Ja, Jw, SRF, and Bieniawski A1–A5 sliders side by side to watch Q, Q′, Basic RMR₈₉, and empirical correlations respond in real time.",
      "artQRmr.s4.ctaBtn": "Open Q / Q′ & RMR Calculator →",

      // Section 05: Common Misconceptions
      "artQRmr.s5.kicker": "Section 05 · Pitfalls to Avoid",
      "artQRmr.s5.title": "Five Common Misconceptions About the Q-System & RMR",
      "artQRmr.s5.m1Title": "Plugging full Q instead of Modified Q′ into Stability Number (N′)",
      "artQRmr.s5.m2Title": "Treating RMR ≈ 9 ln Q + 44 as an exact conversion formula",
      "artQRmr.s5.m3Title": "Evaluating RQD = 0% literally as zero inside the Q equation",
      "artQRmr.s5.m4Title": "Confusing Basic RMR₈₉ with Orientation-Adjusted RMR₈₉ (or mixing RMR₇₆ and RMR₈₉)",
      "artQRmr.s5.m5Title": "Assuming a single Q or RMR score replaces kinematic and stress design",

      // Section 06: FAQ (4 Items)
      "artQRmr.s6.kicker": "Section 06 · Quick Answers",
      "artQRmr.s6.title": "Frequently Asked Questions",
      "artQRmr.s6.q1": "What is the difference between Barton’s Q-value and Modified Q′?",
      "artQRmr.s6.q2": "What are the five basic parameters of Bieniawski’s RMR89 system and why is an orientation adjustment added?",
      "artQRmr.s6.q3": "Can you convert Q directly to RMR using RMR ≈ 9 ln Q + 44?",
      "artQRmr.s6.q4": "Why can the same rock mass classify as “Poor” in the Q-System yet “Fair” in RMR89?",

      // Section 07: Companion Episode 05, Related Guides, Glossary & References
      "artQRmr.s7.kicker": "Section 07 · Companion Video & Glossary",
      "artQRmr.s7.title": "Episode 05 Video, Related Guides, Glossary & References",
      "artQRmr.ep.badge": "EP 05",
      "artQRmr.ep.meta": "~6 min · English · Rock Mass Classification",
      "artQRmr.ep.title": "Q-System, Q′ & RMR — How Rock Mass Classification Works",
      "artQRmr.ep.imgAlt": "Episode 05 schematic (not to scale) comparing Barton Q-System and Modified Q prime on the 0.001 to 1000 logarithmic scale against Bieniawski RMR89 five-parameter rating and the RMR ≈ 9 ln Q + 44 empirical correlation",
      "artQRmr.ep.ytSoon": "YouTube · Coming in 2027",
      "artQRmr.ep.liSoon": "LinkedIn · Coming in 2027",
      "artQRmr.ep.seriesBtn": "Explore Mining Terms Masterclass →",

      "artQRmr.guides.title": "Previous Guides in Mining Terms Masterclass",
      "artQRmr.guides.lead": "See how rock mass classification (Q / Q′ & RMR) connects directly to stope geometry, stability, dilution, and reserve conversion:",
      "artQRmr.guides.calcAll": "All 5 Interactive Tools →",
      "artQRmr.guides.ep01En": "EP 01 · What is Hydraulic Radius (HR) & ERF?",
      "artQRmr.guides.ep01Sub": "Stope wall geometry, spans & pillar sizing",
      "artQRmr.guides.ep02En": "EP 02 · What is Stability Number (N′)?",
      "artQRmr.guides.ep02Sub": "How Modified Q′ combines with A, B, and C factors",
      "artQRmr.guides.ep03En": "EP 03 · What is ELOS & Stope Dilution?",
      "artQRmr.guides.ep03Sub": "Wall overbreak, dilution denominators & head grade impact",
      "artQRmr.guides.ep04En": "EP 04 · Mineral Resources vs. Ore Reserves",
      "artQRmr.guides.ep04Sub": "JORC classification & geotechnical Modifying Factors",
      "artQRmr.guides.calcQEn": "Tool · Q / Q′ & RMR Calculator",
      "artQRmr.guides.calcQSub": "Live Episode 05 preset (Q = 2.50 · Basic RMR₈₉ = 59)",
      "artQRmr.guides.calcSnEn": "Tool · Stability Number (N′) Calculator",
      "artQRmr.guides.calcSnSub": "Carry Q′ directly into N′ = Q′ × A × B × C",

      "artQRmr.gloss.title": "Related Glossary Entries",
      "artQRmr.gloss.lead": "Jump straight to concise bilingual definitions in the 800-term glossary:",
      "artQRmr.gloss.allBtn": "Explore Full 800-Term Glossary →",

      "artQRmr.refs.kicker": "Public Textbook & Literature References",
      "artQRmr.refs.title": "Further Reading",
      "artQRmr.refs.disclaimer": "Disclaimer: This guide is an independent educational resource summarising public textbook frameworks for Barton’s Q-System and Bieniawski’s RMR89. All schematics are not to scale and all worked figures are purely fictional teaching numbers. It contains no company, mine, or proprietary data and must not be used as a substitute for qualified site-specific geotechnical engineering design or ground support prescriptions."
    },

    "zh-Hans": {
      // Document metadata
      "meta.title.articleQRmr": "什么是 Q 系统与 RMR？Q / Q′ 与 RMR89 岩体质量分级完整指南 | 杨志 Zhi (Alex) Yang",
      "meta.desc.articleQRmr": "基于 Barton Q 系统与 Bieniawski RMR89 公开教材的岩体质量分级双语指南：详解 Q 与修正 Q′ 公式及 0.001–1000 对数分级、RMR89 五项基础参数与产状修正及 I–V 级分类、RMR ≈ 9 ln Q + 44 经验相关的离散性局限、Q = Q′ = 2.5 与 RMR = 54 虚构教学算例与常见问题解答。",

      // Breadcrumb & Hero
      "artQRmr.bc.aria": "面包屑导航",
      "artQRmr.bc.home": "首页",
      "artQRmr.bc.series": "《矿业术语精讲》",
      "artQRmr.bc.current": "Q 系统与 RMR",

      "artQRmr.hero.kicker": "技术长文 · 配套《矿业术语精讲》第 05 集",
      "artQRmr.hero.title": "什么是 Q 系统与 RMR？岩体质量分级完整指南",
      "artQRmr.hero.lead": "基于公开 Barton Q 系统与 Bieniawski RMR89 岩土工程教材，系统拆解矿山与隧道工程中最经典的两套岩体质量分级体系：Q 与修正 Q′ 的六参数乘积公式及 0.001–1000 对数标尺、RMR₈₉ 五项基础参数加产状修正及 I–V 级分类、经验相关式 RMR ≈ 9 ln Q + 44 为何绝非精确换算，并配 Q = Q′ = 2.5 / RMR = 54 虚构教学算例、5 条常见误解与 FAQ。",

      "artQRmr.meta.authorLabel": "作者",
      "artQRmr.meta.authorVal": "杨志 Zhi (Alex) Yang · 高级岩土工程师",
      "artQRmr.meta.updatedLabel": "发布时间",
      "artQRmr.meta.updatedVal": "2027 年 1 月",
      "artQRmr.meta.readLabel": "阅读时长",
      "artQRmr.meta.readVal": "约 11 分钟",
      "artQRmr.meta.companion": "第 05 集 · Q / Q′ 与 RMR",

      "artQRmr.disclaimer": "独立科普指南：本文仅基于公开 Barton Q 系统（Barton et al., 1974；NGI, 2015）与 Bieniawski RMR89（1989）岩土教材编写，所有示意图均非按比例，文中所列算例参数均为虚构教学数字，不包含任何公司或矿山内部数据，不得作为具体工程岩土设计或支护方案依据。",

      // TOC & Sidebar
      "artQRmr.toc.header": "本页目录",
      "artQRmr.toc.mobileLabel": "跳转至章节",
      "artQRmr.toc.01": "Barton Q 系统与修正 Q′",
      "artQRmr.toc.02": "Bieniawski RMR₈₉ 与 I–V 分级",
      "artQRmr.toc.03": "双体系对比与 RMR ≈ 9 ln Q + 44",
      "artQRmr.toc.04": "虚构教学算例（Q = 2.5 / RMR = 54）",
      "artQRmr.toc.05": "常见误解（5 条）",
      "artQRmr.toc.06": "常见问题 FAQ",
      "artQRmr.toc.07": "第 05 集视频与参考文献",

      "artQRmr.aside.navAria": "文章导航与相关工具",

      "artQRmr.side.refHeader": "速查卡片",
      "artQRmr.side.refStatus": "第 05 集",
      "artQRmr.side.refNote": "Q′ 令 Jw = SRF = 1；RMR₈₉ 为 A1–A5 基础分叠加 A6 产状修正。虚构算例：Q = Q′ = 2.50（差）；基础 RMR 59 − 5 = 54（一般）。",
      "artQRmr.side.calcCta": "打开 Q / Q′ 与 RMR 计算器 →",

      "artQRmr.side.glossaryHeader": "相关术语词条",
      "artQRmr.side.glossaryAll": "浏览全部 800 条双语术语 →",

      // Section 01: Barton's Q-System & Q'
      "artQRmr.s1.kicker": "第一节 · Barton Q 系统与修正 Q′",
      "artQRmr.s1.title": "什么是 Barton Q 系统？它与修正 Q′ 有什么区别？",
      "artQRmr.s1.cardHeader": "Barton Q 系统与修正 Q′ 核心公式",
      "artQRmr.s1.cardBadge": "对数标尺 · 0.001–1000",
      "artQRmr.s1.tileQLabel": "完整 Q 值 · 巷道与支护分级",
      "artQRmr.s1.tileQpLabel": "修正 Q′ · 岩体固有质量口径",
      "artQRmr.s1.varRqd": "岩石质量指标（%）：长度 ≥ 100 mm 完整岩心占总进尺比例（按 NGI 惯例，RQD < 10% 时取名义值 10）",
      "artQRmr.s1.varJn": "节理组数系数（0.5 完整块状至 20 碎裂土状）——Jn 越大，岩体相对块度越小",
      "artQRmr.s1.varJr": "节理粗糙度系数（0.5 擦痕平直面至 4 不连续节理）——反映结构面摩擦与剪胀能力",
      "artQRmr.s1.varJa": "节理蚀变系数（0.75 紧密愈合至 20 厚层膨胀泥）——反映节理壁风化与软弱充填程度",
      "artQRmr.s1.varJw": "节理水折减系数（1.0 干燥或极少量渗水，低至 0.05 极端持续大涌水高压）",
      "artQRmr.s1.varSrf": "应力折减系数（0.5–1.0 有利中等应力，高至 20 及以上对应软弱挤压带或强岩爆工况）",

      "artQRmr.s1.figHeader": "图 01 · Barton Q 系统对数标尺岩体分级图（0.001 – 1000）",
      "artQRmr.s1.figScale": "示意图 — 非按比例",
      "artQRmr.s1.figSvgTitle": "示意图（非按比例）：展示 Barton Q 系统跨越 6 个数量级（0.001 异常差至 1000 特优）的九级对数标尺、三组物理比值及虚构算例落点 Q = Q′ = 2.5（差）",
      "artQRmr.s1.svgTopLabel": "BARTON Q 系统 · 对数标尺岩体质量九级分类（0.001 – 1000）",
      "artQRmr.s1.svgPinTop": "虚构算例 · Q = Q′ = 2.50",
      "artQRmr.s1.svgPinSub": "差岩体区间（1 ≤ Q < 4）",
      "artQRmr.s1.svgB1": "异常差",
      "artQRmr.s1.svgB2": "极差",
      "artQRmr.s1.svgB3": "很差",
      "artQRmr.s1.svgB4": "差",
      "artQRmr.s1.svgB5": "一般",
      "artQRmr.s1.svgB6": "良好",
      "artQRmr.s1.svgB7": "很好",
      "artQRmr.s1.svgB8": "极好",
      "artQRmr.s1.svgB9": "特优",
      "artQRmr.s1.svgDirLeft": "← 异常差（断层碎裂 / 强烈挤压变形）",
      "artQRmr.s1.svgDirRight": "特优岩体（完整块状坚硬岩体） →",
      "artQRmr.s1.svgQ1Title": "岩体相对块度",
      "artQRmr.s1.svgQ1Sub": "岩心 RQD ÷ 节理组数",
      "artQRmr.s1.svgQ1Ex": "算例：80 / 12 = 6.67",
      "artQRmr.s1.svgQ2Title": "结构面抗剪特性",
      "artQRmr.s1.svgQ2Sub": "粗糙度 ÷ 蚀变与充填",
      "artQRmr.s1.svgQ2Ex": "算例：1.5 / 4 = 0.375",
      "artQRmr.s1.svgQ3Title": "有效应力与水文",
      "artQRmr.s1.svgQ3Sub": "水折减系数 ÷ 应力系数",
      "artQRmr.s1.svgQ3Ex": "算例：1.0 / 1.0 = 1.00",
      "artQRmr.s1.svgQpBar": "修正 Q′ = (RQD / Jn) × (Jr / Ja) · 剥离应力与水文后的岩体固有质量",
      "artQRmr.s1.svgQOnly": "在 Q′ 中固定取 1.0 / 1.0",
      "artQRmr.s1.svgFooter": "示意图 — 非按比例 · 依据 Barton, Lien & Lunde (1974) / NGI (2015)",
      "artQRmr.s1.figCap": "图 1（示意图 — 非按比例）：Barton Q 系统横跨 0.001–1000 六个对数量级的九级岩体分类及构成 Q 与修正 Q′ 的三组物理比值。虚构教学算例（Q = Q′ = 2.50）落在“差（1–4）”区间。",

      "artQRmr.s1.t1Header": "表 1 · Barton Q 系统九级岩体质量分级表（0.001 – 1000）",
      "artQRmr.s1.t1Badge": "NGI · 九级分类",
      "artQRmr.s1.colRange": "Q / Q′ 数值范围",
      "artQRmr.s1.colClass": "岩体质量等级",
      "artQRmr.s1.colDesc": "典型地质特征（公开教材示意）",
      "artQRmr.s1.c1Name": "特优（Exceptionally Good）",
      "artQRmr.s1.c1Desc": "完整块状、无节理或紧密愈合的坚硬岩体，应力条件有利",
      "artQRmr.s1.c2Name": "极好（Extremely Good）",
      "artQRmr.s1.c2Desc": "节理极稀疏、粗糙未蚀变，块体互锁能力极强",
      "artQRmr.s1.c3Name": "很好（Very Good）",
      "artQRmr.s1.c3Desc": "大间距、洁净粗糙结构面发育的坚硬完整围岩",
      "artQRmr.s1.c4Name": "良好（Good）",
      "artQRmr.s1.c4Desc": "中等节理发育，节理壁面洁净或仅轻微表面染色",
      "artQRmr.s1.c5Name": "一般（Fair）",
      "artQRmr.s1.c5Desc": "多组节理切割，或伴中等节理蚀变与中等应力水文条件",
      "artQRmr.s1.c6Name": "差（Poor · 虚构算例 Q = 2.5）",
      "artQRmr.s1.c6Desc": "多组节理加随机节理切割、含低摩阻黏土涂层或较高应力/渗水",
      "artQRmr.s1.c7Name": "很差（Very Poor）",
      "artQRmr.s1.c7Desc": "强烈裂隙化岩体、含泥剪切带、较大涌水或高应力片帮",
      "artQRmr.s1.c8Name": "极差（Extremely Poor）",
      "artQRmr.s1.c8Desc": "密集破碎软弱带、较厚断层泥或明显挤压变形围岩",
      "artQRmr.s1.c9Name": "异常差（Exceptionally Poor）",
      "artQRmr.s1.c9Desc": "断层碎裂核、厚层膨胀泥或严重挤压/强岩爆极端围岩",
      "artQRmr.s1.t1Note": "分级边界整理自 Barton, Lien & Lunde (1974) 与 NGI (2015) 手册。由于 Q 标尺为对数尺度，每跨越一个数量级都对应岩体块度、结构面抗剪强度或应力/水文条件的显著变化。",

      // Section 02: Bieniawski RMR89
      "artQRmr.s2.kicker": "第二节 · Bieniawski RMR₈₉ 体系",
      "artQRmr.s2.title": "Bieniawski RMR₈₉：五项基础参数、产状修正与 I–V 级分类",
      "artQRmr.s2.t2Header": "表 2 · Bieniawski RMR₈₉ 评分参数与权重分配",
      "artQRmr.s2.t2Badge": "五项基础 + A6 产状修正",
      "artQRmr.s2.colCode": "编号",
      "artQRmr.s2.colParam": "RMR₈₉ 评分参数",
      "artQRmr.s2.colWeight": "分值范围",
      "artQRmr.s2.colMeasure": "现场编录与测试内容",
      "artQRmr.s2.p1Name": "完整岩石强度（UCS）",
      "artQRmr.s2.p1Desc": "完整岩石单轴抗压强度（< 1 MPa 至 > 250 MPa）或点荷载强度指数",
      "artQRmr.s2.p2Name": "钻孔岩心质量（RQD）",
      "artQRmr.s2.p2Desc": "按五个区间计分的岩石质量指标（< 25% 得 3 分，90–100% 得 20 分）",
      "artQRmr.s2.p3Name": "节理/结构面间距",
      "artQRmr.s2.p3Desc": "结构面平均间距（< 60 mm 得 5 分，> 2.0 m 得 20 分）",
      "artQRmr.s2.p4Name": "节理/结构面状态",
      "artQRmr.s2.p4Desc": "权重最高单项：综合评定延展性、张开度、粗糙度、充填物/断层泥与壁面风化程度",
      "artQRmr.s2.p5Name": "地下水条件",
      "artQRmr.s2.p5Desc": "每 10 m 巷道涌水量、裂隙水压比或总体干湿状态（完全干燥 15 分 → 涌水 0 分）",
      "artQRmr.s2.p6Name": "结构面方向调整（产状修正）",
      "artQRmr.s2.p6Desc": "按主控结构面走向/倾角与开挖轴线关系扣分（*隧道与矿山巷道：0、−2、−5、−10、−12）",
      "artQRmr.s2.t2Note": "基础 RMR₈₉ = A1 + A2 + A3 + A4 + A5（满分 100 分）；修正后 RMR₈₉ = 基础 RMR₈₉ + A6。Bieniawski (1989) 对基础（0 至 −25）与边坡（0 至 −60）另列有更大幅度的产状扣分表。",

      "artQRmr.s2.figHeader": "图 02 · RMR₈₉ 参数构成与虚构教学算例得分拆解",
      "artQRmr.s2.figScale": "虚构算例 · 示意图 — 非按比例",
      "artQRmr.s2.figSvgTitle": "示意图（非按比例）：对比 RMR89 满分 100 分五参数权重结构（A1 岩石强度 15、A2 RQD 20、A3 间距 20、A4 节理状态 30、A5 地下水 15）与虚构教学岩体得分（基础分 59 扣减 A6 产状修正 5 分得 54 分，III 级一般岩体）",
      "artQRmr.s2.svgTopLabel": "BIENIAWSKI RMR₈₉ · 五项基础参数构成（0–100）与方向调整（A6）",
      "artQRmr.s2.svgMaxLabel": "基础 RMR₈₉ 满分权重构成（合计 100 分）",
      "artQRmr.s2.svgMaxA1": "A1 强度 · 15",
      "artQRmr.s2.svgMaxA2": "A2 RQD · 20",
      "artQRmr.s2.svgMaxA3": "A3 间距 · 20",
      "artQRmr.s2.svgMaxA4": "A4 节理状态 · 30（权重最高）",
      "artQRmr.s2.svgMaxA5": "A5 地下水 · 15",
      "artQRmr.s2.svgExLabel": "虚构教学算例 · 基础分 59 − 5（A6 方向调整）= 54（III 级 · 一般岩体）",
      "artQRmr.s2.svgBasicVal": "基础 RMR₈₉ = 59 / 100",
      "artQRmr.s2.svgA6Val": "A6 = −5 分（一般产状）→ 54 分",
      "artQRmr.s2.svgC5": "V 级 · 极差",
      "artQRmr.s2.svgC4": "IV 级 · 差",
      "artQRmr.s2.svgC3": "III 级 · 一般",
      "artQRmr.s2.svgC2": "II 级 · 良好",
      "artQRmr.s2.svgC1": "I 级 · 极好",
      "artQRmr.s2.svgK1Top": "A1 · 岩石强度",
      "artQRmr.s2.svgK1Sub": "UCS 120 MPa",
      "artQRmr.s2.svgK2Top": "A2 · RQD",
      "artQRmr.s2.svgK2Sub": "钻孔岩心 80%",
      "artQRmr.s2.svgK3Top": "A3 · 节理间距",
      "artQRmr.s2.svgK3Sub": "0.40 m（0.2–0.6）",
      "artQRmr.s2.svgK4Top": "A4 · 节理状态",
      "artQRmr.s2.svgK4Sub": "含黏土涂层节理",
      "artQRmr.s2.svgK5Top": "A5 · 地下水",
      "artQRmr.s2.svgK5Sub": "潮湿（<10 L/min）",
      "artQRmr.s2.svgFooter": "虚构教学数字 · 示意图 — 非按比例 · 依据 Bieniawski (1989)",
      "artQRmr.s2.figCap": "图 2（虚构教学算例，示意图 — 非按比例）：对比基础 RMR₈₉ 满分 100 分的五参数权重与同一虚构岩体实际得分（A1 = 12、A2 = 17、A3 = 10、A4 = 10、A5 = 10 → 基础 RMR₈₉ = 59），再叠加 −5 分方向调整（A6）后得到最终 RMR₈₉ = 54，归入 III 级（一般岩体，41–60）。",

      "artQRmr.s2.t3Header": "表 3 · Bieniawski RMR₈₉ 岩体质量五级分类表（I–V 级）",
      "artQRmr.s2.t3Badge": "BIENIAWSKI (1989)",
      "artQRmr.s2.colCls": "岩体级别",
      "artQRmr.s2.colScore": "RMR₈₉ 总分",
      "artQRmr.s2.colDescName": "质量描述",
      "artQRmr.s2.colMeaning": "公开教材典型岩体特征概览",
      "artQRmr.s2.r1Cls": "I 级",
      "artQRmr.s2.r1Desc": "极好岩体（Very Good）",
      "artQRmr.s2.r1Note": "完整岩石强度高、节理间距宽、节理面粗糙闭合未风化、干燥无渗水",
      "artQRmr.s2.r2Cls": "II 级",
      "artQRmr.s2.r2Desc": "良好岩体（Good）",
      "artQRmr.s2.r2Note": "中等裂隙化的坚硬岩体，块体互锁较好，风化与渗水轻微",
      "artQRmr.s2.r3Cls": "III 级",
      "artQRmr.s2.r3Desc": "一般岩体（Fair · 算例 54 分）",
      "artQRmr.s2.r3Note": "中等破碎岩体，结构面充填涂层、间距或产状对局部稳定性影响显著",
      "artQRmr.s2.r4Cls": "IV 级",
      "artQRmr.s2.r4Desc": "差岩体（Poor）",
      "artQRmr.s2.r4Note": "节理密集且风化/含泥较重，或伴随较明显地下水渗流",
      "artQRmr.s2.r5Cls": "V 级",
      "artQRmr.s2.r5Desc": "极差岩体（Very Poor）",
      "artQRmr.s2.r5Note": "强烈剪切、软弱或断层泥主导围岩，无支护自稳时间极短",
      "artQRmr.s2.t3Note": "I–V 级划分依据 Bieniawski (1989)。公开教材同时给出各等级对应的概念性自稳时间及黏聚力/内摩擦角经验参考范围，但工程支护设计必须结合现场实测单独论证。",

      // Section 03: Correlation & Comparison
      "artQRmr.s3.kicker": "第三节 · 双体系对比与经验相关",
      "artQRmr.s3.title": "Q 与 RMR 核心差异及经验公式 RMR ≈ 9 ln Q + 44 的适用边界",
      "artQRmr.s3.cardHeader": "公开文献 Q–RMR 经验相关式（大离散度，非精确换算）",
      "artQRmr.s3.cardBadge": "仅作粗略参考",
      "artQRmr.s3.tileB76": "Bieniawski (1976) · 经典经验式",
      "artQRmr.s3.tileB95": "Barton (1995) · 常用对数变体",
      "artQRmr.s3.varLn": "自然对数（以 e 为底）——例如 ln(2.5) ≈ 0.9163，代入得 9 × 0.9163 + 44 ≈ 52.2",
      "artQRmr.s3.varScatter": "公开实测数据库中的典型散点带宽——约对应 Q 值相差一整个数量级",
      "artQRmr.s3.insightTitle": "重要警示——大离散度经验相关，绝不可当精确换算使用",

      "artQRmr.s3.t4Header": "表 4 · Barton Q、修正 Q′ 与 Bieniawski RMR₈₉ 结构化对比",
      "artQRmr.s3.t4Badge": "双体系机理差异",
      "artQRmr.s3.colFeat": "对比维度",
      "artQRmr.s3.colQ": "完整 Q 值",
      "artQRmr.s3.colQp": "修正 Q′",
      "artQRmr.s3.colRmr": "Bieniawski RMR₈₉",
      "artQRmr.s3.f1Name": "标尺与运算",
      "artQRmr.s3.f1Q": "0.001–1000 对数标尺（连乘）",
      "artQRmr.s3.f1Qp": "对数标尺（前四参数连乘）",
      "artQRmr.s3.f1Rmr": "0–100 线性标尺（分值累加）",
      "artQRmr.s3.f2Name": "完整岩石强度",
      "artQRmr.s3.f2Q": "间接体现（通过 SRF 中 σc/σ1）",
      "artQRmr.s3.f2Qp": "不含于 Q′（在 N′ 应力因子 A 中考虑）",
      "artQRmr.s3.f2Rmr": "显式计分（A1：0–15 分）",
      "artQRmr.s3.f3Name": "块度 / 裂隙",
      "artQRmr.s3.f3Q": "RQD / Jn（节理组数）",
      "artQRmr.s3.f3Qp": "RQD / Jn（节理组数）",
      "artQRmr.s3.f3Rmr": "RQD（A2）+ 节理间距（A3）",
      "artQRmr.s3.f4Name": "节理面状态",
      "artQRmr.s3.f4Q": "Jr / Ja（粗糙度与蚀变充填）",
      "artQRmr.s3.f4Qp": "Jr / Ja（粗糙度与蚀变充填）",
      "artQRmr.s3.f4Rmr": "结构面状态综合分（A4：0–30 分）",
      "artQRmr.s3.f5Name": "地应力与水",
      "artQRmr.s3.f5Q": "两者均显式计入（Jw / SRF）",
      "artQRmr.s3.f5Qp": "固定取 Jw = 1、SRF = 1",
      "artQRmr.s3.f5Rmr": "地下水显式计分（A5）；无地应力项",
      "artQRmr.s3.f6Name": "结构面产状",
      "artQRmr.s3.f6Q": "未单独设置产状项",
      "artQRmr.s3.f6Qp": "不含于 Q′（在 N′ 节理因子 B 中考虑）",
      "artQRmr.s3.f6Rmr": "显式产状扣分（A6：0 至 −12*）",
      "artQRmr.s3.f7Name": "典型矿山用途",
      "artQRmr.s3.f7Q": "开拓巷道支护分级（Q 支护图）",
      "artQRmr.s3.f7Qp": "空场采场修正稳定数 N′ 核心输入",
      "artQRmr.s3.f7Rmr": "通用岩体分级、GSI 估算与跨度参考",
      "artQRmr.s3.t4Note": "*此处 A6 范围为隧道与地下矿山巷道口径（0 至 −12）。两套分级体系共同构成矿山岩土设计基石，向上游衔接支护布置、合理采场跨度与采矿转换因素。",

      // Section 04: Fictional Worked Example
      "artQRmr.s4.kicker": "第四节 · 虚构教学算例",
      "artQRmr.s4.title": "同一岩体双体系演练：Q = Q′ = 2.5（差）vs. RMR₈₉ = 54（一般）",
      "artQRmr.s4.workedHeader": "虚构教学分步复算——同一岩体的 Q / Q′ 与 RMR₈₉",
      "artQRmr.s4.workedBadge": "虚构教学示意",
      "artQRmr.s4.step1Tag": "第 01 步",
      "artQRmr.s4.step1Title": "由相对块度（RQD / Jn）与抗剪特性（Jr / Ja）计算 Q′",
      "artQRmr.s4.step2Tag": "第 02 步",
      "artQRmr.s4.step2Title": "乘以水文与应力比值（Jw / SRF）得到完整 Q 值",
      "artQRmr.s4.step3Tag": "第 03 步",
      "artQRmr.s4.step3Title": "累加基础 RMR₈₉（A1–A5）并施加方向调整（A6）",
      "artQRmr.s4.step4Tag": "第 04 步",
      "artQRmr.s4.step4Title": "用经验公式（RMR ≈ 9 ln Q + 44）与直接评分交叉核对",
      "artQRmr.s4.mQp": "修正 Q′",
      "artQRmr.s4.mQpVal": "2.50 · 差",
      "artQRmr.s4.mQ": "Barton Q 值",
      "artQRmr.s4.mQVal": "2.50 · 差",
      "artQRmr.s4.mBasic": "基础 RMR₈₉",
      "artQRmr.s4.mAdj": "修正后 RMR₈₉",
      "artQRmr.s4.mAdjVal": "54 · 一般（III 级）",

      "artQRmr.s4.t5Header": "表 5 · 虚构教学算例双体系逐项复算台账",
      "artQRmr.s4.t5Badge": "虚构算例 · 逐项可复算",
      "artQRmr.s4.colSys": "分级体系",
      "artQRmr.s4.colInput": "评分参数与虚构现场编录描述",
      "artQRmr.s4.colVal": "取值 / 单项分",
      "artQRmr.s4.colContrib": "分项比值 / 累计得分",
      "artQRmr.s4.l1Input": "RQD = 80%（良好岩心）· Jn = 12（3 组节理 + 随机节理）",
      "artQRmr.s4.l2Input": "Jr = 1.5（粗糙平直面）· Ja = 4（低摩阻软化黏土薄膜）",
      "artQRmr.s4.l3Input": "Jw = 1.0（局部极少渗水 < 5 L/min）· SRF = 1.0（有利中等应力）",
      "artQRmr.s4.l3Out": "Q = Q′ = 2.50（差）",
      "artQRmr.s4.l4Input": "A1 完整岩石 UCS = 120 MPa（100–250 MPa 区间）",
      "artQRmr.s4.l4Out": "累计基础分：12",
      "artQRmr.s4.l5Input": "A2 钻孔岩心 RQD = 80%（75–90% 区间）",
      "artQRmr.s4.l5Out": "累计基础分：29",
      "artQRmr.s4.l6Input": "A3 结构面间距 = 0.40 m（0.2–0.6 m 区间）",
      "artQRmr.s4.l6Out": "累计基础分：39",
      "artQRmr.s4.l7Input": "A4 节理状态：含黏土涂层 / 断层泥 < 5 mm 或张开 1–5 mm 贯通",
      "artQRmr.s4.l7Out": "累计基础分：49",
      "artQRmr.s4.l8Input": "A5 地下水：潮湿状态（局部渗水量 < 10 L/min）",
      "artQRmr.s4.l8Out": "基础 RMR₈₉ = 59",
      "artQRmr.s4.l9Input": "A6 结构面方向调整：相对矿山巷道轴线呈“一般”产状",
      "artQRmr.s4.l9Val": "−5 分",
      "artQRmr.s4.l9Out": "修正 RMR₈₉ = 54（一般）",
      "artQRmr.s4.t5Note": "以上全部参数均为教学目的编制的虚构数字，并与站内互动版《Q / Q′ 与 RMR 计算器》默认预设“第 5 集算例”完全一致，便于随时动手复算敏感性。",

      "artQRmr.s4.ctaKicker": "配套互动工具 · 已预置第 05 集算例",
      "artQRmr.s4.ctaTitle": "在《Q / Q′ 与 RMR 计算器》中实时试算 Q = 2.50 与基础 RMR₈₉ = 59",
      "artQRmr.s4.ctaDesc": "同屏拖动 RQD、Jn、Jr、Ja、Jw、SRF 及 Bieniawski A1–A5 滑杆，实时观察 Q、Q′、基础 RMR₈₉ 与经验换算值的联动变化。",
      "artQRmr.s4.ctaBtn": "打开 Q / Q′ 与 RMR 计算器 →",

      // Section 05: Common Misconceptions
      "artQRmr.s5.kicker": "第五节 · 避坑指南",
      "artQRmr.s5.title": "关于 Q 系统与 RMR 的五个常见误解",
      "artQRmr.s5.m1Title": "把完整 Q 值而非修正 Q′ 直接代入稳定数（N′）公式",
      "artQRmr.s5.m2Title": "把 RMR ≈ 9 ln Q + 44 当成精确单位换算公式",
      "artQRmr.s5.m3Title": "岩心 RQD = 0% 时直接代入 0 计算 Q 值",
      "artQRmr.s5.m4Title": "混用基础 RMR₈₉ 与产状修正后 RMR₈₉（或混用 1976 与 1989 评分表）",
      "artQRmr.s5.m5Title": "以为单个 Q 或 RMR 分数就能替代运动学与地应力支护设计",

      // Section 06: FAQ (4 Items)
      "artQRmr.s6.kicker": "第六节 · 常见问题",
      "artQRmr.s6.title": "常见问题解答（FAQ）",
      "artQRmr.s6.q1": "Barton 完整 Q 值与修正 Q′ 有什么区别？",
      "artQRmr.s6.q2": "Bieniawski RMR89 的五项基础参数是什么？为什么要再叠加结构面方向调整？",
      "artQRmr.s6.q3": "可以用 RMR ≈ 9 ln Q + 44 把 Q 值直接换算成 RMR 吗？",
      "artQRmr.s6.q4": "为什么同一岩体在 Q 系统中评为“差（Poor）”，在 RMR89 中却评为“一般（Fair）”？",

      // Section 07: Companion Episode 05, Related Guides, Glossary & References
      "artQRmr.s7.kicker": "第七节 · 配套视频与术语",
      "artQRmr.s7.title": "第 05 集视频、关联长文、术语表与参考文献",
      "artQRmr.ep.badge": "第 05 集",
      "artQRmr.ep.meta": "约 6 分钟 · 英文 · 岩体质量分级",
      "artQRmr.ep.title": "Q 系统、Q′ 与 RMR——岩体质量分级如何落地应用",
      "artQRmr.ep.imgAlt": "第 05 集示意图（非按比例）：对比 Barton Q 系统与修正 Q′ 在 0.001–1000 对数标尺上的分级、Bieniawski RMR89 五参数评分构成及经验相关式 RMR ≈ 9 ln Q + 44",
      "artQRmr.ep.ytSoon": "YouTube · 2027 年上线",
      "artQRmr.ep.liSoon": "LinkedIn · 2027 年上线",
      "artQRmr.ep.seriesBtn": "前往《矿业术语精讲》系列页面 →",

      "artQRmr.guides.title": "《矿业术语精讲》前四篇配套技术长文与工具",
      "artQRmr.guides.lead": "串联岩体质量分级（Q / Q′ 与 RMR）如何向上游贯通采场几何、稳定性、超挖贫化与储量转换：",
      "artQRmr.guides.calcAll": "浏览全部 5 款互动工具 →",
      "artQRmr.guides.ep01En": "第 01 集 · 什么是水力半径（HR）与 ERF？",
      "artQRmr.guides.ep01Sub": "采场暴露面几何、跨度尺度与矿柱尺寸",
      "artQRmr.guides.ep02En": "第 02 集 · 什么是稳定数（N′）？",
      "artQRmr.guides.ep02Sub": "修正 Q′ 如何与应力 A、节理 B、重力 C 因子组合",
      "artQRmr.guides.ep03En": "第 03 集 · 什么是 ELOS 与采场贫化？",
      "artQRmr.guides.ep03Sub": "壁面超挖厚度、双贫化分母口径与品位稀释",
      "artQRmr.guides.ep04En": "第 04 集 · 矿产资源量与矿石储量有什么区别？",
      "artQRmr.guides.ep04Sub": "JORC 分类阶梯与岩土采矿转换因素",
      "artQRmr.guides.calcQEn": "工具 · Q / Q′ 与 RMR 互动计算器",
      "artQRmr.guides.calcQSub": "内置第 05 集算例（Q = 2.50 · 基础 RMR₈₉ = 59）",
      "artQRmr.guides.calcSnEn": "工具 · 稳定数（N′）计算器",
      "artQRmr.guides.calcSnSub": "将 Q′ 直接带入 N′ = Q′ × A × B × C 试算",

      "artQRmr.gloss.title": "相关双语术语词条",
      "artQRmr.gloss.lead": "点击下方词条，直接跳转至 800 条双语术语表对应条目：",
      "artQRmr.gloss.allBtn": "浏览完整 800 条双语术语表 →",

      "artQRmr.refs.kicker": "公开教材与经典文献",
      "artQRmr.refs.title": "延伸阅读与参考文献",
      "artQRmr.refs.disclaimer": "免责声明：本文为独立教育科普文章，仅整理 Barton Q 系统与 Bieniawski RMR89 公开岩土工程教材中的通用框架；所有示意图均非按比例，算例数字全部为虚构教学数字，不包含任何公司、矿山或内部数据，不得替代具备资质的现场岩土工程设计与支护论证。"
    }
  };

  /**
   * Trusted static HTML strings for prose paragraphs and FAQ answers that include
   * semantic inline emphasis, code spans, and verified internal links.
   */
  var ARTICLE_HTML = {
    en: {
      "artQRmr.s1.p1":
        "In underground mining and civil tunnelling, geotechnical engineers rarely design around intact laboratory cores alone; they design around the fractured <strong><a href=\"../../mining-terms.html#term-rock-mass\">rock mass</a></strong> — intact rock blocks cut by joints, bedding, shears, and faults. Two landmark empirical classification frameworks turn field <a href=\"../../mining-terms.html#term-core-logging\">core logging</a> and face mapping into structured ratings: Barton’s <strong><a href=\"../../mining-terms.html#term-q-system\">Q-System</a></strong> (Norwegian Geotechnical Institute, 1974) and Bieniawski’s <strong><a href=\"../../mining-terms.html#term-rmr\">Rock Mass Rating (RMR)</a></strong> (1973, updated to RMR<sub>89</sub> in 1989).",
      "artQRmr.s1.p2":
        "Developed by Barton, Lien &amp; Lunde (1974) and maintained in the NGI (2015) handbook, the <strong>Q-System</strong> multiplies three physically meaningful quotients across a six-decade logarithmic scale from <code>0.001</code> to <code>1000</code>: relative block size (<code><a href=\"../../mining-terms.html#term-rqd\">RQD</a> / J<sub>n</sub></code>, where NGI convention substitutes a nominal <code>RQD = 10</code> whenever core RQD is below 10% so <code>Q</code> never collapses to zero), inter-block <a href=\"../../mining-terms.html#term-shear-strength\">shear strength</a> (<code>J<sub>r</sub> / J<sub>a</sub></code>), and active <a href=\"../../mining-terms.html#term-groundwater\">groundwater</a> and <a href=\"../../mining-terms.html#term-in-situ-stress\">stress</a> (<code>J<sub>w</sub> / SRF</code>).",
      "artQRmr.s1.p3":
        "In underground open-stope design, you will often see a closely related quantity written with a prime: <strong>Modified Q′</strong>. Introduced inside the Mathews et al. (1981) / Potvin (1988) Stability Graph Method, <code>Q′</code> sets <code>J<sub>w</sub> = 1.0</code> and <code>SRF = 1.0</code>, leaving <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code>. That stripped-back version isolates intrinsic rock mass competency so that when <code>Q′</code> feeds into <a href=\"../what-is-stability-number/\">Modified Stability Number (N′ = Q′ × A × B × C)</a>, mining-induced <a href=\"../../mining-terms.html#term-stope\">stope</a> stress is counted once through Factor <code>A</code> rather than double-counted through <code>SRF</code>.",

      "artQRmr.s2.p1":
        "Whereas Barton’s Q-System multiplies ratios on a logarithmic axis, Bieniawski’s <strong><a href=\"../../mining-terms.html#term-rmr\">Rock Mass Rating (RMR)</a></strong> — first introduced in 1973 and revised most widely in the <strong>1989 edition (RMR<sub>89</sub>)</strong> — adds point scores on a linear <strong>0 to 100</strong> scale. Five measurable field parameters (<code>A1</code> through <code>A5</code>) sum to give the <strong>Basic RMR<sub>89</sub></strong>, representing the rock mass before accounting for the direction of a specific excavation.",
      "artQRmr.s2.p2":
        "Once the excavation axis is known, a sixth term — the <strong>rating adjustment for <a href=\"../../mining-terms.html#term-discontinuity\">discontinuity</a> orientation (<code>A6</code>)</strong> — subtracts a negative penalty based on how dominant joint <a href=\"../../mining-terms.html#term-strike\">strike</a> and <a href=\"../../mining-terms.html#term-dip\">dip</a> intersect the opening. In Bieniawski’s (1989) table for tunnels and mines, <code>A6</code> ranges from <code>0</code> (very favourable), <code>−2</code> (favourable), <code>−5</code> (fair), and <code>−10</code> (unfavourable) down to <code>−12</code> (very unfavourable), with separate adjustment tables published for foundations and slopes.",

      "artQRmr.s3.p1":
        "Because many mining operations log both <a href=\"../../mining-terms.html#term-q-system\">Q</a> and <a href=\"../../mining-terms.html#term-rmr\">RMR</a> (and often derive <a href=\"../../mining-terms.html#term-gsi\">GSI</a> for Hoek-Brown rock mass strength modelling), engineers frequently compare the two indices. The best-known published empirical correlation is <strong>Bieniawski (1976)</strong>, <code>RMR ≈ 9 ln Q + 44</code> (with <strong>Barton, 1995</strong> later proposing <code>RMR ≈ 15 log₁₀ Q + 50</code> as an alternative fit).",
      "artQRmr.s3.insightBody":
        "<strong><code>RMR ≈ 9 ln Q + 44</code> is NOT a unit conversion</strong> like metres to feet. Published case-history plots show huge scatter — routinely <strong>±15 to ±20 RMR points</strong> (or an entire order of magnitude in <code>Q</code>) around the best-fit line. The mismatch is structural: RMR explicitly scores <a href=\"../../mining-terms.html#term-intact-rock\">intact rock</a> <a href=\"../../mining-terms.html#term-ucs\">UCS</a>, <a href=\"../../mining-terms.html#term-joint-spacing\">joint spacing</a>, and excavation orientation (<code>A6</code>) while omitting an explicit active stress parameter, whereas Q explicitly scores <a href=\"../../mining-terms.html#term-joint-set\">joint set</a> number (<code>J<sub>n</sub></code>) and active stress (<code>SRF</code>) without a standalone intact UCS score. Use the correlation only as a rough cross-check — never substitute it for independent field logging and rating.",
      "artQRmr.s3.p2":
        "In practice, rock mass classification sits at the base of the entire underground geotechnical workflow covered across <strong>Mining Terms Masterclass</strong>: <code>Q</code> guides development <a href=\"../../mining-terms.html#term-ground-support\">ground support</a> (<a href=\"../../mining-terms.html#term-rock-bolt\">rock bolts</a>, <a href=\"../../mining-terms.html#term-shotcrete\">shotcrete</a>, and <a href=\"../../mining-terms.html#term-cable-bolt\">cable bolts</a>), <code>Q′</code> feeds directly into <a href=\"../what-is-stability-number/\">Modified Stability Number (N′)</a> (Episode 02) paired with <a href=\"../what-is-hydraulic-radius/\">Hydraulic Radius (HR) &amp; ERF</a> (Episode 01) to evaluate feasible stope spans, those spans govern post-mining overbreak tracked by <a href=\"../what-is-elos/\">ELOS &amp; Stope Dilution</a> (Episode 03), and all of these geotechnical constraints enter the <a href=\"../../mining-terms.html#term-modifying-factors\">Modifying Factors</a> governing <a href=\"../resource-vs-reserve/\">Mineral Resources vs. Ore Reserves</a> (Episode 04).",

      "artQRmr.s4.p1":
        "To see how both systems score the exact same rock mass, consider a <strong>purely fictional teaching example</strong> (not drawn from any real mine, orebody, or project). Imagine a hard-rock underground drive intersecting strong intact host rock (<code><a href=\"../../mining-terms.html#term-ucs\">UCS</a> = 120 MPa</code>) with good core recovery (<code><a href=\"../../mining-terms.html#term-rqd\">RQD</a> = 80%</code>), cut by three <a href=\"../../mining-terms.html#term-joint-set\">joint sets</a> plus random joints (<code>J<sub>n</sub> = 12</code>) spaced around <code>0.40 m</code> apart. The planar, slightly rough joints carry thin low-friction clay/chlorite coatings (<code>J<sub>r</sub> = 1.5</code>, <code>J<sub>a</sub> = 4</code>; RMR <code>A4 = 10</code>). Ground conditions are damp with minor local seepage (<code>J<sub>w</sub> = 1.0</code>; RMR <code>A5 = 10</code>), stress is medium and favourable (<code>SRF = 1.0</code>), and dominant joint orientation relative to the drive axis is <em>fair</em> (<code>A6 = −5</code>).",
      "artQRmr.s4.step1Eq":
        "RQD / J<sub>n</sub> = 80 ÷ 12 = 6.67 · J<sub>r</sub> / J<sub>a</sub> = 1.5 ÷ 4 = 0.375 → Q′ = (80 / 12) × (1.5 / 4) = <span class=\"eq-result\">2.50</span>",
      "artQRmr.s4.step2Eq":
        "J<sub>w</sub> / SRF = 1.0 ÷ 1.0 = 1.00 → Q = 2.50 × 1.00 = <span class=\"eq-result\">2.50 (Poor: 1–4)</span>",
      "artQRmr.s4.step3Eq":
        "Basic = 12 (A1) + 17 (A2) + 10 (A3) + 10 (A4) + 10 (A5) = 59 → Adjusted = 59 − 5 = <span class=\"eq-result\">54 (Class III · Fair)</span>",
      "artQRmr.s4.step4Eq":
        "9 × ln(2.5) + 44 = 9 × 0.9163 + 44 = <span class=\"eq-result\">52.2</span> (≈ 52 vs. direct Basic 59 / Adjusted 54 — showing empirical spread)",
      "artQRmr.s4.workedNote":
        "<strong>Stress-contrast note (fictional):</strong> Why did <code>Q = Q′ = 2.50</code> here? Only because <code>J<sub>w</sub> = 1</code> and <code>SRF = 1</code>. If deeper mining elevated stress to <code>SRF = 5.0</code> (moderate <a href=\"../../mining-terms.html#term-slabbing\">slabbing</a>) and increased water inflow to <code>J<sub>w</sub> = 0.66</code>, intrinsic <strong><code>Q′</code> would remain 2.50</strong> while full <strong><code>Q</code> would plunge to <code>2.50 × (0.66 / 5.0) = 0.33</code> (Very Poor)</strong> — immediately flagging heavier <a href=\"../../mining-terms.html#term-ground-support\">ground support</a> needs.",

      "artQRmr.s5.m1Body":
        "In the <a href=\"../what-is-stability-number/\">Modified Stability Number (N′ = Q′ × A × B × C)</a>, mining-induced stress is already captured through Factor <code>A</code>. Substituting full <a href=\"../../mining-terms.html#term-q-system\">Q</a> (which includes <code>SRF</code>) double-counts stress and artificially suppresses <code>N′</code>. Always set <code>J<sub>w</sub> = 1</code> and <code>SRF = 1</code> when computing <code>Q′</code> for open-stope stability graphs.",
      "artQRmr.s5.m2Body":
        "Converting a single <code>Q</code> value into <code>RMR</code> (or vice versa) with <code>RMR ≈ 9 ln Q + 44</code> hides large geological scatter because intact <a href=\"../../mining-terms.html#term-ucs\">UCS</a>, <a href=\"../../mining-terms.html#term-joint-spacing\">joint spacing</a>, <a href=\"../../mining-terms.html#term-in-situ-stress\">in-situ stress</a>, and orientation enter the two systems differently. Always log core and rock faces directly into each rating table rather than back-calculating design inputs through an empirical trend line.",
      "artQRmr.s5.m3Body":
        "In heavily fractured <a href=\"../../mining-terms.html#term-fault\">fault</a> or <a href=\"../../mining-terms.html#term-shear-zone\">shear zones</a> where core pieces are all shorter than 100 mm, measured <a href=\"../../mining-terms.html#term-rqd\">RQD</a> can be 0%. Under NGI (1974 / 2015) convention, any <code>RQD &lt; 10%</code> is entered as a nominal value of <strong>10</strong> so <code>Q</code> remains a non-zero number on the logarithmic scale (0.001–1000) rather than collapsing to zero regardless of <code>J<sub>n</sub></code>, <code>J<sub>r</sub></code>, or <code>J<sub>a</sub></code>.",
      "artQRmr.s5.m4Body":
        "Reports and databases frequently quote <strong>Basic RMR₈₉</strong> (the sum of <code>A1–A5</code>, useful for domain characterization and estimating <a href=\"../../mining-terms.html#term-gsi\">GSI</a>) alongside <strong>Adjusted RMR₈₉</strong> (which includes <code>A6</code> for a specific drive or slope). Mixing the two — or mixing Bieniawski’s older 1976 rating weights with the 1989 table (where maximum groundwater shifted from 10 to 15 and discontinuity condition from 25 to 30) — creates silent 5-to-12-point discrepancies.",
      "artQRmr.s5.m5Body":
        "Classification numbers summarise average rock mass quality, not every local failure mechanism. Even a “Good” rock mass can drop discrete gravity wedges if unfavourable joints intersect a drive roof (<a href=\"../../mining-terms.html#term-kinematic-analysis\">kinematic analysis</a> / <a href=\"../../mining-terms.html#term-wedge-failure\">wedge failure</a>), and deep high-stress headings can experience <a href=\"../../mining-terms.html#term-rockburst\">rockburst</a> or <a href=\"../../mining-terms.html#term-squeezing-ground\">squeezing ground</a> that requires numerical modelling, site calibration, and dedicated <a href=\"../../mining-terms.html#term-ground-support\">ground support</a> engineering.",

      "artQRmr.s6.a1":
        "Full Barton <a href=\"../../mining-terms.html#term-q-system\">Q</a> multiplies three quotients: <code>Q = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>) × (J<sub>w</sub> / SRF)</code>, capturing block size, joint shear friction, <a href=\"../../mining-terms.html#term-groundwater\">groundwater</a> pressure, and active <a href=\"../../mining-terms.html#term-in-situ-stress\">stress</a>. Modified <strong>Q′</strong> fixes <code>J<sub>w</sub> = 1.0</code> and <code>SRF = 1.0</code> to leave <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code>, representing intrinsic rock mass quality before excavation stress and water are applied. In the Mathews/Potvin open-stope Stability Graph Method, <code>Q′</code> is used inside <a href=\"../what-is-stability-number/\">N′ = Q′ × A × B × C</a> so that mining-induced stress is evaluated once via Factor <code>A</code> rather than double-counted through <code>SRF</code>.",
      "artQRmr.s6.a2":
        "Basic <a href=\"../../mining-terms.html#term-rmr\">RMR<sub>89</sub></a> sums five field parameters on a linear 0–100 point scale: intact rock <a href=\"../../mining-terms.html#term-ucs\">uniaxial compressive strength</a> (UCS, 0–15), drill core quality (<a href=\"../../mining-terms.html#term-rqd\">RQD</a>, 3–20), <a href=\"../../mining-terms.html#term-joint-spacing\">discontinuity spacing</a> (5–20), condition of <a href=\"../../mining-terms.html#term-discontinuity\">discontinuities</a> (0–30), and <a href=\"../../mining-terms.html#term-groundwater\">groundwater</a> conditions (0–15). A sixth rating adjustment (<code>A6</code>) is then deducted based on how the <a href=\"../../mining-terms.html#term-strike\">strike</a> and <a href=\"../../mining-terms.html#term-dip\">dip</a> of dominant discontinuities intersect the specific tunnel, mine opening, foundation, or slope — because the same rock mass behaves differently depending on excavation orientation.",
      "artQRmr.s6.a3":
        "No — <code>RMR ≈ 9 ln Q + 44</code> (Bieniawski, 1976) is a widely scattered empirical correlation, not an exact unit conversion. Published rock mass databases routinely show <strong>±15 to ±20 RMR points</strong> of scatter around the trend line because the two systems weight different geological features: <a href=\"../../mining-terms.html#term-rmr\">RMR</a> explicitly scores intact <a href=\"../../mining-terms.html#term-ucs\">UCS</a>, <a href=\"../../mining-terms.html#term-joint-spacing\">joint spacing</a>, and orientation while omitting active stress, whereas <a href=\"../../mining-terms.html#term-q-system\">Q</a> scores <a href=\"../../mining-terms.html#term-joint-set\">joint set</a> number and <code>SRF</code> while not assigning a standalone intact UCS score. Always log and classify Q and RMR independently in the field.",
      "artQRmr.s6.a4":
        "Class labels such as <em>Poor</em> and <em>Fair</em> are calibrated differently across the six-decade logarithmic Q scale and the 0–100 linear RMR<sub>89</sub> scale, and each system penalises parameters differently. In our fictional worked example, three <a href=\"../../mining-terms.html#term-joint-set\">joint sets</a> plus random joints (<code>J<sub>n</sub> = 12</code>) and low-friction clay coatings (<code>J<sub>r</sub> = 1.5</code>, <code>J<sub>a</sub> = 4</code>) pull <code>Q = Q′</code> down to <strong>2.50</strong> (Poor: 1–4), whereas strong <a href=\"../../mining-terms.html#term-intact-rock\">intact rock</a> (<code>UCS = 120 MPa → 12 pts</code>), <code>RQD = 80%</code> (17 pts), <code>0.40 m</code> spacing (10 pts), and damp conditions (10 pts) keep Basic RMR<sub>89</sub> at <strong>59</strong> and orientation-adjusted RMR<sub>89</sub> at <strong>54</strong> (Class III · Fair: 41–60).",

      "artQRmr.ep.summary":
        "Companion episode in the <strong>Mining Terms Masterclass</strong> series — visually walking through Barton’s Q and Modified Q′, Bieniawski’s five basic RMR₈₉ parameters plus orientation adjustment, the fictional Q = 2.5 / RMR = 54 comparison, and why empirical Q–RMR correlations are never exact conversions."
    },

    "zh-Hans": {
      "artQRmr.s1.p1":
        "在地下矿山与隧道工程中，岩土工程师面对的从来不只是实验室里的完整岩块，而是被节理、层理、剪切带与断层切割而成的<strong><a href=\"../../mining-terms.html#term-rock-mass\">岩体（Rock Mass）</a></strong>。为了让现场<a href=\"../../mining-terms.html#term-core-logging\">岩心编录</a>和掌子面素描转化为可量化、可交流的工程分级，行业最经典的两套经验体系分别是挪威岩土工程研究所提出的 Barton <strong><a href=\"../../mining-terms.html#term-q-system\">Q 系统（Q-System）</a></strong>（1974）与 Bieniawski 提出的<strong><a href=\"../../mining-terms.html#term-rmr\">岩体质量分级（RMR）</a></strong>（1973 年首创，最常用 1989 年修订版 RMR<sub>89</sub>）。",
      "artQRmr.s1.p2":
        "Barton、Lien 与 Lunde（1974）提出、并由 NGI（2015）手册持续维护的 <strong>Q 系统</strong>，在跨越六个数量级（<code>0.001</code> 至 <code>1000</code>）的对数标尺上将三组物理含义明确的比值相乘：岩体相对块度（<code><a href=\"../../mining-terms.html#term-rqd\">RQD</a> / J<sub>n</sub></code>，按 NGI 惯例，当岩心 RQD 低于 10% 时取名义值 <code>10</code> 以免 <code>Q</code> 归零）、块体间<a href=\"../../mining-terms.html#term-shear-strength\">抗剪特性</a>（<code>J<sub>r</sub> / J<sub>a</sub></code>），以及有效<a href=\"../../mining-terms.html#term-groundwater\">地下水</a>与<a href=\"../../mining-terms.html#term-in-situ-stress\">地应力</a>条件（<code>J<sub>w</sub> / SRF</code>）。",
      "artQRmr.s1.p3":
        "在地下空场采矿设计中，还会高频出现带撇号的<strong>修正 Q′（Modified Q′）</strong>。在 Mathews 等（1981）/ Potvin（1988）空场稳定图法中，令 <code>J<sub>w</sub> = 1.0</code> 且 <code>SRF = 1.0</code>，仅保留前两项乘积 <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code>。这样做的目的是提取剥离外部应力与水压后的岩体固有质量，使 <code>Q′</code> 代入<a href=\"../what-is-stability-number/\">修正稳定数（N′ = Q′ × A × B × C）</a>时，采矿诱发<a href=\"../../mining-terms.html#term-stope\">采场</a>应力只通过应力因子 <code>A</code> 计入一次，避免与 <code>SRF</code> 发生重复折减。",

      "artQRmr.s2.p1":
        "与 Q 系统的对数连乘结构不同，Bieniawski 提出的<strong><a href=\"../../mining-terms.html#term-rmr\">岩体质量分级（RMR）</a></strong>——其中工程界最通用的是 <strong>1989 年修订版（RMR<sub>89</sub>）</strong>——采用 <strong>0 至 100 分</strong>线性累加评分制。现场编录可测得的五项基础参数（<code>A1</code> 至 <code>A5</code>）直接相加得到<strong>基础 RMR<sub>89</sub></strong>，用于刻画不涉及具体开挖方向时的岩体本身质量。",
      "artQRmr.s2.p2":
        "确定具体开挖轴线后，再叠加第六项——<strong><a href=\"../../mining-terms.html#term-discontinuity\">结构面</a>方向调整（产状修正，<code>A6</code>）</strong>，依据主控结构面<a href=\"../../mining-terms.html#term-strike\">走向</a>与<a href=\"../../mining-terms.html#term-dip\">倾角</a>相对开挖面的有利或不利程度进行扣分。在 Bieniawski（1989）的隧道与矿山巷道口径下，<code>A6</code> 分为五档：极有利 <code>0</code>、有利 <code>−2</code>、一般 <code>−5</code>、不利 <code>−10</code>、极不利 <code>−12</code>；对于基础工程与露天边坡则另行查用专门的扣分表。",

      "artQRmr.s3.p1":
        "由于许多矿山同时开展 <a href=\"../../mining-terms.html#term-q-system\">Q</a> 与 <a href=\"../../mining-terms.html#term-rmr\">RMR</a> 编录（并进一步结合 <a href=\"../../mining-terms.html#term-gsi\">GSI</a> 用于 Hoek-Brown 岩体强度参数估算），工程师经常把两套指标放在一起对照。文献中最广为引用的经验相关公式是 <strong>Bieniawski（1976）</strong>提出的 <code>RMR ≈ 9 ln Q + 44</code>（此后 <strong>Barton, 1995</strong> 也曾给出 <code>RMR ≈ 15 log₁₀ Q + 50</code> 等拟合式）。",
      "artQRmr.s3.insightBody":
        "<strong><code>RMR ≈ 9 ln Q + 44</code> 绝不是类似“米换算为英尺”的精确单位换算</strong>。大量公开实测散点图显示，该趋势线上下普遍存在 <strong>±15 至 ±20 分 RMR</strong>（大致相当于 <code>Q</code> 值相差一整个数量级）的巨大离散度。根源在于两套体系的评分维度天生不同：RMR 显式计入了<a href=\"../../mining-terms.html#term-intact-rock\">完整岩石</a> <a href=\"../../mining-terms.html#term-ucs\">UCS</a>、<a href=\"../../mining-terms.html#term-joint-spacing\">节理间距</a>与开挖方向调整（<code>A6</code>），却没有独立的地应力项；而 Q 系统显式计入了<a href=\"../../mining-terms.html#term-joint-set\">节理组数</a>（<code>J<sub>n</sub></code>）与地应力折减（<code>SRF</code>），却没有独立的完整岩石 UCS 得分项。因此经验公式只能用于粗略交叉核对，绝不可替代现场独立编录评分。",
      "artQRmr.s3.p2":
        "放眼整个<strong>《矿业术语精讲》</strong>知识链条，岩体质量分级正是地下岩土工程的底层起点：完整 <code>Q</code> 值指导开拓巷道<a href=\"../../mining-terms.html#term-ground-support\">围岩支护</a>（<a href=\"../../mining-terms.html#term-rock-bolt\">锚杆</a>、<a href=\"../../mining-terms.html#term-shotcrete\">喷射混凝土</a>与<a href=\"../../mining-terms.html#term-cable-bolt\">锚索</a>），修正 <code>Q′</code> 直接输入第 02 集<a href=\"../what-is-stability-number/\">修正稳定数（N′）</a>并与第 01 集<a href=\"../what-is-hydraulic-radius/\">水力半径（HR）与 ERF</a>配对评估合理采场跨度，跨度稳定性进而影响第 03 集<a href=\"../what-is-elos/\">ELOS 与采场贫化</a>，所有岩土边界最终汇入第 04 集<a href=\"../resource-vs-reserve/\">矿产资源量转矿石储量</a>中的采矿<a href=\"../../mining-terms.html#term-modifying-factors\">转换因素</a>。",

      "artQRmr.s4.p1":
        "下面通过一组<strong>明确标注为虚构（Fictional）的教学算例</strong>（不对应任何真实矿山、矿体或项目），演示两套体系如何为同一块岩体打分。假设某地下硬岩巷道揭露坚硬完整原岩（<code><a href=\"../../mining-terms.html#term-ucs\">UCS</a> = 120 MPa</code>），钻孔岩心质量良好（<code><a href=\"../../mining-terms.html#term-rqd\">RQD</a> = 80%</code>），发育三组<a href=\"../../mining-terms.html#term-joint-set\">节理组</a>加随机节理（<code>J<sub>n</sub> = 12</code>），平均节理间距约 <code>0.40 m</code>；节理面较平直且微粗糙，但表面覆有低摩阻软化黏土/绿泥石薄膜（<code>J<sub>r</sub> = 1.5</code>、<code>J<sub>a</sub> = 4</code>，对应 RMR <code>A4 = 10</code>）；掌子面潮湿伴极少量局部渗水（<code>J<sub>w</sub> = 1.0</code>，RMR <code>A5 = 10</code>），地应力属中等有利状态（<code>SRF = 1.0</code>），主控节理相对巷道轴线呈<em>一般</em>产状（<code>A6 = −5</code>）。",
      "artQRmr.s4.step1Eq":
        "RQD / J<sub>n</sub> = 80 ÷ 12 = 6.67 · J<sub>r</sub> / J<sub>a</sub> = 1.5 ÷ 4 = 0.375 → Q′ = (80 / 12) × (1.5 / 4) = <span class=\"eq-result\">2.50</span>",
      "artQRmr.s4.step2Eq":
        "J<sub>w</sub> / SRF = 1.0 ÷ 1.0 = 1.00 → Q = 2.50 × 1.00 = <span class=\"eq-result\">2.50（差 · 1–4 区间）</span>",
      "artQRmr.s4.step3Eq":
        "基础分 = 12 (A1) + 17 (A2) + 10 (A3) + 10 (A4) + 10 (A5) = 59 → 修正后 = 59 − 5 = <span class=\"eq-result\">54（III 级 · 一般）</span>",
      "artQRmr.s4.step4Eq":
        "9 × ln(2.5) + 44 = 9 × 0.9163 + 44 = <span class=\"eq-result\">52.2</span>（约 52 分，对比直接基础分 59 / 修正分 54——直观体现经验离散性）",
      "artQRmr.s4.workedNote":
        "<strong>应力敏感性对比（虚构示意）：</strong>本算例之所以出现 <code>Q = Q′ = 2.50</code>，仅因为恰好取了 <code>J<sub>w</sub> = 1</code>、<code>SRF = 1</code>。若深部开采使应力升至 <code>SRF = 5.0</code>（中等<a href=\"../../mining-terms.html#term-slabbing\">板裂</a>片帮）且出现中等渗水 <code>J<sub>w</sub> = 0.66</code>，则岩体固有口径 <strong><code>Q′</code> 仍维持 2.50 不变</strong>，而完整 <strong><code>Q</code> 值会骤降至 <code>2.50 × (0.66 / 5.0) = 0.33</code>（很差）</strong>，立刻反映出更严苛的<a href=\"../../mining-terms.html#term-ground-support\">围岩支护</a>需求。",

      "artQRmr.s5.m1Body":
        "在<a href=\"../what-is-stability-number/\">修正稳定数（N′ = Q′ × A × B × C）</a>中，采矿诱发应力已由应力因子 <code>A</code> 专门评价。若将包含 <code>SRF</code> 的完整 <a href=\"../../mining-terms.html#term-q-system\">Q 值</a>直接代入，地应力会被重复折减两次，人为拉低 <code>N′</code>。计算空场稳定图所需的 <code>Q′</code> 时，务必固定令 <code>J<sub>w</sub> = 1</code> 且 <code>SRF = 1</code>。",
      "artQRmr.s5.m2Body":
        "直接用 <code>RMR ≈ 9 ln Q + 44</code> 把单个 <code>Q</code> 换算成 <code>RMR</code>（或反向推算），会掩盖巨大的地质离散性——因为完整岩石 <a href=\"../../mining-terms.html#term-ucs\">UCS</a>、<a href=\"../../mining-terms.html#term-joint-spacing\">节理间距</a>、<a href=\"../../mining-terms.html#term-in-situ-stress\">原岩应力</a>与结构面产状在两套体系中的权重与计入方式截然不同。工程编录必须按各自评分表独立打分，切勿用经验拟合线替代实测分级。",
      "artQRmr.s5.m3Body":
        "穿过强烈破碎的<a href=\"../../mining-terms.html#term-fault\">断层</a>或<a href=\"../../mining-terms.html#term-shear-zone\">剪切带</a>时，若所有岩心段长度都小于 100 mm，实测 <a href=\"../../mining-terms.html#term-rqd\">RQD</a> 可能为 0%。依据 NGI（1974 / 2015）规范，凡 <code>RQD &lt; 10%</code> 时公式中一律代入名义值 <strong>10</strong>，确保 <code>Q</code> 留在 0.001–1000 对数标尺上，而不致因乘以零而彻底失去对 <code>J<sub>n</sub></code>、<code>J<sub>r</sub></code>、<code>J<sub>a</sub></code> 的区分度。",
      "artQRmr.s5.m4Body":
        "工程报告与数据库里常同时出现<strong>基础 RMR₈₉</strong>（<code>A1–A5</code> 之和，常用于工程地质分区及估算 <a href=\"../../mining-terms.html#term-gsi\">GSI</a>）与<strong>产状修正后 RMR₈₉</strong>（叠加了具体巷道或边坡对应的 <code>A6</code> 扣分）。混淆两者口径，或误把 Bieniawski 1976 旧版权重（地下水满分 10、节理状态满分 25）与 1989 新版（满分 15 与 30）混用，都会悄悄引入 5–12 分偏差。",
      "artQRmr.s5.m5Body":
        "岩体分级数值刻画的是平均岩体质量，而非所有局部失稳机理。即便总体评为“良好”岩体，只要不利结构面在巷道顶板交切出自由块体，仍可能发生<a href=\"../../mining-terms.html#term-wedge-failure\">楔体失稳</a>（需做<a href=\"../../mining-terms.html#term-kinematic-analysis\">运动学分析</a>）；深部高应力区则可能面临<a href=\"../../mining-terms.html#term-rockburst\">岩爆</a>或<a href=\"../../mining-terms.html#term-squeezing-ground\">挤压性围岩</a>大变形，必须结合数值模拟、现场标定与专项<a href=\"../../mining-terms.html#term-ground-support\">支护</a>设计综合研判。",

      "artQRmr.s6.a1":
        "完整 Barton <a href=\"../../mining-terms.html#term-q-system\">Q 值</a>由三组比值相乘：<code>Q = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>) × (J<sub>w</sub> / SRF)</code>，综合反映岩体块度、节理抗剪特性、<a href=\"../../mining-terms.html#term-groundwater\">地下水</a>压与有效<a href=\"../../mining-terms.html#term-in-situ-stress\">地应力</a>。而修正 <strong>Q′</strong> 固定取 <code>J<sub>w</sub> = 1.0</code> 与 <code>SRF = 1.0</code>，化简为 <code>Q′ = (RQD / J<sub>n</sub>) × (J<sub>r</sub> / J<sub>a</sub>)</code>，代表剥离外部应力与水文影响后的岩体固有质量。在空场法 Mathews/Potvin 稳定图体系中，<code>Q′</code> 代入<a href=\"../what-is-stability-number/\">N′ = Q′ × A × B × C</a>，使采矿诱发应力仅通过因子 <code>A</code> 计入一次，避免与 <code>SRF</code> 重复折减。",
      "artQRmr.s6.a2":
        "基础 <a href=\"../../mining-terms.html#term-rmr\">RMR<sub>89</sub></a> 在 0–100 线性标尺上累加五项现场可测参数：完整岩石<a href=\"../../mining-terms.html#term-ucs\">单轴抗压强度（UCS）</a>（0–15 分）、钻孔岩心质量（<a href=\"../../mining-terms.html#term-rqd\">RQD</a>，3–20 分）、<a href=\"../../mining-terms.html#term-joint-spacing\">节理间距</a>（5–20 分）、<a href=\"../../mining-terms.html#term-discontinuity\">结构面</a>状态（0–30 分）与<a href=\"../../mining-terms.html#term-groundwater\">地下水</a>条件（0–15 分）。随后依据主控结构面<a href=\"../../mining-terms.html#term-strike\">走向</a>、<a href=\"../../mining-terms.html#term-dip\">倾角</a>与具体巷道、矿房、基础或边坡开挖方向的关系叠加第六项方向调整扣分（<code>A6</code>），因为同一岩体在不同开挖方向下的稳定表现截然不同。",
      "artQRmr.s6.a3":
        "不能当作精确换算。Bieniawski（1976）提出的 <code>RMR ≈ 9 ln Q + 44</code> 只是离散度很大的经验相关公式，公开实测案例在趋势线上下常见 <strong>±15 至 ±20 分 RMR</strong> 的散点带宽。因为 <a href=\"../../mining-terms.html#term-rmr\">RMR</a> 显式计分完整岩石 <a href=\"../../mining-terms.html#term-ucs\">UCS</a>、<a href=\"../../mining-terms.html#term-joint-spacing\">节理间距</a>与产状而无地应力项，而 <a href=\"../../mining-terms.html#term-q-system\">Q 系统</a>显式计入<a href=\"../../mining-terms.html#term-joint-set\">节理组数</a>与 <code>SRF</code> 却无独立 UCS 分值项。现场务必分别独立编录分级。",
      "artQRmr.s6.a4":
        "“差（Poor）”和“一般（Fair）”在跨六个数量级的对数 Q 标尺与 0–100 线性 RMR<sub>89</sub> 标尺上的划定区间并不一一对应，且两套体系对不同弱项的惩罚力度不同。在本文虚构算例中，三组<a href=\"../../mining-terms.html#term-joint-set\">节理组</a>加随机节理（<code>J<sub>n</sub> = 12</code>）叠加低摩阻黏土涂层（<code>J<sub>r</sub> = 1.5</code>、<code>J<sub>a</sub> = 4</code>）把 <code>Q = Q′</code> 拉低至 <strong>2.50</strong>（差：1–4）；但在 RMR<sub>89</sub> 中，坚硬<a href=\"../../mining-terms.html#term-intact-rock\">完整岩石</a>（<code>UCS = 120 MPa → 12 分</code>）、<code>RQD = 80%</code>（17 分）、<code>0.40 m</code> 间距（10 分）与潮湿条件（10 分）使基础分仍达 <strong>59</strong>，扣减方向调整 −5 分后为 <strong>54</strong>（III 级 · 一般：41–60）。",

      "artQRmr.ep.summary":
        "配套<strong>《矿业术语精讲》</strong>第 05 集英文视频讲解——直观拆解 Barton Q 与修正 Q′、Bieniawski RMR₈₉ 五项基础参数加方向调整、Q = 2.5 与 RMR = 54 同一岩体虚构算例对比，以及经验换算公式的离散性边界。"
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

  function getEpisode05Config() {
    var cfg = window.SITE_CONFIG || {};
    var embeds = cfg.embeds || {};
    var links = cfg.links || {};
    var ep05Obj = null;

    if (Array.isArray(cfg.episodes)) {
      for (var i = 0; i < cfg.episodes.length; i++) {
        if (cfg.episodes[i] && cfg.episodes[i].key === "ep05") {
          ep05Obj = cfg.episodes[i];
          break;
        }
      }
    }

    var embedVal = (typeof embeds.ep05 === "string" ? embeds.ep05.trim() : "") ||
      (ep05Obj && typeof ep05Obj.embed === "string" ? ep05Obj.embed.trim() : "");
    var ytVal = (typeof links.ep05Youtube === "string" ? links.ep05Youtube.trim() : "") ||
      (ep05Obj && typeof ep05Obj.youtubeUrl === "string" ? ep05Obj.youtubeUrl.trim() : "");
    var liVal = (typeof links.ep05Linkedin === "string" ? links.ep05Linkedin.trim() : "") ||
      (ep05Obj && typeof ep05Obj.linkedinUrl === "string" ? ep05Obj.linkedinUrl.trim() : "");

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

    // Sync Episode 05 dynamic launch status badge from SITE_CONFIG
    var statusEl = document.querySelector("[data-ep05-status]");
    if (statusEl) {
      var ep05 = getEpisode05Config();
      statusEl.classList.toggle("is-live", ep05.isLive);
      if (ep05.isLive) {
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
