/**
 * Bilingual Mining & Geotechnical Glossary (100 introductory terms).
 *
 * Categories:
 *   - "underground" : Underground Mining / 地下开采
 *   - "rockmass"    : Rock Mass & Support / 岩体与支护
 *   - "openpit"     : Open Pit & Slopes / 露天与边坡
 *   - "geology"     : Geology & Hydrogeology / 地质与水文
 *   - "production"  : Drill, Blast & Production / 钻爆与生产
 *
 * Note: Introductory explanations only — no site-specific design rules or
 * fabricated classification thresholds.
 */
window.GLOSSARY_TERMS = [
  // =========================================================================
  // Core 20 v1 Terms (definitions preserved verbatim)
  // =========================================================================
  {
    id: "hr",
    en: "Hydraulic Radius",
    abbr: "HR",
    zh: "水力半径",
    category: "underground",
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
    category: "underground",
    episode: "EP 01",
    episodeAnchor: "#ep-01",
    defEn: "A local surface-geometry parameter reflecting distances from a point on an exposed wall to its surrounding abutments, particularly useful for irregular stope shapes.",
    defZh: "反映暴露面上某局部点到周边边界或约束（如围岩端壁、矿柱）距离的几何参数，适用于不规则采场形状的局部稳定性评估。"
  },
  {
    id: "n-prime",
    en: "Stability Number",
    abbr: "N′",
    aliases: ["N'", "N prime", "Modified Stability Number"],
    zh: "稳定数",
    category: "underground",
    episode: "EP 02",
    episodeAnchor: "#ep-02",
    defEn: "An empirical index combining modified rock mass quality with stress, joint orientation, and gravity factors to describe the inherent stability of a stope surface.",
    defZh: "综合修正岩体质量以及地应力、节理产状与重力因素的经验指标，用于表征采场暴露面自身的稳定能力。"
  },
  {
    id: "q-system",
    en: "Q-System",
    abbr: "Q",
    aliases: ["Q system", "Q-value", "Barton Q"],
    zh: "Q 系统",
    category: "rockmass",
    defEn: "An empirical rock mass classification method for underground excavations that accounts for block size, joint surface shear strength, water conditions, and active stress conditions.",
    defZh: "广泛用于地下工程的经验岩体分级体系，综合考虑岩体块度、节理面抗剪特性及应力与水文条件。"
  },
  {
    id: "rmr",
    en: "Rock Mass Rating",
    abbr: "RMR",
    aliases: ["Bieniawski RMR"],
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
    aliases: ["open stope", "空场采场"],
    zh: "采场",
    category: "underground",
    defEn: "An underground production excavation formed by blasting and extracting ore from an orebody, leaving an open void that may later be backfilled.",
    defZh: "通过爆破与出矿从矿体中采出矿石所形成的地下生产空间，采完后可保持空场或进行充填。"
  },
  {
    id: "hangingwall",
    en: "Hangingwall",
    abbr: "HW",
    aliases: ["hanging wall", "上盘围岩"],
    zh: "上盘",
    category: "underground",
    defEn: "The country rock mass or exposed wall lying immediately above an inclined orebody or underground stope.",
    defZh: "位于倾斜矿体或地下采场上方的围岩及其暴露壁面。"
  },
  {
    id: "footwall",
    en: "Footwall",
    abbr: "FW",
    aliases: ["foot wall", "下盘围岩"],
    zh: "下盘",
    category: "underground",
    defEn: "The country rock mass or exposed wall lying immediately beneath an inclined orebody or underground stope.",
    defZh: "位于倾斜矿体或地下采场下方的围岩及其暴露壁面。"
  },
  {
    id: "dilution",
    en: "Dilution",
    abbr: "",
    aliases: ["ore dilution", "waste dilution", "贫化率", "矿石贫化"],
    zh: "贫化",
    category: "production",
    defEn: "Waste rock or backfill material mixed with extracted ore during mining, reducing the average grade sent for processing.",
    defZh: "采矿过程中废石或充填体混入采出矿石的现象，会降低送往选厂的矿石平均品位。"
  },
  {
    id: "elos",
    en: "Equivalent Linear Overbreak / Slough",
    abbr: "ELOS",
    aliases: ["overbreak", "slough", "超挖"],
    zh: "等效线性超挖",
    category: "underground",
    defEn: "A measure expressing unplanned wall failure volume averaged over an exposed stope surface area as an equivalent uniform depth of overbreak.",
    defZh: "将采场壁面非计划垮落体积按暴露面积平均后折算出的等效超挖厚度，用于衡量超挖与贫化情况。"
  },
  {
    id: "cable-bolt",
    en: "Cable Bolt",
    abbr: "",
    aliases: ["cablebolt", "钢绞线锚索", "预应力锚索"],
    zh: "锚索",
    category: "rockmass",
    defEn: "A long, flexible steel strand grouted into boreholes to provide deep ground reinforcement across wide spans, intersections, or stope walls.",
    defZh: "注浆锚固在深孔中的高强度柔性钢绞线构件，常用于大跨度巷道、交叉口或采场壁面的深部加固。"
  },
  {
    id: "friction-bolt",
    en: "Friction Bolt",
    abbr: "",
    aliases: ["friction stabilizer", "管缝式锚杆"],
    zh: "摩擦锚杆",
    category: "rockmass",
    defEn: "A tubular steel rock bolt driven into a slightly undersized borehole to provide immediate ground support through radial friction against the rock wall.",
    defZh: "打入略小孔径钻孔中的管状钢质锚杆，依靠杆体与岩壁之间的径向摩擦力提供即时支护作用。"
  },
  {
    id: "shotcrete",
    en: "Shotcrete",
    abbr: "",
    aliases: ["sprayed concrete", "fibercrete", "喷浆", "喷砼"],
    zh: "喷射混凝土",
    category: "rockmass",
    defEn: "Pneumatically sprayed concrete applied to excavated rock faces to provide surface retention, seal fractured ground, and support loose rock between bolts.",
    defZh: "通过喷射工艺附着于开挖岩面的混凝土支护层，用于封闭裂隙岩面并协同锚杆托住松动岩块。"
  },
  {
    id: "paste-fill",
    en: "Paste Fill",
    abbr: "",
    aliases: ["paste backfill", "cemented paste backfill", "CPB"],
    zh: "膏体充填",
    category: "underground",
    defEn: "An engineered high-density mixture of dewatered tailings, water, and binder pumped into mined stopes to provide regional and adjacent-stope support.",
    defZh: "由脱水尾矿、水与胶凝材料配制的高浓度膏状充填料，泵送入采空区以支撑围岩并辅助邻近采场回采。"
  },
  {
    id: "crown-pillar",
    en: "Crown Pillar",
    abbr: "",
    aliases: ["surface crown pillar", "顶板矿柱"],
    zh: "顶柱",
    category: "underground",
    defEn: "A horizontal or sub-horizontal body of rock retained above an underground excavation to maintain overall stability and separate working horizons or the surface.",
    defZh: "留设在地下采场或采空区上方的水平或近水平岩柱，用于维持整体稳定并隔离上部作业区或地表。"
  },
  {
    id: "rib-pillar",
    en: "Rib Pillar",
    abbr: "",
    aliases: ["采场间柱", "隔离矿柱"],
    zh: "间柱",
    category: "underground",
    defEn: "A vertical or sub-vertical wall of rock left between adjacent stopes to carry redistributed loads and limit open excavation spans.",
    defZh: "留设在相邻采场之间的竖直或近竖直岩柱，用于承担重新分布的地压荷载并限制单次开挖跨度。"
  },
  {
    id: "seismicity",
    en: "Mining-induced Seismicity",
    abbr: "",
    aliases: ["microseismicity", "induced seismicity", "seismic event", "微震", "矿震"],
    zh: "采矿诱发地震活动",
    category: "rockmass",
    defEn: "Ground vibration and rock mass energy release triggered by stress redistribution around underground excavations and geological structures during mining.",
    defZh: "地下采矿引发围岩应力重分布及地质构造失稳时所产生的岩体能量释放与微震活动。"
  },
  {
    id: "fos",
    en: "Factor of Safety",
    abbr: "FoS",
    aliases: ["FOS", "FS", "SF", "safety factor"],
    zh: "安全系数",
    category: "rockmass",
    defEn: "The conceptual ratio of resisting capacity to driving load or demand in a geotechnical analysis, used to evaluate relative stability margins.",
    defZh: "岩土工程分析中抗力与荷载需求之比的概念指标，用于评估相对稳定裕度。"
  },

  // =========================================================================
  // v2 Expansion — Underground Mining / 地下开采 (10 new terms)
  // =========================================================================
  {
    id: "decline",
    en: "Decline",
    abbr: "",
    aliases: ["ramp", "access decline", "main decline", "主斜坡道"],
    zh: "斜坡道",
    category: "underground",
    defEn: "A gently inclined underground tunnel, commonly excavated in a spiral or switchback layout, providing primary trackless vehicle access from the surface or upper levels to deeper mine workings.",
    defZh: "通常呈螺旋形或折返形布置的缓倾斜地下巷道，是无轨采矿设备从地表或上部中段通往深部作业面的主要通道。"
  },
  {
    id: "shaft",
    en: "Shaft",
    abbr: "",
    aliases: ["mine shaft", "hoisting shaft", "主井", "副井", "立井"],
    zh: "竖井",
    category: "underground",
    defEn: "A vertical or near-vertical underground excavation extending from the surface or between mine horizons, used for hoisting ore, transporting personnel and materials, or providing main ventilation.",
    defZh: "由地表向下或在中段之间开掘的竖直或近竖直井筒，用于提升矿石、运送人员与物料或承担主通风功能。"
  },
  {
    id: "portal",
    en: "Portal",
    abbr: "",
    aliases: ["decline portal", "adit portal", "boxcut portal", "斜坡道口", "平硐口"],
    zh: "硐口",
    category: "underground",
    defEn: "The reinforced entrance where an underground decline, adit, or tunnel transitions from an open surface excavation or boxcut into the underground rock mass.",
    defZh: "地下斜坡道、平硐或隧洞从露天开挖区或明槽进入地下岩体的加固入口部位。"
  },
  {
    id: "drift",
    en: "Drift",
    abbr: "",
    aliases: ["drive", "ore drive", "level drive", "平巷", "沿脉巷道"],
    zh: "沿脉平巷",
    category: "underground",
    defEn: "A horizontal or gently graded underground tunnel driven roughly parallel to the strike of an orebody or mineralized zone to provide access for exploration, drilling, or ore extraction.",
    defZh: "大致沿矿体或矿化带走向掘进的水平或微倾斜地下巷道，用于探矿、凿岩或采矿作业通行。"
  },
  {
    id: "crosscut",
    en: "Crosscut",
    abbr: "",
    aliases: ["cross-cut", "cross cut", "X-cut", "石门", "穿脉平巷"],
    zh: "穿脉",
    category: "underground",
    defEn: "A horizontal underground tunnel driven approximately perpendicular to the strike of an orebody to connect main access drives with production headings or to intersect mineralized zones.",
    defZh: "大致垂直于矿体走向掘进的水平巷道，用于连接主要运输巷道与采矿工作面或穿切矿化带。"
  },
  {
    id: "raise",
    en: "Raise",
    abbr: "",
    aliases: ["rise", "slot raise", "vent raise", "ventilation raise", "反井", "切割天井"],
    zh: "天井",
    category: "underground",
    defEn: "A vertical or steeply inclined underground opening excavated upward between two levels, commonly used for ventilation airways, escapeways, ore passes, or stope slotting.",
    defZh: "在两个中段之间自下而上掘进的竖直或急倾斜地下通道，常用于通风、安全逃生、溜矿或采场拉槽。"
  },
  {
    id: "sublevel",
    en: "Sublevel",
    abbr: "",
    aliases: ["sub-level", "SLOS", "sublevel open stoping", "分段平巷"],
    zh: "分段",
    category: "underground",
    defEn: "An intermediate horizontal working horizon developed between main mine levels to provide access for production drilling, blasting, and ore loading in methods such as sublevel open stoping.",
    defZh: "在主中段之间增设的中间水平作业层，在分段空场法等采矿工艺中用于凿岩、爆破与出矿作业。"
  },
  {
    id: "drawpoint",
    en: "Drawpoint",
    abbr: "",
    aliases: ["draw point", "brow", "出矿进路", "放矿口"],
    zh: "出矿口",
    category: "underground",
    defEn: "A short underground opening at the base of a stope or caving zone where broken ore flows down for loading by underground loaders, often requiring reinforced brow support.",
    defZh: "位于采场或崩落区底部的出矿通道口，爆落矿石经此汇集并由井下铲运设备装运，其眉线部位通常需要加强支护。"
  },
  {
    id: "ore-pass",
    en: "Ore Pass",
    abbr: "",
    aliases: ["orepass", "rock pass", "waste pass", "溜井"],
    zh: "溜矿井",
    category: "underground",
    defEn: "A vertical or steeply inclined underground opening through which broken ore travels by gravity from upper production levels to a lower haulage, loading, or crushing horizon.",
    defZh: "利用重力将上部生产中段爆落的矿石溜放至下部运输、装载或破碎中段的竖直或急倾斜通道。"
  },
  {
    id: "backfill",
    en: "Backfill",
    abbr: "",
    aliases: ["mine fill", "fill", "rock fill", "CRF", "CAF", "充填体", "回填"],
    zh: "充填",
    category: "underground",
    defEn: "Waste rock, classified tailings, sand, or cemented mixtures placed into mined-out underground stopes to support surrounding rock walls, reduce surface subsidence, and allow extraction of adjacent ore.",
    defZh: "将废石、尾砂或胶结混合料回填入地下采空区的工艺及所形成的充填体，用于支撑围岩、控制地表沉降并保障邻近矿体回采。"
  },

  // =========================================================================
  // v2 Expansion — Rock Mass & Support / 岩体与支护 (10 new terms)
  // =========================================================================
  {
    id: "rock-bolt",
    en: "Rock Bolt",
    abbr: "",
    aliases: ["rockbolt", "bolt", "ground bolt", "roof bolt", "岩石锚杆"],
    zh: "锚杆",
    category: "rockmass",
    defEn: "A steel bar, tube, or tendon anchored inside a drilled borehole in rock to knit fractured blocks together and increase the self-supporting capacity of the rock mass around an excavation.",
    defZh: "安设在岩石钻孔内的钢质杆体或管状支护构件，用于锚固裂隙岩块、增强开挖周边围岩的自稳能力。"
  },
  {
    id: "resin-bolt",
    en: "Resin Bolt",
    abbr: "",
    aliases: ["resin-grouted bolt", "rebar bolt", "resin rebar", "螺纹钢锚杆", "树脂锚固锚杆"],
    zh: "树脂锚杆",
    category: "rockmass",
    defEn: "A deformed or threaded steel rock bolt bonded into a borehole with fast-setting resin cartridges, providing stiff, high-load ground reinforcement in permanent or higher-demand excavations.",
    defZh: "采用快凝树脂药卷将螺纹钢或变形钢杆体锚固于岩孔中的锚杆，刚度与承载力较高，常用于服务期较长或支护需求较高的巷道。"
  },
  {
    id: "wire-mesh",
    en: "Wire Mesh",
    abbr: "",
    aliases: ["weld mesh", "rock mesh", "steel mesh", "screen", "钢筋网", "铁丝网"],
    zh: "金属网",
    category: "rockmass",
    defEn: "Welded or woven steel wire sheets pinned tightly against excavated rock roofs and walls by rock bolts to contain loose rock fragments between bolt locations.",
    defZh: "通过锚杆紧贴固定于巷道顶板与两帮岩面的焊接或编织钢丝网，用于兜住锚杆之间的松散碎石与掉块。"
  },
  {
    id: "scaling",
    en: "Scaling",
    abbr: "",
    aliases: ["check scaling", "mechanical scaling", "hydro-scaling", "barring down", "检撬", "撬帮问顶"],
    zh: "撬毛",
    category: "rockmass",
    defEn: "The controlled removal of loose, fractured, or potentially detachable rock slabs from freshly blasted or exposed backs and walls using a scaling bar or mechanized scaler.",
    defZh: "使用撬棍或机械撬毛台车，有控制地清除爆破后或暴露岩面顶板与两帮上的松动浮石及潜在危岩的作业。"
  },
  {
    id: "rockburst",
    en: "Rockburst",
    abbr: "",
    aliases: ["rock burst", "strainburst", "strain burst", "dynamic failure", "冲击地压"],
    zh: "岩爆",
    category: "rockmass",
    defEn: "A sudden, violent failure and ejection of rock caused by the rapid release of stored strain energy in highly stressed underground rock masses, often triggered by mining-induced seismicity.",
    defZh: "高地应力地下岩体中积聚的弹性应变能骤然释放所引发的剧烈岩体破坏与弹射现象，常伴随采矿诱发微震事件。"
  },
  {
    id: "ucs",
    en: "Uniaxial Compressive Strength",
    abbr: "UCS",
    aliases: ["unconfined compressive strength", "sigma c", "σc", "σci", "抗压强度"],
    zh: "单轴抗压强度",
    category: "rockmass",
    defEn: "The maximum axial compressive stress an unconfined intact rock core specimen can sustain before failing in a standard laboratory test, used as a baseline index of intact rock strength (strength class thresholds vary by classification system).",
    defZh: "无侧限完整岩石试件在标准室内试验中发生破坏前所能承受的最大轴向压应力，是衡量完整岩石强度的基础指标（强弱等级划分阈值因不同分级体系而异）。"
  },
  {
    id: "hoek-brown",
    en: "Hoek-Brown Criterion",
    abbr: "",
    aliases: ["Hoek-Brown", "Hoek Brown", "HB criterion", "Hoek-Brown failure criterion", "霍克布朗准则"],
    zh: "霍克-布朗准则",
    category: "rockmass",
    defEn: "A widely used empirical nonlinear strength criterion for estimating the strength of intact rock and jointed rock masses from parameters such as UCS, GSI, and rock-type constants; exact parameter formulations vary by published version.",
    defZh: "广泛应用于岩石力学的经验非线性强度准则，结合单轴抗压强度、地质强度指标（GSI）及岩性常数估算完整岩石与节理岩体强度；具体参数表达随发表版本而异。"
  },
  {
    id: "mohr-coulomb",
    en: "Mohr-Coulomb Criterion",
    abbr: "",
    aliases: ["Mohr-Coulomb", "Mohr Coulomb", "MC criterion", "cohesion", "friction angle", "莫尔库仑准则"],
    zh: "莫尔-库仑准则",
    category: "rockmass",
    defEn: "A classic linear shear strength criterion relating a material's shear resistance to normal stress through two parameters — cohesion and internal friction angle — widely used in soil and rock stability analysis.",
    defZh: "经典的线性抗剪强度准则，通过黏聚力与内摩擦角两个参数建立抗剪强度与法向应力的关系，广泛用于岩土体与结构面稳定性分析。"
  },
  {
    id: "in-situ-stress",
    en: "In-situ Stress",
    abbr: "",
    aliases: ["in situ stress", "virgin stress", "principal stress", "field stress", "地应力", "初始地应力"],
    zh: "原岩应力",
    category: "rockmass",
    defEn: "The natural three-dimensional stress state existing inside a rock mass prior to excavation, governed by overburden depth, rock density, and regional tectonic forces.",
    defZh: "工程开挖前岩体内部天然存在的三维应力状态，主要由上覆岩层自重及区域构造应力共同控制。"
  },
  {
    id: "wedge-failure",
    en: "Wedge Failure",
    abbr: "",
    aliases: ["structural wedge", "key block", "rock wedge", "wedge", "楔形体破坏", "楔体垮落"],
    zh: "楔体失稳",
    category: "rockmass",
    defEn: "A structurally controlled failure mode in which two or more intersecting geological discontinuities isolate a rock block that slides or falls into an open pit slope or underground excavation.",
    defZh: "受地质结构面控制的典型破坏模式，指两组及以上相交结构面切割出孤立岩块并沿交线滑落或坍入露天边坡或地下空间。"
  },

  // =========================================================================
  // v2 Expansion — Open Pit & Slopes / 露天与边坡 (8 new terms)
  // =========================================================================
  {
    id: "bench",
    en: "Bench",
    abbr: "",
    aliases: ["mining bench", "single bench", "double bench", "工作台阶", "露天台阶"],
    zh: "台阶",
    category: "openpit",
    defEn: "A step-like horizontal ledge excavated in an open pit mine that serves as a working level for drilling, blasting, loading, and systematic slope geometry control.",
    defZh: "露天矿开采中自上而下形成的阶梯状水平工作平台，用于凿岩、爆破、装运作业及边坡几何形态控制。"
  },
  {
    id: "berm",
    en: "Berm",
    abbr: "",
    aliases: ["catch berm", "catch bench", "safety berm", "windrow", "清扫平台", "马道", "安全挡墙"],
    zh: "安全平台",
    category: "openpit",
    defEn: "In open pit slope design, a flat horizontal ledge left between excavated bench faces to catch falling rock fragments and reduce the overall slope angle; in haulage contexts, the term can also refer to a protective earthen ridge along a road edge.",
    defZh: "在露天边坡设计中，指留设于相邻台阶坡面之间的水平平台，用于拦截滚石并减缓总体边坡角（亦常见「清扫平台」）；在运输道路语境下也可指路缘安全挡墙。"
  },
  {
    id: "highwall",
    en: "Highwall",
    abbr: "",
    aliases: ["high wall", "pit wall", "final wall", "终了边帮", "采场边帮", "高边坡", "高帮", "最终边帮"],
    zh: "采场高帮",
    category: "openpit",
    defEn: "The steep, unexcavated rock face or primary wall bounding an open pit or surface excavation, whose long-term stability is monitored throughout mining.",
    defZh: "露天矿或地表采场周边未开挖一侧形成的陡峭岩质边坡或主要边帮，在开采全周期内均需持续监测其稳定性。"
  },
  {
    id: "bench-face-angle",
    en: "Bench Face Angle",
    abbr: "BFA",
    aliases: ["batter angle", "batter", "bench slope angle", "台阶面角"],
    zh: "台阶坡面角",
    category: "openpit",
    defEn: "The inclination angle of an individual excavated bench face measured from the horizontal, commonly called the batter angle in Australia and governed by geological structure and wall-control blasting.",
    defZh: "单个露天台阶坡面与水平面之间的夹角（澳大利亚现场亦常称 batter angle），主要受地质结构面产状与靠帮控制爆破质量影响。"
  },
  {
    id: "inter-ramp-angle",
    en: "Inter-Ramp Angle",
    abbr: "IRA",
    aliases: ["interramp angle", "inter-ramp slope angle", "坡间角", "台阶组合坡角"],
    zh: "阶段边坡角",
    category: "openpit",
    defEn: "The average slope angle measured across a series of benches between haul ramps (from the toe of the lowest bench to the crest of the highest bench in the stack), excluding the width of haul ramps.",
    defZh: "两条运输坡道之间一组连续台阶的平均边坡角（从该段最低台阶坡脚量至最高台阶坡顶），不包含运输坡道本身的宽度。"
  },
  {
    id: "overall-slope-angle",
    en: "Overall Slope Angle",
    abbr: "OSA",
    aliases: ["overall pit slope", "final slope angle", "总边坡角", "总体边坡角"],
    zh: "最终边坡角",
    category: "openpit",
    defEn: "The average inclination angle of an open pit wall measured from the toe of the lowest bench to the crest of the highest bench, incorporating all benches, berms, and haul ramps.",
    defZh: "从露天坑最底部台阶坡脚到最顶部台阶坡顶所测得的平均边坡角，综合计入了所有台阶、安全平台及运输坡道。"
  },
  {
    id: "stripping-ratio",
    en: "Stripping Ratio",
    abbr: "SR",
    aliases: ["strip ratio", "waste to ore ratio", "剥离比"],
    zh: "剥采比",
    category: "openpit",
    defEn: "The ratio of the volume or mass of waste rock and overburden that must be removed to the volume or mass of ore extracted in an open pit mine.",
    defZh: "露天开采中需要剥离的废石及覆盖层量与采出矿石量之间的比值（按体积或质量计），是衡量露天开采经济性的关键指标。"
  },
  {
    id: "overburden",
    en: "Overburden",
    abbr: "",
    aliases: ["regolith", "waste cover", "表土覆盖层", "上覆岩土"],
    zh: "覆盖层",
    category: "openpit",
    defEn: "The soil, alluvium, weathered rock, and barren material overlying an orebody that must be stripped before open pit ore extraction can proceed.",
    defZh: "覆盖在矿体上方的表土、冲积物、强风化岩层及其他无经济价值岩土体，露天采矿前需先进行剥离。"
  },

  // =========================================================================
  // v2 Expansion — Geology & Hydrogeology / 地质与水文 (6 new terms)
  // =========================================================================
  {
    id: "pore-water-pressure",
    en: "Pore Water Pressure",
    abbr: "PWP",
    aliases: ["pore pressure", "groundwater pressure", "hydrostatic pressure", "孔隙水压"],
    zh: "孔隙水压力",
    category: "geology",
    defEn: "The pressure exerted by groundwater filling the pores and fractures within soil or rock, which reduces effective normal stress across discontinuities and can lower slope or excavation stability.",
    defZh: "赋存于岩土体孔隙与裂隙中的地下水所产生的压力，会降低结构面上的有效法向应力，从而削弱边坡或地下开挖体的稳定性。"
  },
  {
    id: "dewatering",
    en: "Dewatering",
    abbr: "",
    aliases: ["mine dewatering", "depressurization", "pit dewatering", "矿山排水", "疏干"],
    zh: "疏干排水",
    category: "geology",
    defEn: "The controlled removal or lowering of groundwater around an open pit or underground mine using pumping bores, sumps, or drain holes to maintain dry working areas and reduce pore water pressure.",
    defZh: "通过抽水井、集水坑或泄水孔等手段有控制地排除或降低露天矿及地下矿周边地下水位，以改善作业条件并降低孔隙水压力。"
  },
  {
    id: "water-table",
    en: "Water Table",
    abbr: "",
    aliases: ["phreatic surface", "groundwater table", "潜水面", "浸润面"],
    zh: "地下水位",
    category: "geology",
    defEn: "The upper surface of the zone of saturation in rock or soil below which pores and fractures are filled with groundwater at or above atmospheric pressure.",
    defZh: "岩土体中饱和带的上界面，其下方孔隙与裂隙均被地下水充满且水压力等于或大于大气压力。"
  },
  {
    id: "fault",
    en: "Fault",
    abbr: "",
    aliases: ["geological fault", "fault zone", "shear zone", "断层带"],
    zh: "断层",
    category: "geology",
    defEn: "A geological fracture or zone of fractures in rock along which measurable relative displacement has occurred, often creating persistent weak zones that influence excavation stability and groundwater flow.",
    defZh: "岩体中两侧岩块发生明显相对位移的断裂构造或破碎带，常形成贯通性软弱带并显著影响工程稳定与地下水渗流。"
  },
  {
    id: "joint",
    en: "Joint",
    abbr: "",
    aliases: ["rock joint", "discontinuity", "joint set", "结构面", "裂隙"],
    zh: "节理",
    category: "geology",
    defEn: "A naturally occurring fracture in a rock mass with little or no visible shear displacement parallel to the fracture surface, commonly forming systematic sets that control rock block size and failure paths.",
    defZh: "岩体中天然发育、沿裂面几乎没有明显剪切位移的断裂面，常成组出现并控制岩体块度及潜在滑移面。"
  },
  {
    id: "weathering",
    en: "Weathering",
    abbr: "",
    aliases: ["rock weathering", "oxidation", "weathering grade", "风化作用", "风化程度"],
    zh: "风化",
    category: "geology",
    defEn: "The physical breakdown and chemical alteration of rock near the Earth's surface caused by water, air, and biological activity, which progressively reduces intact strength (weathering grade scales vary by classification standard).",
    defZh: "近地表岩石在水、大气及生物等作用下发生的物理破碎与化学蚀变过程，会逐步降低岩石强度（具体风化等级划分标准因规范体系而异）。"
  },

  // =========================================================================
  // v2 Expansion — Drill, Blast & Production / 钻爆与生产 (6 new terms)
  // =========================================================================
  {
    id: "burden",
    en: "Burden",
    abbr: "",
    aliases: ["blast burden", "minimum burden", "burden distance", "最小抵抗线", "排距"],
    zh: "抵抗线",
    category: "production",
    defEn: "The perpendicular distance from a row of blastholes to the nearest free face, or between successive rows of blastholes, governing rock fragmentation and blast movement.",
    defZh: "炮孔排至最近自由面的垂直距离（或相邻炮孔排之间的距离），直接影响爆破块度分布与岩体抛掷效果。"
  },
  {
    id: "spacing",
    en: "Spacing",
    abbr: "",
    aliases: ["hole spacing", "blasthole spacing", "炮孔间距"],
    zh: "孔距",
    category: "production",
    defEn: "The distance measured between adjacent blastholes within the same row of a blast pattern, designed together with burden to distribute explosive energy evenly across the rock mass.",
    defZh: "爆破布孔中同一排相邻炮孔之间的中心距离，与抵抗线协同设计以实现炸药能量在岩体中的均匀分布。"
  },
  {
    id: "stemming",
    en: "Stemming",
    abbr: "",
    aliases: ["blast stemming", "stemming material", "堵塞", "填塞"],
    zh: "炮孔堵塞",
    category: "production",
    defEn: "Inert material such as crushed aggregate or drill cuttings placed in the collar section of a blasthole above the explosive charge to confine blast gases, improve breakage, and limit flyrock and airblast.",
    defZh: "装填在炮孔上部炸药柱与孔口之间的惰性材料（如碎石或岩粉），用于封闭爆生气体、提高破岩效率并减少飞石与空气冲击波。"
  },
  {
    id: "powder-factor",
    en: "Powder Factor",
    abbr: "PF",
    aliases: ["specific charge", "explosive factor", "单耗", "炸药消耗量"],
    zh: "炸药单耗",
    category: "production",
    defEn: "The quantity of explosive consumed per unit volume or mass of rock broken (typically expressed in kg/m³ or kg/t), serving as an indicator of blast energy intensity that varies with rock properties and mining method.",
    defZh: "爆破单位体积或单位质量岩石所消耗的炸药量（通常以 kg/m³ 或 kg/t 表示），用于衡量爆破能量强度，实际数值随岩性与采矿方法而异。"
  },
  {
    id: "cut-off-grade",
    en: "Cut-off Grade",
    abbr: "COG",
    aliases: ["cutoff grade", "cut off grade", "最低工业品位", "边界品位"],
    zh: "截止品位",
    category: "production",
    defEn: "The minimum valuable metal or mineral concentration required for rock to be economically classified and processed as ore rather than waste; exact cut-off values depend on commodity price, operating costs, and processing recovery.",
    defZh: "区分可经济回收的矿石与废石所需的最低有用金属或矿物含量；具体数值取决于金属价格、采选成本及选矿回收率等因素。"
  },
  {
    id: "mining-recovery",
    en: "Mining Recovery",
    abbr: "",
    aliases: ["ore recovery", "stope recovery", "recovery", "矿石回采率"],
    zh: "回采率",
    category: "production",
    defEn: "The proportion of planned or in-situ ore actually extracted and delivered from a stope or open pit bench during mining, typically tracked alongside dilution during mine reconciliation.",
    defZh: "采矿过程中实际采出并运出的矿石量占计划回采或原地矿石量的比例，常与贫化率一并用于矿山生产对账评估。"
  },

  // =========================================================================
  // Batch 1 Expansion 2026-12-27 — Support, Monitoring & Mining Methods (40 terms)
  // =========================================================================
  {
    "id": "ground-support",
    "en": "Ground Support",
    "abbr": "",
    "aliases": [
      "ground control",
      "excavation support",
      "地下支护",
      "巷道支护"
    ],
    "zh": "围岩支护",
    "category": "rockmass",
    "defEn": "The system of elements installed in or on excavated rock to help an underground opening remain stable and safe for its intended service life.",
    "defZh": "为使地下开挖空间在服务期内保持稳定与安全而在围岩中或岩面上设置的支护体系。"
  },
  {
    "id": "ground-reinforcement",
    "en": "Ground Reinforcement",
    "abbr": "",
    "aliases": [
      "rock reinforcement",
      "岩体加固",
      "围岩补强"
    ],
    "zh": "围岩加固",
    "category": "rockmass",
    "defEn": "Measures, such as bolts and cables anchored within the rock mass, that improve the rock's own ability to carry load rather than merely holding loose rock at the surface.",
    "defZh": "通过锚杆、锚索等锚固于岩体内部的构件，提高岩体自身承载能力的加固措施，区别于仅托住表面松动岩块的表面支护。"
  },
  {
    "id": "primary-support",
    "en": "Primary Support",
    "abbr": "",
    "aliases": [
      "initial support",
      "初期支护",
      "初次支护"
    ],
    "zh": "一次支护",
    "category": "rockmass",
    "defEn": "Support installed soon after excavation to control early ground movement and provide immediate stability before any later support is added.",
    "defZh": "开挖后较早施作的支护，用于控制围岩早期变形并提供即时稳定性，为后续支护创造条件。"
  },
  {
    "id": "secondary-support",
    "en": "Secondary Support",
    "abbr": "",
    "aliases": [
      "final support",
      "permanent support",
      "二期支护",
      "永久支护"
    ],
    "zh": "二次支护",
    "category": "rockmass",
    "defEn": "Additional or final support installed after primary support, where required, to provide longer-term stability or meet the excavation's service requirements.",
    "defZh": "在一次支护之后根据需要增设或施作的最终支护，用于提供长期稳定性或满足开挖空间的服务要求。"
  },
  {
    "id": "dynamic-support",
    "en": "Dynamic Support",
    "abbr": "",
    "aliases": [
      "dynamic ground support",
      "动力支护",
      "抗冲击支护"
    ],
    "zh": "抗动载支护",
    "category": "rockmass",
    "defEn": "A ground-support system designed to absorb energy and retain rock during rapid loading, such as that associated with seismic events or rockbursts.",
    "defZh": "能够在微震或岩爆等快速动力加载过程中吸收能量并约束住岩体的支护体系。"
  },
  {
    "id": "yielding-support",
    "en": "Yielding Support",
    "abbr": "",
    "aliases": [
      "yielding ground support",
      "可缩性支护",
      "让压支护系统"
    ],
    "zh": "让压支护",
    "category": "rockmass",
    "defEn": "Support that allows controlled deformation while continuing to carry load, used where ground movement would otherwise overload a rigid support system.",
    "defZh": "在持续承载的同时允许围岩发生受控变形的支护形式，适用于刚性支护容易因地压变形而过载的围岩条件。"
  },
  {
    "id": "mechanical-bolt",
    "en": "Mechanical Bolt",
    "abbr": "",
    "aliases": [
      "expansion-shell bolt",
      "mechanical anchor bolt",
      "胀壳式锚杆",
      "机械锚固锚杆"
    ],
    "zh": "机械式锚杆",
    "category": "rockmass",
    "defEn": "A rock bolt anchored by a mechanical expansion device at the end of the borehole, allowing tension to be applied soon after installation.",
    "defZh": "依靠孔底机械胀壳装置锚固的锚杆，安装后可较快施加预紧力。"
  },
  {
    "id": "grouted-bolt",
    "en": "Grouted Bolt",
    "abbr": "",
    "aliases": [
      "cement-grouted bolt",
      "fully grouted bolt",
      "水泥注浆锚杆",
      "全长注浆锚杆"
    ],
    "zh": "注浆锚杆",
    "category": "rockmass",
    "defEn": "A rock bolt bonded to the surrounding rock by grout placed in the borehole, transferring load along the bonded length of the bolt.",
    "defZh": "通过孔内浆液与围岩黏结的锚杆，荷载沿杆体的黏结长度传递至围岩。"
  },
  {
    "id": "yielding-bolt",
    "en": "Yielding Bolt",
    "abbr": "",
    "aliases": [
      "dynamic bolt",
      "energy-absorbing bolt",
      "吸能锚杆",
      "动力锚杆"
    ],
    "zh": "让压锚杆",
    "category": "rockmass",
    "defEn": "A rock bolt designed to deform in a controlled way under large or dynamic ground movement while continuing to provide support.",
    "defZh": "在围岩大变形或动力加载下能够受控变形、同时继续提供支护作用的锚杆。"
  },
  {
    "id": "bearing-plate",
    "en": "Bearing Plate",
    "abbr": "",
    "aliases": [
      "face plate",
      "bolt plate",
      "托盘",
      "垫板"
    ],
    "zh": "锚杆托盘",
    "category": "rockmass",
    "defEn": "A steel plate fitted against the rock surface under a bolt nut or head to spread the bolt load over a larger area of rock.",
    "defZh": "安装在锚杆螺母或杆头下方并紧贴岩面的钢板，用于把锚杆荷载分散到更大范围的岩面上。"
  },
  {
    "id": "fibre-reinforced-shotcrete",
    "en": "Fibre-Reinforced Shotcrete",
    "abbr": "",
    "aliases": [
      "fiber-reinforced shotcrete",
      "fibrecrete",
      "fibercrete",
      "纤维喷砼",
      "钢纤维喷射混凝土"
    ],
    "zh": "纤维喷射混凝土",
    "category": "rockmass",
    "defEn": "Shotcrete containing short fibres distributed through the mix to improve toughness and crack control after the concrete cracks.",
    "defZh": "掺有短纤维的喷射混凝土，纤维分布于混凝土基体中，可提高开裂后的韧性与裂缝控制能力。"
  },
  {
    "id": "steel-sets",
    "en": "Steel Sets",
    "abbr": "",
    "aliases": [
      "steel arch sets",
      "steel support sets",
      "钢支架",
      "型钢拱架"
    ],
    "zh": "型钢支架",
    "category": "rockmass",
    "defEn": "Prefabricated steel frames erected in an excavation to provide immediate structural support, commonly where ground conditions are poor.",
    "defZh": "在地下开挖空间内架设的预制钢质框架，可提供即时结构支护，常用于围岩条件较差的地段。"
  },
  {
    "id": "lattice-girder",
    "en": "Lattice Girder",
    "abbr": "",
    "aliases": [
      "lattice arch",
      "格栅拱架",
      "钢筋格栅"
    ],
    "zh": "格栅钢架",
    "category": "rockmass",
    "defEn": "A lightweight steel framework made from bars welded into a lattice, erected against the excavation profile and commonly embedded in shotcrete.",
    "defZh": "由钢筋焊接成格栅状的轻型钢架，沿开挖轮廓架设，通常与喷射混凝土结合形成支护结构。"
  },
  {
    "id": "support-pattern",
    "en": "Support Pattern",
    "abbr": "",
    "aliases": [
      "ground support pattern",
      "support layout",
      "支护型式",
      "支护布置型式"
    ],
    "zh": "支护布置",
    "category": "rockmass",
    "defEn": "The planned arrangement of support elements, such as bolts, mesh, and shotcrete, including their types and spacing for a given excavation and ground condition.",
    "defZh": "针对特定开挖空间与围岩条件，对锚杆、金属网、喷射混凝土等支护构件的类型与间距所作的组合布置。"
  },
  {
    "id": "invert",
    "en": "Invert",
    "abbr": "",
    "aliases": [
      "invert arch",
      "floor arch",
      "底拱",
      "反拱"
    ],
    "zh": "仰拱",
    "category": "rockmass",
    "defEn": "The curved or arched floor structure of a tunnel or excavation, forming the lower part of a closed support ring where one is required.",
    "defZh": "隧洞或地下开挖空间底部的弧形结构，在需要闭合支护环时构成支护环的下部。"
  },
  {
    "id": "pull-test",
    "en": "Pull Test",
    "abbr": "",
    "aliases": [
      "bolt pull test",
      "pull-out test",
      "拉拔试验",
      "锚杆拉拔"
    ],
    "zh": "锚杆拉拔试验",
    "category": "rockmass",
    "defEn": "A field test in which tensile load is applied to an installed bolt or cable to check its anchorage and load-displacement behaviour.",
    "defZh": "对已安装锚杆或锚索施加拉力，以检验其锚固性能及荷载—位移特性的现场试验。"
  },
  {
    "id": "convergence-monitoring",
    "en": "Convergence Monitoring",
    "abbr": "",
    "aliases": [
      "convergence measurement",
      "tunnel convergence",
      "收敛量测",
      "巷道收敛监测"
    ],
    "zh": "收敛监测",
    "category": "rockmass",
    "defEn": "Repeated measurement of the distance between points on opposite sides of an excavation to track how much the opening is closing over time.",
    "defZh": "反复量测地下开挖空间相对两侧测点之间的距离，以跟踪巷道或硐室随时间发生的收敛变形。"
  },
  {
    "id": "extensometer",
    "en": "Extensometer",
    "abbr": "",
    "aliases": [
      "borehole extensometer",
      "MPBX",
      "多点位移计",
      "钻孔伸长计"
    ],
    "zh": "多点位移计",
    "category": "rockmass",
    "defEn": "An instrument installed in a borehole to measure displacement at one or more depths within the rock mass relative to a reference point.",
    "defZh": "安装在钻孔内、用于量测岩体不同深度处相对于参考点位移的监测仪器。"
  },
  {
    "id": "microseismic-monitoring",
    "en": "Microseismic Monitoring",
    "abbr": "",
    "aliases": [
      "seismic monitoring",
      "microseismic system",
      "微震监测系统",
      "地震监测"
    ],
    "zh": "微震监测",
    "category": "rockmass",
    "defEn": "The use of sensors to detect and locate small seismic events in rock, helping identify where and when mining-induced rock fracturing is occurring.",
    "defZh": "利用传感器探测并定位岩体中的小型地震事件，以识别采矿诱发岩体破裂发生的位置和时间。"
  },
  {
    "id": "stress-measurement",
    "en": "Stress Measurement",
    "abbr": "",
    "aliases": [
      "in-situ stress measurement",
      "rock stress measurement",
      "原岩应力测量",
      "地应力测试"
    ],
    "zh": "地应力测量",
    "category": "rockmass",
    "defEn": "Field or laboratory-based methods used to estimate the magnitude and direction of stresses acting in a rock mass before or during mining.",
    "defZh": "用于估算采矿前或采矿过程中岩体内部应力大小与方向的现场或室内测试方法。"
  },
  {
    "id": "sublevel-open-stoping",
    "en": "Sublevel Open Stoping",
    "abbr": "SLOS",
    "aliases": [
      "sublevel stoping",
      "分段空场采矿法"
    ],
    "zh": "分段空场法",
    "category": "underground",
    "defEn": "An underground method in which ore is drilled and blasted from sublevels into an open stope, then loaded from drawpoints at the stope base.",
    "defZh": "在分段巷道中凿岩爆破、使矿石落入空场采场，再从采场底部出矿口装运的地下采矿方法。"
  },
  {
    "id": "longhole-open-stoping",
    "en": "Longhole Open Stoping",
    "abbr": "",
    "aliases": [
      "longhole stoping",
      "深孔空场采矿法",
      "中深孔空场法"
    ],
    "zh": "深孔空场法",
    "category": "underground",
    "defEn": "An open-stoping method using long production drill holes to blast ore into a stope void, commonly with loading from a lower level or drawpoints.",
    "defZh": "采用深孔凿岩爆破使矿石落入采场空区的空场采矿方法，通常从下部中段或出矿口装运矿石。"
  },
  {
    "id": "cut-and-fill-mining",
    "en": "Cut-and-Fill Mining",
    "abbr": "",
    "aliases": [
      "cut and fill",
      "上向分层充填法",
      "分层充填法"
    ],
    "zh": "充填采矿法",
    "category": "underground",
    "defEn": "A mining method in which ore is extracted in successive slices and the mined-out space is backfilled, providing both ground support and a working floor for the next slice.",
    "defZh": "分层回采矿石并将采空区充填的采矿方法，充填体既支撑围岩，也为下一分层作业提供工作平台。"
  },
  {
    "id": "drift-and-fill-mining",
    "en": "Drift-and-Fill Mining",
    "abbr": "",
    "aliases": [
      "drift and fill",
      "进路式充填法"
    ],
    "zh": "进路充填法",
    "category": "underground",
    "defEn": "A cut-and-fill variant in which ore is mined in a series of parallel drifts that are backfilled before adjacent drifts are extracted.",
    "defZh": "充填采矿法的一种形式，先回采一系列平行进路并充填，再回采相邻进路中的矿石。"
  },
  {
    "id": "room-and-pillar-mining",
    "en": "Room-and-Pillar Mining",
    "abbr": "",
    "aliases": [
      "room and pillar",
      "房柱法"
    ],
    "zh": "房柱采矿法",
    "category": "underground",
    "defEn": "A method for relatively flat-lying orebodies in which rooms are excavated while pillars of ore or rock are left in place to support the roof.",
    "defZh": "适用于缓倾斜矿体的采矿方法，开挖矿房的同时留设矿柱或岩柱支撑顶板。"
  },
  {
    "id": "block-caving",
    "en": "Block Caving",
    "abbr": "",
    "aliases": [
      "block cave mining",
      "块体崩落法",
      "自然崩落采矿法"
    ],
    "zh": "自然崩落法",
    "category": "underground",
    "defEn": "A bulk underground method in which a large orebody is undercut so that it progressively fractures and caves under gravity and stress, with broken ore drawn from below.",
    "defZh": "通过底部拉底使大体积矿体在重力与地应力作用下逐步破裂、崩落，并从下方放出崩落矿石的大规模地下采矿方法。"
  },
  {
    "id": "sublevel-caving",
    "en": "Sublevel Caving",
    "abbr": "",
    "aliases": [
      "SLC",
      "分段崩落采矿法"
    ],
    "zh": "分段崩落法",
    "category": "underground",
    "defEn": "A method in which ore is blasted from sublevels and drawn from below while overlying waste rock caves and follows the ore down.",
    "defZh": "在分段巷道中爆破矿石并从下方放矿，同时使上覆废石随之崩落的采矿方法。"
  },
  {
    "id": "panel-caving",
    "en": "Panel Caving",
    "abbr": "",
    "aliases": [
      "panel cave mining",
      "盘区崩落采矿法"
    ],
    "zh": "盘区崩落法",
    "category": "underground",
    "defEn": "A caving method in which an orebody is divided into panels that are undercut and caved in sequence rather than as one whole block.",
    "defZh": "将矿体划分为若干盘区并依次拉底、崩落的采矿方法，而不是将整个矿块一次性崩落。"
  },
  {
    "id": "shrinkage-stoping",
    "en": "Shrinkage Stoping",
    "abbr": "",
    "aliases": [
      "shrinkage mining",
      "留矿采矿法"
    ],
    "zh": "留矿法",
    "category": "underground",
    "defEn": "A method for steeply dipping orebodies in which broken ore is temporarily left in the stope to support the walls and provide a working platform, then drawn off as mining advances.",
    "defZh": "适用于急倾斜矿体的采矿方法，将爆落矿石暂时留在采场内支撑两帮并作为作业平台，随回采推进再逐步放出。"
  },
  {
    "id": "vertical-crater-retreat",
    "en": "Vertical Crater Retreat",
    "abbr": "VCR",
    "aliases": [
      "VCR mining",
      "VCR法"
    ],
    "zh": "垂直深孔后退式采矿法",
    "category": "underground",
    "defEn": "A longhole stoping method in which large-diameter vertical holes are charged and blasted in stages from the bottom upward as mining retreats.",
    "defZh": "采用大直径垂直深孔、分段装药并自下而上爆破回采的深孔空场采矿方法。"
  },
  {
    "id": "longwall-mining",
    "en": "Longwall Mining",
    "abbr": "",
    "aliases": [
      "longwall",
      "长壁采煤法",
      "长壁工作面"
    ],
    "zh": "长壁开采",
    "category": "underground",
    "defEn": "A method, most commonly used in coal mining, in which a long face is advanced through a seam while roof supports move with the face and the area behind is allowed to cave or is filled.",
    "defZh": "主要用于煤矿开采的方法，沿煤层推进长工作面，支架随工作面移动，采空区顶板随之垮落或充填。"
  },
  {
    "id": "stope-sequencing",
    "en": "Stope Sequencing",
    "abbr": "",
    "aliases": [
      "mining sequence",
      "extraction sequence",
      "回采顺序",
      "开采顺序"
    ],
    "zh": "采场回采顺序",
    "category": "underground",
    "defEn": "The planned order in which stopes are mined and backfilled, arranged to manage ground stability, production continuity, and access.",
    "defZh": "采场回采与充填的计划顺序，其安排需兼顾围岩稳定、生产连续性和作业通道。"
  },
  {
    "id": "primary-stope",
    "en": "Primary Stope",
    "abbr": "",
    "aliases": [
      "primary extraction stope",
      "一次采场"
    ],
    "zh": "一期采场",
    "category": "underground",
    "defEn": "A stope mined in the first stage of an extraction sequence, commonly leaving pillars or unmined blocks between primary stopes for later recovery.",
    "defZh": "在回采顺序第一阶段开采的采场，通常在一期采场之间留设矿柱或未采矿块供后期回采。"
  },
  {
    "id": "secondary-stope",
    "en": "Secondary Stope",
    "abbr": "",
    "aliases": [
      "secondary extraction stope",
      "二次采场"
    ],
    "zh": "二期采场",
    "category": "underground",
    "defEn": "A stope mined after adjacent primary stopes have been extracted and, where the method requires it, backfilled.",
    "defZh": "在相邻一期采场回采完成、并在采矿方法要求时完成充填之后再开采的采场。"
  },
  {
    "id": "retreat-mining",
    "en": "Retreat Mining",
    "abbr": "",
    "aliases": [
      "retreating method",
      "后退式回采"
    ],
    "zh": "后退式开采",
    "category": "underground",
    "defEn": "Mining that progresses back toward the main access or shaft, so that worked-out areas are left behind the advancing production front.",
    "defZh": "回采方向逐步退向主运输通道或井筒的开采方式，采空区留在生产前锋之后。"
  },
  {
    "id": "mine-development",
    "en": "Mine Development",
    "abbr": "",
    "aliases": [
      "development mining",
      "underground development",
      "井巷开拓",
      "矿山开拓与采准",
      "采准工程"
    ],
    "zh": "矿山开拓",
    "category": "underground",
    "defEn": "Excavation of shafts, declines, levels, and other openings needed to access an orebody and prepare it for production.",
    "defZh": "为进入矿体并为生产做准备而掘进竖井、斜坡道、中段巷道及其他井巷工程的工作。"
  },
  {
    "id": "heading",
    "en": "Heading",
    "abbr": "",
    "aliases": [
      "development heading",
      "tunnel heading",
      "巷道掘进面",
      "掘进面"
    ],
    "zh": "掘进工作面",
    "category": "underground",
    "defEn": "The advancing end of an underground tunnel or drift where drilling, blasting, mucking, and support installation take place.",
    "defZh": "地下巷道向前推进的端部工作面，在此进行凿岩、爆破、出渣和支护安装等作业。"
  },
  {
    "id": "level",
    "en": "Level",
    "abbr": "",
    "aliases": [
      "mine level",
      "main level",
      "开采中段",
      "水平中段"
    ],
    "zh": "中段",
    "category": "underground",
    "defEn": "A main horizontal horizon in an underground mine, typically containing access, haulage, ventilation, and service openings at a given elevation.",
    "defZh": "地下矿山的主要水平开采层位，通常在同一标高布置运输、通风、行人及辅助硐室等巷道。"
  },
  {
    "id": "refuge-chamber",
    "en": "Refuge Chamber",
    "abbr": "",
    "aliases": [
      "refuge bay",
      "mine refuge",
      "避险硐室",
      "井下避难所"
    ],
    "zh": "避难硐室",
    "category": "underground",
    "defEn": "A protected underground space where workers can shelter during an emergency while awaiting rescue or safe evacuation.",
    "defZh": "井下设置的受保护空间，供作业人员在紧急情况下避险并等待救援或安全撤离。"
  },
  {
    "id": "fall-of-ground",
    "en": "Fall of Ground",
    "abbr": "",
    "aliases": [
      "ground fall",
      "roof fall",
      "冒顶",
      "片帮",
      "地压冒落"
    ],
    "zh": "冒顶片帮",
    "category": "underground",
    "defEn": "The unintended collapse or detachment of rock in an underground excavation, most commonly from the roof, but sometimes also from the walls or shoulders, often associated with ground-support failure.",
    "defZh": "地下开挖空间岩体发生非计划垮落或脱落的现象，以顶板冒落为主，有时也发生在两帮或肩部，常与支护失效有关。"
  }
];
