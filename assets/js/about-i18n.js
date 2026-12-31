/**
 * Bilingual dictionary extension for the upgraded About (LinkedIn landing) page.
 * Loaded after assets/js/i18n.js and before assets/js/main.js so all About keys
 * merge cleanly into window.I18N without conflicting with parallel site branches.
 */
(function () {
  "use strict";

  var ABOUT_I18N = {
    en: {
      // Meta
      "meta.title.about": "About | Zhi (Alex) Yang",
      "meta.desc.about": "Zhi (Alex) Yang — Senior Geotechnical Engineer across Australian open pit and underground gold mining, creator of the Mining Terms Masterclass, Mining Terms in a Minute, 500-term bilingual glossary, and six interactive geotechnical calculators.",

      // Nav fallback (ensures Calculators translates cleanly before hub branch merges)
      "nav.calculators": "Calculators",

      // Hero
      "about.hero.eyebrow": "About · Open Pit & Underground Geotech · Perth, WA",
      "about.hero.role": "Senior Geotechnical Engineer · Open Pit & Underground Gold Mining, Australia",
      "about.hero.positioning": "Making mining terms clear to everyone.",
      "about.hero.summary": "Independent creator of the Mining Terms Masterclass, Mining Terms in a Minute, a 500-term bilingual mining & geotechnical glossary, and six interactive geotechnical calculators — built to turn field-grounded open pit and underground concepts into clear English and Chinese explanations.",
      "about.hero.ctaLinkedin": "Connect on LinkedIn",
      "about.hero.ctaResources": "Glossary & 6 Calculators ↓",

      // Public Profile Card
      "about.facts.aria": "Public Profile",
      "about.facts.header": "Public Profile",
      "about.facts.status": "PERTH, WA",
      "about.facts.role.k": "Role",
      "about.facts.role.v": "Senior Geotechnical Engineer",
      "about.facts.sector.k": "Scope",
      "about.facts.sector.v": "Open Pit & Underground Gold Mining (Australia)",
      "about.facts.base.k": "Location",
      "about.facts.base.v": "Perth, Western Australia",
      "about.facts.langs.k": "Languages",
      "about.facts.langs.v": "English & Mandarin Chinese",
      "about.facts.slate.k": "Projects",
      "about.facts.slate.v": "Mining Terms Masterclass · Mining Terms in a Minute · Tools",
      "about.facts.contact.k": "Contact",
      "about.facts.foot": "Independent educational site · Personal views only · No personal email listed",

      // Metrics Strip
      "about.metrics.aria": "Site and background highlights",
      "about.m1.val": "Open Pit & UG",
      "about.m1.label": "Geotechnical Coverage",
      "about.m1.sub": "Australian hard-rock gold operations",
      "about.m2.label": "Bilingual Glossary Terms",
      "about.m2.sub": "Searchable EN / 中文 index across 6 domains",
      "about.m3.label": "Interactive Calculators",
      "about.m3.sub": "HR/ERF · Stability N′ · ELOS · Q/Q′ & RMR · Cable Bolt · Backfill",
      "about.m4.label": "Video Series Launch",
      "about.m4.sub": "Mining Terms Masterclass & Mining Terms in a Minute",

      // Professional Background
      "about.bio.kicker": "Professional Background",
      "about.bio.title": "Geotechnical Engineering, Explained Clearly",
      "about.bio.p1": "Zhi (Alex) Yang is a Senior Geotechnical Engineer whose work spans both open pit and underground gold mining in Australia, based in Perth, Western Australia.",
      "about.bio.p2": "Across open pit benches and underground stopes, critical operational decisions rely on shared understanding among geotechnical engineers, mining engineers, geologists, drill-and-blast crews, operators, and project stakeholders — yet specialized rock mechanics terminology and abbreviations often create avoidable barriers across disciplines and languages.",
      "about.bio.p3": "This independent educational platform brings together the Mining Terms Masterclass, Mining Terms in a Minute, a 500-term searchable EN / 中文 glossary, and six interactive geotechnical calculators — designed to explain foundational concepts with calm engineering rigor rather than jargon.",

      "about.focus.title": "Core Subject Areas",
      "about.focus.c1": "01 · OPEN PIT & UNDERGROUND",
      "about.focus.1": "Open pit & underground hard-rock geotechnical engineering",
      "about.focus.c2": "02 · STOPE STABILITY",
      "about.focus.2": "Open stope geometry & empirical stability (HR, ERF, N′)",
      "about.focus.c3": "03 · ROCK MASS & DILUTION",
      "about.focus.3": "Overbreak & dilution (ELOS), rock mass classification (Q, RMR) & ground support",
      "about.focus.c4": "04 · EN / 中文 EDUCATION",
      "about.focus.4": "Bilingual (EN / 中文) mining & geotechnical communication",

      // Credentials Placeholders
      "about.cred.header": "Credentials & Profile Slots",
      "about.cred.badge": "PLACEHOLDERS",
      "about.cred.note": "Employer names, mine sites, and personal email are intentionally omitted. The items below are marked as placeholders for unconfirmed background details — edit or remove as needed.",
      "about.cred.tbd": "Placeholder",
      "about.cred.exp.k": "Industry Experience",
      "about.cred.exp.v": "[Placeholder: Years of experience across open pit & underground geotechnical roles — to be confirmed by owner]",
      "about.cred.edu.k": "Education",
      "about.cred.edu.v": "[Placeholder: Academic degree & discipline — e.g., Geotechnical / Mining Engineering (optional)]",
      "about.cred.reg.k": "Memberships & Registration",
      "about.cred.reg.v": "[Placeholder: Professional association membership or chartership, if applicable (optional)]",
      "about.cred.spec.k": "Additional Technical Focus",
      "about.cred.spec.v": "[Placeholder: Optional non-confidential open pit slope or underground geotechnical specialties — no employer or site names]",

      // Series Section
      "about.series.kicker": "Content Series",
      "about.series.title": "Mining Terms Masterclass & Mining Terms in a Minute",
      "about.series.allLink": "Explore all episodes →",

      "about.s1.code": "LONG-FORM SERIES",
      "about.s1.format": "~6 MIN · ENGLISH · 2027",
      "about.s1.title": "Mining Terms Masterclass",
      "about.s1.desc": "Structured English explainers unpacking core geotechnical and mining concepts — beginning with EP 01 Hydraulic Radius (HR) & Effective Radius Factor (ERF) (launching 7 January 2027) and EP 02 Stability Number (N′), followed by ELOS & dilution, Q / RMR classification, ground support, backfill, and seismicity.",
      "about.s1.tag1": "English",
      "about.s1.tag2": "YouTube & LinkedIn",
      "about.s1.tag3": "EP 01 · 7 Jan 2027",
      "about.s1.tag4": "Paired Calculators",
      "about.s1.cta": "View Mining Terms Masterclass",

      "about.s2.code": "BILINGUAL SHORTS",
      "about.s2.format": "<60 SEC · EN / 中文 · 2027",
      "about.s2.title": "Mining Terms in a Minute",
      "about.s2.desc": "Under-60-second explainers across two dedicated language channels — Mining Terms (English) on YouTube and 矿业术语说（中文短视频） on YouTube, 小红书, and Bilibili — covering everyday site terminology, ground support basics, underground & Australian FIFO life, and surprising field facts.",
      "about.s2.tag1": "Mining Terms (EN)",
      "about.s2.tag2": "矿业术语说（中文）",
      "about.s2.tag3": "YouTube · 小红书 · Bilibili",
      "about.s2.tag4": "FIFO & Field Facts",
      "about.s2.cta": "Explore Mining Terms in a Minute",

      // Glossary & 6 Calculators Section
      "about.res.kicker": "Free Learning Resources",
      "about.res.title": "500-Term Bilingual Glossary & 6 Calculators",
      "about.res.calcHubLink": "Open Calculators Hub →",

      "about.gloss.code": "BILINGUAL GLOSSARY",
      "about.gloss.format": "500 TERMS · 6 DOMAINS · EN / 中文",
      "about.gloss.title": "Searchable Mining & Geotechnical Glossary",
      "about.gloss.desc": "Look up 500 open pit and underground mining, rock mechanics, geology, drill-and-blast, and processing terms by English name, Chinese translation, abbreviation (HR, ERF, N′, RQD, ELOS, FoS), or alias — written as clear introductory references for general learning.",
      "about.gloss.cta": "Browse 500-Term Glossary →",
      "about.gloss.meta": "Instant EN / 中文 / abbreviation search",

      "about.calc.heading": "Six Interactive Geotechnical Calculators",
      "about.calc.allLink": "View all 6 calculators →",
      "about.calc.disclaimer": "Schematic educational tools paired with Mining Terms Masterclass episodes — for concept exploration only, not site-specific engineering design.",
      "about.calc.open": "Open Calculator",

      "about.calc1.ep": "Ep01",
      "about.calc1.domain": "Stope Geometry",
      "about.calc1.title": "Hydraulic Radius (HR) & ERF Calculator",
      "about.calc1.desc": "Compare Hydraulic Radius (HR), Effective Radius Factor (ERF), and Radius Factor (RF) on a rectangular exposed surface with live 5° ray casting and spatial ERF mapping.",

      "about.calc2.ep": "Ep02",
      "about.calc2.domain": "Empirical Stability",
      "about.calc2.title": "Stability Number (N′) Calculator",
      "about.calc2.desc": "Compute the Mathews–Potvin Modified Stability Number (N′) from rock quality, stress, joint orientation, and gravity factors and plot against HR on a schematic stability graph.",

      "about.calc3.ep": "Ep03",
      "about.calc3.domain": "Overbreak & Dilution",
      "about.calc3.title": "ELOS & Dilution Calculator",
      "about.calc3.desc": "Calculate Equivalent Linear Overbreak Slough (ELOS), compare dilution denominator conventions side by side, and inspect grade impact across narrow and wide orebodies.",

      "about.calc4.ep": "Ep05",
      "about.calc4.domain": "Rock Mass Classification",
      "about.calc4.title": "Q / Q′ & RMR Calculator",
      "about.calc4.desc": "Evaluate Barton’s Q-value, Modified Q′ (Jw = SRF = 1), and Bieniawski’s basic RMR₈₉ rating side by side with live classification scales and textbook reference tables.",

      "about.calc5.ep": "Ep06",
      "about.calc5.domain": "Cable Bolting",
      "about.calc5.title": "Cable Bolt Length & Geometry Calculator",
      "about.calc5.desc": "Cable length geometry, support bands and span splitting, grout volume, and pattern-density arithmetic.",

      "about.calc6.ep": "Ep08",
      "about.calc6.domain": "Backfill",
      "about.calc6.title": "Backfill (CRF / Paste Fill) Calculator",
      "about.calc6.desc": "Estimate stope fill volumes, binder tonnage, Mitchell required fill strength and barricade pressure for cemented rock fill and paste fill.",

      // LinkedIn Connect Hub
      "about.connect.kicker": "Connect on LinkedIn",
      "about.connect.title": "Follow Updates & Connect Professionally",
      "about.connect.desc": "LinkedIn is the primary place to follow 2027 Mining Terms Masterclass episodes, discuss open pit and underground geotechnical concepts, or suggest terms and calculators to cover next.",
      "about.connect.p1": "Follow 2027 Mining Terms Masterclass episode launches and visual walkthrough summaries",
      "about.connect.p2": "Suggest mining terms, bilingual wording refinements, or companion calculator ideas",
      "about.connect.p3": "Connect with peers across geotechnical engineering, mining engineering, geology, and operations",
      "about.connect.placeholder": "[Placeholder: Optional note on industry talks, guest lectures, or technical collaboration — update or remove before publishing]",
      "about.connect.cardAria": "LinkedIn and channel links",
      "about.connect.cardKicker": "Primary Contact Channel",
      "about.connect.cta": "Connect on LinkedIn →",
      "about.connect.ytLabel": "YouTube Channel",
      "about.connect.privacy": "No personal email is published on this website. Please reach out directly via LinkedIn.",

      // Disclaimer
      "about.disclaimer.title": "Independent Educational Notice",
      "about.disclaimer.body": "All videos, diagrams, glossary entries, and interactive calculators on this website are independent educational content created solely for general learning. They represent the personal views of Zhi (Alex) Yang only, do not represent any employer, mining operation, or organization, and do not constitute site-specific engineering or design advice."
    },

    "zh-Hans": {
      // Meta
      "meta.title.about": "关于 | 杨志 Zhi (Alex) Yang",
      "meta.desc.about": "杨志 Zhi (Alex) Yang — 澳大利亚露天与地下金矿高级岩土工程师，《矿业术语精讲》英文长视频系列、一分钟矿业术语、500 词双语术语表与六款互动岩土计算器作者。欢迎通过 LinkedIn 联系交流。",

      // Nav fallback
      "nav.calculators": "计算器",

      // Hero
      "about.hero.eyebrow": "关于站主 · 露天与地下岩土工程 · 珀斯，西澳",
      "about.hero.role": "高级岩土工程师 · 澳大利亚露天与地下金矿",
      "about.hero.positioning": "让矿山术语人人听得懂。",
      "about.hero.summary": "《矿业术语精讲》英文长视频系列与一分钟矿业术语独立创作者，同时维护本网站的 500 词中英双语矿山与岩土术语表及六款互动教学计算器，致力于用清晰克制的工程语言拆解露天与地下矿山核心概念。",
      "about.hero.ctaLinkedin": "前往 LinkedIn 联系",
      "about.hero.ctaResources": "浏览术语表与计算器 ↓",

      // Public Profile Card
      "about.facts.aria": "公开资料",
      "about.facts.header": "公开资料",
      "about.facts.status": "西澳 · 珀斯",
      "about.facts.role.k": "职位",
      "about.facts.role.v": "高级岩土工程师（Senior Geotechnical Engineer）",
      "about.facts.sector.k": "工程领域",
      "about.facts.sector.v": "澳大利亚露天与地下金矿岩土工程",
      "about.facts.base.k": "所在城市",
      "about.facts.base.v": "澳大利亚 · 西澳珀斯",
      "about.facts.langs.k": "内容语言",
      "about.facts.langs.v": "英文 & 中文",
      "about.facts.slate.k": "站点内容",
      "about.facts.slate.v": "《矿业术语精讲》· 一分钟矿业术语 · 工具",
      "about.facts.contact.k": "联系渠道",
      "about.facts.foot": "独立教育科普站点 · 仅代表个人观点 · 不公开个人邮箱",

      // Metrics Strip
      "about.metrics.aria": "站点与背景概览",
      "about.m1.val": "露天 & 地下",
      "about.m1.label": "岩土工程覆盖",
      "about.m1.sub": "澳大利亚硬岩金矿露天与地下实践",
      "about.m2.label": "双语术语表词条",
      "about.m2.sub": "覆盖 6 大矿山与岩土专业板块，实时检索",
      "about.m3.label": "互动岩土计算器",
      "about.m3.sub": "HR/ERF · 稳定数 N′ · ELOS · Q/Q′ 与 RMR · 锚索支护 · 矿山充填",
      "about.m4.label": "视频双线启航",
      "about.m4.sub": "《矿业术语精讲》与《一分钟矿业术语》",

      // Professional Background
      "about.bio.kicker": "专业背景",
      "about.bio.title": "把露天与地下岩土工程术语讲明白",
      "about.bio.p1": "杨志（Zhi (Alex) Yang）是一名高级岩土工程师（Senior Geotechnical Engineer），工作覆盖澳大利亚露天与地下金矿岩土工程，常驻西澳大利亚州珀斯（Perth, Western Australia）。",
      "about.bio.p2": "无论是露天台阶边坡还是地下空场采场，矿山一线决策都高度依赖岩土工程师、采矿工程师、地质师、钻爆团队、作业人员与项目管理层之间的共同语言；但高度专业化的岩石力学词汇与英文缩写，往往容易在不同岗位和语言之间形成理解壁垒。",
      "about.bio.p3": "这个独立科普站点整合了《矿业术语精讲》英文长视频系列、《一分钟矿业术语》短视频、500 词可搜索双语术语表以及六款互动岩土计算器，希望以克制、准确、直观的工程表达，降低矿山与岩土核心概念的学习门槛。",

      "about.focus.title": "核心关注方向",
      "about.focus.c1": "01 · 露天与地下",
      "about.focus.1": "露天与地下硬岩矿山岩土工程实践",
      "about.focus.c2": "02 · 采场稳定性",
      "about.focus.2": "空场采场几何与经验稳定性分析（HR、ERF、N′）",
      "about.focus.c3": "03 · 岩体与贫化",
      "about.focus.3": "超挖贫化指标（ELOS）、岩体质量分级（Q、RMR）与支护基础",
      "about.focus.c4": "04 · 双语工程表达",
      "about.focus.4": "中英文双语矿山与岩土专业术语科普与沟通",

      // Credentials Placeholders
      "about.cred.header": "履历与资质补充位",
      "about.cred.badge": "待确认占位",
      "about.cred.note": "本页严格遵循不写雇主公司名、不写矿山项目名、不留个人邮箱的原则；下方未确认的履历细节均以占位标注，供站主后续按需补充或删除。",
      "about.cred.tbd": "占位待填",
      "about.cred.exp.k": "从业年限",
      "about.cred.exp.v": "【占位：待补充露天与地下岩土工程累计从业年限，由站主确认后填写】",
      "about.cred.edu.k": "教育背景",
      "about.cred.edu.v": "【占位：待补充学历与专业方向，例如岩土工程 / 采矿工程（可选填）】",
      "about.cred.reg.k": "专业协会与注册资质",
      "about.cred.reg.v": "【占位：待补充行业协会会员或注册工程师资质（如适用，可选填）】",
      "about.cred.spec.k": "专项技术补充",
      "about.cred.spec.v": "【占位：可按需补充露天边坡或地下采场岩土专项方向，不涉及雇主与矿山名称】",

      // Series Section
      "about.series.kicker": "内容系列介绍",
      "about.series.title": "《矿业术语精讲》长视频系列与一分钟矿业术语",
      "about.series.allLink": "查看全部集数 →",

      "about.s1.code": "英文长视频系列",
      "about.s1.format": "约 6 分钟 · 英文 · 2027",
      "about.s1.title": "矿业术语精讲",
      "about.s1.desc": "面向国际矿业与工程读者的结构化英文长视频，系统拆解核心岩土与采矿术语——首期 EP 01 讲水力半径（HR）与有效半径系数（ERF）（2027 年 1 月 7 日上线），第二期 EP 02 讲稳定数 N′，后续涵盖 ELOS 与贫化、Q / RMR 分级、支护、充填与微震等主题。",
      "about.s1.tag1": "英文讲解",
      "about.s1.tag2": "YouTube & LinkedIn",
      "about.s1.tag3": "EP 01 · 2027-01-07",
      "about.s1.tag4": "配套互动计算器",
      "about.s1.cta": "进入矿业术语精讲",

      "about.s2.code": "双语短视频",
      "about.s2.format": "60 秒内 · 中英双语 · 2027",
      "about.s2.title": "一分钟矿业术语",
      "about.s2.desc": "分设英文频道 Mining Terms (English)（YouTube）与中文频道「矿业术语说（中文短视频）」（YouTube、小红书、Bilibili），用不到一分钟讲清矿山高频术语、支护与充填基础、地下矿山与澳大利亚 FIFO 生活及行业冷知识。",
      "about.s2.tag1": "Mining Terms (EN)",
      "about.s2.tag2": "矿业术语说（中文）",
      "about.s2.tag3": "YouTube · 小红书 · Bilibili",
      "about.s2.tag4": "FIFO 与矿山见闻",
      "about.s2.cta": "查看《一分钟矿业术语》短视频频道",

      // Glossary & 6 Calculators Section
      "about.res.kicker": "免费学习工具",
      "about.res.title": "500 词双语术语表与六款互动计算器",
      "about.res.calcHubLink": "进入计算器总览页 →",

      "about.gloss.code": "双语术语表",
      "about.gloss.format": "500 条术语 · 6 大分类 · 中英双语",
      "about.gloss.title": "可实时检索的矿山与岩土双语术语表",
      "about.gloss.desc": "收录 500 条露天与地下采矿、岩体力学、地质水文、钻爆生产及选矿尾矿高频词汇，支持按英文、中文、缩写（HR、ERF、N′、RQD、ELOS、FoS）及别名即时检索，提供简明通俗的入门科普解释。",
      "about.gloss.cta": "进入 500 词双语术语表 →",
      "about.gloss.meta": "支持中英文、缩写与别名即时搜索",

      "about.calc.heading": "六款配套互动岩土计算器",
      "about.calc.allLink": "查看全部六款计算器 →",
      "about.calc.disclaimer": "与《矿业术语精讲》配套的原理演示与教学科普工具，仅作概念理解用途，不构成现场工程设计依据。",
      "about.calc.open": "打开计算器",

      "about.calc1.ep": "配套 Ep01",
      "about.calc1.domain": "采场几何",
      "about.calc1.title": "水力半径（HR）与有效半径系数（ERF）计算器",
      "about.calc1.desc": "在矩形采场暴露面上实时对比水力半径（HR）、有效半径系数（ERF）与半径系数（RF），支持每 5° 射线法测算与热力图可视化。",

      "about.calc2.ep": "配套 Ep02",
      "about.calc2.domain": "经验稳定性",
      "about.calc2.title": "稳定数（N′）计算器",
      "about.calc2.desc": "基于 Mathews–Potvin 方法计算修正稳定数（N′ = Q′ × A × B × C），并在示意稳定图上结合水力半径（HR）观察分区变化。",

      "about.calc3.ep": "配套 Ep03",
      "about.calc3.domain": "超挖与贫化",
      "about.calc3.title": "ELOS 与贫化率计算器",
      "about.calc3.desc": "计算等效线性超挖厚度（ELOS），并排对比不同贫化率分母口径，直观追踪墙面超挖在窄矿体与宽矿体下对出矿品位的影响。",

      "about.calc4.ep": "配套 Ep05",
      "about.calc4.domain": "岩体质量分级",
      "about.calc4.title": "Q / Q′ 与 RMR 计算器",
      "about.calc4.desc": "同屏计算 Barton Q 值、修正 Q′（Jw = SRF = 1）与 Bieniawski 基础 RMR₈₉ 评分，提供岩体分级刻度尺与经典教材评分表对照。",

      "about.calc5.ep": "配套 Ep06",
      "about.calc5.domain": "锚索支护",
      "about.calc5.title": "锚索长度与几何速查计算器",
      "about.calc5.desc": "锚索长度几何、支护带与跨度拆分、注浆量、布置密度算术。",

      "about.calc6.ep": "配套 Ep08",
      "about.calc6.domain": "矿山充填",
      "about.calc6.title": "充填（CRF / 膏体充填）计算器",
      "about.calc6.desc": "估算采场充填体积、胶凝材料用量、Mitchell 充填体所需强度与挡墙压力，适用于胶结废石充填与膏体充填。",

      // LinkedIn Connect Hub
      "about.connect.kicker": "LINKEDIN 联系与关注",
      "about.connect.title": "关注系列更新，或在 LinkedIn 上专业交流",
      "about.connect.desc": "LinkedIn 是追踪 2027 年《矿业术语精讲》长视频更新、探讨露天与地下岩土工程概念，以及推荐术语表词条或计算器主题的主要渠道。",
      "about.connect.p1": "第一时间获取 2027 年《矿业术语精讲》长视频发布与图文拆解笔记",
      "about.connect.p2": "欢迎反馈术语表中英文译法、提出想看的术语拆解或互动计算器建议",
      "about.connect.p3": "面向岩土工程师、采矿工程师、地质师、矿山作业人员与高校学生建立行业连接",
      "about.connect.placeholder": "【占位：如需补充行业分享、客座讲座或技术交流合作意向，可在此填写；不需要可直接删除】",
      "about.connect.cardAria": "LinkedIn 与频道链接",
      "about.connect.cardKicker": "主要联系渠道",
      "about.connect.cta": "前往 LinkedIn 主页 →",
      "about.connect.ytLabel": "YouTube 主频道",
      "about.connect.privacy": "本网站不公开个人邮箱，所有专业联系与反馈请直接通过 LinkedIn 沟通。",

      // Disclaimer
      "about.disclaimer.title": "独立教育科普声明",
      "about.disclaimer.body": "本网站中的所有视频、示意图、术语表条目及互动计算器均为独立制作的通用科普学习内容，仅代表杨志（Zhi (Alex) Yang）个人观点，不代表任何雇主、矿山项目或机构，亦不构成针对任何具体矿山或工程项目的岩土设计指导。"
    }
  };

  if (window.I18N) {
    Object.keys(ABOUT_I18N.en).forEach(function (key) {
      window.I18N.en[key] = ABOUT_I18N.en[key];
    });
    if (window.I18N["zh-Hans"]) {
      Object.keys(ABOUT_I18N["zh-Hans"]).forEach(function (key) {
        window.I18N["zh-Hans"][key] = ABOUT_I18N["zh-Hans"][key];
      });
    }
  }
})();
