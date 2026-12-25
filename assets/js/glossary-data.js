/**
 * Bilingual Mining & Geotechnical Glossary (20 introductory terms).
 *
 * Categories:
 *   - "stability" : Stability & Design / 稳定与设计
 *   - "rockmass"  : Rock Mass / 岩体分级
 *   - "support"   : Ground Support & Backfill / 支护与充填
 *   - "geometry"  : Stope Geometry & Seismicity / 采场结构与微震
 *
 * Note: Introductory explanations only — no numerical thresholds or design rules.
 */
window.GLOSSARY_TERMS = [
  {
    id: "hr",
    en: "Hydraulic Radius",
    abbr: "HR",
    zh: "水力半径",
    category: "stability",
    episode: "EP 01",
    episodeAnchor: "#ep-01",
    defEn: "The ratio of an exposed excavation surface area to its perimeter, used as a geometric measure when evaluating open stope wall stability.",
    defZh: "采场暴露面面积与其周长的比值，是评估空场采场壁面稳定性的常用几何指标。"
  },
  {
    id: "erf",
    en: "Effective Radius Factor",
    abbr: "ERF",
    zh: "有效半径系数",
    category: "stability",
    episode: "EP 01",
    episodeAnchor: "#ep-01",
    defEn: "A local surface-geometry parameter reflecting distances from a point on an exposed wall to its surrounding abutments, particularly useful for irregular stope shapes.",
    defZh: "反映暴露面上某局部点到周边边界或约束（如围岩端壁、矿柱）距离的几何参数，适用于不规则采场形状的局部稳定性评估。"
  },
  {
    id: "n-prime",
    en: "Stability Number",
    abbr: "N′",
    aliases: ["N'", "N prime"],
    zh: "稳定数",
    category: "stability",
    episode: "EP 02",
    episodeAnchor: "#ep-02",
    defEn: "An empirical index combining modified rock mass quality with stress, joint orientation, and gravity factors to describe the inherent stability of a stope surface.",
    defZh: "综合修正岩体质量以及地应力、节理产状与重力因素的经验指标，用于表征采场暴露面自身的稳定能力。"
  },
  {
    id: "q-system",
    en: "Q-System",
    abbr: "Q",
    zh: "Q 系统",
    category: "rockmass",
    defEn: "An empirical rock mass classification method for underground excavations that accounts for block size, joint surface shear strength, water conditions, and active stress conditions.",
    defZh: "广泛用于地下工程的经验岩体分级体系，综合考虑岩体块度、节理面抗剪特性及应力与水文条件。"
  },
  {
    id: "rmr",
    en: "Rock Mass Rating",
    abbr: "RMR",
    zh: "岩体质量分级",
    category: "rockmass",
    defEn: "A geomechanical classification scheme that rates rock mass quality from intact rock strength, core fracturing, discontinuity conditions, and groundwater.",
    defZh: "根据完整岩石强度、裂隙发育程度、结构面特征及地下水条件对岩体质量进行综合评分的地质力学分级方法。"
  },
  {
    id: "gsi",
    en: "Geological Strength Index",
    abbr: "GSI",
    zh: "地质强度指标",
    category: "rockmass",
    defEn: "A field-observation index estimating rock mass quality from rock structure blockiness and discontinuity surface condition, often used when estimating rock mass strength.",
    defZh: "依据现场地质观察到的岩体结构块度与结构面特征来评估岩体质量的指标，常用于岩体强度估算。"
  },
  {
    id: "rqd",
    en: "Rock Quality Designation",
    abbr: "RQD",
    zh: "岩石质量指标",
    category: "rockmass",
    defEn: "A standard drill-core logging index defined as the proportion of intact, sound rock core pieces longer than 10 cm relative to the total drill run length, used to indicate rock mass fracturing intensity.",
    defZh: "钻孔岩心编录中的基础指标，指长度大于 10 cm 的完整岩心段累计长度占钻进回次总长度的比例，用于反映岩体的破碎与裂隙发育程度。"
  },
  {
    id: "stope",
    en: "Stope",
    abbr: "",
    zh: "采场",
    category: "geometry",
    defEn: "An underground production excavation formed by blasting and extracting ore from an orebody, leaving an open void that may later be backfilled.",
    defZh: "通过爆破与出矿从矿体中采出矿石所形成的地下生产空间，采完后可保持空场或进行充填。"
  },
  {
    id: "hangingwall",
    en: "Hangingwall",
    abbr: "HW",
    zh: "上盘",
    category: "geometry",
    defEn: "The country rock mass or exposed wall lying immediately above an inclined orebody or underground stope.",
    defZh: "位于倾斜矿体或地下采场上方的围岩及其暴露壁面。"
  },
  {
    id: "footwall",
    en: "Footwall",
    abbr: "FW",
    zh: "下盘",
    category: "geometry",
    defEn: "The country rock mass or exposed wall lying immediately beneath an inclined orebody or underground stope.",
    defZh: "位于倾斜矿体或地下采场下方的围岩及其暴露壁面。"
  },
  {
    id: "dilution",
    en: "Dilution",
    abbr: "",
    zh: "贫化",
    category: "stability",
    defEn: "Waste rock or backfill material mixed with extracted ore during mining, reducing the average grade sent for processing.",
    defZh: "采矿过程中废石或充填体混入采出矿石的现象，会降低送往选厂的矿石平均品位。"
  },
  {
    id: "elos",
    en: "Equivalent Linear Overbreak / Slough",
    abbr: "ELOS",
    zh: "等效线性超挖",
    category: "stability",
    defEn: "A measure expressing unplanned wall failure volume averaged over an exposed stope surface area as an equivalent uniform depth of overbreak.",
    defZh: "将采场壁面非计划垮落体积按暴露面积平均后折算出的等效超挖厚度，用于衡量超挖与贫化情况。"
  },
  {
    id: "cable-bolt",
    en: "Cable Bolt",
    abbr: "",
    zh: "锚索",
    category: "support",
    defEn: "A long, flexible steel strand grouted into boreholes to provide deep ground reinforcement across wide spans, intersections, or stope walls.",
    defZh: "注浆锚固在深孔中的高强度柔性钢绞线构件，常用于大跨度巷道、交叉口或采场壁面的深部加固。"
  },
  {
    id: "friction-bolt",
    en: "Friction Bolt",
    abbr: "",
    zh: "摩擦锚杆",
    category: "support",
    defEn: "A tubular steel rock bolt driven into a slightly undersized borehole to provide immediate ground support through radial friction against the rock wall.",
    defZh: "打入略小孔径钻孔中的管状钢质锚杆，依靠杆体与岩壁之间的径向摩擦力提供即时支护作用。"
  },
  {
    id: "shotcrete",
    en: "Shotcrete",
    abbr: "",
    zh: "喷射混凝土",
    category: "support",
    defEn: "Pneumatically sprayed concrete applied to excavated rock faces to provide surface retention, seal fractured ground, and support loose rock between bolts.",
    defZh: "通过喷射工艺附着于开挖岩面的混凝土支护层，用于封闭裂隙岩面并协同锚杆托住松动岩块。"
  },
  {
    id: "paste-fill",
    en: "Paste Fill",
    abbr: "",
    zh: "膏体充填",
    category: "support",
    defEn: "An engineered high-density mixture of dewatered tailings, water, and binder pumped into mined stopes to provide regional and adjacent-stope support.",
    defZh: "由脱水尾矿、水与胶凝材料配制的高浓度膏状充填料，泵送入采空区以支撑围岩并辅助邻近采场回采。"
  },
  {
    id: "crown-pillar",
    en: "Crown Pillar",
    abbr: "",
    zh: "顶柱",
    category: "geometry",
    defEn: "A horizontal or sub-horizontal body of rock retained above an underground excavation to maintain overall stability and separate working horizons or the surface.",
    defZh: "留设在地下采场或采空区上方的水平或近水平岩柱，用于维持整体稳定并隔离上部作业区或地表。"
  },
  {
    id: "rib-pillar",
    en: "Rib Pillar",
    abbr: "",
    zh: "间柱",
    category: "geometry",
    defEn: "A vertical or sub-vertical wall of rock left between adjacent stopes to carry redistributed loads and limit open excavation spans.",
    defZh: "留设在相邻采场之间的竖直或近竖直岩柱，用于承担重新分布的地压荷载并限制单次开挖跨度。"
  },
  {
    id: "seismicity",
    en: "Mining-induced Seismicity",
    abbr: "",
    zh: "采矿诱发地震活动",
    category: "geometry",
    defEn: "Ground vibration and rock mass energy release triggered by stress redistribution around underground excavations and geological structures during mining.",
    defZh: "地下采矿引发围岩应力重分布及地质构造失稳时所产生的岩体能量释放与微震活动。"
  },
  {
    id: "fos",
    en: "Factor of Safety",
    abbr: "FoS",
    zh: "安全系数",
    category: "stability",
    defEn: "The conceptual ratio of resisting capacity to driving load or demand in a geotechnical analysis, used to evaluate relative stability margins.",
    defZh: "岩土工程分析中抗力与荷载需求之比的概念指标，用于评估相对稳定裕度。"
  }
];
