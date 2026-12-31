/**
 * Bilingual Mining & Geotechnical Glossary (540 introductory terms).
 *
 * Categories:
 *   - "underground" : Underground Mining / 地下开采
 *   - "rockmass"    : Rock Mass & Support / 岩体与支护
 *   - "openpit"     : Open Pit & Slopes / 露天与边坡
 *   - "geology"     : Geology & Hydrogeology / 地质与水文
 *   - "production"  : Drill, Blast & Production / 钻爆与生产
 *   - "processing"  : Processing & Tailings / 选矿与尾矿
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
    defZh: "广泛用于地下工程的经验岩体分级体系，综合考虑岩体块度、节理面抗剪特性、地下水条件及地应力状态。"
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
    defEn: "A standard drill-core logging index defined as the combined length of intact, sound rock core pieces longer than 10 cm expressed as a percentage of the total drill run length, used to indicate rock mass fracturing intensity.",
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
    defEn: "A long, flexible steel strand grouted into a borehole to provide deep ground reinforcement across wide spans, intersections, or stope walls.",
    defZh: "注浆锚固在深孔中的高强度柔性钢绞线构件，常用于大跨度巷道、交叉口或采场壁面的深部加固。"
  },
  {
    id: "friction-bolt",
    en: "Friction Bolt",
    abbr: "",
    aliases: ["friction stabilizer", "管缝式锚杆"],
    zh: "摩擦锚杆",
    category: "rockmass",
    defEn: "A tubular steel rock bolt that grips the borehole wall by radial friction — either driven into a slightly undersized hole or expanded against the wall with water pressure — to provide immediate ground support.",
    defZh: "依靠管状杆体与孔壁之间的径向摩擦力提供即时支护的锚杆，可打入孔径略小于杆体的钻孔，也可用水压使杆体膨胀贴紧孔壁。"
  },
  {
    id: "shotcrete",
    en: "Shotcrete",
    abbr: "",
    aliases: ["sprayed concrete", "喷浆", "喷砼"],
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
    defEn: "An engineered high-density mixture of dewatered tailings, water, and binder pumped or gravity-fed into mined stopes to provide regional and adjacent-stope support.",
    defZh: "由脱水尾矿、水与胶凝材料配制的高浓度膏状充填料，泵送或自流输送入采空区以支撑围岩并辅助邻近采场回采。"
  },
  {
    id: "crown-pillar",
    en: "Crown Pillar",
    abbr: "",
    aliases: ["surface crown pillar", "顶板矿柱"],
    zh: "顶柱",
    category: "underground",
    defEn: "A horizontal or sub-horizontal body of rock retained above an underground excavation to maintain overall stability and separate it from upper working horizons or the surface.",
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
    defZh: "地下采矿引发围岩应力重分布及地质构造活动时所产生的岩体能量释放与地面震动（包括微震及较强矿震）。"
  },
  {
    id: "fos",
    en: "Factor of Safety",
    abbr: "FoS",
    aliases: ["FOS", "FS", "SF", "safety factor"],
    zh: "安全系数",
    category: "rockmass",
    defEn: "The ratio of resisting capacity to driving load or demand in a geotechnical analysis, used to evaluate relative stability margins.",
    defZh: "岩土工程分析中抵抗能力与驱动荷载的比值，用于评估相对稳定裕度。"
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
    defEn: "A horizontal or gently graded underground tunnel driven roughly parallel to the strike of an orebody or mineralised zone to provide access for exploration, drilling, or ore extraction.",
    defZh: "大致沿矿体或矿化带走向掘进的水平或微倾斜地下巷道，用于探矿、凿岩或采矿作业通行。"
  },
  {
    id: "crosscut",
    en: "Crosscut",
    abbr: "",
    aliases: ["cross-cut", "cross cut", "X-cut", "石门", "穿脉平巷"],
    zh: "穿脉",
    category: "underground",
    defEn: "A horizontal underground tunnel driven approximately perpendicular to the strike of an orebody to connect main access drives with production headings or to intersect mineralised zones.",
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
    aliases: ["sub-level", "分段平巷"],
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
    defZh: "位于采场或崩落区底部的出矿通道口，爆落或崩落的矿石经此汇集并由井下铲运设备装运，其眉线部位通常需要加强支护。"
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
    defEn: "Waste rock, tailings, sand, or cemented mixtures placed into mined-out underground stopes — and the process of placing them — to support surrounding rock walls, reduce surface subsidence, and allow extraction of adjacent ore.",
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
    defZh: "采用快凝树脂药卷将螺纹钢或带肋钢筋杆体锚固于岩孔中的锚杆，刚度与承载力较高，常用于服务期较长或支护需求较高的巷道。"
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
    defEn: "The controlled removal of loose, fractured, or potentially detachable rock slabs from freshly blasted or exposed backs and walls using a scaling bar or mechanised scaler.",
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
    defZh: "高地应力地下岩体中积聚的弹性应变能骤然释放所引发的剧烈岩体破坏与弹射现象，常由采矿诱发地震活动触发。"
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
    defEn: "A structurally controlled failure mode in which two or more intersecting geological discontinuities isolate a rock block that slides out of an open pit slope or falls into an underground excavation.",
    defZh: "受地质结构面控制的典型破坏模式，指两组及以上相交结构面切割出孤立岩块并沿交线从露天边坡滑出或坍入地下空间。"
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
    defZh: "通过抽水井、集水坑或泄水孔等手段有控制地疏排地下水或降低地下水位，以改善作业条件并降低孔隙水压力。"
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
    defZh: "近地表岩石在水、大气及生物等作用下发生的物理破碎与化学分解过程，会逐步降低岩石强度（具体风化等级划分标准因规范体系而异）。"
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
    aliases: ["cutoff grade", "cut off grade"],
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
    "defZh": "能够在矿震（采矿诱发地震事件）或岩爆等快速动力加载过程中吸收能量并约束岩体的支护体系。"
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
    "defEn": "Shotcrete containing short fibres distributed through the mix to improve post-crack toughness and limit crack growth.",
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
    "defEn": "A mining method in which ore is extracted in successive slices, either upward (overhand) or downward (underhand), and the mined-out space is backfilled. In overhand mining the fill forms the working floor for the next slice; in underhand mining it forms an artificial roof overhead.",
    "defZh": "分层回采矿石并将采空区充填的采矿方法，可自下而上（上向）也可自上而下（下向）推进。上向回采时充填体是下一分层的工作平台，下向回采时充填体则成为头顶的人工顶板。"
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
    "defZh": "适用于水平或缓倾斜矿体的采矿方法，开挖矿房的同时留设矿柱或岩柱支撑顶板。"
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
    "defEn": "A method in which ore is blasted upward from sublevel drifts and drawn at the drift ends on the same sublevel while overlying waste rock caves and follows the ore down.",
    "defZh": "在分段巷道中向上爆破矿石并从该分段巷道端部出矿，同时使上覆废石随之崩落的采矿方法。"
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
    "defEn": "A method for steeply dipping orebodies in which broken ore is temporarily left in the stope to support the walls and form a working floor. Only enough ore is drawn during mining to maintain working room, with the rest drawn off once the stope is finished.",
    "defZh": "适用于急倾斜矿体的采矿方法，将爆落矿石暂时留在采场内支撑两帮并作为作业平台，回采期间只放出保持作业空间所需的矿石，其余在采场回采结束后集中放出。"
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
    "defZh": "在相邻一期采场回采完成（按采矿方法要求需充填的，还须完成充填）后再开采的采场。"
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
    "defEn": "Mining that progresses back towards the main access or shaft, so that worked-out areas are left behind the active production front.",
    "defZh": "回采方向逐步退向主运输通道或井筒的开采方式，采空区留在回采工作面之后。"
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
    "defEn": "The advancing end of an underground tunnel or drift where drilling, blasting, bogging (mucking), and support installation take place.",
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
    "defZh": "地下矿山的主要水平开采层位，通常在同一标高布置运输、通风、行人巷道及辅助硐室等井巷工程。"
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
    "defEn": "The unintended collapse or detachment of rock in an underground excavation, most commonly from the roof, but sometimes also from the walls or shoulders, often occurring in unsupported ground or where ground support is inadequate or fails.",
    "defZh": "地下开挖空间岩体发生非计划垮落或脱落的现象，以顶板冒落为主，有时也发生在两帮或肩部，常发生在未支护区域，或支护不足、失效之处。"
  },

  // =========================================================================
  // Batches 2-4 Expansion 2026-12-27 — Geomechanics, Open Pit, Production,
  // Resources, Processing, Tailings, Environment & Safety (120 terms)
  // Drafted by Claude Duet, lead-reviewed by Winnie.
  // =========================================================================
  {
    "abbr": "",
    "aliases": [
      "strike direction",
      "strike line",
      "走向线"
    ],
    "category": "geology",
    "defEn": "The compass direction of a horizontal line drawn on an inclined surface such as a joint, fault, or orebody.",
    "defZh": "倾斜面（如节理面、断层面或矿体层面）上水平线所指的方位。",
    "en": "Strike",
    "id": "strike",
    "zh": "走向"
  },
  {
    "abbr": "",
    "aliases": [
      "dip angle",
      "angle of dip",
      "倾斜角"
    ],
    "category": "geology",
    "defEn": "The steepest angle that a joint, fault, or orebody makes with the horizontal, measured at right angles to strike.",
    "defZh": "节理、断层或矿体等倾斜面与水平面之间的最大夹角，在垂直于走向的方向上量取。",
    "en": "Dip",
    "id": "dip",
    "zh": "倾角"
  },
  {
    "abbr": "",
    "aliases": [
      "dip azimuth",
      "direction of dip",
      "倾斜方向",
      "倾向方位角"
    ],
    "category": "geology",
    "defEn": "The compass direction in which an inclined surface slopes downward, at right angles to strike.",
    "defZh": "倾斜面向下倾斜一侧所指的方位，与走向垂直。",
    "en": "Dip Direction",
    "id": "dip-direction",
    "zh": "倾向"
  },
  {
    "abbr": "",
    "aliases": [
      "joint persistence",
      "discontinuity persistence",
      "延展性",
      "贯通性",
      "连通率",
      "结构面延续性"
    ],
    "category": "rockmass",
    "defEn": "How far a joint or other discontinuity extends through the rock. The more persistent it is, the less intact rock is left to resist sliding.",
    "defZh": "节理等结构面在岩体中延伸的范围。延展性越强，能够阻止滑动的完整岩石就越少。",
    "en": "Persistence",
    "id": "persistence",
    "zh": "延展性"
  },
  {
    "abbr": "JRC",
    "aliases": [
      "joint roughness",
      "节理面粗糙度系数",
      "结构面粗糙度系数",
      "节理粗糙度"
    ],
    "category": "rockmass",
    "defEn": "An index of how rough and uneven a joint surface is, used when estimating its shear strength. Rougher surfaces generally resist sliding better.",
    "defZh": "表示节理面粗糙起伏程度的指标，用于估算节理面的抗剪强度。表面越粗糙，一般越不容易滑动。",
    "en": "Joint Roughness Coefficient",
    "id": "jrc",
    "zh": "节理粗糙度系数"
  },
  {
    "abbr": "",
    "aliases": [
      "infill",
      "joint filling",
      "joint infilling",
      "充填物",
      "节理充填物",
      "裂隙充填物"
    ],
    "category": "rockmass",
    "defEn": "Material such as clay, crushed rock, or mineral veins that fills the gap between the two faces of a joint or fault. Soft infill can greatly weaken the joint.",
    "defZh": "填在节理或断层两侧岩壁之间的物质，如黏土、碎石或矿物脉。软弱的充填物会明显降低结构面的强度。",
    "en": "Joint Infill",
    "id": "joint-infill",
    "zh": "结构面充填物"
  },
  {
    "abbr": "",
    "aliases": [
      "foliation plane",
      "schistosity",
      "叶理",
      "片理"
    ],
    "category": "geology",
    "defEn": "A layered fabric in metamorphic or deformed rock, formed where platy minerals line up in parallel. Rock tends to split along it, so its direction matters for drives, stopes, and slopes.",
    "defZh": "变质或变形岩石中由片状矿物平行排列形成的层状构造。岩石容易沿面理裂开，因此它的方向对巷道、采场和边坡都有影响。",
    "en": "Foliation",
    "id": "foliation",
    "zh": "面理"
  },
  {
    "abbr": "",
    "aliases": [
      "bedding plane",
      "stratification",
      "层面",
      "层理面"
    ],
    "category": "geology",
    "defEn": "The layering formed as sediments are laid down one on top of another. Bedding planes can act as planes of weakness in a slope or excavation.",
    "defZh": "沉积物逐层堆积形成的成层构造。层理面可能成为边坡或开挖体中的软弱面。",
    "en": "Bedding",
    "id": "bedding",
    "zh": "层理"
  },
  {
    "abbr": "",
    "aliases": [
      "stereographic projection",
      "stereographic net",
      "hemispherical projection",
      "赤平投影",
      "赤平极射投影",
      "极射赤面投影"
    ],
    "category": "rockmass",
    "defEn": "A circular diagram that shows the orientation of joints, faults, and slope faces on a flat page. It is used to find joint sets and to check which blocks could slide or topple.",
    "defZh": "把节理、断层和坡面的空间方位表示在平面上的圆形图，用于划分节理组，并判断哪些岩块可能滑动或倾倒。",
    "en": "Stereonet",
    "id": "stereonet",
    "zh": "赤平投影图"
  },
  {
    "abbr": "",
    "aliases": [
      "geotech domain",
      "geotechnical zone",
      "岩土工程分区",
      "岩土分区"
    ],
    "category": "rockmass",
    "defEn": "A volume of rock with broadly similar geotechnical properties, such as rock type, structure, strength, and weathering, so that it can be assessed and designed as one unit.",
    "defZh": "岩性、结构、强度和风化程度等工程性质大体相近的岩体区域，可以作为一个单元进行评估和设计。",
    "en": "Geotechnical Domain",
    "id": "geotechnical-domain",
    "zh": "岩土工程分区"
  },
  {
    "abbr": "",
    "aliases": [
      "rockmass",
      "jointed rock mass",
      "节理岩体",
      "工程岩体"
    ],
    "category": "rockmass",
    "defEn": "Rock in place, taken as a whole together with its joints, faults, and other planes of weakness. It is normally weaker than a small sample of the same rock.",
    "defZh": "原地的岩石连同其中的节理、断层等软弱面所构成的整体，强度通常低于同种岩石的小块试件。",
    "en": "Rock Mass",
    "id": "rock-mass",
    "zh": "岩体"
  },
  {
    "abbr": "",
    "aliases": [
      "rock material",
      "intact rock sample",
      "岩块",
      "岩石材料"
    ],
    "category": "rockmass",
    "defEn": "Solid rock between the natural fractures, such as an unbroken piece of drill core. Most laboratory strength tests are done on intact rock.",
    "defZh": "天然裂隙之间没有破裂的实体岩石，例如一段完好的岩心。多数室内强度试验测的就是完整岩石。",
    "en": "Intact Rock",
    "id": "intact-rock",
    "zh": "完整岩石"
  },
  {
    "abbr": "",
    "aliases": [
      "shear resistance",
      "joint shear strength",
      "剪切强度",
      "岩石抗剪强度"
    ],
    "category": "rockmass",
    "defEn": "The greatest shear stress that rock, soil, or a joint surface can carry before it slides or breaks along a plane.",
    "defZh": "岩石、土体或节理面在沿某个面滑动或剪断之前所能承受的最大剪应力。",
    "en": "Shear Strength",
    "id": "shear-strength",
    "zh": "抗剪强度"
  },
  {
    "abbr": "",
    "aliases": [
      "rock tensile strength",
      "uniaxial tensile strength",
      "单轴抗拉强度",
      "岩石抗拉强度"
    ],
    "category": "rockmass",
    "defEn": "The greatest pulling stress a material can take before it breaks. Rock is much weaker in tension than in compression.",
    "defZh": "材料在被拉断之前所能承受的最大拉应力。岩石的抗拉能力远低于抗压能力。",
    "en": "Tensile Strength",
    "id": "tensile-strength",
    "zh": "抗拉强度"
  },
  {
    "abbr": "E",
    "aliases": [
      "elastic modulus",
      "modulus of elasticity",
      "rock stiffness",
      "杨氏模量",
      "弹模"
    ],
    "category": "rockmass",
    "defEn": "A measure of stiffness: the ratio of stress to strain while a material deforms elastically. Stiffer rock deforms less under the same load.",
    "defZh": "衡量材料刚度的指标，即弹性变形阶段应力与应变的比值。在同样的荷载下，弹性模量越大，变形越小。",
    "en": "Young's Modulus",
    "id": "youngs-modulus",
    "zh": "弹性模量"
  },
  {
    "abbr": "ν",
    "aliases": [
      "Poisson ratio",
      "横向变形系数"
    ],
    "category": "rockmass",
    "defEn": "The ratio of sideways strain to lengthwise strain when a material is loaded in one direction. It describes how much rock bulges sideways as it is squeezed.",
    "defZh": "材料单向受力时横向应变与轴向应变的比值，反映岩石受压时向侧面鼓出的程度。",
    "en": "Poisson's Ratio",
    "id": "poissons-ratio",
    "zh": "泊松比"
  },
  {
    "abbr": "PLT",
    "aliases": [
      "point load index",
      "point load strength index",
      "点荷载强度指数",
      "点荷载强度试验"
    ],
    "category": "rockmass",
    "defEn": "A quick field or laboratory test that breaks a piece of rock between two pointed platens. The result is a strength index that can help estimate compressive strength.",
    "defZh": "用两个锥形压头夹住岩样并加压直至破裂的快速试验，现场和室内都能做。所得强度指数可用于估算岩石的抗压强度。",
    "en": "Point Load Test",
    "id": "point-load-test",
    "zh": "点荷载试验"
  },
  {
    "abbr": "",
    "aliases": [
      "squeezing rock",
      "squeezing",
      "squeezing rock conditions",
      "挤压大变形",
      "围岩大变形",
      "挤压变形"
    ],
    "category": "rockmass",
    "defEn": "Weak or foliated rock under high stress that keeps moving into an excavation over time. It can close a drive slowly and overload the ground support.",
    "defZh": "在高应力作用下持续向开挖空间内变形的软弱或面理发育的围岩，会使巷道断面逐渐缩小，并使支护过载。",
    "en": "Squeezing Ground",
    "id": "squeezing-ground",
    "zh": "挤压性围岩"
  },
  {
    "abbr": "",
    "aliases": [
      "rock spalling",
      "slabbing failure",
      "板裂化",
      "板裂破坏",
      "板状剥落"
    ],
    "category": "rockmass",
    "defEn": "A failure in which rock near an excavation surface splits into thin slabs roughly parallel to that surface, which then bend and break away. High stress or existing foliation can cause it.",
    "defZh": "开挖面附近的岩石裂成与壁面大致平行的薄板，随后弯曲、折断并脱落的破坏形式。高应力或原有的面理都可能引起板裂。",
    "en": "Slabbing",
    "id": "slabbing",
    "zh": "板裂"
  },
  {
    "abbr": "",
    "aliases": [
      "numerical modeling",
      "numerical model",
      "stress modelling",
      "数值建模",
      "数值分析"
    ],
    "category": "rockmass",
    "defEn": "Using computer models to calculate stress, movement, or water flow in rock before or during mining. Results depend on the input data and should be checked against what is seen on site.",
    "defZh": "用计算机模型计算开采前或开采过程中岩体的应力、变形或渗流。结果取决于输入数据，应与现场实际情况对照检验。",
    "en": "Numerical Modelling",
    "id": "numerical-modelling",
    "zh": "数值模拟"
  },
  {
    "abbr": "",
    "aliases": [
      "open pit mining",
      "open cut",
      "open cast mine",
      "surface mine",
      "露天开采",
      "露天采场",
      "露天坑"
    ],
    "category": "openpit",
    "defEn": "A mine worked from the surface downward in a series of benches, open to the sky.",
    "defZh": "从地表向下、以台阶形式逐层开采的敞开式矿山。",
    "en": "Open Pit",
    "id": "open-pit",
    "zh": "露天矿"
  },
  {
    "abbr": "",
    "aliases": [
      "bench crest",
      "slope crest",
      "坡顶线",
      "台阶坡顶线"
    ],
    "category": "openpit",
    "defEn": "The top edge of a bench face or slope. The ground near a crest can be cracked or undercut, so access is normally restricted.",
    "defZh": "台阶坡面或边坡的上边缘。坡顶附近的岩土可能已经开裂或下部悬空，通常会限制人员和设备靠近。",
    "en": "Crest",
    "id": "crest",
    "zh": "坡顶"
  },
  {
    "abbr": "",
    "aliases": [
      "bench toe",
      "slope toe",
      "坡底",
      "坡底线",
      "台阶坡底线"
    ],
    "category": "openpit",
    "defEn": "The bottom edge of a bench face or slope, where it meets the floor below. In drilling, the word can also mean the bottom end of a hole.",
    "defZh": "台阶坡面或边坡与下方平台相接的下边缘。在凿岩作业中，toe 也可以指钻孔的孔底。",
    "en": "Toe",
    "id": "toe",
    "zh": "坡脚"
  },
  {
    "abbr": "",
    "aliases": [
      "slope instability",
      "pit wall failure",
      "wall failure",
      "滑坡",
      "边坡破坏",
      "边坡垮塌"
    ],
    "category": "openpit",
    "defEn": "Movement or collapse of part of a slope when the driving forces exceed the strength of the rock or soil. It can range from a few blocks to a whole pit wall.",
    "defZh": "下滑力超过岩土强度时，边坡局部或整体发生移动或垮塌的现象，规模可以从几个岩块到整面边帮。",
    "en": "Slope Failure",
    "id": "slope-failure",
    "zh": "边坡失稳"
  },
  {
    "abbr": "",
    "aliases": [
      "plane failure",
      "planar sliding",
      "plane sliding",
      "平面破坏",
      "平面滑坡",
      "平面型滑坡"
    ],
    "category": "openpit",
    "defEn": "A slope failure in which a rock block slides on a single plane, such as a joint or bedding surface, that dips out of the slope face.",
    "defZh": "岩块沿单一滑面滑出的边坡破坏形式，滑面通常是向坡外倾斜的节理面或层理面。",
    "en": "Planar Failure",
    "id": "planar-failure",
    "zh": "平面滑动"
  },
  {
    "abbr": "",
    "aliases": [
      "toppling",
      "block toppling",
      "flexural toppling",
      "倾倒",
      "倾倒变形"
    ],
    "category": "openpit",
    "defEn": "A slope failure in which columns or slabs of rock tilt forward and fall out of the face. It is typical where steep joints dip back into the slope.",
    "defZh": "柱状或板状岩体向坡外倾倒、翻落的边坡破坏形式，多见于陡倾结构面倾向坡内的边坡。",
    "en": "Toppling Failure",
    "id": "toppling-failure",
    "zh": "倾倒破坏"
  },
  {
    "abbr": "",
    "aliases": [
      "rotational failure",
      "circular slip",
      "rotational slide",
      "圆弧破坏",
      "圆弧形滑坡",
      "旋转滑动"
    ],
    "category": "openpit",
    "defEn": "A slope failure along a curved, spoon-shaped surface. It is typical of soil, highly weathered rock, waste dumps, and very closely jointed rock.",
    "defZh": "沿弧形滑面发生的边坡破坏形式，多见于土体、强风化岩、排土场和节理十分密集的岩体。",
    "en": "Circular Failure",
    "id": "circular-failure",
    "zh": "圆弧滑动"
  },
  {
    "abbr": "",
    "aliases": [
      "rock fall",
      "falling rock",
      "loose rock fall",
      "滚石",
      "岩石坠落"
    ],
    "category": "openpit",
    "defEn": "Individual rocks that come loose from a slope or bench face and fall, bounce, or roll down. Catch berms, scaling, and exclusion zones are common controls.",
    "defZh": "从边坡或台阶坡面上松脱后坠落、弹跳或滚落的岩块。常见的防护措施有安全平台、清理浮石和设置警戒区。",
    "en": "Rockfall",
    "id": "rockfall",
    "zh": "落石"
  },
  {
    "abbr": "",
    "aliases": [
      "tensile crack",
      "crest crack",
      "张裂缝",
      "拉裂缝",
      "坡顶裂缝"
    ],
    "category": "openpit",
    "defEn": "An open crack, often near or behind a slope crest, formed as the ground is pulled apart. New or widening cracks can be an early sign of slope movement.",
    "defZh": "岩土体受拉张开形成的裂缝，常出现在坡顶附近或坡顶后方。新出现或不断变宽的裂缝可能是边坡移动的早期迹象。",
    "en": "Tension Crack",
    "id": "tension-crack",
    "zh": "张拉裂缝"
  },
  {
    "abbr": "PoF",
    "aliases": [
      "failure probability",
      "失稳概率",
      "失效概率"
    ],
    "category": "openpit",
    "defEn": "The estimated chance that a slope or excavation will fail, allowing for uncertainty in rock strength, structure, and water. It is often considered together with the factor of safety.",
    "defZh": "考虑岩体强度、结构面和地下水等因素的不确定性后，估算出的边坡或开挖体发生破坏的可能性，常与安全系数一起使用。",
    "en": "Probability of Failure",
    "id": "probability-of-failure",
    "zh": "破坏概率"
  },
  {
    "abbr": "LEM",
    "aliases": [
      "limit equilibrium",
      "limit equilibrium analysis",
      "极限平衡",
      "极限平衡分析"
    ],
    "category": "openpit",
    "defEn": "A way of checking slope stability by comparing the forces that resist sliding with the forces that drive it along an assumed failure surface. The result is a factor of safety.",
    "defZh": "沿假定滑面比较抗滑力与下滑力来判断边坡稳定性的方法，计算结果以安全系数表示。",
    "en": "Limit Equilibrium Method",
    "id": "limit-equilibrium",
    "zh": "极限平衡法"
  },
  {
    "abbr": "",
    "aliases": [
      "slope radar",
      "slope monitoring radar",
      "radar monitoring",
      "边坡稳定性雷达",
      "边坡监测雷达"
    ],
    "category": "openpit",
    "defEn": "Ground-based radar that repeatedly scans a pit wall and measures small surface movements from a distance. It supports early warning but does not prevent failure.",
    "defZh": "设在地面、反复扫描边坡并远距离测量表面微小位移的雷达设备。它用于辅助预警，本身不能阻止边坡失稳。",
    "en": "Slope Stability Radar",
    "id": "slope-stability-radar",
    "zh": "边坡稳定性雷达"
  },
  {
    "abbr": "",
    "aliases": [
      "survey prism",
      "total station monitoring",
      "slope prism",
      "监测棱镜",
      "全站仪监测",
      "棱镜位移监测"
    ],
    "category": "openpit",
    "defEn": "Repeated survey of reflective prisms fixed to a slope or structure, using a total station, to show how far and in which direction each point has moved.",
    "defZh": "在边坡或构筑物上固定反射棱镜，用全站仪定期测量其位置，以掌握各测点的位移大小和方向。",
    "en": "Prism Monitoring",
    "id": "prism-monitoring",
    "zh": "棱镜监测"
  },
  {
    "abbr": "TARP",
    "aliases": [
      "trigger action response",
      "TARPs",
      "触发响应计划",
      "分级响应计划"
    ],
    "category": "rockmass",
    "defEn": "A plan that sets out, in advance, which signs or monitoring results count as triggers, what must be done at each level, and who is responsible.",
    "defZh": "事先规定哪些现象或监测结果属于触发条件、每一级应采取什么行动、由谁负责的计划。",
    "en": "Trigger Action Response Plan",
    "id": "tarp",
    "zh": "触发行动响应计划"
  },
  {
    "abbr": "",
    "aliases": [
      "ground water",
      "subsurface water",
      "矿区地下水"
    ],
    "category": "geology",
    "defEn": "Water held in the pores and fractures of soil and rock below the surface. It affects ground stability, blasting, and how much pumping a mine needs.",
    "defZh": "储存在地表以下岩土孔隙和裂隙中的水，会影响岩体稳定、爆破作业和矿山的抽排水量。",
    "en": "Groundwater",
    "id": "groundwater",
    "zh": "地下水"
  },
  {
    "abbr": "",
    "aliases": [
      "water-bearing layer",
      "fractured rock aquifer",
      "含水岩层",
      "裂隙含水层"
    ],
    "category": "geology",
    "defEn": "A layer or zone of rock or soil that stores groundwater and lets it flow through in significant amounts.",
    "defZh": "能够储存地下水，并能让相当数量的水在其中流动的岩层或土层。",
    "en": "Aquifer",
    "id": "aquifer",
    "zh": "含水层"
  },
  {
    "abbr": "",
    "aliases": [
      "hydraulic conductivity",
      "rock permeability",
      "渗透系数",
      "渗透率",
      "透水性"
    ],
    "category": "geology",
    "defEn": "How easily water can flow through rock or soil. In mine groundwater work it is usually expressed as hydraulic conductivity.",
    "defZh": "水通过岩石或土体的难易程度，在矿山地下水工作中通常用渗透系数表示。",
    "en": "Permeability",
    "id": "permeability",
    "zh": "渗透性"
  },
  {
    "abbr": "",
    "aliases": [
      "vibrating wire piezometer",
      "VWP",
      "standpipe piezometer",
      "孔隙水压力计",
      "测压管",
      "振弦式渗压计"
    ],
    "category": "geology",
    "defEn": "An instrument installed in the ground to measure groundwater pressure or level at a known depth.",
    "defZh": "埋设在岩土体中，用于测量某一深度处地下水压力或水位的仪器。",
    "en": "Piezometer",
    "id": "piezometer",
    "zh": "渗压计"
  },
  {
    "abbr": "",
    "aliases": [
      "horizontal drain hole",
      "drain hole",
      "depressurisation hole",
      "仰斜排水孔",
      "排水孔",
      "泄水孔"
    ],
    "category": "geology",
    "defEn": "A near-horizontal hole drilled into a slope or excavation wall so that groundwater can flow out by gravity, lowering the water pressure behind the face.",
    "defZh": "在边坡或开挖壁面上近水平钻进的排水孔，让地下水靠重力自行流出，从而降低壁面后方的水压力。",
    "en": "Horizontal Drain",
    "id": "horizontal-drain",
    "zh": "水平排水孔"
  },
  {
    "abbr": "",
    "aliases": [
      "effective normal stress",
      "有效正应力",
      "有效法向应力"
    ],
    "category": "rockmass",
    "defEn": "The part of the total stress carried by the contacts between grains or joint surfaces, equal to total stress minus pore water pressure. When water pressure rises, effective stress and shear strength fall.",
    "defZh": "总应力中由颗粒或结构面接触承担的部分，等于总应力减去孔隙水压力。水压升高时，有效应力和抗剪强度都会降低。",
    "en": "Effective Stress",
    "id": "effective-stress",
    "zh": "有效应力"
  },
  {
    "abbr": "",
    "aliases": [
      "blast hole",
      "shot hole",
      "production hole",
      "炮眼",
      "爆破孔"
    ],
    "category": "production",
    "defEn": "A hole drilled into rock to hold explosive. Its diameter, length, and position are set by the blast design.",
    "defZh": "在岩石中钻凿、用于装填炸药的孔，其直径、长度和位置由爆破设计确定。",
    "en": "Blasthole",
    "id": "blasthole",
    "zh": "炮孔"
  },
  {
    "abbr": "",
    "aliases": [
      "development jumbo",
      "drill jumbo",
      "jumbo drill",
      "掘进台车",
      "钻车"
    ],
    "category": "production",
    "defEn": "A self-propelled drill rig with one or more booms, used mainly to drill blastholes and bolt holes in underground development headings.",
    "defZh": "带有一个或多个钻臂的自行式钻机，主要用于在井下掘进工作面钻凿炮孔和锚杆孔。",
    "en": "Jumbo",
    "id": "jumbo",
    "zh": "凿岩台车"
  },
  {
    "abbr": "",
    "aliases": [
      "blasting cap",
      "electronic detonator",
      "non-electric detonator",
      "电子雷管",
      "导爆管雷管",
      "数码雷管"
    ],
    "category": "production",
    "defEn": "A small initiating device used to set off an explosive charge, either directly or through a booster. Detonators with different delays let holes fire in a planned order.",
    "defZh": "用来直接或经起爆药包（助爆剂）引爆炸药的小型起爆器材。采用不同延期时间的雷管，可以让各炮孔按设计顺序起爆。",
    "en": "Detonator",
    "id": "detonator",
    "zh": "雷管"
  },
  {
    "abbr": "ANFO",
    "aliases": [
      "ammonium nitrate and fuel oil",
      "ANFO explosive",
      "铵油"
    ],
    "category": "production",
    "defEn": "A widely used bulk explosive made of ammonium nitrate mixed with fuel oil. It has poor water resistance, so it suits dry holes.",
    "defZh": "由硝酸铵与燃料油混合而成的常用散装炸药，抗水性差，适用于干燥的炮孔。",
    "en": "Ammonium Nitrate Fuel Oil",
    "id": "anfo",
    "zh": "铵油炸药"
  },
  {
    "abbr": "",
    "aliases": [
      "emulsion",
      "bulk emulsion",
      "packaged emulsion",
      "散装乳化炸药",
      "包装乳化炸药"
    ],
    "category": "production",
    "defEn": "An explosive made of tiny droplets of oxidiser solution held in oil. It resists water well and can be pumped into wet holes.",
    "defZh": "由氧化剂溶液的微小液滴分散在油相中制成的炸药，抗水性好，可泵送装入有水的炮孔。",
    "en": "Emulsion Explosive",
    "id": "emulsion-explosive",
    "zh": "乳化炸药"
  },
  {
    "abbr": "",
    "aliases": [
      "parallel hole cut",
      "cut holes",
      "relief hole",
      "掏槽",
      "平行空孔掏槽",
      "密集平行孔掏槽",
      "空孔"
    ],
    "category": "production",
    "defEn": "A group of closely spaced parallel holes near the middle of a development face, where the charged holes fire first into uncharged empty holes. This opens a void for the rest of the round to break into.",
    "defZh": "布置在掘进工作面中部的一组密集平行孔，其中部分为不装药的空孔。这组炮孔最先起爆，为后续炮孔的岩石破碎提供空间。",
    "en": "Burn Cut",
    "id": "burn-cut",
    "zh": "直眼掏槽"
  },
  {
    "abbr": "",
    "aliases": [
      "open face",
      "relief face",
      "临空面"
    ],
    "category": "production",
    "defEn": "A rock surface next to open space, towards which blasted rock can break and move. Without enough free face, a blast breaks poorly.",
    "defZh": "岩石与空气接触的表面，爆破时岩石朝这个面破裂和移动。自由面不足时，爆破效果会变差。",
    "en": "Free Face",
    "id": "free-face",
    "zh": "自由面"
  },
  {
    "abbr": "",
    "aliases": [
      "presplitting",
      "pre-splitting",
      "presplit",
      "pre-split",
      "预裂",
      "预裂孔爆破"
    ],
    "category": "production",
    "defEn": "Firing a row of closely spaced, lightly charged holes along the final wall before the main blast. The crack it makes helps protect the wall from blast damage.",
    "defZh": "在主爆孔起爆之前，先起爆沿最终边界布置的一排密集、少装药的炮孔。由此形成的裂缝有助于减轻爆破对保留岩壁的损伤。",
    "en": "Pre-split Blasting",
    "id": "pre-split-blasting",
    "zh": "预裂爆破"
  },
  {
    "abbr": "",
    "aliases": [
      "rock fragmentation",
      "blast fragmentation",
      "fragment size",
      "块度",
      "破碎块度",
      "岩石破碎"
    ],
    "category": "production",
    "defEn": "The size distribution of the broken rock after a blast. It affects how easily the rock can be loaded, hauled, and crushed.",
    "defZh": "爆破后矿岩块体的大小及其分布情况，直接影响装载、运输和破碎的效率。",
    "en": "Fragmentation",
    "id": "fragmentation",
    "zh": "爆破块度"
  },
  {
    "abbr": "",
    "aliases": [
      "misfired hole",
      "unexploded charge",
      "undetonated explosive",
      "拒爆",
      "哑炮",
      "瞎炮"
    ],
    "category": "production",
    "defEn": "Explosive that did not detonate as planned and may remain in the hole or the broken rock. It is a serious hazard and must be handled only by authorised people under site procedures.",
    "defZh": "没有按计划起爆、可能残留在炮孔或爆堆中的炸药。盲炮十分危险，只能由获授权的人员按现场规程处理。",
    "en": "Misfire",
    "id": "misfire",
    "zh": "盲炮"
  },
  {
    "abbr": "",
    "aliases": [
      "fly rock",
      "blast flyrock",
      "飞石",
      "个别飞散物"
    ],
    "category": "production",
    "defEn": "Rock thrown further than intended by a blast. Exclusion zones and good stemming are among the controls.",
    "defZh": "被爆破抛掷到预定范围以外的岩块。设置警戒区和做好炮孔堵塞都是常见的控制措施。",
    "en": "Flyrock",
    "id": "flyrock",
    "zh": "爆破飞石"
  },
  {
    "abbr": "",
    "aliases": [
      "re-entry",
      "re-entry period",
      "blast re-entry",
      "炮后返回",
      "爆破后返回",
      "爆后等待时间"
    ],
    "category": "production",
    "defEn": "The wait after a blast or a significant seismic event before people may go back into an area, allowing fumes to clear and the rock mass or seismic activity to settle. The site must check and confirm that conditions are safe before general re-entry.",
    "defZh": "爆破或较强采矿诱发地震（矿震）事件后，到人员获准返回作业区之前的等待时间，用于排尽炮烟并让围岩及矿震活动趋于稳定。全面放行之前，现场必须检查确认条件安全。",
    "en": "Re-entry Time",
    "id": "re-entry-time",
    "zh": "返回时间"
  },
  {
    "abbr": "",
    "aliases": [
      "mucking",
      "mucking out",
      "bogging out",
      "出矿",
      "装岩",
      "铲装"
    ],
    "category": "production",
    "defEn": "Loading and removing broken rock from a heading or stope after blasting, usually with a loader. \"Bogging\" is the common word on Australian sites; \"mucking\" is used elsewhere.",
    "defZh": "爆破后用铲运机等设备把掘进工作面或采场内的爆落矿石或废石装运清除的作业。澳大利亚现场多称 bogging，其他地区多称 mucking。",
    "en": "Bogging",
    "id": "bogging",
    "zh": "出矿 / 出渣"
  },
  {
    "abbr": "LHD",
    "aliases": [
      "bogger",
      "underground loader",
      "LHD loader",
      "load haul dump",
      "地下铲运机",
      "井下铲运机"
    ],
    "category": "production",
    "defEn": "A low-profile underground loader that scoops up broken rock, carries it a short distance, and dumps it into an ore pass, stockpile, or truck.",
    "defZh": "一种低矮的井下装运设备，铲起爆落矿岩后短距离运送，再卸入溜矿井、矿堆或卡车。",
    "en": "Load-Haul-Dump Loader",
    "id": "lhd",
    "zh": "铲运机"
  },
  {
    "abbr": "",
    "aliases": [
      "dump truck",
      "mine truck",
      "underground truck",
      "矿卡",
      "自卸卡车",
      "井下卡车"
    ],
    "category": "production",
    "defEn": "A heavy truck that carries ore or waste from the loading point to a stockpile, crusher, or waste dump, in open pits or up underground declines.",
    "defZh": "把矿石或废石从装载点运到矿堆、破碎站或排土场的重型卡车，用于露天矿，也用于井下斜坡道运输。",
    "en": "Haul Truck",
    "id": "haul-truck",
    "zh": "矿用卡车"
  },
  {
    "abbr": "",
    "aliases": [
      "ore stockpile",
      "stockpile bay",
      "矿石堆场",
      "堆矿点",
      "堆矿硐室"
    ],
    "category": "production",
    "defEn": "A heap of ore or waste stored for later loading or processing.",
    "defZh": "暂时堆存、等待装运或处理的矿石或废石堆。",
    "en": "Stockpile",
    "id": "stockpile",
    "zh": "矿堆"
  },
  {
    "abbr": "ROM",
    "aliases": [
      "run-of-mine ore",
      "ROM ore",
      "ROM pad",
      "ROM stockpile",
      "原矿石",
      "原矿堆场"
    ],
    "category": "production",
    "defEn": "Ore as it comes from the mine, before any crushing or processing. The area where it is tipped and blended ahead of the crusher is often called the ROM pad.",
    "defZh": "从矿山采出、尚未经过破碎或选别的矿石。破碎站前用于卸矿和配矿的场地，现场常称为 ROM pad。",
    "en": "Run of Mine",
    "id": "rom",
    "zh": "原矿"
  },
  {
    "abbr": "",
    "aliases": [
      "shaft hoisting",
      "skip hoisting",
      "winding",
      "winder",
      "竖井提升",
      "箕斗提升",
      "提升机"
    ],
    "category": "production",
    "defEn": "Lifting ore, waste, people, or materials up a shaft with a winder, ropes, and a skip or cage.",
    "defZh": "用提升机、钢丝绳和箕斗或罐笼，通过竖井提运矿石、废石、人员或材料。",
    "en": "Hoisting",
    "id": "hoisting",
    "zh": "矿井提升"
  },
  {
    "abbr": "",
    "aliases": [
      "ventilation",
      "primary ventilation",
      "主通风",
      "矿山通风"
    ],
    "category": "underground",
    "defEn": "Moving fresh air through an underground mine to supply people and engines and to carry away dust, blast fumes, diesel exhaust, and heat.",
    "defZh": "使新鲜空气流经井下，供人员呼吸和设备运转，并带走粉尘、炮烟、柴油尾气和热量。",
    "en": "Mine Ventilation",
    "id": "mine-ventilation",
    "zh": "矿井通风"
  },
  {
    "abbr": "",
    "aliases": [
      "secondary ventilation",
      "auxiliary fan",
      "vent duct",
      "vent bag",
      "局扇通风",
      "局部通风机",
      "风筒"
    ],
    "category": "underground",
    "defEn": "A fan and duct system that ventilates a dead-end heading the main airflow cannot reach, either blowing fresh air in or exhausting used air out.",
    "defZh": "用局部通风机和风筒为独头掘进工作面通风的方式，可压入新鲜空气，也可抽出污风。",
    "en": "Auxiliary Ventilation",
    "id": "auxiliary-ventilation",
    "zh": "局部通风"
  },
  {
    "abbr": "RAW",
    "aliases": [
      "return air",
      "exhaust airway",
      "return air rise",
      "回风道",
      "回风井",
      "回风巷"
    ],
    "category": "underground",
    "defEn": "An opening that carries used air, with its dust, fumes, and heat, away from the working areas and back to the surface.",
    "defZh": "把含有粉尘、炮烟和热量的污风从作业区引出并排至地表的通道。",
    "en": "Return Airway",
    "id": "return-airway",
    "zh": "回风巷道"
  },
  {
    "abbr": "",
    "aliases": [
      "gold ore",
      "economic ore",
      "金矿石"
    ],
    "category": "geology",
    "defEn": "Rock containing enough valuable metal or mineral to be mined and processed at a profit. What counts as ore can change with prices and costs.",
    "defZh": "有用金属或矿物含量足够高、开采和加工有利可图的岩石。价格和成本变化时，矿石的界定也会随之改变。",
    "en": "Ore",
    "id": "ore",
    "zh": "矿石"
  },
  {
    "abbr": "",
    "aliases": [
      "waste",
      "mullock",
      "barren rock",
      "无矿岩石"
    ],
    "category": "geology",
    "defEn": "Rock that has to be moved to reach the ore but does not contain enough metal to be worth processing.",
    "defZh": "为了采到矿石而必须挖除、但金属含量不值得加工的岩石。",
    "en": "Waste Rock",
    "id": "waste-rock",
    "zh": "废石"
  },
  {
    "abbr": "",
    "aliases": [
      "ore body",
      "lode",
      "ore lens",
      "ore zone",
      "矿脉",
      "金矿体"
    ],
    "category": "geology",
    "defEn": "A continuous mass of rock containing ore, with a definable shape, size, and position in the ground.",
    "defZh": "由矿石构成的连续岩体，在地下具有可以圈定的形状、大小和位置。",
    "en": "Orebody",
    "id": "orebody",
    "zh": "矿体"
  },
  {
    "abbr": "",
    "aliases": [
      "ore grade",
      "gold grade",
      "grams per tonne",
      "g/t",
      "矿石品位",
      "金品位"
    ],
    "category": "production",
    "defEn": "The amount of valuable metal or mineral in a given mass of rock. Gold grade is usually given in grams per tonne.",
    "defZh": "单位质量岩石中有用金属或矿物的含量。金的品位通常以克/吨表示。",
    "en": "Grade",
    "id": "grade",
    "zh": "品位"
  },
  {
    "abbr": "",
    "aliases": [
      "dry bulk density",
      "ore density",
      "rock density",
      "体积密度",
      "体积质量",
      "体重",
      "矿石体重"
    ],
    "category": "geology",
    "defEn": "The mass of a unit volume of rock in place, including its pores and cracks. It is used to turn the volume of an orebody into tonnes.",
    "defZh": "单位体积原地岩石（包括孔隙和裂隙）的质量，用于把矿体体积换算成吨位。",
    "en": "Bulk Density",
    "id": "bulk-density",
    "zh": "体积密度"
  },
  {
    "abbr": "DD",
    "aliases": [
      "diamond core drilling",
      "core drilling",
      "drill core",
      "岩心钻探",
      "金刚石岩心钻探",
      "岩心"
    ],
    "category": "geology",
    "defEn": "Drilling with a hollow, diamond-tipped bit that recovers a solid core of rock. The core is logged and sampled for geology, grade, and rock strength.",
    "defZh": "用镶有金刚石的空心钻头钻进并取出岩心的钻探方法。取出的岩心用于编录和取样，以了解地质情况、品位和岩石强度。",
    "en": "Diamond Drilling",
    "id": "diamond-drilling",
    "zh": "金刚石钻探"
  },
  {
    "abbr": "GC",
    "aliases": [
      "grade control drilling",
      "ore control",
      "品位管理",
      "品位控制钻探"
    ],
    "category": "production",
    "defEn": "Close-spaced sampling, mapping, and modelling done during mining to decide which rock goes to the plant and which goes to waste.",
    "defZh": "在开采过程中通过加密取样、编录和建模，确定哪些岩石送选矿厂、哪些作为废石处理的工作。",
    "en": "Grade Control",
    "id": "grade-control",
    "zh": "品位控制"
  },
  {
    "abbr": "",
    "aliases": [
      "resource model",
      "geological block model",
      "3D block model",
      "块段模型",
      "资源模型",
      "矿块模型"
    ],
    "category": "geology",
    "defEn": "A computer model that divides the ground into small blocks and gives each one an estimated grade, density, and rock type. It is used for resource estimates and mine design.",
    "defZh": "把地下岩体划分为许多小块，并为每一块赋予品位、密度和岩性等估计值的计算机模型，用于资源量估算和采矿设计。",
    "en": "Block Model",
    "id": "block-model",
    "zh": "块体模型"
  },
  {
    "abbr": "",
    "aliases": [
      "reconciliation",
      "grade reconciliation",
      "mine to mill reconciliation",
      "矿山对账",
      "矿量品位对账",
      "采选对账"
    ],
    "category": "production",
    "defEn": "Comparing the tonnes, grade, and metal that were predicted with what was actually mined and processed. The differences are used to improve models and mining practice.",
    "defZh": "把预测的矿石量、品位和金属量与实际采出和处理的结果进行比较，并利用其中的差异改进模型和采矿作业。",
    "en": "Mine Reconciliation",
    "id": "mine-reconciliation",
    "zh": "生产对账"
  },
  {
    "abbr": "JORC",
    "aliases": [
      "Australasian Code for Reporting of Exploration Results, Mineral Resources and Ore Reserves",
      "JORC规范",
      "JORC准则",
      "JORC标准",
      "澳大拉西亚勘查结果、矿产资源量与矿石储量报告规范"
    ],
    "category": "geology",
    "defEn": "The Australasian code that sets minimum standards for publicly reporting Exploration Results, Mineral Resources, and Ore Reserves. It governs how results are reported, not whether a project is worth investing in.",
    "defZh": "澳大拉西亚地区的矿业信息报告规范，规定了公开报告勘查结果、矿产资源量和矿石储量的最低标准。它约束的是如何报告，并不评价项目是否值得投资。",
    "en": "JORC Code",
    "id": "jorc-code",
    "zh": "JORC 规范"
  },
  {
    "abbr": "",
    "aliases": [
      "mineral resources",
      "resource estimate",
      "JORC resource",
      "资源量",
      "矿产资源",
      "资源量估算"
    ],
    "category": "geology",
    "defEn": "A concentration of material in the ground with reasonable prospects of eventually being mined economically. It is reported as Inferred, Indicated, or Measured, in order of increasing geological confidence.",
    "defZh": "赋存于地下、具有最终经济开采合理预期的矿产富集体。按地质可靠程度由低到高，分为推断、控制和探明三级。",
    "en": "Mineral Resource",
    "id": "mineral-resource",
    "zh": "矿产资源量"
  },
  {
    "abbr": "",
    "aliases": [
      "inferred resource",
      "inferred",
      "推测的矿产资源量",
      "推断的矿产资源量"
    ],
    "category": "geology",
    "defEn": "The part of a Mineral Resource with the lowest geological confidence, estimated from limited evidence. It cannot be converted directly to an Ore Reserve.",
    "defZh": "矿产资源量中地质可靠程度最低的部分，依据有限的地质证据估算，不能直接转换为矿石储量。",
    "en": "Inferred Mineral Resource",
    "id": "inferred-resource",
    "zh": "推断资源量"
  },
  {
    "abbr": "",
    "aliases": [
      "indicated resource",
      "indicated",
      "标示的矿产资源量",
      "控制的矿产资源量"
    ],
    "category": "geology",
    "defEn": "The part of a Mineral Resource known well enough to support mine planning and an economic assessment. It has more confidence than Inferred but less than Measured.",
    "defZh": "矿产资源量中认识程度足以支持矿山规划和经济评价的部分，可靠程度高于推断资源量、低于探明资源量。",
    "en": "Indicated Mineral Resource",
    "id": "indicated-resource",
    "zh": "控制资源量"
  },
  {
    "abbr": "",
    "aliases": [
      "measured resource",
      "measured",
      "确定的矿产资源量",
      "探明的矿产资源量"
    ],
    "category": "geology",
    "defEn": "The part of a Mineral Resource with the highest geological confidence, known well enough to support detailed mine planning.",
    "defZh": "矿产资源量中地质可靠程度最高的部分，其认识程度足以支持详细的矿山规划。",
    "en": "Measured Mineral Resource",
    "id": "measured-resource",
    "zh": "探明资源量"
  },
  {
    "abbr": "",
    "aliases": [
      "ore reserves",
      "mineral reserve",
      "reserves",
      "储量",
      "可采储量",
      "矿产储量"
    ],
    "category": "geology",
    "defEn": "The part of a Measured or Indicated Mineral Resource that studies show can be mined economically, after allowing for dilution and mining losses.",
    "defZh": "探明或控制资源量中，经研究证明可以经济开采的部分，并已考虑贫化和开采损失。",
    "en": "Ore Reserve",
    "id": "ore-reserve",
    "zh": "矿石储量"
  },
  {
    "abbr": "",
    "aliases": [
      "probable reserve",
      "probable ore reserves",
      "可信的矿石储量",
      "概略储量"
    ],
    "category": "geology",
    "defEn": "The lower-confidence class of Ore Reserve. It normally comes from an Indicated Mineral Resource, and in some cases from a Measured one.",
    "defZh": "矿石储量中可靠程度较低的一类，通常由控制资源量转换而来，某些情况下也可由探明资源量转换而来。",
    "en": "Probable Ore Reserve",
    "id": "probable-reserve",
    "zh": "可信储量"
  },
  {
    "abbr": "",
    "aliases": [
      "proved reserve",
      "proven reserve",
      "proven ore reserve",
      "证实的矿石储量"
    ],
    "category": "geology",
    "defEn": "The highest-confidence class of Ore Reserve. It can come only from a Measured Mineral Resource.",
    "defZh": "矿石储量中可靠程度最高的一类，只能由探明资源量转换而来。",
    "en": "Proved Ore Reserve",
    "id": "proved-reserve",
    "zh": "证实储量"
  },
  {
    "abbr": "",
    "aliases": [
      "modifying factor",
      "修正因素",
      "可变因素"
    ],
    "category": "geology",
    "defEn": "The practical matters considered when converting a Mineral Resource to an Ore Reserve, such as mining, processing, costs, prices, law, environment, and community.",
    "defZh": "把矿产资源量转换为矿石储量时需要考虑的各种实际因素，如采矿、选冶、成本、价格、法律、环境和社区等。",
    "en": "Modifying Factors",
    "id": "modifying-factors",
    "zh": "转换因素"
  },
  {
    "abbr": "",
    "aliases": [
      "JORC Competent Person",
      "合资格人士",
      "胜任人"
    ],
    "category": "geology",
    "defEn": "Under the JORC Code, a qualified professional with relevant experience who belongs to a recognised professional body and takes responsibility for the reported estimates.",
    "defZh": "JORC 规范中的专用称谓，指具有相关经验、属于认可的专业团体、并对所报告的估算结果负责的专业人员。",
    "en": "Competent Person",
    "id": "competent-person",
    "zh": "合资格人"
  },
  {
    "abbr": "",
    "aliases": [
      "mill",
      "concentrator",
      "treatment plant",
      "gold plant",
      "mineral processing",
      "选厂",
      "选矿",
      "选金厂"
    ],
    "category": "processing",
    "defEn": "The facility where ore is crushed, ground, and treated to recover the valuable metal or mineral. On many sites it is simply called the mill.",
    "defZh": "对矿石进行破碎、磨矿和选别处理，以回收有用金属或矿物的工厂。许多矿山现场常简称为 mill。",
    "en": "Processing Plant",
    "id": "processing-plant",
    "zh": "选矿厂"
  },
  {
    "abbr": "",
    "aliases": [
      "crusher",
      "primary crusher",
      "jaw crusher",
      "cone crusher",
      "碎矿",
      "破碎机",
      "颚式破碎机"
    ],
    "category": "processing",
    "defEn": "The first stage of size reduction, in which crushers break large rocks into smaller pieces ready for grinding.",
    "defZh": "减小矿石粒度的第一道工序，用破碎机把大块矿石破成小块，为磨矿做准备。",
    "en": "Crushing",
    "id": "crushing",
    "zh": "破碎"
  },
  {
    "abbr": "",
    "aliases": [
      "milling",
      "grinding circuit",
      "comminution",
      "grinding mill",
      "磨矿作业",
      "磨机",
      "碎磨"
    ],
    "category": "processing",
    "defEn": "Reducing crushed ore to fine particles in rotating mills, usually with water, so that the valuable minerals are exposed for recovery.",
    "defZh": "在旋转的磨机中（通常加水）把破碎后的矿石磨成细颗粒，使有用矿物暴露出来，便于后续回收。",
    "en": "Grinding",
    "id": "grinding",
    "zh": "磨矿"
  },
  {
    "abbr": "SAG",
    "aliases": [
      "semi-autogenous grinding mill",
      "semi-autogenous mill",
      "半自磨",
      "半自磨矿机"
    ],
    "category": "processing",
    "defEn": "A large rotating mill that grinds ore using both the ore's own rocks and some added steel balls.",
    "defZh": "一种大型旋转磨机，靠矿石自身的块体和加入的部分钢球共同磨碎矿石。",
    "en": "SAG Mill",
    "id": "sag-mill",
    "zh": "半自磨机"
  },
  {
    "abbr": "",
    "aliases": [
      "ball milling",
      "secondary mill",
      "球磨",
      "球磨矿机"
    ],
    "category": "processing",
    "defEn": "A rotating mill partly filled with steel balls that tumble and grind ore to a fine size, often after a SAG mill.",
    "defZh": "筒体内装有钢球的旋转磨机，靠钢球滚动和跌落把矿石磨细，常布置在半自磨机之后。",
    "en": "Ball Mill",
    "id": "ball-mill",
    "zh": "球磨机"
  },
  {
    "abbr": "",
    "aliases": [
      "cyclone",
      "cyclone cluster",
      "classification cyclone",
      "旋流器",
      "分级旋流器"
    ],
    "category": "processing",
    "defEn": "A cone-shaped device that spins slurry to separate coarse particles from fine ones. Coarse particles usually go back to the mill for more grinding.",
    "defZh": "利用矿浆旋转产生的离心作用，把粗、细颗粒分开的锥形设备。粗颗粒通常返回磨机再磨。",
    "en": "Hydrocyclone",
    "id": "hydrocyclone",
    "zh": "水力旋流器"
  },
  {
    "abbr": "",
    "aliases": [
      "pulp",
      "ore slurry",
      "mineral slurry",
      "矿石浆体"
    ],
    "category": "processing",
    "defEn": "A mixture of finely ground ore and water that can be pumped and agitated as it moves through the processing plant.",
    "defZh": "磨细的矿石与水混合而成的浆体，可以在选矿厂内用泵输送和搅拌。",
    "en": "Slurry",
    "id": "slurry",
    "zh": "矿浆"
  },
  {
    "abbr": "",
    "aliases": [
      "gravity recovery",
      "gravity concentration",
      "gravity circuit",
      "gravity gold",
      "重力选矿",
      "重力选金"
    ],
    "category": "processing",
    "defEn": "Recovering heavy minerals or coarse free gold by using the difference in density between them and the surrounding rock particles.",
    "defZh": "利用密度差异，把较重的矿物或粗粒自然金与脉石颗粒分开的选矿方法。",
    "en": "Gravity Separation",
    "id": "gravity-separation",
    "zh": "重选"
  },
  {
    "abbr": "",
    "aliases": [
      "flotation",
      "flotation cell",
      "泡沫浮选",
      "浮选机"
    ],
    "category": "processing",
    "defEn": "A process in which chosen minerals stick to air bubbles in a slurry and rise to the surface as a froth that can be collected.",
    "defZh": "在矿浆中通入气泡，使目标矿物附着在气泡上并上浮形成泡沫，再加以收集的选矿方法。",
    "en": "Froth Flotation",
    "id": "froth-flotation",
    "zh": "浮选"
  },
  {
    "abbr": "",
    "aliases": [
      "mineral concentrate",
      "gold concentrate",
      "flotation concentrate",
      "精矿粉",
      "金精矿"
    ],
    "category": "processing",
    "defEn": "The product of processing in which the valuable mineral has been gathered into a much smaller mass of material.",
    "defZh": "经选别富集得到的产品，有用矿物含量大幅提高，而物料总质量显著减少。",
    "en": "Concentrate",
    "id": "concentrate",
    "zh": "精矿"
  },
  {
    "abbr": "",
    "aliases": [
      "cyanidation",
      "gold leaching",
      "cyanide leach",
      "氰化",
      "氰化法",
      "氰化提金"
    ],
    "category": "processing",
    "defEn": "Dissolving gold from ground ore with a dilute cyanide solution. Cyanide is highly toxic, so its use is tightly controlled.",
    "defZh": "用稀氰化物溶液把磨细矿石中的金溶解出来的方法。氰化物有剧毒，其使用受到严格管控。",
    "en": "Cyanide Leaching",
    "id": "cyanide-leaching",
    "zh": "氰化浸出"
  },
  {
    "abbr": "CIL",
    "aliases": [
      "CIL circuit",
      "CIL tank",
      "carbon in leach",
      "炭浸",
      "炭浸工艺",
      "碳浸法"
    ],
    "category": "processing",
    "defEn": "A gold-recovery process in which leaching and adsorption onto activated carbon take place in the same tanks.",
    "defZh": "一种提金工艺，金的浸出与活性炭吸附在同一组槽内同时进行。",
    "en": "Carbon-in-Leach",
    "id": "carbon-in-leach",
    "zh": "炭浸法"
  },
  {
    "abbr": "CIP",
    "aliases": [
      "CIP circuit",
      "CIP tank",
      "carbon in pulp",
      "炭浆",
      "炭浆工艺",
      "碳浆法"
    ],
    "category": "processing",
    "defEn": "A gold-recovery process in which the gold is leached first and then adsorbed onto activated carbon in a separate set of tanks.",
    "defZh": "一种提金工艺，先浸出金，再在另一组槽内用活性炭吸附已溶解的金。",
    "en": "Carbon-in-Pulp",
    "id": "carbon-in-pulp",
    "zh": "炭浆法"
  },
  {
    "abbr": "",
    "aliases": [
      "heap leach",
      "heap leach pad",
      "堆浸法",
      "堆浸场"
    ],
    "category": "processing",
    "defEn": "Trickling a leaching solution through a heap of ore on a lined pad and collecting the metal-bearing solution that drains out.",
    "defZh": "把矿石堆放在铺有防渗衬层的场地上，喷淋浸出液，再收集流出的含金属溶液的方法。",
    "en": "Heap Leaching",
    "id": "heap-leaching",
    "zh": "堆浸"
  },
  {
    "abbr": "",
    "aliases": [
      "carbon",
      "loaded carbon",
      "carbon adsorption",
      "活性碳",
      "载金炭",
      "炭吸附"
    ],
    "category": "processing",
    "defEn": "Very porous carbon granules that attract and hold dissolved gold. Once they carry gold, they are called loaded carbon.",
    "defZh": "孔隙非常发达的炭粒，能吸附溶液中的金。吸附了金的活性炭称为载金炭。",
    "en": "Activated Carbon",
    "id": "activated-carbon",
    "zh": "活性炭"
  },
  {
    "abbr": "",
    "aliases": [
      "carbon stripping",
      "stripping circuit",
      "desorption",
      "elution circuit",
      "洗脱",
      "载金炭解吸",
      "解吸作业"
    ],
    "category": "processing",
    "defEn": "Washing gold off loaded carbon into a small volume of gold-rich solution, ready for electrowinning.",
    "defZh": "把金从载金炭上洗脱下来，得到体积较小、含金浓度较高的溶液，供下一步电积使用。",
    "en": "Elution",
    "id": "elution",
    "zh": "解吸"
  },
  {
    "abbr": "EW",
    "aliases": [
      "electrowinning cell",
      "electro-winning",
      "电解沉积",
      "电解提取",
      "电积槽"
    ],
    "category": "processing",
    "defEn": "Using an electric current to deposit dissolved metal from a solution onto metal plates or mesh.",
    "defZh": "通入电流，使溶液中溶解的金属沉积到金属板或金属网上的过程。",
    "en": "Electrowinning",
    "id": "electrowinning",
    "zh": "电积"
  },
  {
    "abbr": "",
    "aliases": [
      "dore",
      "dore bar",
      "doré bar",
      "dore bullion",
      "gold pour",
      "粗金锭",
      "合质金锭"
    ],
    "category": "processing",
    "defEn": "An impure gold bar, usually containing some silver and other metals, poured at the mine site and sent to a refinery for purification.",
    "defZh": "在矿山现场浇铸的不纯金锭，通常还含有银和其他金属，需送精炼厂进一步提纯。",
    "en": "Doré",
    "id": "dore",
    "zh": "合质金"
  },
  {
    "abbr": "",
    "aliases": [
      "refractory ore",
      "refractory gold",
      "难处理金矿",
      "难浸金矿石",
      "难选冶金矿石"
    ],
    "category": "processing",
    "defEn": "Ore from which ordinary cyanide leaching recovers gold poorly, often because the gold is locked inside sulphide minerals. It needs extra treatment first.",
    "defZh": "用常规氰化浸出难以有效回收金的矿石，常见原因是金被包裹在硫化物矿物中，需要先做预处理。",
    "en": "Refractory Gold Ore",
    "id": "refractory-gold-ore",
    "zh": "难处理金矿石"
  },
  {
    "abbr": "",
    "aliases": [
      "tailings thickener",
      "thickening",
      "paste thickener",
      "浓缩机",
      "浓密池",
      "浓缩池"
    ],
    "category": "processing",
    "defEn": "A large tank in which solids settle out of a slurry, leaving a thicker underflow and clearer water that can be reused.",
    "defZh": "使矿浆中的固体颗粒沉降的大型槽体，底部排出较浓的矿浆，上部得到可回用的清水。",
    "en": "Thickener",
    "id": "thickener",
    "zh": "浓密机"
  },
  {
    "abbr": "",
    "aliases": [
      "gold recovery",
      "plant recovery",
      "mill recovery",
      "process recovery",
      "选冶回收率",
      "金回收率",
      "选金回收率"
    ],
    "category": "processing",
    "defEn": "The share of the metal in the ore fed to the plant that ends up in the final product. The rest is lost, mainly to tailings.",
    "defZh": "进入选矿厂的矿石所含金属中，最终回收到产品里的比例。其余部分主要随尾矿损失。",
    "en": "Metallurgical Recovery",
    "id": "metallurgical-recovery",
    "zh": "选矿回收率"
  },
  {
    "abbr": "",
    "aliases": [
      "mill head grade",
      "feed grade",
      "mill feed grade",
      "入磨品位",
      "给矿品位",
      "入厂品位"
    ],
    "category": "processing",
    "defEn": "The grade of the ore as it enters the processing plant. It reflects dilution during mining and any blending before processing.",
    "defZh": "矿石进入选矿厂时的品位，其中已包含开采贫化和配矿的影响。",
    "en": "Head Grade",
    "id": "head-grade",
    "zh": "入选品位"
  },
  {
    "abbr": "",
    "aliases": [
      "tails",
      "mine tailings",
      "tailings slurry",
      "尾砂",
      "尾矿浆"
    ],
    "category": "processing",
    "defEn": "The finely ground rock, water, and leftover process chemicals that remain after the valuable metal has been recovered.",
    "defZh": "回收有用金属之后剩余的物料，由磨细的岩石、水和残留的选矿药剂组成。",
    "en": "Tailings",
    "id": "tailings",
    "zh": "尾矿"
  },
  {
    "abbr": "TSF",
    "aliases": [
      "tailings facility",
      "tailings impoundment",
      "tailings pond",
      "尾矿贮存设施",
      "尾矿设施",
      "尾矿池"
    ],
    "category": "processing",
    "defEn": "The engineered facility where tailings are stored, including the embankments and drainage systems that keep them contained, along with monitoring systems.",
    "defZh": "用于堆存尾矿的工程设施，包括拦挡尾矿的坝体和排水系统，以及监测系统。",
    "en": "Tailings Storage Facility",
    "id": "tailings-storage-facility",
    "zh": "尾矿库"
  },
  {
    "abbr": "",
    "aliases": [
      "tailings embankment",
      "TSF embankment",
      "TSF wall",
      "尾矿堤坝",
      "尾矿坝体"
    ],
    "category": "processing",
    "defEn": "The embankment that holds tailings and water inside a tailings storage facility. Its stability is checked and monitored throughout its life.",
    "defZh": "在尾矿库中拦挡尾矿和水的坝体，在整个使用期内都需要检查和监测其稳定性。",
    "en": "Tailings Dam",
    "id": "tailings-dam",
    "zh": "尾矿坝"
  },
  {
    "abbr": "",
    "aliases": [
      "dam freeboard",
      "tailings freeboard",
      "超高",
      "坝体超高"
    ],
    "category": "processing",
    "defEn": "The height kept clear between the water level in a dam or tailings facility and the lowest point of its crest. It leaves room for storms and waves.",
    "defZh": "坝或尾矿库中水面与坝顶最低点之间预留的高度，用于应对暴雨和波浪。",
    "en": "Freeboard",
    "id": "freeboard",
    "zh": "安全超高"
  },
  {
    "abbr": "",
    "aliases": [
      "static liquefaction",
      "tailings liquefaction",
      "soil liquefaction",
      "尾矿液化",
      "静态液化",
      "砂土液化"
    ],
    "category": "processing",
    "defEn": "A sudden loss of strength in loose, saturated soil or tailings, which makes the material flow like a liquid. It can be triggered by shaking or by a change in load or water pressure.",
    "defZh": "松散且饱水的土或尾矿突然失去强度、像液体一样流动的现象，可由震动、荷载变化或水压变化引发。",
    "en": "Liquefaction",
    "id": "liquefaction",
    "zh": "液化"
  },
  {
    "abbr": "AMD",
    "aliases": [
      "acid and metalliferous drainage",
      "acid rock drainage",
      "ARD",
      "acid drainage",
      "矿山酸性废水",
      "酸性废水",
      "酸性矿井水"
    ],
    "category": "geology",
    "defEn": "Acidic water, often carrying dissolved metals, that forms when sulphide minerals in exposed rock or tailings react with air and water.",
    "defZh": "岩石或尾矿中的硫化物矿物暴露后，与空气和水反应形成的酸性水，常含有溶解的金属。",
    "en": "Acid Mine Drainage",
    "id": "acid-mine-drainage",
    "zh": "酸性矿山排水"
  },
  {
    "abbr": "PAF",
    "aliases": [
      "potentially acid forming",
      "PAF waste",
      "PAF rock",
      "acid forming waste",
      "潜在产酸",
      "潜在产酸废石",
      "产酸废石"
    ],
    "category": "geology",
    "defEn": "Rock or mine waste that contains sulphide minerals and could produce acid once it is exposed to air and water. It is identified by testing and stored separately.",
    "defZh": "含有硫化物矿物、暴露于空气和水后可能产酸的岩石或矿山废料，需通过试验识别，并分开堆存。",
    "en": "Potentially Acid Forming Material",
    "id": "potentially-acid-forming-material",
    "zh": "潜在产酸岩石"
  },
  {
    "abbr": "WRD",
    "aliases": [
      "waste dump",
      "waste rock landform",
      "waste landform",
      "废石场",
      "废石堆",
      "废石堆场"
    ],
    "category": "openpit",
    "defEn": "A planned landform where waste rock is placed. It is shaped and drained so that it stays stable and can be rehabilitated.",
    "defZh": "按设计堆放废石的场地，通过控制外形和排水来保持稳定，并便于后期复垦。",
    "en": "Waste Rock Dump",
    "id": "waste-rock-dump",
    "zh": "排土场"
  },
  {
    "abbr": "",
    "aliases": [
      "rehabilitation",
      "mine reclamation",
      "land rehabilitation",
      "土地复垦",
      "矿山生态修复",
      "复垦"
    ],
    "category": "openpit",
    "defEn": "Reshaping disturbed ground, replacing soil, and planting so that the land becomes safe, stable, and suitable for an agreed later use.",
    "defZh": "对受采矿扰动的土地进行整形、覆土和种植，使其安全、稳定，并适合约定的后续用途。",
    "en": "Mine Rehabilitation",
    "id": "mine-rehabilitation",
    "zh": "矿山复垦"
  },
  {
    "abbr": "",
    "aliases": [
      "closure",
      "closure planning",
      "decommissioning",
      "闭矿",
      "矿山关闭",
      "闭坑"
    ],
    "category": "openpit",
    "defEn": "The planned process of ending mining, removing or making safe the site's facilities, and completing rehabilitation. Planning starts well before mining stops.",
    "defZh": "有计划地结束开采、拆除或安全处置现场设施并完成复垦的过程。相关规划在停采之前很早就要开始。",
    "en": "Mine Closure",
    "id": "mine-closure",
    "zh": "矿山闭坑"
  },
  {
    "abbr": "RCS",
    "aliases": [
      "silica dust",
      "respirable silica",
      "crystalline silica",
      "可吸入结晶二氧化硅",
      "矽尘",
      "硅尘"
    ],
    "category": "production",
    "defEn": "Silica dust so fine that it can reach deep into the lungs. It is produced when rock containing quartz is drilled, blasted, or crushed.",
    "defZh": "细到可以深入肺部的二氧化硅粉尘，在对含石英的岩石进行凿岩、爆破或破碎时产生。",
    "en": "Respirable Crystalline Silica",
    "id": "respirable-crystalline-silica",
    "zh": "呼吸性结晶二氧化硅"
  },
  {
    "abbr": "",
    "aliases": [
      "silica lung disease",
      "硅肺",
      "硅沉着病"
    ],
    "category": "production",
    "defEn": "A lung disease caused by breathing in respirable crystalline silica, usually over a long period. Preventing exposure to the dust is the main protection.",
    "defZh": "通常因长期吸入呼吸性结晶二氧化硅粉尘而引起的肺部疾病，防护的关键是避免接触粉尘。",
    "en": "Silicosis",
    "id": "silicosis",
    "zh": "矽肺"
  },
  {
    "abbr": "DPM",
    "aliases": [
      "diesel particulates",
      "diesel exhaust",
      "diesel fumes",
      "柴油颗粒",
      "柴油尾气",
      "柴油机排放颗粒物"
    ],
    "category": "underground",
    "defEn": "Very fine soot particles in diesel exhaust. Underground mines manage them with ventilation, engine maintenance, and exhaust filters.",
    "defZh": "柴油尾气中非常细小的炭烟颗粒。井下通常通过通风、发动机维护和尾气过滤来控制。",
    "en": "Diesel Particulate Matter",
    "id": "diesel-particulate-matter",
    "zh": "柴油颗粒物"
  },
  {
    "abbr": "",
    "aliases": [
      "heat load",
      "heat exposure",
      "working in heat",
      "热负荷",
      "高温作业"
    ],
    "category": "underground",
    "defEn": "The load on the body when it cannot shed heat fast enough while working in hot or humid conditions. Deep or poorly ventilated underground areas raise the risk.",
    "defZh": "在高温或高湿环境中作业时，人体散热不及而承受的生理热负荷。深部或通风不良的井下区域风险更高。",
    "en": "Heat Stress",
    "id": "heat-stress",
    "zh": "热应激"
  },
  {
    "abbr": "PPE",
    "aliases": [
      "protective equipment",
      "safety gear",
      "个人防护装备",
      "劳动防护用品",
      "劳保用品"
    ],
    "category": "production",
    "defEn": "Items a worker wears for protection, such as a hard hat, safety glasses, hearing protection, and a respirator. It is the last line of defence, after other controls.",
    "defZh": "作业人员佩戴的防护用品，如安全帽、护目镜、护耳器和呼吸防护用品。它是其他控制措施之后的最后一道防线。",
    "en": "Personal Protective Equipment",
    "id": "ppe",
    "zh": "个体防护装备"
  },
  {
    "abbr": "JHA",
    "aliases": [
      "job safety analysis",
      "JSA",
      "JSEA",
      "job safety and environmental analysis",
      "工作危害分析",
      "工作安全分析",
      "作业安全分析"
    ],
    "category": "production",
    "defEn": "Breaking a job into steps, finding the hazards in each step, and agreeing on controls before the work starts.",
    "defZh": "在开工前把一项作业分解成若干步骤，逐步识别危害并确定控制措施的方法。",
    "en": "Job Hazard Analysis",
    "id": "job-hazard-analysis",
    "zh": "作业危害分析"
  },
  {
    "abbr": "",
    "aliases": [
      "energy isolation",
      "lockout tagout",
      "LOTO",
      "lock out tag out",
      "isolation and tagging",
      "上锁挂牌",
      "设备隔离",
      "停电挂牌"
    ],
    "category": "production",
    "defEn": "Disconnecting, locking out, and verifying the isolation of every energy source — including electricity, hydraulic pressure, and stored mechanical energy — before anyone works on equipment.",
    "defZh": "在检修设备之前，切断、锁定并验证隔离所有能量来源（如电力、液压和蓄积的机械能），释放残余能量的安全措施。",
    "en": "Isolation",
    "id": "isolation",
    "zh": "能量隔离"
  },
  {
    "abbr": "SCSR",
    "aliases": [
      "self-rescuer",
      "self rescuer",
      "oxygen self-rescuer",
      "隔绝式自救器",
      "化学氧自救器",
      "氧气自救器"
    ],
    "category": "underground",
    "defEn": "A small breathing device carried underground that supplies its own oxygen for a limited time, so the wearer can reach a refuge or safe area through smoke, toxic gases, or oxygen-deficient air.",
    "defZh": "井下人员随身携带的小型呼吸装置，能在有限时间内自行供氧，帮助佩戴者穿过烟雾或有害气体，到达避难硐室或安全区域。",
    "en": "Self-Contained Self-Rescuer",
    "id": "self-rescuer",
    "zh": "自救器"
  },

  // =========================================================================
  // Batch 5 Expansion — Processing & Tailings, Environment & Rehabilitation,
  // Safety & Occupational Health, Ventilation & Dewatering, Surveying &
  // Mine Planning (40 terms)
  // =========================================================================
  {
    "id": "gangue",
    "en": "Gangue",
    "abbr": "",
    "aliases": [
      "gangue mineral",
      "gangue minerals",
      "脉石矿物",
      "无用矿物"
    ],
    "zh": "脉石",
    "category": "processing",
    "defEn": "The commercially valueless minerals or rock mixed with valuable ore minerals in a deposit. Mineral processing aims to separate the ore minerals from the gangue.",
    "defZh": "矿床中与有用矿石矿物伴生、没有经济价值的矿物或岩石。选矿的目的就是把有用矿物与脉石分离开。"
  },
  {
    "id": "screening",
    "en": "Screening",
    "abbr": "",
    "aliases": [
      "vibrating screen",
      "scalping screen",
      "mineral screening",
      "振动筛",
      "筛分作业"
    ],
    "zh": "筛分",
    "category": "processing",
    "defEn": "Separating crushed or broken rock into different size fractions by passing it over perforated plates or wire mesh. Screens are commonly used between crushing stages so undersize rock does not get crushed again.",
    "defZh": "使破碎后的矿石通过多孔筛板或金属筛网，按粒度大小分成不同粒级的作业。筛分常设在各段破碎之间，避免已达标的细粒矿石重复破碎。"
  },
  {
    "id": "grind-size",
    "en": "Grind Size",
    "abbr": "",
    "aliases": [
      "P80",
      "particle size",
      "grind size distribution",
      "磨矿粒度",
      "80%通过粒度"
    ],
    "zh": "磨矿细度",
    "category": "processing",
    "defEn": "How finely ore is ground before metal recovery, commonly expressed as P80 — the sieve size through which 80% of the ground material passes. The target grind size is site-specific and balances mineral liberation against grinding energy and throughput.",
    "defZh": "矿石在进入选别回收前被磨细的程度，常用 P80（即 80% 物料能够通过的筛孔尺寸）表示。目标磨矿细度因矿石性质和矿山条件而异，需在矿物单体解离与磨矿能耗、处理量之间权衡。"
  },
  {
    "id": "flocculant",
    "en": "Flocculant",
    "abbr": "",
    "aliases": [
      "floc",
      "flocculation",
      "polymer flocculant",
      "絮凝",
      "沉降剂"
    ],
    "zh": "絮凝剂",
    "category": "processing",
    "defEn": "A chemical added to slurry or process water to bind fine suspended particles together into larger clusters called flocs so they settle faster in thickeners or water-treatment ponds. Reagent choice and dosage depend on the ore and water chemistry on site.",
    "defZh": "加入矿浆或工艺水中、使细小悬浮颗粒聚集成较大絮团的药剂，可加快颗粒在浓密机或水处理池中的沉降。药剂种类与用量取决于现场矿石和水质条件。"
  },
  {
    "id": "reagent",
    "en": "Reagent",
    "abbr": "",
    "aliases": [
      "processing reagent",
      "flotation reagent",
      "chemical reagent",
      "浮选药剂",
      "选冶药剂"
    ],
    "zh": "选矿药剂",
    "category": "processing",
    "defEn": "A chemical substance added during mineral processing — such as in flotation, leaching, pH adjustment, or thickening — to help separate or recover valuable minerals. Safe handling, storage, and dosing follow site procedures and chemical safety rules.",
    "defZh": "在浮选、浸出、pH 调节或浓缩等选矿工序中加入的化学物质，用于帮助分离或回收有用矿物。药剂的储存、使用和投加须遵守现场安全规程与化学品管理规定。"
  },
  {
    "id": "tailings-beach",
    "en": "Tailings Beach",
    "abbr": "",
    "aliases": [
      "beach length",
      "deposition beach",
      "tailings deposition beach",
      "干滩",
      "沉积滩",
      "尾矿沉积滩",
      "干滩长度"
    ],
    "zh": "尾矿干滩",
    "category": "processing",
    "defEn": "The gently sloping surface of deposited tailings extending from a tailings dam crest down towards the decant pond. Keeping an adequate beach helps keep stored water away from the embankment wall, with minimum beach requirements set by the site's tailings storage facility (TSF) design.",
    "defZh": "从尾矿坝坝顶向库内澄清水区平缓延伸的尾矿沉积面。保持足够的干滩有助于使库内积水远离坝体，具体干滩长度要求由各尾矿库的工程设计确定。"
  },
  {
    "id": "decant-pond",
    "en": "Decant Pond",
    "abbr": "",
    "aliases": [
      "decant water",
      "supernatant pond",
      "decant system",
      "澄清区",
      "回水池",
      "澄清池",
      "库内回水区",
      "库内积水区"
    ],
    "zh": "澄清水池",
    "category": "processing",
    "defEn": "The pool of clearer surface water that collects inside a tailings storage facility as solid tailings settle out, allowing water to be pumped or drained back to the processing plant for reuse. Its location and size are actively managed under site TSF operating rules.",
    "defZh": "尾矿库内固体尾矿沉降后在表层汇集形成的较澄清水域，通常经回水设施抽回选矿厂循环利用。其位置与水面规模按各矿山尾矿库运行规程进行管控。"
  },
  {
    "id": "dry-stack-tailings",
    "en": "Dry-Stack Tailings",
    "abbr": "",
    "aliases": [
      "filtered tailings",
      "dry stacking",
      "tailings dry stacking",
      "尾矿干排",
      "过滤尾矿",
      "压滤尾矿",
      "干堆尾矿"
    ],
    "zh": "干排尾矿",
    "category": "processing",
    "defEn": "Tailings that have been mechanically dewatered, typically by filtration, into a moist, unsaturated cake that can be transported, placed, and compacted in a landform rather than stored as wet slurry behind a conventional dam. Suitability depends on ore properties, climate, throughput, and site conditions.",
    "defZh": "经压滤等机械脱水工艺处理成含水率较低、非饱和滤饼状的尾矿，可运至堆场分层摊铺压实，而无需以液态尾矿浆形式筑坝贮存。是否适用取决于矿石性质、气候、处理规模和现场条件。"
  },
  {
    "id": "non-acid-forming-material",
    "en": "Non-Acid Forming Material",
    "abbr": "NAF",
    "aliases": [
      "non-acid forming",
      "NAF waste",
      "NAF rock",
      "非产酸",
      "非产酸废石",
      "非产酸物料"
    ],
    "zh": "非产酸岩石",
    "category": "geology",
    "defEn": "Rock or mine waste tested and classified as unlikely to generate acid when exposed to air and water, often used for constructing covers, encapsulating potentially acid-forming (PAF) waste, or general landform work. Classification criteria depend on site geochemical testing.",
    "defZh": "经地球化学试验判定在暴露于空气和水后不易产酸的岩石或矿山废料，常用于构筑覆盖层、包裹潜在产酸废石（PAF）或一般排土场整形。具体分类依据取决于现场地球化学测试方案与评价要求。"
  },
  {
    "id": "topsoil",
    "en": "Topsoil",
    "abbr": "",
    "aliases": [
      "topsoil stripping",
      "topsoil stockpile",
      "表层土",
      "表土剥离",
      "表土堆场"
    ],
    "zh": "表土",
    "category": "openpit",
    "defEn": "The fertile upper layer of natural soil containing organic matter, microbes, and native seeds. It is usually stripped before mining, stored in dedicated stockpiles, and respread during rehabilitation to support plant growth, with stripping depths varying by local soil profile.",
    "defZh": "富含腐殖质、微生物和原生植物种子的天然表层土壤。采矿前通常先剥离并单独堆存，待复垦时再回铺以促进植被生长；具体剥离厚度因当地土壤剖面条件而异。"
  },
  {
    "id": "progressive-rehabilitation",
    "en": "Progressive Rehabilitation",
    "abbr": "",
    "aliases": [
      "progressive reclamation",
      "concurrent reclamation",
      "边采边复垦",
      "同步复垦",
      "分期复垦"
    ],
    "zh": "渐进式复垦",
    "category": "openpit",
    "defEn": "Reshaping, topsoiling, and revegetating completed areas of a mine — such as finished waste rock dump slopes — while mining continues elsewhere on site, rather than waiting until closure. It helps reduce erosion, dust, and final closure liability.",
    "defZh": "在矿山其他区域继续开采的同时，对已完成作业的区域（如终了排土场边坡）及时开展整形、覆土和植被恢复，而不是等到闭坑后再集中治理。这种做法有助于减少水土流失、扬尘和后期闭坑负担。"
  },
  {
    "id": "pit-lake",
    "en": "Pit Lake",
    "abbr": "",
    "aliases": [
      "mine pit lake",
      "final void lake",
      "void lake",
      "采坑湖",
      "闭坑湖",
      "露天矿坑湖"
    ],
    "zh": "矿坑湖",
    "category": "openpit",
    "defEn": "A body of water that forms in an open pit after mining and dewatering stop, as groundwater inflow and rainfall gradually fill the void. Its final water level, wall stability, and water quality are site-specific and assessed as part of mine closure planning.",
    "defZh": "露天采矿和疏干排水停止后，地下水涌入与大气降水逐渐汇集在采坑内形成的水体。其最终水位、边坡稳定性及水质具有显著的场地差异性，需在矿山闭坑规划中专门评估。"
  },
  {
    "id": "water-balance",
    "en": "Water Balance",
    "abbr": "",
    "aliases": [
      "site water balance",
      "mine water balance",
      "矿区水平衡",
      "水均衡",
      "水量平衡"
    ],
    "zh": "水平衡",
    "category": "geology",
    "defEn": "An accounting of all water entering, stored on, reused within, and leaving a mine site over time, including losses such as evaporation and seepage. Sites use water balance models to plan water supply, stormwater storage, and environmental compliance.",
    "defZh": "对一定时期内进入矿区、在矿区储存和循环利用、因蒸发或渗漏损失以及外排的全部水量进行系统核算的方法。矿山借助水平衡模型统筹供水保障、雨水调蓄与环保合规管理。"
  },
  {
    "id": "sediment-pond",
    "en": "Sediment Pond",
    "abbr": "",
    "aliases": [
      "sediment basin",
      "settling pond",
      "silt trap",
      "沉砂池",
      "沉泥池"
    ],
    "zh": "沉淀池",
    "category": "geology",
    "defEn": "An engineered basin that slows down surface runoff or mine drainage so suspended soil and silt settle to the bottom before water is reused or released. Pond sizing and discharge water-quality limits are determined by site hydrology and environmental approvals.",
    "defZh": "通过减缓地表径流或矿山排水流速，使水中悬浮泥沙沉降到底部的工程水池，以便澄清后的水回用或合规排放。池体容积与排放水质标准取决于矿区水文条件和环保审批要求。"
  },
  {
    "id": "dust-suppression",
    "en": "Dust Suppression",
    "abbr": "",
    "aliases": [
      "dust control",
      "dust abatement",
      "water cart",
      "降尘",
      "防尘",
      "粉尘控制"
    ],
    "zh": "抑尘",
    "category": "production",
    "defEn": "Operational and environmental measures used to reduce or control airborne dust around haul roads, stockpiles, crushers, and underground headings — such as water carts, sprays, road binders, and enclosures. Specific methods depend on local climate, material type, and site conditions.",
    "defZh": "在运输道路、矿堆、破碎站及井下工作面采取的防止粉尘扬起的作业与环保措施，如洒水车洒水、喷雾、道路抑尘剂和密闭罩等。具体做法因气候、物料性质和现场条件而异。"
  },
  {
    "id": "environmental-impact-assessment",
    "en": "Environmental Impact Assessment",
    "abbr": "EIA",
    "aliases": [
      "environmental assessment",
      "环评",
      "环境影响评估"
    ],
    "zh": "环境影响评价",
    "category": "openpit",
    "defEn": "A formal process that evaluates the likely environmental and social effects of a proposed mining project or major expansion before approvals are granted, and sets out how impacts will be avoided or managed. Exact steps and legal requirements vary by jurisdiction.",
    "defZh": "在矿山项目立项或重大扩建获批前，系统评估其可能产生的环境与社会影响，并提出规避和减缓措施的法定程序。具体流程与法规要求因所在国家和地区而异。"
  },
  {
    "id": "hierarchy-of-controls",
    "en": "Hierarchy of Controls",
    "abbr": "",
    "aliases": [
      "control hierarchy",
      "hierarchy of hazard controls",
      "危害控制层级",
      "控制层级",
      "风险管控层级"
    ],
    "zh": "风险控制层级",
    "category": "production",
    "defEn": "A standard safety framework that ranks hazard controls from most effective to least effective: elimination, substitution, engineering controls, administrative controls, and PPE. It guides teams to remove or engineer out hazards rather than relying first on protective gear.",
    "defZh": "将危害控制措施按有效性从高到低排序的通用安全框架，依次为消除、替代、工程控制、管理控制和个体防护装备（PPE）。它强调优先从源头消除或通过工程手段控制风险，而不是先依赖个人防护用品。"
  },
  {
    "id": "take-5",
    "en": "Take 5",
    "abbr": "",
    "aliases": [
      "Take Five",
      "pre-task risk assessment",
      "personal risk assessment",
      "五步安全检查",
      "作业前风险自查",
      "Take 5 安全自查"
    ],
    "zh": "作业前五步安全检查",
    "category": "production",
    "defEn": "A brief, five-step personal risk check completed by a worker right before starting a task — pausing to observe the work area, spot hazards, think through risks, put controls in place, and proceed only when safe. Exact prompts and formats are site-specific.",
    "defZh": "作业人员在开工前自行开展的简短五步安全自查，通常包括停下观察周边环境、识别危害、评估风险、落实控制措施并在确认安全后再作业。具体表单与步骤措辞因矿山而异。"
  },
  {
    "id": "permit-to-work",
    "en": "Permit to Work",
    "abbr": "PTW",
    "aliases": [
      "work permit",
      "hot work permit",
      "permit system",
      "工作许可证",
      "安全作业许可",
      "作业票"
    ],
    "zh": "作业许可证",
    "category": "production",
    "defEn": "A formal written authorisation required before higher-risk or non-routine tasks — such as hot work, confined-space entry, or ground disturbance — can begin, verifying hazards, isolations, and sign-offs. Covered activities and approval rules are set by site procedures.",
    "defZh": "在开展动火、受限空间进入或动土等较高风险或非常规作业前须办理的书面授权许可，用于逐项核实危害、能量隔离和签批手续。适用范围与审批流程由各矿山现场规程规定。"
  },
  {
    "id": "confined-space",
    "en": "Confined Space",
    "abbr": "",
    "aliases": [
      "confined space entry",
      "有限空间",
      "密闭空间"
    ],
    "zh": "受限空间",
    "category": "production",
    "defEn": "An enclosed or partially enclosed space not designed for continuous occupancy — such as a tank, chute, bin, or sump — where limited entry and exit, oxygen deficiency, toxic gases, or engulfment pose serious hazards. Entry requires dedicated permits, gas testing, and site-approved rescue controls.",
    "defZh": "封闭或半封闭、并非为人员长期居留设计的空间（如储罐、溜槽、矿仓或水池），常因出入口受限、缺氧、有毒有害气体或物料掩埋而存在严重风险。进入前须按现场规程办理许可、检测气体并落实应急救援措施。"
  },
  {
    "id": "working-at-heights",
    "en": "Working at Heights",
    "abbr": "WAH",
    "aliases": [
      "work at heights",
      "working at height",
      "fall protection",
      "高空作业",
      "登高作业"
    ],
    "zh": "高处作业",
    "category": "production",
    "defEn": "Any task carried out where a person could fall from one level to another and be injured, such as on elevated walkways, crushers, fixed plant, or mobile equipment. Trigger heights, training, and fall-protection rules vary by jurisdiction and site standards.",
    "defZh": "人员在存在坠落高差且可能造成伤害的位置进行的作业，常见于高位平台、破碎机、选厂固定设施或大型设备检修。判定高度阈值、培训资质及防坠落要求因所在法规和矿山标准而异。"
  },
  {
    "id": "exclusion-zone",
    "en": "Exclusion Zone",
    "abbr": "",
    "aliases": [
      "no-go zone",
      "barricaded zone",
      "blast exclusion zone",
      "禁入区",
      "安全警戒区",
      "隔离区"
    ],
    "zh": "警戒区",
    "category": "production",
    "defEn": "A marked or barricaded area that people and equipment are prohibited from entering due to a hazard such as blasting, unsupported ground, suspended loads, or active slope movement. Zone boundaries and re-entry authorisation follow site procedures.",
    "defZh": "因爆破、未支护岩面、吊装作业或边坡移动等风险而划定并围蔽的区域，禁止人员和设备进入。警戒范围以及解除警戒、重新进入的审批条件均按现场安全规程执行。"
  },
  {
    "id": "tag-board",
    "en": "Tag Board",
    "abbr": "",
    "aliases": [
      "mine tag board",
      "underground tag board",
      "tally board",
      "人员挂牌板",
      "井下人员挂牌板",
      "挂牌板"
    ],
    "zh": "入井挂牌板",
    "category": "underground",
    "defEn": "A physical or electronic board at an underground mine entrance where every person hangs their personal identification tag before going underground and removes it upon returning to surface. It provides a real-time check of who is underground, especially during an emergency.",
    "defZh": "设在地下矿山入口处的实体或电子牌板，每名人员入井前挂上个人识别牌、出井后取下。它用于实时掌握井下在岗人员名单，在应急撤离和救援时尤为关键。"
  },
  {
    "id": "noise-induced-hearing-loss",
    "en": "Noise-Induced Hearing Loss",
    "abbr": "NIHL",
    "aliases": [
      "occupational hearing loss",
      "hearing loss",
      "noise exposure",
      "噪声聋",
      "职业性噪声聋",
      "听力损伤"
    ],
    "zh": "噪声性听力损失",
    "category": "production",
    "defEn": "Permanent hearing damage caused by repeated or prolonged exposure to high noise levels from mining equipment such as drills, fans, crushers, and mobile fleets. Allowable exposure limits and hearing-conservation programmes are set by local regulations and site standards.",
    "defZh": "因长期或反复暴露在凿岩机、风机、破碎机及矿用设备等高噪声环境中造成的不可逆听力损伤。职业噪声接触限值及听力保护计划由当地法规与矿山标准规定。"
  },
  {
    "id": "fresh-air-raise",
    "en": "Fresh Air Raise",
    "abbr": "FAR",
    "aliases": [
      "fresh air rise",
      "intake airway",
      "intake raise",
      "fresh air intake",
      "新风井",
      "进风井",
      "入风天井"
    ],
    "zh": "进风天井",
    "category": "underground",
    "defEn": "A vertical or steeply inclined underground opening that brings fresh intake air from the surface or an upper horizon down to active mine levels. It pairs with return airways to establish the mine's primary ventilation circuit.",
    "defZh": "将地表或上部中段的新鲜空气引入井下各作业中段的竖直或急倾斜井巷通道，与回风巷道共同构成矿井的主通风回路。"
  },
  {
    "id": "primary-fan",
    "en": "Primary Fan",
    "abbr": "",
    "aliases": [
      "main fan",
      "primary ventilation fan",
      "surface fan",
      "主扇",
      "主要通风机"
    ],
    "zh": "主通风机",
    "category": "underground",
    "defEn": "A large surface or underground main fan that creates the air pressure difference needed to drive fresh air through the entire underground mine ventilation network. Fan capacity and layout are engineered for each mine's airways and equipment load.",
    "defZh": "安装在地表或井下主风路上的大型通风设备，通过产生风压差驱动新鲜风流流经整个矿井通风网络。风机风量与布置方案依据各矿井的巷道阻力与设备负荷设计。"
  },
  {
    "id": "ventilation-door",
    "en": "Ventilation Door",
    "abbr": "",
    "aliases": [
      "vent door",
      "airlock door",
      "mine airlock",
      "通风门",
      "矿井风门"
    ],
    "zh": "风门",
    "category": "underground",
    "defEn": "A sturdy door built across an underground airway so vehicles or people can pass while keeping fresh intake air separated from return air. Leaving a ventilation door open can short-circuit airflow and starve active headings of fresh air.",
    "defZh": "安设在井下风路中的密闭门，既允许人员和车辆通行，又防止进风流与回风流相通。如果风门敞开未关，可能导致风流短路，使作业面风量不足。"
  },
  {
    "id": "wet-bulb-temperature",
    "en": "Wet-Bulb Temperature",
    "abbr": "",
    "aliases": [
      "wet bulb",
      "WBT",
      "psychrometric wet bulb",
      "湿球温",
      "井下湿球温度"
    ],
    "zh": "湿球温度",
    "category": "underground",
    "defEn": "A temperature measurement that reflects both air temperature and humidity, indicating how effectively the human body can cool itself by sweating. Underground mines monitor wet-bulb temperature to manage heat stress, with work limits and controls set by regulations and site procedures.",
    "defZh": "同时反映空气温度与湿度的温度指标，可衡量人体依靠出汗散热的难易程度。地下矿山常通过监测湿球温度来防控热应激，具体作业限值与降温管控措施按法规和现场规程执行。"
  },
  {
    "id": "sump",
    "en": "Sump",
    "abbr": "",
    "aliases": [
      "mine sump",
      "pit sump",
      "pump sump",
      "water sump",
      "水仓",
      "井底水仓",
      "矿坑集水坑"
    ],
    "zh": "集水坑",
    "category": "geology",
    "defEn": "An excavated low point at the bottom of an open pit or underground level where groundwater, stormwater, and mine drainage gather so pumps can lift the water out of active workings. Sump capacity and pumping arrangements depend on site inflow and storm conditions.",
    "defZh": "在露天坑底或井下中段低洼处开挖的汇水空间（地下矿山亦常称水仓），用于汇集地下水、雨水及生产排水，再由水泵抽排至地表或上一级排水站。其容积与泵排配置取决于矿山涌水与暴雨条件。"
  },
  {
    "id": "dewatering-bore",
    "en": "Dewatering Bore",
    "abbr": "",
    "aliases": [
      "dewatering well",
      "pumping bore",
      "production bore",
      "降水井",
      "抽水井",
      "疏干钻孔"
    ],
    "zh": "疏干井",
    "category": "geology",
    "defEn": "A drilled well fitted with a pump, installed around or inside an open pit — or near an underground mine — to lower groundwater levels ahead of mining. Bore depth, spacing, and pumping rates are site-specific and depend on local hydrogeology.",
    "defZh": "布置在露天坑周边、坑内或地下矿山附近的钻井，井内安装抽水泵，用于在开采前预先降低地下水位。井深、井距和抽水量均取决于具体矿区的水文地质条件。"
  },
  {
    "id": "drawdown",
    "en": "Drawdown",
    "abbr": "",
    "aliases": [
      "groundwater drawdown",
      "cone of depression",
      "water table drawdown",
      "降深",
      "疏干降深",
      "降落漏斗"
    ],
    "zh": "水位降深",
    "category": "geology",
    "defEn": "The drop in the groundwater table or water pressure around a pumping bore or mine excavation caused by dewatering. How quickly and how far drawdown spreads depends on site-specific rock permeability and aquifer storage.",
    "defZh": "因抽水疏干而在抽水井或采矿空间周边引起的地下水位或水头下降幅度。水位降深的速率和影响范围取决于具体矿区的岩体渗透性与含水层储水条件。"
  },
  {
    "id": "mine-inflow",
    "en": "Mine Inflow",
    "abbr": "",
    "aliases": [
      "water inflow",
      "groundwater inflow",
      "water ingress",
      "涌水量",
      "矿井涌水",
      "矿坑涌水"
    ],
    "zh": "矿山涌水",
    "category": "geology",
    "defEn": "The flow of groundwater and surface water entering an open pit or underground mine. Estimating and tracking mine inflow is essential for sizing pumps, sumps, and water storage, as inflow varies widely with geology, depth, and seasonal rainfall.",
    "defZh": "进入露天采场或地下矿井的地下水与地表水流。估算和监测矿山涌水是配置水泵、水仓和蓄水设施的基础，其大小随地质构造、开采深度和季节性降雨而显著变化。"
  },
  {
    "id": "total-station",
    "en": "Total Station",
    "abbr": "",
    "aliases": [
      "electronic total station",
      "robotic total station",
      "全站型电子速测仪"
    ],
    "zh": "全站仪",
    "category": "openpit",
    "defEn": "An electronic surveying instrument that measures angles and distances together to find accurate 3D coordinates. Mine surveyors use it in open pits and underground mines to set out designs, survey excavated profiles, and monitor slope prisms.",
    "defZh": "同时测量角度与距离以获取精确三维坐标的电子测量仪器。矿山测量员在露天矿和地下矿中用它进行放样、实测开挖轮廓以及监测边坡棱镜位移。"
  },
  {
    "id": "cavity-monitoring-system",
    "en": "Cavity Monitoring System",
    "abbr": "CMS",
    "aliases": [
      "CMS scan",
      "cavity scan",
      "stope scan",
      "void scanner",
      "采空区监测系统",
      "空区扫描仪",
      "采空区三维激光扫描",
      "CMS扫描"
    ],
    "zh": "采空区激光扫描系统",
    "category": "underground",
    "defEn": "A laser scanner mounted on an extendable boom that is pushed into a mined-out underground stope to capture a 3D model of the actual void without anyone entering the open stope. Comparing the scan against the design helps measure overbreak, dilution, and recovery.",
    "defZh": "安装在伸缩杆上的激光扫描设备，可在人员不进入采空区的前提下伸入已出矿的地下采场，获取实际空区的三维模型。将扫描结果与设计模型对比，可用于衡量超挖、贫化和回采率。"
  },
  {
    "id": "reduced-level",
    "en": "Reduced Level",
    "abbr": "RL",
    "aliases": [
      "elevation",
      "mine RL",
      "bench RL",
      "level RL",
      "高程",
      "相对标高",
      "矿山标高"
    ],
    "zh": "标高",
    "category": "openpit",
    "defEn": "The vertical height of a point, open pit bench, or underground level measured relative to a chosen reference datum. Some mines use sea level as the datum, while others add a site-specific offset so underground elevations stay positive.",
    "defZh": "测点、露天台阶或井下中段相对于某一选定基准面的垂直高度。有些矿山以海平面为基准，也有些矿山会采用加偏移量的现场独立基准，以避免井下出现负标高。"
  },
  {
    "id": "mine-grid",
    "en": "Mine Grid",
    "abbr": "",
    "aliases": [
      "local mine grid",
      "site grid",
      "mine coordinate system",
      "矿区坐标系",
      "独立坐标系",
      "矿山局部坐标"
    ],
    "zh": "矿山坐标系",
    "category": "geology",
    "defEn": "A site-specific coordinate system — usually using Northing, Easting, and reduced level (RL), and sometimes rotated to align with the orebody strike — used across drilling, surveying, and mine plans. Coordinate transformations are needed whenever data is shared with national or regional map grids.",
    "defZh": "矿山现场专用的三维坐标体系，通常由北坐标、东坐标和标高组成，有时会旋转以贴合矿体走向，广泛用于钻探、测量和采矿图纸。与国家或区域地图坐标系对接时，必须进行严格的坐标转换。"
  },
  {
    "id": "life-of-mine",
    "en": "Life of Mine",
    "abbr": "LOM",
    "aliases": [
      "LOM plan",
      "mine life",
      "矿山寿命",
      "全生命周期计划",
      "LOM计划"
    ],
    "zh": "矿山服务年限",
    "category": "production",
    "defEn": "The projected remaining operating period over which a mine's economically extractable reserves are scheduled to be mined; the term also commonly refers to the long-term life-of-mine (LOM) plan covering production, infrastructure, and closure. This plan is updated regularly as reserves, costs, and commodity prices change.",
    "defZh": "按计划开采完矿山现有经济可采储量预计所需的剩余运营年限，也常指涵盖生产、基础设施与闭坑在内的全生命周期规划（LOM 计划）。随着储量、成本和金属价格变化，该规划会定期滚动更新。"
  },
  {
    "id": "pit-optimisation",
    "en": "Pit Optimisation",
    "abbr": "",
    "aliases": [
      "pit optimization",
      "pit shell",
      "ultimate pit limit",
      "Lerchs-Grossmann",
      "境界优化",
      "最终境界优化",
      "露天矿境界优化"
    ],
    "zh": "露天境界优化",
    "category": "openpit",
    "defEn": "A computer-based economic analysis of a block model using costs, commodity prices, processing recoveries, and geotechnical slope angles to generate nested pit shells and find an economic pit limit. Detailed benches and haul ramps are designed afterwards to match site conditions.",
    "defZh": "综合成本、金属价格、选矿回收率和岩土边坡角等参数，对块体模型开展计算机经济分析并生成一系列嵌套境界壳，以确定经济合理的露天最终境界的方法。详细台阶与运输坡道设计需结合现场条件在其后完成。"
  },
  {
    "id": "pushback",
    "en": "Pushback",
    "abbr": "",
    "aliases": [
      "cutback",
      "pit stage",
      "pit phase",
      "扩帮",
      "分期境界",
      "分期开采",
      "阶段扩帮"
    ],
    "zh": "分期扩帮",
    "category": "openpit",
    "defEn": "A planned stage of expanding an open pit wall mined as a discrete phase rather than excavating the entire ultimate pit all at once. Staging pushbacks helps access ore earlier and defer waste stripping, with stage geometry tailored to each pit.",
    "defZh": "将露天矿边帮按阶段分期向外扩展开采的作业阶段（而非一次性剥离至最终境界）。合理划分分期扩帮有助于提前采出矿石并推迟废石剥离，具体分期几何形态因矿而异。"
  },
  {
    "id": "haul-ramp",
    "en": "Haul Ramp",
    "abbr": "",
    "aliases": [
      "pit ramp",
      "haul road",
      "open pit ramp",
      "mine haul road",
      "露天坡道",
      "出坑坡道",
      "矿山运输道路"
    ],
    "zh": "运输坡道",
    "category": "openpit",
    "defEn": "An inclined roadway built along an open pit wall or between surface benches so haul trucks and mobile equipment can travel safely between working levels and the pit rim. Ramp width, gradient, and safety berms depend on truck fleet size and site design standards.",
    "defZh": "沿露天采场边帮或在台阶之间修建的倾斜行车通道，供矿用卡车和移动设备在各工作台阶与坑口之间安全往返。坡道宽度、坡度及路缘安全挡墙均取决于卡车车型与矿山设计标准。"
  },

  // =========================================================================
  // Batch 6 Expansion — Mining Geology & Exploration, Grade & Resource
  // Estimation, Mining Economics & Costs, Equipment & Mobile Machinery,
  // Digitalization & Mine Automation (40 terms)
  // =========================================================================
  {
    "id": "reverse-circulation-drilling",
    "en": "Reverse Circulation Drilling",
    "abbr": "RC",
    "aliases": [
      "RC drilling",
      "RC rig",
      "RC chips",
      "air reverse circulation",
      "反循环钻进",
      "RC钻探",
      "空气反循环钻探"
    ],
    "zh": "反循环钻探",
    "category": "geology",
    "defEn": "A percussion drilling method that uses dual-wall drill rods and compressed air to blow crushed rock chips up the inner tube to the surface for rapid, relatively uncontaminated sampling. It is widely used in exploration and open-pit grade control, with hole depth and suitability depending on local ground and groundwater conditions.",
    "defZh": "采用双壁钻杆和压缩空气将破碎岩屑沿内管吹返地表的冲击钻探方法，取样速度快且相对不易受孔壁污染。它广泛用于矿产勘查和露天品位控制，具体适用性与钻孔深度取决于现场地层和地下水条件。"
  },
  {
    "id": "core-logging",
    "en": "Core Logging",
    "abbr": "",
    "aliases": [
      "drill core logging",
      "geological logging",
      "geotechnical logging",
      "core shed",
      "岩心编录",
      "地质编录",
      "钻孔编录"
    ],
    "zh": "岩心编录",
    "category": "geology",
    "defEn": "The systematic examination and recording of geological and geotechnical features from recovered drill core — such as rock type, mineralisation, alteration, weathering, and fracture spacing. Logged attributes and intervals follow project-specific logging procedures.",
    "defZh": "对钻探取出的岩心开展系统观察与记录的工作，内容通常包括岩性、矿化、蚀变、风化及裂隙发育等地质与岩土特征。具体编录指标与分段要求按各项目规程执行。"
  },
  {
    "id": "lithology",
    "en": "Lithology",
    "abbr": "",
    "aliases": [
      "rock type",
      "lithological unit",
      "litho",
      "岩石类型",
      "岩性单元"
    ],
    "zh": "岩性",
    "category": "geology",
    "defEn": "The physical and mineralogical character of a rock unit — including its composition, grain size, colour, and texture — used to group rocks into distinct mappable units. Lithology is a primary control on both ore distribution and rock mass strength.",
    "defZh": "岩石单元的物理与矿物学特征（包括矿物成分、粒度、颜色与结构构造），用于将岩石划分为可填图的不同单元。岩性既是控制矿化分布的基础因素，也直接影响岩体强度。"
  },
  {
    "id": "mineralisation",
    "en": "Mineralisation",
    "abbr": "",
    "aliases": [
      "mineralization",
      "mineralised zone",
      "mineralized zone",
      "矿化作用",
      "矿化带"
    ],
    "zh": "矿化",
    "category": "geology",
    "defEn": "The natural geological process by which valuable or target minerals are concentrated in rock, as well as the resulting mineral-bearing zone itself. Not all mineralisation qualifies as ore, since economic viability depends on grade, continuity, metallurgy, and site-specific costs.",
    "defZh": "有用或目标矿物在自然地质作用中于岩石内富集的过程，也指由此形成的含矿岩石带。并非所有矿化都构成矿石，是否具备经济可采性取决于品位、连续性、选冶特性及具体矿山成本。"
  },
  {
    "id": "alteration",
    "en": "Alteration",
    "abbr": "",
    "aliases": [
      "hydrothermal alteration",
      "wall-rock alteration",
      "rock alteration",
      "热液蚀变",
      "围岩蚀变",
      "蚀变作用"
    ],
    "zh": "蚀变",
    "category": "geology",
    "defEn": "Changes in the mineral composition and texture of rock caused by interaction with hydrothermal fluids, heat, or pressure. Geologists map alteration halos as guides to ore, while geotechnical engineers track them because alteration can either harden or substantially weaken the rock mass.",
    "defZh": "岩石在热液流体、温度或压力作用下发生的矿物成分与结构变化。地质师常将蚀变晕作为找矿标志，岩土工程师也会重点关注蚀变，因为它可能使岩体变硬，也可能显著降低岩体强度。"
  },
  {
    "id": "host-rock",
    "en": "Host Rock",
    "abbr": "",
    "aliases": [
      "country rock",
      "wall rock",
      "host lithology",
      "围岩",
      "主岩",
      "容矿岩石"
    ],
    "zh": "赋矿围岩",
    "category": "geology",
    "defEn": "The surrounding or enclosing rock mass that contains an orebody, mineral vein, or mineralised zone. Its geological and mechanical properties influence both how mineralisation formed and how excavation walls behave during mining.",
    "defZh": "包裹或赋存矿体、矿脉或矿化带的周边岩石。赋矿围岩的地质与力学性质不仅影响成矿过程，也直接关系到开采期间采场与巷道壁面的稳定性。"
  },
  {
    "id": "outcrop",
    "en": "Outcrop",
    "abbr": "",
    "aliases": [
      "rock outcrop",
      "surface outcrop",
      "bedrock exposure",
      "岩石露头",
      "地表露头"
    ],
    "zh": "露头",
    "category": "geology",
    "defEn": "Bedrock or a mineralised structure naturally exposed at the Earth's surface without being covered by soil or loose overburden. Mapping and sampling outcrops is a foundational first step in surface geological exploration.",
    "defZh": "未被土壤或松散覆盖层遮盖、自然出露于地表的基岩或矿化构造。对露头进行地质填图和取样，是地表地质勘查的基础工作之一。"
  },
  {
    "id": "geophysical-survey",
    "en": "Geophysical Survey",
    "abbr": "",
    "aliases": [
      "geophysics",
      "aeromagnetic survey",
      "gravity survey",
      "IP survey",
      "物探",
      "地球物理勘探",
      "物探测量"
    ],
    "zh": "地球物理勘查",
    "category": "geology",
    "defEn": "Surface, airborne, or downhole measurements of physical rock properties — such as magnetism, density, electrical conductivity, or seismic velocity — used to map hidden structures and guide or refine drill targeting. Survey selection and interpretation depend on local geology and deposit style.",
    "defZh": "通过地面、航空或井中观测岩石的磁性、密度、电性或地震波速等物理性质差异，圈定隐伏构造并指导或优化钻探靶区的勘查方法。物探方法的选择与解译取决于当地地质条件与矿床类型。"
  },
  {
    "id": "assay",
    "en": "Assay",
    "abbr": "",
    "aliases": [
      "fire assay",
      "lab assay",
      "assay result",
      "grade assay",
      "sample assay",
      "化验",
      "火试金",
      "品位化验",
      "样品化验"
    ],
    "zh": "分析化验",
    "category": "geology",
    "defEn": "The laboratory chemical or analytical test performed on a prepared rock, core, chip, or plant sample to determine the concentration of target metals or elements. The analytical method chosen — such as fire assay for gold — depends on the commodity, expected grade range, and sample characteristics.",
    "defZh": "对制样后的岩石、岩心、岩屑或选厂样品进行室内化学或仪器测试，以测定目标金属或元素含量的工作。所选分析方法（如金矿常用的火试金法）取决于矿种、预期品位范围和样品性质。"
  },
  {
    "id": "qa-qc",
    "en": "Quality Assurance and Quality Control",
    "abbr": "QA/QC",
    "aliases": [
      "QAQC",
      "assay QA/QC",
      "certified reference material",
      "CRM",
      "blank sample",
      "duplicate sample",
      "质保质控",
      "分析质量控制",
      "标准样"
    ],
    "zh": "质量保证与质量控制",
    "category": "geology",
    "defEn": "The system of procedures and control samples — typically certified reference materials (standards), blanks, and duplicates — used to verify the accuracy, precision, and contamination control of sampling and laboratory assays. Insertion frequencies and acceptance limits are defined by project-specific protocols.",
    "defZh": "通过在取样和化验流程中执行规范操作并插入标准样、空白样与重复样等控制样品，以检验数据准确度、精密度及防污染效果的质量管理体系。控制样插入比例与合格判据由各项目规程确定。"
  },
  {
    "id": "kriging",
    "en": "Kriging",
    "abbr": "",
    "aliases": [
      "ordinary kriging",
      "kriging interpolation",
      "geostatistical estimation",
      "克里格法",
      "普通克里金",
      "克里金插值"
    ],
    "zh": "克里金法",
    "category": "geology",
    "defEn": "A family of geostatistical interpolation methods that estimate unknown block grades from surrounding drillhole samples by weighting each sample according to both distance and modelled spatial continuity. The specific variant and search parameters are tailored to the deposit's geology and sampling geometry.",
    "defZh": "一类地质统计学插值方法，结合周边钻孔样品的距离与空间连续性模型为各样品分配权重，从而估算未知块体的品位。具体方法变体与搜索参数需依据矿床地质特征和取样网度确定。"
  },
  {
    "id": "variogram",
    "en": "Variogram",
    "abbr": "",
    "aliases": [
      "semivariogram",
      "semi-variogram",
      "experimental variogram",
      "spatial continuity",
      "半变异函数",
      "变差函数",
      "半变差函数"
    ],
    "zh": "变异函数",
    "category": "geology",
    "defEn": "A geostatistical graph and mathematical model describing how grade variability (average squared difference) between pairs of samples changes with separation distance and direction. It captures spatial continuity and anisotropy and provides key inputs to kriging.",
    "defZh": "描述成对样品品位平均差异随间距与方向变化规律的地质统计曲线及数学模型。它用于刻画矿化空间连续性与各向异性，是克里金估值的重要基础输入。"
  },
  {
    "id": "nugget-effect",
    "en": "Nugget Effect",
    "abbr": "",
    "aliases": [
      "nugget",
      "nugget variance",
      "coarse gold effect",
      "块金值",
      "块金方差"
    ],
    "zh": "块金效应",
    "category": "geology",
    "defEn": "The apparent discontinuity at very short sample spacing on a variogram, reflecting both real micro-scale grade variability (such as coarse, irregularly distributed gold grains) and sampling, preparation, or assay error. A high nugget effect increases local grade uncertainty and demands careful sampling protocols.",
    "defZh": "变异函数在极短样品间距处表现出的不连续跃变，综合反映了微尺度真实品位变化（如粗粒自然金的不均匀分布）以及取样、制样和化验误差。块金效应较高会增大局部品位不确定性，对取样规范要求更高。"
  },
  {
    "id": "top-cut",
    "en": "Top-Cut",
    "abbr": "",
    "aliases": [
      "topcut",
      "top-cutting",
      "grade capping",
      "capping",
      "outlier capping",
      "特高品位截断",
      "特高品位处理",
      "高品位上限"
    ],
    "zh": "高品位截断",
    "category": "geology",
    "defEn": "An upper grade limit applied to extreme high-grade outlier assays before block estimation so a few unusually rich samples do not over-inflate the estimated metal across surrounding blocks. Whether and where a top-cut is set is deposit- and domain-specific, based on statistical review and geological judgement.",
    "defZh": "在块体品位估值前对极少数特高品位异常样品设定的上限值，以防个别极富样品过度拉高周边块体的估算金属量。是否截断及截断值的选取因矿床和地质分区而异，需结合统计分析与地质判断确定。"
  },
  {
    "id": "selective-mining-unit",
    "en": "Selective Mining Unit",
    "abbr": "SMU",
    "aliases": [
      "SMU block",
      "minimum mining unit",
      "selective mining block",
      "最小可采单元",
      "选择性采矿单元",
      "最小开采单元"
    ],
    "zh": "选择性开采单元",
    "category": "production",
    "defEn": "The smallest practical volume of rock that a mining operation can reliably separate into ore or waste given its mining method, equipment size, and grade-control practice. SMU dimensions are site-specific and directly affect the degree of internal dilution and ore loss modelled in reserve estimates.",
    "defZh": "在既定采矿方法、设备尺寸和品位控制条件下，矿山能够实际区分并分别按矿石或废石采出的最小岩体单元。其尺寸因矿山条件而异，直接影响储量估算中考虑的贫化与矿石损失程度。"
  },
  {
    "id": "grade-tonnage-curve",
    "en": "Grade-Tonnage Curve",
    "abbr": "",
    "aliases": [
      "tonnage-grade curve",
      "grade-tonnage table",
      "cut-off grade curve",
      "品位吨位曲线",
      "储量品位曲线"
    ],
    "zh": "品位—吨位曲线",
    "category": "geology",
    "defEn": "A plot showing how the total mineralised tonnage above cut-off and its average grade change across a range of cut-off grades. Raising the cut-off grade reduces tonnes while raising average grade, helping engineers and planners evaluate how sensitive a deposit is to economic changes.",
    "defZh": "反映高于截止品位的矿石总吨位及其平均品位随截止品位变化关系的曲线图。提高截止品位会减少矿石吨位并提高平均品位，常用于评估矿床对经济条件变化的敏感性。"
  },
  {
    "id": "capex",
    "en": "Capital Expenditure",
    "abbr": "CAPEX",
    "aliases": [
      "capital cost",
      "sustaining capital",
      "growth capital",
      "资本支出",
      "基建投资",
      "资本开支"
    ],
    "zh": "资本性支出",
    "category": "production",
    "defEn": "Major upfront or ongoing investments in long-lived mining assets — such as plant construction, shaft or decline development, tailings dam lifts, and major equipment purchases — often separated into initial, growth, and sustaining capital. Exact accounting classification follows company policy and accounting standards.",
    "defZh": "用于矿山长期资产的重大前期或持续投入，如选矿厂建设、井筒或斜坡道开拓、尾矿坝加高及大型设备购置，常细分为初期、扩产与维持性资本支出。具体归类遵循企业财务政策与会计准则。"
  },
  {
    "id": "opex",
    "en": "Operating Expenditure",
    "abbr": "OPEX",
    "aliases": [
      "operating cost",
      "unit operating cost",
      "营运支出",
      "经营成本",
      "生产成本"
    ],
    "zh": "运营成本",
    "category": "production",
    "defEn": "The ongoing day-to-day costs required to run a mine and processing plant, including labour, consumables, power, fuel, explosives, maintenance, and site administration. Operating costs are commonly tracked per tonne mined, per tonne milled, or per unit of metal produced, and vary widely between operations.",
    "defZh": "维持矿山与选矿厂日常运行所需的持续性费用，包括人工、材料药剂、电力、燃油、炸药、维修及矿区管理等。运营成本常按单位采矿吨、入选吨或单位金属产量统计，各矿山差异较大。"
  },
  {
    "id": "aisc",
    "en": "All-In Sustaining Cost",
    "abbr": "AISC",
    "aliases": [
      "AISC per ounce",
      "sustaining cost",
      "全部维持成本",
      "全口径维持成本"
    ],
    "zh": "全维持成本",
    "category": "production",
    "defEn": "A widely used industry cost metric, especially in gold mining, that extends direct operating cash costs to also include royalties, sustaining capital, ongoing exploration, rehabilitation accretion, and corporate general and administrative expenses needed to sustain current production. Exact inclusions follow reporting guidance and company disclosure notes.",
    "defZh": "在矿业尤其是黄金行业广泛使用的综合成本指标，在直接生产现金成本之外，进一步计入维持当前产能所需的特许权使用费、维持性资本支出、持续勘探、复垦摊销及总部管理费用等。具体口径遵循行业披露指引与公司财务附注。"
  },
  {
    "id": "npv",
    "en": "Net Present Value",
    "abbr": "NPV",
    "aliases": [
      "discounted cash flow",
      "DCF",
      "project NPV",
      "折现现金流",
      "净现值法"
    ],
    "zh": "净现值",
    "category": "production",
    "defEn": "The sum of a mining project's expected net cash flows (inflows minus outflows, including upfront capital) discounted back to today's value using a chosen discount rate to account for the time value of money and project risk. Discount rates, commodity price assumptions, and tax assumptions are project-specific.",
    "defZh": "按选定折现率将矿山项目未来各期预计现金流入与流出折算到当前时点后的净值总和，用于体现资金时间价值与项目风险。折现率、金属价格假设和税费参数均因项目而异。"
  },
  {
    "id": "irr",
    "en": "Internal Rate of Return",
    "abbr": "IRR",
    "aliases": [
      "project IRR",
      "rate of return",
      "内部回报率"
    ],
    "zh": "内部收益率",
    "category": "production",
    "defEn": "The discount rate at which a project's projected net present value equals zero, representing the implied annualised rate of return on invested capital. Decision-makers compare IRR alongside NPV against company-specific hurdle rates and risk profiles.",
    "defZh": "使矿山项目预计净现值等于零时的折现率，反映项目投入资本所隐含的年化回报水平。决策时通常将内部收益率与净现值结合，并对照各企业自身的基准收益率与风险偏好进行评估。"
  },
  {
    "id": "nsr",
    "en": "Net Smelter Return",
    "abbr": "NSR",
    "aliases": [
      "NSR value",
      "NSR cut-off",
      "payable metal value",
      "净冶炼收益",
      "净冶炼收入",
      "矿石净冶炼价值"
    ],
    "zh": "净冶炼回报",
    "category": "processing",
    "defEn": "The net revenue a mine receives from selling concentrate or metal product after deducting smelting, refining, freight, penalty, and marketing charges from the gross value of payable metals. In polymetallic mines, NSR per tonne is often used as a common value basis for setting cut-off criteria, depending on site metallurgy and commercial contracts.",
    "defZh": "矿山销售精矿或金属产品时，从计价金属总价值中扣除冶炼费、精炼费、运费、杂质扣款及销售费用后实际获得的净收入。多金属矿山常以每吨矿石的净冶炼回报作为统一价值口径来确定截止标准，具体取决于选冶回收率与商业合同条款。"
  },
  {
    "id": "feasibility-study",
    "en": "Feasibility Study",
    "abbr": "",
    "aliases": [
      "definitive feasibility study",
      "DFS",
      "bankable feasibility study",
      "BFS",
      "pre-feasibility study",
      "PFS",
      "scoping study",
      "可研",
      "预可研",
      "最终可行性研究"
    ],
    "zh": "可行性研究",
    "category": "production",
    "defEn": "A comprehensive technical, environmental, and economic evaluation assessing whether a mineral deposit can be mined and processed viably, typically progressing from a scoping study through pre-feasibility (PFS) to a definitive or bankable feasibility study (DFS/BFS). Required engineering detail and reporting standards vary by project stage and jurisdiction.",
    "defZh": "综合评估矿床在技术、环保与经济上是否具备可采可建价值的系统研究，通常按概念研究、预可行性研究（PFS）到最终或银行级可行性研究（DFS/BFS）逐步深化。各阶段所需的工程深度与报告要求因项目和监管地区而异。"
  },
  {
    "id": "mining-royalty",
    "en": "Mining Royalty",
    "abbr": "",
    "aliases": [
      "royalty",
      "mineral royalty",
      "state royalty",
      "NSR royalty",
      "权利金",
      "矿产权利金",
      "特许权使用费",
      "资源税费"
    ],
    "zh": "矿产特许权使用费",
    "category": "production",
    "defEn": "A payment made by a mining operator to a government or private rights holder for the right to extract and sell minerals, commonly calculated as a percentage of revenue, net smelter return, or profit, or as a fixed rate per unit of production. Royalty structures and rates depend on the jurisdiction, commodity, and commercial agreements.",
    "defZh": "矿山运营方因开采和销售矿产资源而向政府或私人权益方支付的费用，常按销售收入、净冶炼回报或利润的一定比例计取，或按单位产量定额计取。具体计费方式与费率取决于所在司法管辖区、矿种及商业协议。"
  },
  {
    "id": "hydraulic-excavator",
    "en": "Hydraulic Excavator",
    "abbr": "",
    "aliases": [
      "excavator",
      "digger",
      "face shovel",
      "backhoe excavator",
      "mining shovel",
      "挖掘机",
      "挖机",
      "反铲挖掘机",
      "正铲挖掘机"
    ],
    "zh": "液压挖掘机",
    "category": "openpit",
    "defEn": "A heavy tracked loading machine driven by a hydraulic system — configured as either a backhoe or a front face shovel — used to dig blasted ore or waste and load haul trucks in open-pit mines. Machine class and bucket sizing are matched to bench geometry, material density, and truck fleet capacity on site.",
    "defZh": "依靠液压系统驱动的重型履带式采装设备，可配置为反铲或正铲型式，在露天矿中用于挖掘爆破后的矿石或废石并装入矿用卡车。设备吨级与铲斗规格需结合现场台阶几何、物料密度与卡车车队匹配选择。"
  },
  {
    "id": "wheel-loader",
    "en": "Wheel Loader",
    "abbr": "",
    "aliases": [
      "front-end loader",
      "FEL",
      "surface loader",
      "ROM loader",
      "装载机",
      "铲车",
      "前装机"
    ],
    "zh": "轮式装载机",
    "category": "openpit",
    "defEn": "A rubber-tyred mobile loading machine with a front-mounted bucket, prized for mobility between work areas such as run-of-mine (ROM) pads, stockpiles, crusher hoppers, and open-pit benches. Compared with tracked excavators, wheel loaders relocate quickly across site while relying on well-prepared floors and good blast fragmentation.",
    "defZh": "前部装配铲斗的胶轮式移动装载机械，机动性强，广泛用于原矿堆场、矿堆倒运、破碎站给矿及露天工作面装车。与履带式挖掘机相比，轮式装载机转场迅速，但更依赖平整底板和良好的爆破块度。"
  },
  {
    "id": "bulldozer",
    "en": "Bulldozer",
    "abbr": "",
    "aliases": [
      "dozer",
      "tracked dozer",
      "wheel dozer",
      "crawler dozer",
      "履带推土机",
      "轮式推土机"
    ],
    "zh": "推土机",
    "category": "openpit",
    "defEn": "A heavy tractor equipped with a large front blade (and often a rear ripper) used for pushing waste dumps, preparing drill benches, cleaning loading floors, ripping softer rock, and shaping landforms for rehabilitation. Both tracked and wheeled dozers are used depending on traction and mobility needs on site.",
    "defZh": "配备大型前置推土铲（并常配后置松土器）的重型机械，用于排土场推排、钻孔平台整平、装车工作面清理、较软岩层松土以及复垦地形整形。现场可根据牵引力与机动性需求选用履带式或轮式推土机。"
  },
  {
    "id": "motor-grader",
    "en": "Motor Grader",
    "abbr": "",
    "aliases": [
      "grader",
      "road grader",
      "haul road grader",
      "矿用平地机",
      "道路平地机"
    ],
    "zh": "平地机",
    "category": "openpit",
    "defEn": "A wheeled earthmoving machine fitted with an adjustable central blade used to maintain smooth, properly crowned, and well-drained mine haul roads and ramps. Regular grading helps protect haul-truck tyres, improve cycle efficiency, and support safer vehicle travel.",
    "defZh": "配备可调中置刮刀的轮式工程机械，用于维护矿山运输道路和坡道的平整度、路拱及排水条件。定期平路有助于减少矿卡轮胎损耗、提升运输循环效率并保障行车安全。"
  },
  {
    "id": "longhole-drill-rig",
    "en": "Longhole Drill Rig",
    "abbr": "",
    "aliases": [
      "production drill",
      "production drill rig",
      "longhole rig",
      "uphole drill",
      "中深孔凿岩台车",
      "深孔钻车",
      "采场钻机"
    ],
    "zh": "深孔凿岩台车",
    "category": "underground",
    "defEn": "A specialised underground drill rig designed to drill long, accurately aligned rings or fans of production blastholes upward or downward into stopes from sublevel drives. Hole diameter, length, and drilling method depend on stope design and site rock conditions.",
    "defZh": "专门用于在地下分段巷道内向采场向上或向下钻凿扇形或排状生产深孔的井下凿岩设备。钻孔孔径、长度和凿岩方式取决于采场设计与现场围岩条件。"
  },
  {
    "id": "bolting-rig",
    "en": "Bolting Rig",
    "abbr": "",
    "aliases": [
      "rockbolter",
      "bolter",
      "mechanised bolter",
      "mechanized bolter",
      "roof bolter",
      "cable bolter",
      "锚杆钻车",
      "机械化锚杆台车",
      "锚索台车"
    ],
    "zh": "锚杆台车",
    "category": "rockmass",
    "defEn": "A mechanised underground rig that drills boreholes and installs rock bolts, mesh, or cable bolts from a protected operator station. Mechanised bolting keeps personnel away from freshly exposed, unsupported ground and improves support installation consistency.",
    "defZh": "可在受保护操作位置完成钻孔并安装锚杆、金属网或锚索的机械化井下支护设备。采用锚杆台车可减少人员暴露于新开挖未支护岩面下的风险，并提高支护施工质量的一致性。"
  },
  {
    "id": "raise-boring-machine",
    "en": "Raise Boring Machine",
    "abbr": "RBM",
    "aliases": [
      "raise borer",
      "raisebore",
      "raise boring",
      "天井钻机",
      "反井钻进"
    ],
    "zh": "反井钻机",
    "category": "underground",
    "defEn": "A mechanical rock-boring machine that drills a small pilot hole between two mine horizons and then pulls a larger rotating reamer head back upward to excavate a smooth, circular vertical or inclined raise without blasting. Raise diameter and rock-mass suitability are site-specific.",
    "defZh": "先在两个水平之间钻出小直径导孔，再将大直径旋转扩孔钻头自下而上拉扩，从而无需爆破即可形成光滑圆形竖直或倾斜天井的机械掘进设备。具体扩孔直径与适用岩体条件因矿而异。"
  },
  {
    "id": "light-vehicle",
    "en": "Light Vehicle",
    "abbr": "LV",
    "aliases": [
      "mine LV",
      "site vehicle",
      "pit vehicle",
      "LV interaction",
      "轻型作业车",
      "矿区轻型车",
      "矿区皮卡"
    ],
    "zh": "矿用轻型车",
    "category": "production",
    "defEn": "A standard utility vehicle, four-wheel drive, or small personnel carrier fitted with site-required safety gear — such as radios, flashing beacons, roll protection, and high-visibility flags — for transporting personnel and tools around surface or underground mine areas. Traffic segregation and interaction rules between light vehicles and heavy mobile equipment are strictly site-specific.",
    "defZh": "配备对讲机、警示灯、防滚架和高可视警示旗等矿山安全设施的四驱皮卡或小型通勤工具车，用于露天或井下矿区运送人员与工具。轻型车与重型矿山设备之间的分流与交互规则须严格按各矿山现场交通制度执行。"
  },
  {
    "id": "fleet-management-system",
    "en": "Fleet Management System",
    "abbr": "FMS",
    "aliases": [
      "mine dispatch",
      "dispatch system",
      "haulage dispatch",
      "矿山调度系统",
      "卡车调度系统",
      "智能调度系统"
    ],
    "zh": "车队管理系统",
    "category": "production",
    "defEn": "A computerised tracking and dispatch platform that monitors mobile equipment locations, payloads, cycle times, and delays in real time to coordinate loading, haulage, and dumping across a mine. Specific software features and dispatch rules are configured to match each operation's fleet and layout.",
    "defZh": "实时监测矿山移动设备位置、载重、循环时间及停机延误的计算机追踪与调度平台，用于统筹采场装运、排土与配矿作业。具体功能模块与调度策略依据各矿山的车队配置和现场布置设定。"
  },
  {
    "id": "autonomous-haulage-system",
    "en": "Autonomous Haulage System",
    "abbr": "AHS",
    "aliases": [
      "autonomous haulage",
      "autonomous haul truck",
      "driverless truck",
      "无人矿卡",
      "矿卡无人驾驶",
      "自动驾驶运输系统"
    ],
    "zh": "无人驾驶运输系统",
    "category": "openpit",
    "defEn": "An integrated system of driverless haul trucks, onboard perception sensors, positioning networks, and central supervisory control that moves ore and waste along defined open-pit haul routes without an in-cab operator. Operating zones, manned-vehicle interaction protocols, and safety procedures are strictly site-specific.",
    "defZh": "由无人驾驶矿用卡车、车载感知传感器、高精度定位网络及中央监控系统组成的露天运输体系，无需驾驶室内司机即可沿规划路线运送矿石与废石。自动驾驶作业区划分、有人车辆交互规程与安全管理要求均由各矿山专门制定。"
  },
  {
    "id": "tele-remote-operation",
    "en": "Tele-Remote Operation",
    "abbr": "",
    "aliases": [
      "teleremote",
      "tele-remote bogging",
      "line-of-sight remote",
      "remote-controlled LHD",
      "井下遥控出矿",
      "远程遥控铲运",
      "遥控操作"
    ],
    "zh": "远程遥控作业",
    "category": "underground",
    "defEn": "Controlling underground mobile equipment — most commonly load-haul-dump (LHD) loaders bogging from open stopes — remotely from a protected underground station or surface control room using cameras, sensors, and communication links. It keeps operators out of unsupported voids, with exclusion zones and interlocks governed by site procedures.",
    "defZh": "借助视频监控、传感器与通信链路，在井下安全操作站或地表控制室远程操控井下移动设备（最常见为在空场采场内遥控铲运出矿）的作业方式。它可避免操作工进入未支护空区，相关警戒区与联锁保护按现场规程执行。"
  },
  {
    "id": "collision-avoidance-system",
    "en": "Collision Avoidance System",
    "abbr": "CAS",
    "aliases": [
      "proximity detection",
      "proximity detection system",
      "PDS",
      "collision warning",
      "接近预警系统",
      "防撞预警系统",
      "人员设备接近预警"
    ],
    "zh": "防碰撞系统",
    "category": "production",
    "defEn": "Onboard sensing and communication technology — using radar, GPS/GNSS, radio, or cameras — that detects nearby vehicles, people, or fixed hazards and alerts operators (and in some configurations initiates slowdown or intervention). It supports situational awareness and does not replace safe driving or site traffic controls.",
    "defZh": "利用雷达、卫星定位、无线通信或摄像头等技术探测周边车辆、人员或固定障碍物，并向操作员发出预警（部分配置可联动减速或干预）的车载安全系统。它用于辅助态势感知，不能替代安全驾驶与矿山交通管控措施。"
  },
  {
    "id": "scada",
    "en": "Supervisory Control and Data Acquisition",
    "abbr": "SCADA",
    "aliases": [
      "SCADA system",
      "process control",
      "plant control system",
      "监控与数据采集系统",
      "过程控制系统"
    ],
    "zh": "数据采集与监控系统",
    "category": "processing",
    "defEn": "An industrial control and monitoring architecture that collects live readings from field instruments and equipment — such as flow meters, level sensors, pumps, mills, and fans — and lets control-room operators supervise and adjust equipment remotely. Alarm limits and automated interlocks are configured specifically for each plant or mine facility.",
    "defZh": "采集现场仪表与设备（如流量计、液位计、泵站、磨机和风机）实时运行数据，并支持中控室人员远程监控与调节的工业控制系统。各类报警阈值与自动联锁逻辑均针对具体选厂或矿山设施专门配置。"
  },
  {
    "id": "lidar",
    "en": "Light Detection and Ranging",
    "abbr": "LiDAR",
    "aliases": [
      "laser scanning",
      "3D laser scanning",
      "drone LiDAR",
      "point cloud",
      "三维激光扫描",
      "点云扫描",
      "无人机激光雷达"
    ],
    "zh": "激光雷达",
    "category": "openpit",
    "defEn": "A remote-sensing method that fires rapid laser pulses and measures return times to build detailed 3D point clouds of terrain, pit walls, stockpiles, or underground excavations. Deployed on tripods, vehicles, handheld units, or drones, LiDAR supports surveying, volume reconciliation, and structural rock mapping.",
    "defZh": "通过发射高频激光脉冲并测量反射回波时间，生成地表地形、露天边坡、矿堆或井下巷道高精度三维点云的遥感测量技术。激光雷达可搭载于三脚架、车辆、手持设备或无人机，广泛用于矿山测量、方量核对和岩体结构面填图。"
  },
  {
    "id": "ventilation-on-demand",
    "en": "Ventilation on Demand",
    "abbr": "VOD",
    "aliases": [
      "smart ventilation",
      "automated mine ventilation",
      "智能通风",
      "井下按需通风",
      "动态通风控制"
    ],
    "zh": "按需通风",
    "category": "underground",
    "defEn": "An automated underground ventilation strategy that uses real-time equipment tracking, air-quality sensors, variable-speed fans, and automated regulators to direct airflow to active areas as needed rather than running every fan at constant full output. Control rules and minimum airflow requirements are set by local regulations and each mine's ventilation plan.",
    "defZh": "结合井下设备实时定位、空气质量传感器、变频风机与自动风量调节设施，按各作业面实际需求动态分配风流的自动化通风方式，而非所有风机长期恒定满负荷运行。具体控制逻辑与最低风量标准须遵守当地法规和矿井通风设计。"
  },
  {
    "id": "integrated-operations-centre",
    "en": "Integrated Operations Centre",
    "abbr": "IOC",
    "aliases": [
      "integrated operations center",
      "remote operations centre",
      "remote operations center",
      "ROC",
      "mine control",
      "远程运营中心",
      "一体化运营中心",
      "矿山集控中心"
    ],
    "zh": "综合运营中心",
    "category": "production",
    "defEn": "A centralised control and coordination hub — located either on site or remotely in a city — that brings together live data from mining, processing, maintenance, and logistics teams to monitor and coordinate operations across one or more mines. Exact scope and decision authority vary by company and operation.",
    "defZh": "设在矿区现场或远程城市的集中监控与协调中心，汇聚采矿、选矿、维修和物流等各环节的实时数据，对单座或多座矿山的运行进行协同调度。具体职责范围与控制权限因企业和矿山运营模式而异。"
  },

  // =========================================================================
  // Batch 7 Expansion — Underground Ground Support & Reinforcement,
  // Underground Mine Ventilation & Thermal Environment,
  // and Underground Mine Backfill (40 terms)
  // =========================================================================
  {
    "id": "surface-support",
    "en": "Surface Support",
    "abbr": "",
    "aliases": [
      "areal support",
      "surface retention",
      "面支护",
      "表层支护",
      "岩面支护"
    ],
    "zh": "表面支护",
    "category": "rockmass",
    "defEn": "Support elements applied to the exposed rock face — such as wire mesh, shotcrete, steel straps, or thin spray-on liners — to retain loose fragments and limit unravelling between rock bolts. Surface support works alongside internal ground reinforcement to form an integrated ground support system.",
    "defZh": "施作于开挖暴露岩面上的支护构件（如金属网、喷射混凝土、钢带或薄喷支护材料），用于兜住松散岩块并抑制锚杆之间的围岩剥落。它与锚杆、锚索等内部围岩加固构件协同组成完整的围岩支护体系。"
  },
  {
    "id": "active-support",
    "en": "Active Support",
    "abbr": "",
    "aliases": [
      "active ground support",
      "pre-tensioned support",
      "pretensioned support",
      "主动支护体系",
      "预应力支护"
    ],
    "zh": "主动支护",
    "category": "rockmass",
    "defEn": "A ground support element that applies an immediate confining load to the excavation boundary upon installation, such as a pre-tensioned rock bolt or pressurised hydraulic prop. Active support helps clamp rock blocks together before significant ground movement occurs.",
    "defZh": "安装后即对开挖边界施加初始支护反力或预紧力的支护形式，如预应力锚杆或液压支柱。主动支护可在围岩发生明显变形前夹紧岩块，提高节理岩体的自稳能力。"
  },
  {
    "id": "passive-support",
    "en": "Passive Support",
    "abbr": "",
    "aliases": [
      "passive ground support",
      "被动支护体系"
    ],
    "zh": "被动支护",
    "category": "rockmass",
    "defEn": "A ground support element that exerts little or no load at the time of installation and instead mobilises resistance as the surrounding rock mass deforms against it. Common underground examples include untensioned fully grouted dowels, friction bolts, and steel sets.",
    "defZh": "安装时几乎不对岩体施加初始荷载、而是在围岩向开挖空间变形挤压时才逐步发挥承载作用的支护形式。地下矿山常见的无预紧全长注浆锚杆、摩擦锚杆和型钢支架均属于被动支护。"
  },
  {
    "id": "stand-up-time",
    "en": "Stand-Up Time",
    "abbr": "",
    "aliases": [
      "standup time",
      "unsupported stand-up time",
      "围岩自稳时间",
      "无支护自稳时间"
    ],
    "zh": "自稳时间",
    "category": "rockmass",
    "defEn": "The duration an unsupported underground excavation of a given span can remain open without collapsing before ground support is installed. Stand-up time depends strongly on rock mass quality, excavation span, stress regime, and groundwater conditions.",
    "defZh": "地下开挖空间在不施加支护的情况下能够保持不发生冒落或失稳的时间。自稳时间主要受岩体质量、开挖跨度、地应力状态及地下水条件控制。"
  },
  {
    "id": "ground-reaction-curve",
    "en": "Ground Reaction Curve",
    "abbr": "GRC",
    "aliases": [
      "ground response curve",
      "characteristic curve",
      "convergence-confinement curve",
      "围岩响应曲线",
      "收敛约束曲线",
      "围岩特性曲线"
    ],
    "zh": "围岩特征曲线",
    "category": "rockmass",
    "defEn": "A conceptual and analytical curve plotting inward radial displacement of an excavation wall against the internal support pressure required to maintain equilibrium. Paired with a support characteristic curve, it illustrates how support stiffness and installation timing interact with rock mass deformation.",
    "defZh": "表征地下开挖壁面径向收敛变形与维持平衡所需内部支护反力之间关系的力学曲线。它常与支护特征曲线配合使用，用于说明支护刚度及施作时机与围岩变形的相互作用。"
  },
  {
    "id": "rock-mass-bulking",
    "en": "Rock Mass Bulking",
    "abbr": "",
    "aliases": [
      "bulking",
      "bulking factor",
      "rock bulking",
      "fracture bulking",
      "岩体碎胀",
      "碎胀变形",
      "碎胀系数"
    ],
    "zh": "围岩碎胀",
    "category": "rockmass",
    "defEn": "The volume expansion that occurs as stressed rock around an underground opening fractures, dilates, and pushes inward into the excavation. Managing rock mass bulking is a central consideration when selecting surface support and yielding reinforcement in high-stress or seismically active ground.",
    "defZh": "高应力或动载作用下开挖周边岩体破裂、剪胀并向开挖空间内部鼓出所引起的体积膨胀现象。控制围岩碎胀是高地压及采矿诱发地震活跃矿区选择表面支护与让压加固体系的核心考量。"
  },
  {
    "id": "steel-strap",
    "en": "Steel Strap",
    "abbr": "",
    "aliases": [
      "W-strap",
      "mine strap",
      "roof strap",
      "osro strap",
      "mesh strap",
      "W型钢带",
      "锚杆钢带",
      "护帮钢带"
    ],
    "zh": "钢带",
    "category": "rockmass",
    "defEn": "A flat or profiled steel strip pinned tightly against an excavated rock surface between rock bolts to distribute support loads across fractured zones and hold wire mesh firmly against the rock. Steel straps are widely used in jointed backs, walls, and wide intersections.",
    "defZh": "通过锚杆紧贴岩面敷设在相邻锚杆之间的扁平或异形钢条，用于在破碎岩段传递支护荷载并将金属网压紧于围岩表面。钢带广泛应用于节理发育的顶板、两帮及大跨度交叉口。"
  },
  {
    "id": "thin-spray-on-liner",
    "en": "Thin Spray-on Liner",
    "abbr": "TSL",
    "aliases": [
      "spray-on liner",
      "polymer liner",
      "TSL membrane",
      "薄层喷涂衬砌",
      "薄喷衬砌",
      "高分子薄喷衬砌",
      "薄喷膜"
    ],
    "zh": "薄喷支护材料",
    "category": "rockmass",
    "defEn": "A thin, fast-curing polymeric or cementitious coating sprayed onto excavated rock surfaces to seal fractures, limit air slaking and weathering, and help interlock loose surface blocks between bolts. Performance depends heavily on surface preparation, rock moisture, and product formulation.",
    "defZh": "喷涂于开挖岩面的薄层快凝高分子或水泥基涂层，用于封闭裂隙、减轻围岩风化崩解并粘结锚杆之间的松散表层岩块。其支护效果很大程度上取决于岩面清理、潮湿程度及材料配方。"
  },
  {
    "id": "spiling",
    "en": "Spiling",
    "abbr": "",
    "aliases": [
      "forepoling",
      "spile",
      "spile bar",
      "pre-support",
      "超前管棚",
      "超前小导管",
      "超前支护",
      "超前锚杆"
    ],
    "zh": "超前插杆支护",
    "category": "rockmass",
    "defEn": "A pre-support method in which steel bars, pipes, or self-drilling anchors are installed at a shallow angle ahead of an advancing tunnel face around the arch before excavation. Spiling creates a protective canopy that helps prevent ravelling or collapse in very poor or faulted ground.",
    "defZh": "在掘进工作面前方沿拱部轮廓以较小角度预先打入或注浆安设钢棒、钢管或自钻式锚杆的超前支护工艺。超前插杆支护在开挖前形成保护棚盖，有助于防止极破碎或断层带围岩发生坍塌冒落。"
  },
  {
    "id": "bulbed-cable-bolt",
    "en": "Bulbed Cable Bolt",
    "abbr": "",
    "aliases": [
      "birdcage cable bolt",
      "modified geometry cable bolt",
      "bulbed cable",
      "garford bulb cable",
      "鸟笼式锚索",
      "鸟笼锚索",
      "变径锚索",
      "鼓包锚索"
    ],
    "zh": "球节锚索",
    "category": "rockmass",
    "defEn": "A steel-strand cable bolt whose wires are mechanically opened at intervals to form enlarged bulbs that interlock positively with cement grout inside the borehole. Compared with plain-strand cable bolts, bulbed cable bolts provide higher bond stiffness and load transfer in jointed rock masses.",
    "defZh": "沿长度方向每隔一定间距将钢绞线机械撑开形成鼓包或球节的变形锚索，可与孔内水泥浆形成更强的机械咬合。与光面钢绞线锚索相比，球节锚索在节理岩体中具有更高的黏结刚度与荷载传递能力。"
  },
  {
    "id": "resin-capsule",
    "en": "Resin Capsule",
    "abbr": "",
    "aliases": [
      "resin cartridge",
      "polyester resin cartridge",
      "epoxy capsule",
      "树脂锚固剂",
      "锚固剂",
      "快凝树脂药卷"
    ],
    "zh": "树脂药卷",
    "category": "rockmass",
    "defEn": "A sealed cylindrical cartridge containing resin mastic and a segregated catalyst inserted into a drilled borehole ahead of a rock bolt. Spinning the bolt shreds the film and mixes the components so the resin cures rapidly to bond the bolt to the surrounding rock.",
    "defZh": "内置树脂胶泥与隔离固化剂的密封柱状药卷，安装锚杆前先送入钻孔内。旋转插入锚杆时打破包装膜并充分搅拌两组分，使树脂快速固化并将锚杆与围岩牢固黏结。"
  },
  {
    "id": "grouting",
    "en": "Grouting",
    "abbr": "",
    "aliases": [
      "rock grouting",
      "pre-grouting",
      "cement grouting",
      "permeation grouting",
      "围岩注浆",
      "预注浆",
      "固结注浆",
      "堵水注浆"
    ],
    "zh": "注浆",
    "category": "rockmass",
    "defEn": "The pressurised injection of fluid cementitious or chemical mixtures into rock fractures or boreholes to seal groundwater inflows, consolidate weak ground, or encapsulate rock bolts and cable bolts. Grout mix design, injection pressure, and hole patterns depend on local geology and hydrogeology.",
    "defZh": "在压力作用下将流动的水泥浆或化学浆液注入岩体裂隙或钻孔中的工程措施，可用于封堵地下水涌水、加固破碎围岩或包裹锚固锚杆与锚索。浆液配比、注浆压力及孔网布置取决于现场地质与水文地质条件。"
  },
  {
    "id": "shotcrete-rebound",
    "en": "Shotcrete Rebound",
    "abbr": "",
    "aliases": [
      "rebound",
      "rebound loss",
      "喷浆回弹",
      "回弹率",
      "喷砼回弹"
    ],
    "zh": "喷射混凝土回弹",
    "category": "rockmass",
    "defEn": "The fraction of pneumatically sprayed shotcrete — predominantly coarser aggregate particles — that bounces off the rock face rather than adhering during application. High rebound increases material waste and alters the in-place concrete mix, making nozzle distance, angle, and mix quality key operational controls.",
    "defZh": "喷射混凝土施工过程中未能附着在岩面而弹落的部分物料，其中以粗骨料为主。回弹过高不仅造成材料浪费，还会改变实喷混凝土的配合比，因此喷嘴距离、角度与拌合料质量都是关键控制环节。"
  },
  {
    "id": "ground-support-rehabilitation",
    "en": "Ground Support Rehabilitation",
    "abbr": "",
    "aliases": [
      "ground rehab",
      "heading rehabilitation",
      "re-bolting",
      "rehabilitation of ground support",
      "巷道返修",
      "巷道翻修",
      "支护翻修",
      "补强支护"
    ],
    "zh": "支护修复",
    "category": "rockmass",
    "defEn": "The process of installing replacement or additional ground support in an existing underground excavation whose original support has corroded, been damaged by blasting or squeezing, or no longer suits current ground conditions. Rehabilitation work follows strict scaling and entry procedures to keep crews protected.",
    "defZh": "对既有井下巷道中因锈蚀、爆破或挤压变形受损，或不再适应当前围岩条件的原有支护进行更换或补强的作业。支护修复通常配合严格的撬毛与准入规程，以保障作业人员安全。"
  },
  {
    "id": "booster-fan",
    "en": "Booster Fan",
    "abbr": "",
    "aliases": [
      "underground booster fan",
      "secondary main fan",
      "辅助扇风机",
      "辅扇",
      "井下增压风机"
    ],
    "zh": "辅助通风机",
    "category": "underground",
    "defEn": "An underground fan installed in series within a branch of the main ventilation network to boost air pressure and maintain airflow to distant or high-resistance mine sections. Its location and capacity are engineered carefully to avoid unintended recirculation into intake airways.",
    "defZh": "串联安装在矿井主通风网络某一分支中的井下风机，用于提高该风路风压并保障远距离或高阻力采区的风量供应。辅助通风机的安设位置与风压参数须严格设计，以防引发风流循环。"
  },
  {
    "id": "ventilation-regulator",
    "en": "Ventilation Regulator",
    "abbr": "",
    "aliases": [
      "air regulator",
      "drop-board regulator",
      "louvered regulator",
      "louvred regulator",
      "风窗",
      "风量调节窗",
      "风量调节器"
    ],
    "zh": "调节风窗",
    "category": "underground",
    "defEn": "An adjustable opening or louvred assembly built into a ventilation wall to add controlled airflow resistance to a low-resistance branch. By throttling excess air in that branch, the regulator redirects airflow towards higher-resistance working areas.",
    "defZh": "安设在通风墙体上、开度可调的窗口或百叶装置，用于向阻力较小的风路人为增加局部风阻。通过限制该分支的过量风流，调节风窗可将更多风量分配至阻力较大的作业区域。"
  },
  {
    "id": "ventilation-stopping",
    "en": "Ventilation Stopping",
    "abbr": "",
    "aliases": [
      "stopping",
      "ventilation wall",
      "air stopping",
      "ventilation bulkhead",
      "密闭墙",
      "风墙",
      "通风隔墙"
    ],
    "zh": "通风密闭墙",
    "category": "underground",
    "defEn": "A permanent or temporary airtight barrier constructed across a disused heading or connecting crosscut to seal off airflow paths. Stoppings prevent air leakage and short-circuiting between fresh intake airways and return airways.",
    "defZh": "砌筑或架设在废弃巷道或联络穿脉中的永久或临时密闭构筑物，用于隔断风路。通风密闭墙可有效减少漏风，防止进风流与回风流之间发生短路。"
  },
  {
    "id": "brattice",
    "en": "Brattice",
    "abbr": "",
    "aliases": [
      "brattice cloth",
      "brattice curtain",
      "ventilation curtain",
      "风帘",
      "风幛",
      "导风布"
    ],
    "zh": "导风帘",
    "category": "underground",
    "defEn": "A heavy, fire-resistant fabric curtain hung across or along an underground airway to temporarily deflect, partition, or guide airflow towards a working area. Brattice curtains are commonly used for short-term ventilation control where rigid walls are impractical or vehicles must occasionally pass.",
    "defZh": "悬挂在井下巷道中、采用厚重阻燃织物制成的柔性风障，用于临时导流、分隔或引导风流进入作业区。导风帘常用于不宜砌筑刚性风墙或需兼顾车辆通行的短期通风控制场所。"
  },
  {
    "id": "overcast",
    "en": "Overcast",
    "abbr": "",
    "aliases": [
      "air crossing",
      "undercast",
      "ventilation overcast",
      "cross-over",
      "立体风桥",
      "交叉风桥"
    ],
    "zh": "风桥",
    "category": "underground",
    "defEn": "An enclosed air-crossing structure that carries one underground airstream over another so intake and return airways can cross at the same horizon without mixing. An undercast serves the same function by routing one airstream beneath the other.",
    "defZh": "用于使两条井下风流在同一水平立体交叉而不相混合的密闭通风构筑物，通常使一条风流从另一条上方跨过。若采用下方穿行的方式实现同样隔离功能，则称为下穿风桥。"
  },
  {
    "id": "forcing-ventilation",
    "en": "Forcing Ventilation",
    "abbr": "",
    "aliases": [
      "blowing ventilation",
      "positive-pressure ventilation",
      "push ventilation",
      "正压通风",
      "压入式局部通风"
    ],
    "zh": "压入式通风",
    "category": "underground",
    "defEn": "A ventilation mode in which a fan pushes fresh air under positive pressure through a mine airway or a ventilation duct to a working face, with stale air exiting via return airways or (in auxiliary heading systems) back along the open heading. It is widely used for auxiliary ventilation in development headings because flexible lay-flat ducting can be used.",
    "defZh": "由风机在正压状态下将新鲜空气经巷道或风筒压送至工作面、污风经回风巷排出（独头掘进局扇系统中沿敞开巷道返回）的通风方式。压入式通风因可使用柔性风筒，在独头掘进工作面的局部通风中应用最为广泛。"
  },
  {
    "id": "exhaust-ventilation",
    "en": "Exhaust Ventilation",
    "abbr": "",
    "aliases": [
      "exhausting ventilation",
      "negative-pressure ventilation",
      "pull ventilation",
      "负压通风",
      "吸出式通风"
    ],
    "zh": "抽出式通风",
    "category": "underground",
    "defEn": "A ventilation mode in which a fan draws contaminated air out of a mine or working area under negative pressure, inducing fresh intake air to flow inward through the airways. Primary exhaust fans are common in underground mines because surface intake portals and shafts can remain unobstructed by airlocks.",
    "defZh": "由风机在负压状态下将污风抽出矿井或作业区、从而促使新鲜风流沿进风通道自行流入的通风方式。主通风系统采用抽出式时，地表进风斜坡道与进风井口无需设置复杂风门，便于人员与车辆通行。"
  },
  {
    "id": "airway-resistance",
    "en": "Airway Resistance",
    "abbr": "",
    "aliases": [
      "Atkinson resistance",
      "ventilation resistance",
      "friction factor",
      "风阻",
      "井巷风阻",
      "通风阻力"
    ],
    "zh": "巷道风阻",
    "category": "underground",
    "defEn": "A measure of how strongly an underground airway opposes airflow, governed by airway length, cross-sectional area, perimeter, and wall roughness. Higher airway resistance produces a greater pressure drop and requires more fan pressure and power to move the same volume of air.",
    "defZh": "表征井下巷道对风流阻碍程度的参数，由巷道长度、断面积、周长及壁面粗糙度等因素共同决定。巷道风阻越大，输送相同风量产生的风压损失越大，所需风机风压与能耗也越高。"
  },
  {
    "id": "shock-loss",
    "en": "Shock Loss",
    "abbr": "",
    "aliases": [
      "shock pressure loss",
      "local pressure loss",
      "turbulence loss",
      "局部风阻损失",
      "局部阻力",
      "冲击损失"
    ],
    "zh": "局部阻力损失",
    "category": "underground",
    "defEn": "Additional ventilation pressure loss generated by airflow turbulence wherever air abruptly changes velocity or direction, such as at sharp bends, airway junctions, sudden expansions or contractions, and shaft entries. Streamlining major junctions and collars helps reduce shock losses and fan power consumption.",
    "defZh": "风流在经过急转弯、巷道交岔点、断面突变或井口等位置时，因流速或流向剧烈变化产生涡流而引起的额外风压损失。对主要风路交岔口和井口进行流线化修整，有助于降低局部阻力损失和风机能耗。"
  },
  {
    "id": "natural-ventilation-pressure",
    "en": "Natural Ventilation Pressure",
    "abbr": "NVP",
    "aliases": [
      "natural ventilation",
      "thermal draught",
      "natural draft",
      "自然通风压力",
      "自然通风"
    ],
    "zh": "自然风压",
    "category": "underground",
    "defEn": "A pressure differential created naturally across a mine ventilation circuit by air-density differences between intake and return air columns, driven by elevation changes, surface weather, and underground heat sources. Depending on season and diurnal temperature swings, natural ventilation pressure can either assist or oppose mechanical fans.",
    "defZh": "由于高差、地表气候及井下热源引起进风侧与回风侧空气密度不同，而在矿井通风回路中自然产生的风压差。随季节和昼夜气温变化，自然风压既可能辅助主通风机，也可能对其产生阻碍。"
  },
  {
    "id": "auto-compression",
    "en": "Auto-Compression",
    "abbr": "",
    "aliases": [
      "autocompression",
      "adiabatic compression",
      "air auto-compression",
      "自压缩升温",
      "绝热压缩升温"
    ],
    "zh": "空气自压缩",
    "category": "underground",
    "defEn": "The natural temperature rise of intake air as it descends a deep shaft or decline and is compressed by the increasing weight of the air column above it. Auto-compression is an unavoidable heat source in deep underground mines even before air absorbs heat from rock or machinery.",
    "defZh": "新鲜风流沿深竖井或斜坡道向下流动时，因受上方空气柱自重压缩而发生的自然升温现象。即使风流尚未吸收围岩和设备散热，空气自压缩也是深部地下矿山不可避免的主要热源之一。"
  },
  {
    "id": "virgin-rock-temperature",
    "en": "Virgin Rock Temperature",
    "abbr": "VRT",
    "aliases": [
      "geothermal gradient",
      "undisturbed rock temperature",
      "原岩温度",
      "地温",
      "原始岩石温度"
    ],
    "zh": "原始岩温",
    "category": "underground",
    "defEn": "The natural, undisturbed temperature of rock at depth prior to mining, which increases with depth according to the local geothermal gradient. Virgin rock temperature is a key input when modelling underground heat loads and designing ventilation or cooling systems.",
    "defZh": "采矿扰动前深部岩体所处的自然未受干扰温度，随埋深增加按当地地温梯度升高。原始岩温是预测井下热负荷以及设计通风与降温系统的基础参数。"
  },
  {
    "id": "mine-refrigeration",
    "en": "Mine Refrigeration",
    "abbr": "",
    "aliases": [
      "mine cooling",
      "bulk air cooler",
      "BAC",
      "chilled water plant",
      "矿井空调",
      "井下降温",
      "空气冷却系统",
      "制冷站"
    ],
    "zh": "矿井制冷降温",
    "category": "underground",
    "defEn": "Mechanical cooling systems — such as surface bulk air coolers or underground chilled-water heat exchangers — used to lower intake air temperature and moisture content in deep or hot mines. Refrigeration is typically added when increased airflow alone can no longer maintain safe thermal conditions.",
    "defZh": "在深部或高温矿井中，采用地表集中空气冷却器或井下冷水换热器等机械制冷设施降低进风温度与湿度的降温系统。当仅靠加大风量已难以维持安全的热环境条件时，通常需要引入矿井制冷降温。"
  },
  {
    "id": "ventilation-survey",
    "en": "Ventilation Survey",
    "abbr": "",
    "aliases": [
      "pressure-quantity survey",
      "PQ survey",
      "airflow survey",
      "通风阻力测定",
      "风量风压测定",
      "矿井通风调查"
    ],
    "zh": "通风测定",
    "category": "underground",
    "defEn": "A systematic underground field measurement campaign recording airflow quantities, velocities, barometric pressures, and wet- and dry-bulb temperatures across mine airways. Survey data are used to verify circuit performance, pinpoint leakage, and calibrate mine ventilation network models.",
    "defZh": "在井下各主要风路系统开展风量、风速、气压及干湿球温度等参数的现场实测工作。通风测定数据用于核验通风回路运行效果、查找漏风通道并校准矿井通风网络模型。"
  },
  {
    "id": "hydraulic-fill",
    "en": "Hydraulic Fill",
    "abbr": "HF",
    "aliases": [
      "cemented hydraulic fill",
      "CHF",
      "slurry fill",
      "classified tailings fill",
      "水力充填",
      "胶结水砂充填",
      "分级尾砂充填"
    ],
    "zh": "水砂充填",
    "category": "underground",
    "defEn": "Underground backfill prepared from classified (deslimed) mill tailings or sand mixed with water — and optionally a cementitious binder — and piped into mined-out stopes as a slurry. Unlike paste fill, hydraulic fill carries excess transport water that must drain safely through permeable fill barricades.",
    "defZh": "将分级脱泥后的选厂尾砂或河砂与水（可按需掺加胶凝材料）配制成料浆，经管道输送至采空区的地下充填方式。与膏体充填不同，水砂充填含有较多输送余水，须通过透水充填挡墙安全滤排。"
  },
  {
    "id": "cemented-rock-fill",
    "en": "Cemented Rock Fill",
    "abbr": "CRF",
    "aliases": [
      "cemented rockfill",
      "rockfill",
      "胶结块石充填",
      "废石胶结充填",
      "CRF充填"
    ],
    "zh": "胶结废石充填",
    "category": "underground",
    "defEn": "Engineered underground backfill made by blending development or quarried waste rock with cement slurry before placing it into open stopes by haul truck, loader, or fill pass. Once cured, it develops higher stiffness and free-standing strength than loose rock fill so adjacent stopes can be extracted safely.",
    "defZh": "将井下掘进废石或采石场碎石与水泥浆拌合后，通过卡车、铲运机或充填溜井填入采空区的工程充填方式。胶结废石充填养护硬化后比松散废石具有更高的刚度和自稳强度，有利于邻近采场安全回采。"
  },
  {
    "id": "cemented-aggregate-fill",
    "en": "Cemented Aggregate Fill",
    "abbr": "CAF",
    "aliases": [
      "cemented aggregate backfill",
      "aggregate fill",
      "胶结碎石充填",
      "骨料胶结充填",
      "CAF充填"
    ],
    "zh": "胶结骨料充填",
    "category": "underground",
    "defEn": "High-strength underground backfill produced by mixing graded crushed rock aggregate, sand, water, and cementitious binder to achieve predictable strength and low compressibility. It is commonly used in demanding applications such as underhand cut-and-fill mining or high-stress pillar recovery.",
    "defZh": "由级配碎石骨料、砂、水与胶凝材料配制而成的高强度地下充填料，具有强度均匀、压缩性低的特点。胶结骨料充填常用于下向进路充填采矿或高应力矿柱回采等对充填体强度要求较高的工况。"
  },
  {
    "id": "uncemented-rock-fill",
    "en": "Uncemented Rock Fill",
    "abbr": "URF",
    "aliases": [
      "dry rock fill",
      "loose rock fill",
      "waste rock fill",
      "干式废石充填",
      "干式充填",
      "松散废石充填"
    ],
    "zh": "非胶结废石充填",
    "category": "underground",
    "defEn": "Loose development or quarried waste rock placed into mined-out stopes without added binder to provide wall confinement, a working floor, and underground waste disposal. Because it lacks cohesion, uncemented rock fill cannot stand vertically if exposed by an adjacent excavation.",
    "defZh": "不掺加胶凝材料、直接将掘进废石或块石填入采空区的充填方式，可用于约束围岩、铺设作业底板并减少地表排废。由于缺乏黏聚力，非胶结废石充填体在邻近采场揭露时不能自行直立。"
  },
  {
    "id": "fill-barricade",
    "en": "Fill Barricade",
    "abbr": "",
    "aliases": [
      "paste barricade",
      "backfill bulkhead",
      "stope bulkhead",
      "bulkhead",
      "充填密闭墙",
      "滤水挡墙",
      "采场挡墙"
    ],
    "zh": "充填挡墙",
    "category": "underground",
    "defEn": "An engineered retaining structure — built from shotcrete, concrete blocks, rockfill, or permeable drainage structures — constructed across drawpoints and access drives into a stope to contain wet backfill during pouring and curing. Because barricade failure can cause hazardous fill inrushes, design, construction quality, and pressure monitoring are critical.",
    "defZh": "构筑在采场底部出矿口及联络巷道中的工程挡墙（常采用喷射混凝土、砌块、废石坝或滤水结构），用于在充填浇筑和养护期间拦挡湿充填料。挡墙失稳可能引发危险的充填料溃泄事故，因此其设计、施工质量与压力监测至关重要。"
  },
  {
    "id": "plug-pour",
    "en": "Plug Pour",
    "abbr": "",
    "aliases": [
      "paste plug",
      "stope plug",
      "initial pour",
      "底部堵口充填",
      "底塞充填",
      "封底段充填"
    ],
    "zh": "封底充填",
    "category": "underground",
    "defEn": "The initial, typically higher-binder lift of paste or cemented backfill placed at the bottom of a stope to cover the drawpoint brow and allowed to cure before continuous main pouring begins. Letting the plug gain early strength helps isolate the fill barricade from high hydrostatic pressures generated by the overlying fill column.",
    "defZh": "在采场底部先行浇筑的膏体或胶结充填层，其胶凝材料掺量通常更高，覆盖出矿口眉线并经初步养护后再进行上部主采场连续充填。封底充填获得早期强度后，可有效降低上部充填料柱对充填挡墙产生的静水压力。"
  },
  {
    "id": "backfill-binder",
    "en": "Backfill Binder",
    "abbr": "",
    "aliases": [
      "cementitious binder",
      "binder content",
      "slag cement",
      "pozzolan",
      "胶凝材料",
      "充填胶结剂",
      "灰砂比"
    ],
    "zh": "充填胶凝材料",
    "category": "underground",
    "defEn": "The cementing agent — such as ordinary Portland cement, ground granulated blast-furnace slag, or fly ash — blended with tailings, sand, or waste rock so the binder hydrates and the placed backfill develops cohesive strength. Binder selection and dosage balance required fill strength, tailings chemistry, curing rate, and cost.",
    "defZh": "掺入尾矿、砂或废石中使其通过水化反应产生黏聚强度的胶结物质，常见包括普通硅酸盐水泥、矿渣粉和粉煤灰等。胶凝材料品种与掺量需综合平衡充填体目标强度、尾矿化学性质、养护速度与成本。"
  },
  {
    "id": "backfill-curing",
    "en": "Backfill Curing",
    "abbr": "",
    "aliases": [
      "curing time",
      "fill curing",
      "hydration",
      "养护期",
      "充填养护时间",
      "充填体龄期"
    ],
    "zh": "充填体养护",
    "category": "underground",
    "defEn": "The process and period after cemented backfill is placed during which hydration reactions progress and the fill develops the strength required before adjacent stoping or undercut exposure. Curing rate and strength gain depend on binder chemistry, water content, temperature, and drainage conditions.",
    "defZh": "胶结充填料填入采空区后，胶凝材料持续发生水化反应、使充填体强度逐步增长至满足邻近回采或揭露要求的过程与时间。养护速率及强度增长取决于胶凝材料体系、含水率、环境温度及排水条件。"
  },
  {
    "id": "fill-arching",
    "en": "Fill Arching",
    "abbr": "",
    "aliases": [
      "arching effect",
      "backfill arching",
      "stope arching",
      "土拱效应",
      "采场拱效应",
      "充填体成拱"
    ],
    "zh": "充填体拱效应",
    "category": "underground",
    "defEn": "A load-transfer mechanism in which shear friction along stope walls supports part of the backfill's self-weight, reducing vertical stress near the stope base below full overburden pressure and lowering lateral loads on barricades. Arching effectiveness depends on stope aspect ratio, wall roughness, and fill shear strength.",
    "defZh": "充填体在沉降过程中借助与粗糙采场壁面之间的摩擦力，将部分自重传递至两侧围岩的力学机制，使采场底部的竖向应力低于全自重上覆压力，并降低充填挡墙的侧向压力。拱效应的显著程度取决于采场高宽比、壁面粗糙度及充填体抗剪特性。"
  },
  {
    "id": "slump-test",
    "en": "Slump Test",
    "abbr": "",
    "aliases": [
      "cone slump",
      "paste slump",
      "slump cone",
      "坍落度测试",
      "膏体坍落度",
      "稠度试验"
    ],
    "zh": "坍落度试验",
    "category": "underground",
    "defEn": "A simple consistency test in which a standard conical mould is filled with fresh paste fill or concrete and lifted vertically to measure how far the sample subsides under gravity. In paste backfill plants, slump is routinely checked to balance pipeline transportability against water content and cured strength.",
    "defZh": "将新拌膏体充填料或混凝土装入标准截锥形坍落度筒并垂直提起后，量测料体在自重下塌落高度的稠度检测方法。在膏体充填站中，常通过坍落度试验在管道可泵性与含水率、养护强度之间取得平衡。"
  },
  {
    "id": "backfill-reticulation",
    "en": "Backfill Reticulation",
    "abbr": "",
    "aliases": [
      "paste reticulation",
      "fill distribution system",
      "fill borehole",
      "backfill pipeline",
      "充填管道系统",
      "充填钻孔",
      "膏体输送管网"
    ],
    "zh": "充填管网系统",
    "category": "underground",
    "defEn": "The network of surface-to-underground boreholes, steel distribution pipes, valves, and flush lines that delivers paste or hydraulic backfill from the fill plant to individual stopes by gravity or pumping. Reliable routing, pressure monitoring, and post-pour flushing help prevent pipe blockages and excessive wear.",
    "defZh": "由地表至井下的充填钻孔、井下输料钢管、阀门及冲洗管路组成的输送管网，依靠自流或泵送将膏体或水砂充填料从充填站送至各采场。合理的管路布置、压力监测与充后冲洗有助于防止堵管和管壁过度磨损。"
  },
  {
    "id": "fill-exposure",
    "en": "Fill Exposure",
    "abbr": "",
    "aliases": [
      "exposed backfill",
      "free-standing fill face",
      "fill wall exposure",
      "fill dilution",
      "充填体揭露",
      "充填体自稳面",
      "充填墙面"
    ],
    "zh": "充填体暴露面",
    "category": "underground",
    "defEn": "The exposed side wall or undercut roof face of cured cemented backfill left standing when an adjacent secondary stope or underlying cut is mined. Evaluating fill exposure stability governs binder requirements and helps limit backfill failure and ore dilution.",
    "defZh": "当邻近二期采场或下向分层回采后，已养护胶结充填体暴露出来的侧帮或悬露顶面。评估充填体暴露面的稳定性决定了胶凝材料掺量要求，并有助于控制充填体垮落和矿石贫化。"
  },

  // =========================================================================
  // Batch 8 Expansion — Underground Mine Ventilation & Atmospheric Control,
  // Underground Mine Backfill Engineering, and Mine Safety (40 terms)
  // =========================================================================
  {
    "id": "fan-characteristic-curve",
    "en": "Fan Characteristic Curve",
    "abbr": "",
    "aliases": [
      "fan curve",
      "fan performance curve",
      "pressure-volume curve",
      "通风机特性曲线",
      "风机性能曲线",
      "风压风量曲线"
    ],
    "zh": "风机特性曲线",
    "category": "underground",
    "defEn": "A performance graph plotting a mine fan's ventilation pressure, shaft power, and efficiency across a range of airflow rates at a given rotational speed and blade angle. Its intersection with the mine resistance curve defines the fan's steady-state operating point.",
    "defZh": "在给定转速与叶片角度下，表征矿用通风机所产生风压、轴功率及效率随风量变化关系的性能曲线。风机特性曲线与矿井风阻特性曲线的交点即为风机的稳态工况点。"
  },
  {
    "id": "mine-resistance-curve",
    "en": "Mine Resistance Curve",
    "abbr": "",
    "aliases": [
      "system resistance curve",
      "mine characteristic curve",
      "airway characteristic curve",
      "矿井特性曲线",
      "管网阻力曲线",
      "风网阻力特性曲线"
    ],
    "zh": "矿井风阻特性曲线",
    "category": "underground",
    "defEn": "A parabolic curve illustrating the ventilation pressure required to drive different airflow rates through a mine ventilation network according to its overall airway resistance. Plotting it against a fan characteristic curve identifies the airflow and pressure delivered under normal operating conditions.",
    "defZh": "反映矿井通风网络在不同风量下所需通风压力的抛物线型关系曲线，由全矿总风阻决定。将其与风机特性曲线绘制在同一坐标系中，即可确定通风系统正常运行时的风量与风压。"
  },
  {
    "id": "fan-stall",
    "en": "Fan Stall",
    "abbr": "",
    "aliases": [
      "axial fan stall",
      "fan surge",
      "stall zone",
      "aerodynamic stall",
      "风机喘振",
      "失速区",
      "风机不稳定工况"
    ],
    "zh": "风机失速",
    "category": "underground",
    "defEn": "An unstable operating condition — most common in axial-flow mine fans — in which excessive airway resistance causes airflow to separate from the impeller blades, producing sharp pressure fluctuations, loud noise, and heavy vibration. Prolonged operation in the stall zone risks blade fatigue failure and erratic underground ventilation.",
    "defZh": "矿用通风机（尤以轴流式风机常见）在风网阻力过高时出现的气动不稳定工况，表现为气流在叶片表面脱离并引发剧烈风压波动、异响和强烈振动。风机若长期运行在失速区，易导致叶片疲劳损坏及井下风流紊乱。"
  },
  {
    "id": "evase",
    "en": "Evasé",
    "abbr": "",
    "aliases": [
      "evase",
      "fan diffuser",
      "discharge diffuser",
      "exhaust diffuser",
      "扩散器",
      "扩散塔",
      "风机扩散塔"
    ],
    "zh": "风机扩散器",
    "category": "underground",
    "defEn": "A gradually expanding discharge duct mounted at the outlet of an exhaust mine fan to decelerate exiting air and convert part of its velocity pressure back into useful static pressure. Recovering this energy reduces total fan power consumption and helps moderate exit noise.",
    "defZh": "安装在抽出式矿井通风机出口处、断面逐渐扩大的导流通道，用于降低排风流速并将部分动压转化为有效静压。通过回收出口动能，风机扩散器能够降低风机总电耗并减轻排气噪声。"
  },
  {
    "id": "airflow-splitting",
    "en": "Airflow Splitting",
    "abbr": "",
    "aliases": [
      "air splitting",
      "air split",
      "ventilation split",
      "parallel ventilation",
      "分风",
      "并联通风",
      "风流分配"
    ],
    "zh": "并联分风",
    "category": "underground",
    "defEn": "The ventilation design practice of dividing a primary intake airstream into multiple parallel branches that independently supply separate mine levels or districts before rejoining the return circuit. Compared with ventilating districts in series, splitting delivers cleaner fresh air to each zone and lowers overall mine ventilation resistance.",
    "defZh": "将主进风流分为多条并联风路，分别独立向不同中段或采区供风后再汇入回风系统的通风布置方式。与串联通风相比，并联分风不仅能为各作业区提供更洁净的新鲜风流，还可显著降低全矿通风总阻力。"
  },
  {
    "id": "air-short-circuiting",
    "en": "Air Short-Circuiting",
    "abbr": "",
    "aliases": [
      "short-circuiting",
      "ventilation short-circuit",
      "airway short-circuit",
      "通风短路",
      "风流串漏",
      "短路漏风"
    ],
    "zh": "风流短路",
    "category": "underground",
    "defEn": "An unintended bypass in which fresh intake air passes directly into a return airway — through an open ventilation door, damaged stopping, or unsealed crosscut — without ventilating active workings. Short-circuiting wastes primary fan capacity and can quickly starve downstream headings of fresh air.",
    "defZh": "新鲜进风未经作业区便通过未关闭的风门、破损密闭墙或未封堵联络巷直接漏入回风巷道的异常现象。风流短路会造成主通风机风量浪费，并迅速导致下游作业面供风不足。"
  },
  {
    "id": "controlled-recirculation",
    "en": "Controlled Recirculation",
    "abbr": "",
    "aliases": [
      "recirculation",
      "ventilation recirculation",
      "air recirculation",
      "循环风",
      "可控循环通风",
      "受控通风循环"
    ],
    "zh": "受控循环风",
    "category": "underground",
    "defEn": "The engineered, deliberate return of a controlled fraction of exhaust air back into an intake airstream — typically coupled with air cooling or dust filtration and continuous gas monitoring — to maintain adequate air velocity in deep or distant mine sections. Unlike uncontrolled recirculation, it operates under strict monitoring, fail-safe shutdown interlocks, and regulatory oversight.",
    "defZh": "在深部或远距离采区中，将经降温或除尘处理的部分回风按设计比例重新引入进风流以维持足够风速的工程通风措施。与严禁发生的无控循环风不同，受控循环风须配备连续气体监测、故障联锁停机保护并符合法规审批要求。"
  },
  {
    "id": "overlap-ventilation",
    "en": "Overlap Ventilation",
    "abbr": "",
    "aliases": [
      "push-pull ventilation",
      "force-exhaust ventilation",
      "overlapping auxiliary ventilation",
      "压抽混合通风",
      "重叠式局部通风",
      "混合式通风"
    ],
    "zh": "混合式通风",
    "category": "underground",
    "defEn": "An auxiliary ventilation layout combining a main exhaust duct with a shorter overlapping forcing fan and duct positioned near the heading face. It provides strong air movement across the active face while capturing dust and fumes into the exhaust line so contaminated air does not travel back along the heading.",
    "defZh": "在掘进巷道中将主抽出式风筒与靠近工作面的短段压入式局扇风筒重叠布置的局部通风方式。该布置既能以压入风流有效吹扫工作面，又能通过抽出风筒及时捕集粉尘与炮烟，避免污风沿巷道全长返流。"
  },
  {
    "id": "ventilation-control-device",
    "en": "Ventilation Control Device",
    "abbr": "VCD",
    "aliases": [
      "ventilation control devices",
      "ventilation structure",
      "air control device",
      "通风设施",
      "风流控制设施",
      "风流控制构筑物"
    ],
    "zh": "通风构筑物",
    "category": "underground",
    "defEn": "An umbrella term for permanent or temporary underground structures — such as ventilation stoppings, doors, regulators, overcasts, seals, and brattice — installed to guide, separate, or throttle airflow through the mine network. Maintaining structural integrity and low leakage across VCDs is essential for routine ventilation efficiency and emergency smoke control.",
    "defZh": "用于引导、分隔或调节井下风流的各类永久或临时工程设施的总称，包括通风密闭墙、风门、调节风窗、风桥、封闭墙及导风帘等。保持通风构筑物完好与低漏风率，对日常通风效率及火灾烟气隔离均至关重要。"
  },
  {
    "id": "dry-bulb-temperature",
    "en": "Dry-Bulb Temperature",
    "abbr": "DBT",
    "aliases": [
      "dry bulb",
      "ambient air temperature",
      "sensible air temperature",
      "干球温",
      "空气干球温度"
    ],
    "zh": "干球温度",
    "category": "underground",
    "defEn": "The ambient air temperature measured by a standard thermometer shielded from radiation and moisture evaporation. Evaluated alongside wet-bulb temperature, dry-bulb temperature indicates relative humidity and supports underground heat-load and psychrometric analysis.",
    "defZh": "在不受水分蒸发和热辐射影响条件下，用普通温度计测得的空气温度。干球温度与湿球温度配合使用，可确定空气相对湿度，是井下热负荷与湿空气分析的基础参数。"
  },
  {
    "id": "wet-bulb-globe-temperature",
    "en": "Wet-Bulb Globe Temperature",
    "abbr": "WBGT",
    "aliases": [
      "WBGT index",
      "heat stress index",
      "湿球黑球温度指数",
      "综合热指数"
    ],
    "zh": "湿球黑球温度",
    "category": "underground",
    "defEn": "A composite thermal-stress index combining natural wet-bulb temperature, black-globe radiant temperature, and (in outdoor conditions with solar radiation) dry-bulb temperature to reflect environmental heat load on workers. Occupational hygiene standards widely use WBGT to guide hydration, work-rest cycles, and cooling controls in hot surface and underground workplaces.",
    "defZh": "综合自然湿球温度、黑球辐射温度（露天有太阳辐射时还包括干球温度）的复合热环境评价指标，用于衡量高温环境对作业人员产生的热应激负荷。矿山职业卫生管理常依据湿球黑球温度指导补水、轮休安排及降温措施。"
  },
  {
    "id": "anemometer",
    "en": "Anemometer",
    "abbr": "",
    "aliases": [
      "vane anemometer",
      "hot-wire anemometer",
      "airflow meter",
      "叶轮风速表",
      "热线风速仪",
      "风速仪"
    ],
    "zh": "风速表",
    "category": "underground",
    "defEn": "A handheld or fixed measurement instrument — most commonly a rotating-vane or thermal hot-wire device — used to measure air velocity in underground airways and ventilation ducts. Combining average measured air velocity with airway cross-sectional area provides the volumetric airflow rate during ventilation checks and surveys.",
    "defZh": "用于测定井下巷道或风筒内空气流速的便携式或固定式仪表，常见类型包括叶轮式风速表和热线式风速仪。在通风检查和通风测定中，将实测平均风速乘以巷道断面积即可求得通过风量。"
  },
  {
    "id": "blast-fumes",
    "en": "Blast Fumes",
    "abbr": "",
    "aliases": [
      "blasting fumes",
      "post-blast fumes",
      "blast gases",
      "after-blast gases",
      "炮烟",
      "爆破有害气体",
      "爆破烟气"
    ],
    "zh": "爆破炮烟",
    "category": "production",
    "defEn": "Hazardous gaseous by-products — primarily carbon monoxide and nitrogen oxides — released when commercial explosives detonate in rock. Mine ventilation must dilute and clear blast fumes to safe levels before crews re-enter underground headings, and open-pit fume plumes must disperse to safe levels before crews approach blasted areas.",
    "defZh": "工业炸药爆破后释放的有毒有害气体产物，主要包含一氧化碳和氮氧化物等。井下掘进或采场爆破后须依靠矿井通风将炮烟充分稀释并排出，露天爆区亦须确认烟羽消散至安全浓度后人员方可返回。"
  },
  {
    "id": "paste-plant",
    "en": "Paste Plant",
    "abbr": "",
    "aliases": [
      "paste backfill plant",
      "backfill plant",
      "paste fill plant",
      "膏体制备站",
      "充填搅拌站",
      "尾砂膏体站"
    ],
    "zh": "膏体充填站",
    "category": "underground",
    "defEn": "A dedicated surface preparation facility that dewaters mill tailings through thickeners and filters, accurately doses cementitious binder and trim water, and blends them into uniform paste backfill before delivery into the underground reticulation system. Tight process control at the paste plant governs slump consistency, pipeline pressure, and cured fill strength.",
    "defZh": "专门用于制备膏体充填料的地表工业设施，通过浓密机与过滤机对选厂尾矿进行脱水，再按配比精准计量胶凝材料与拌合水并搅拌成均匀膏体后送入井下充填管网。充填站的配料与拌合控制直接决定坍落度稳定性、管道压力和充填体养护强度。"
  },
  {
    "id": "sill-mat",
    "en": "Sill Mat",
    "abbr": "",
    "aliases": [
      "backfill sill mat",
      "engineered sill mat",
      "paste sill mat",
      "reinforced sill mat",
      "假顶",
      "胶结充填垫层",
      "底部人工假顶"
    ],
    "zh": "人工假顶",
    "category": "underground",
    "defEn": "A high-strength — and sometimes steel-reinforced — horizontal layer of cemented backfill placed at the base of a stoping horizon so underlying ore can later be mined directly beneath it. By acting as an engineered roof, a sill mat enables higher ore recovery where natural rock sill pillars would otherwise be left behind.",
    "defZh": "在回采中段底部预先构筑的高强度胶结充填层（必要时配筋或加网），以便后续下部采场在其下方安全回采。人工假顶可替代或缩减传统岩石底柱，从而显著提高矿体回采率。"
  },
  {
    "id": "underhand-cut-and-fill",
    "en": "Underhand Cut-and-Fill",
    "abbr": "UCF",
    "aliases": [
      "underhand cut and fill",
      "underhand drift and fill",
      "underhand cut-and-fill mining",
      "下向进路充填法",
      "下向分层充填采矿法"
    ],
    "zh": "下向充填采矿法",
    "category": "underground",
    "defEn": "A top-down cut-and-fill mining method in which successive horizontal cuts or drifts are extracted beneath an engineered roof of cured cemented backfill rather than natural rock. Placing crews under a predictable, man-made back makes it well suited to very weak, squeezing, or rockburst-prone ground.",
    "defZh": "自上而下逐层回采矿石的充填采矿方法，每层进路均在已养护硬化的人工胶结充填顶板保护下进行作业。由于将作业面置于性能可控的人工顶板之下，下向充填采矿法特别适用于极破碎、挤压变形或岩爆高发矿体。"
  },
  {
    "id": "full-plant-tailings",
    "en": "Full-Plant Tailings",
    "abbr": "FPT",
    "aliases": [
      "whole tailings",
      "unclassified tailings",
      "total tailings",
      "全尾矿",
      "未分级尾砂"
    ],
    "zh": "全尾砂",
    "category": "underground",
    "defEn": "The complete, unclassified tailings stream discharged from a mineral processing plant, retaining its fine silt- and clay-sized fraction. Full-plant tailings are widely used in paste backfill because the fine particles help retain water and keep coarser particles in suspension, preventing rapid settling during pipeline transport.",
    "defZh": "选矿厂排出的未经分级脱泥、保留全部细粒级成分的完整尾矿物料。全尾砂广泛用于膏体充填，其中的细颗粒能够有效托举粗颗粒并保持水分，防止料浆在管道输送过程中发生沉降堵管。"
  },
  {
    "id": "desliming",
    "en": "Desliming",
    "abbr": "",
    "aliases": [
      "tailings desliming",
      "slimes removal",
      "tailings classification",
      "脱泥",
      "分级脱泥",
      "除泥"
    ],
    "zh": "尾砂脱泥",
    "category": "processing",
    "defEn": "The separation and removal of ultrafine clay- and silt-sized particles (slimes) from an ore slurry or tailings stream, typically using hydrocyclones. In mineral processing it can reduce reagent consumption, while in underground backfill it produces coarse, permeable sand suited to free-draining hydraulic fill.",
    "defZh": "通常借助水力旋流器将矿浆或尾矿中的极细粒级黏土与矿泥分离去除的工艺过程。在选矿中脱泥有助于降低药剂消耗，而在地下充填中则用于制备透水性好、利于滤水的粗粒水砂充填料。"
  },
  {
    "id": "solids-concentration",
    "en": "Solids Concentration",
    "abbr": "",
    "aliases": [
      "solids content",
      "pulp density",
      "weight percent solids",
      "mass concentration",
      "Cw",
      "质量浓度",
      "料浆浓度",
      "固相浓度"
    ],
    "zh": "料浆固体浓度",
    "category": "underground",
    "defEn": "The proportion of solid particles contained in a backfill slurry or paste mixture, commonly expressed as percentage solids by mass (or volume). Small changes in solids concentration strongly influence paste yield stress, pipeline friction losses, bleed water, and cured backfill strength.",
    "defZh": "充填料浆或膏体中固体颗粒所占的比例，工程上通常以质量百分比（或体积百分比）表示。料浆固体浓度的微小波动都会对膏体屈服应力、管输阻力、泌水量以及充填体养护强度产生显著影响。"
  },
  {
    "id": "yield-stress",
    "en": "Yield Stress",
    "abbr": "",
    "aliases": [
      "paste yield stress",
      "Bingham yield stress",
      "shear yield stress",
      "剪切屈服应力",
      "膏体屈服应力",
      "极限剪应力"
    ],
    "zh": "屈服应力",
    "category": "underground",
    "defEn": "In tailings and backfill rheology, the minimum shear stress required to overcome internal particle structure and initiate flow in a non-Newtonian fluid such as thickened tailings or paste backfill. Managing yield stress keeps paste non-segregating in pipelines while ensuring it can still be pumped or gravity-fed reliably into stopes.",
    "defZh": "在尾矿与充填流变学中，使浓密尾矿或高浓度膏体充填料等非牛顿流体克服内部颗粒结构并开始流动所需的最小剪应力。合理控制屈服应力既可避免料浆在管内离析沉降，又能保证其在自流或泵送条件下顺畅输往采场。"
  },
  {
    "id": "bleed-water",
    "en": "Bleed Water",
    "abbr": "",
    "aliases": [
      "bleeding",
      "backfill bleed",
      "free bleed water",
      "渗出余水",
      "充填泌水",
      "析水"
    ],
    "zh": "泌水",
    "category": "underground",
    "defEn": "Excess free water that separates from freshly placed hydraulic or paste backfill and rises to the surface or drains towards barricades as solid particles settle. Minimising and safely draining bleed water helps prevent excessive pore pressures on fill barricades and avoids weak, washed-out backfill zones.",
    "defZh": "新浇筑的水砂或膏体充填料在固体颗粒沉降过程中析出、上浮至表面或向挡墙渗出的多余自由水。控制泌水量并确保其安全排出，有助于防止充填挡墙承受过高孔隙水压及避免充填体局部冲刷弱化。"
  },
  {
    "id": "percolation-rate",
    "en": "Percolation Rate",
    "abbr": "",
    "aliases": [
      "drainage rate",
      "fill percolation",
      "hydraulic fill permeability",
      "滤水速率",
      "渗流速率",
      "透水速率"
    ],
    "zh": "渗透速率",
    "category": "underground",
    "defEn": "The rate at which transport water drains downward through a column of hydraulic backfill, controlled primarily by particle-size distribution and residual fines content. An adequate percolation rate allows placed hydraulic fill to dewater rapidly and reduces the risk of liquefaction or barricade overload.",
    "defZh": "水砂充填体中输送余水在重力作用下向下滤排的速度，主要取决于尾砂粒度组成与残留细泥含量。保持足够的渗透速率可使充填体及时脱水固结，从而降低液化及充填挡墙超压失稳的风险。"
  },
  {
    "id": "tight-filling",
    "en": "Tight Filling",
    "abbr": "",
    "aliases": [
      "tight fill",
      "backfill tight filling",
      "stope tight fill",
      "充填接顶",
      "满充",
      "顶板接顶充填"
    ],
    "zh": "接顶充填",
    "category": "underground",
    "defEn": "The practice of placing backfill as close to the roof (back) of a stope or mining cut as practical to minimise any remaining unfilled void gap. Effective tight filling improves confinement of the surrounding rock mass, limits hangingwall unravelling, and enhances regional ground support.",
    "defZh": "将充填料尽可能充分地充至采场或分层顶板下方、最大限度减小未充空隙的施工工艺。良好的接顶充填可增强对周边围岩的约束、抑制上盘剥落并提高区域地压控制效果。"
  },
  {
    "id": "fill-pass",
    "en": "Fill Pass",
    "abbr": "",
    "aliases": [
      "backfill pass",
      "rockfill pass",
      "waste fill pass",
      "废石充填溜井",
      "干式充填溜井",
      "充填井"
    ],
    "zh": "充填溜井",
    "category": "underground",
    "defEn": "A dedicated vertical or steeply inclined raise used to transfer loose waste rock, crushed aggregate, or cemented rock fill by gravity from surface or upper levels down to active stoping horizons. Fill passes shorten underground haulage routes and support high-tonnage rockfill placement.",
    "defZh": "专门用于依靠重力将地表或上部中段的废石、碎石骨料或胶结废石料下放至下部回采中段的竖直或急倾斜天井。充填溜井可大幅缩短井下卡车运距，提升大宗废石充填作业效率。"
  },
  {
    "id": "backfill-segregation",
    "en": "Backfill Segregation",
    "abbr": "",
    "aliases": [
      "fill segregation",
      "aggregate segregation",
      "particle segregation",
      "离析",
      "骨料离析",
      "充填体离析"
    ],
    "zh": "充填料离析",
    "category": "underground",
    "defEn": "The separation of coarse rock fragments or sand from finer particles and cement slurry during pipeline transport or free-fall placement into a stope. Excessive segregation creates poorly bound coarse zones and weak fines-rich pockets, reducing overall fill uniformity and exposed-wall stability.",
    "defZh": "充填料在管路输送或向采场自由下落堆积过程中，粗颗粒与细粒尾砂或水泥浆发生分离的现象。严重离析会导致采场内出现胶结不良的粗骨料区和强度偏低的细泥富集带，削弱充填体均匀性与暴露面稳定性。"
  },
  {
    "id": "sulphate-attack",
    "en": "Sulphate Attack",
    "abbr": "",
    "aliases": [
      "sulfate attack",
      "internal sulphate attack",
      "internal sulfate attack",
      "backfill degradation",
      "硫酸盐腐蚀",
      "充填体硫酸盐侵蚀",
      "硫酸盐破坏"
    ],
    "zh": "硫酸盐侵蚀",
    "category": "underground",
    "defEn": "Chemical degradation of cured cemented backfill — as well as shotcrete or concrete — that occurs when dissolved sulphates (often produced by oxidation of sulphide minerals in tailings or mine water) react with hydrated cement phases. Over time, expansive reaction products and binder leaching can cause cracking and marked strength loss.",
    "defZh": "尾矿或矿井水中硫化物氧化生成的溶解性硫酸盐与已水化水泥产物发生化学反应，从而导致胶结充填体（以及喷射混凝土或混凝土）性能退化的现象。长期作用下，膨胀性反应产物与胶凝组分溶蚀会导致开裂并出现显著强度衰减。"
  },
  {
    "id": "secondary-egress",
    "en": "Secondary Egress",
    "abbr": "",
    "aliases": [
      "second egress",
      "escapeway",
      "escape raise",
      "ladderway",
      "emergency egress",
      "逃生天井",
      "安全出口",
      "应急逃生通道"
    ],
    "zh": "第二安全出口",
    "category": "underground",
    "defEn": "An independent escape route — commonly a dedicated ladderway raise or separate shaft or decline connection — maintained so underground personnel can evacuate safely if the primary access is blocked by fire, smoke, or ground failure. Keeping secondary egress clear, signposted, and regularly inspected is a fundamental underground mine safety requirement.",
    "defZh": "独立于主斜坡道或主竖井之外的备用井下撤离通道，通常由专用梯子间逃生天井或另一条连通地表的井巷构成。第二安全出口须平时保持畅通、标识清晰并定期检查，在主通道因火灾、烟气或冒顶受阻时为井下人员提供基本撤离保障。"
  },
  {
    "id": "stench-gas",
    "en": "Stench Gas",
    "abbr": "",
    "aliases": [
      "stench gas system",
      "odourant warning",
      "odorant warning",
      "ethyl mercaptan",
      "mine stench warning",
      "臭味警报",
      "恶臭预警系统",
      "井下气味警报"
    ],
    "zh": "恶臭警报气体",
    "category": "underground",
    "defEn": "A pungent odorant — commonly ethyl mercaptan or wintergreen-based compounds — considered non-toxic at the very low concentrations used for warning, released into primary intake ventilation and compressed-air lines to rapidly warn underground crews of an emergency. Carried directly by the airstream into remote workings where sirens or radios may fail, it triggers immediate evacuation or refuge procedures.",
    "defZh": "在紧急情况下向矿井主进风流和压风管路中注入的强气味警报物质（警报所用浓度极低，视为无毒）（常用乙硫醇或冬青油类制剂），用于快速向全矿井下人员发出应急警示。由于气味随风流直达声光或无线信号难以覆盖的偏远工作面，它常作为井下紧急撤离或进入避难硐室的触发信号。"
  },
  {
    "id": "mine-rescue-team",
    "en": "Mine Rescue Team",
    "abbr": "MRT",
    "aliases": [
      "emergency response team",
      "ERT",
      "underground rescue team",
      "mines rescue",
      "应急救援队",
      "井下救护队",
      "矿山应急救援队"
    ],
    "zh": "矿山救护队",
    "category": "underground",
    "defEn": "A specially trained and equipped emergency response team prepared to carry out underground search, rescue, firefighting, first aid, and recovery operations during mine incidents. Members routinely train with breathing apparatus, gas detectors, low-visibility search protocols, and casualty extraction equipment.",
    "defZh": "经过专项训练并配备专业救援装备的矿山应急队伍，负责在火灾、冒顶、透水或有害气体超限等事故中开展井下搜救、灭火、急救和灾后恢复作业。队员需定期开展呼吸器操作、气体检测、低能见度搜寻及伤员转运等演练。"
  },
  {
    "id": "fresh-air-base",
    "en": "Fresh Air Base",
    "abbr": "FAB",
    "aliases": [
      "mine rescue base",
      "underground rescue base",
      "新风基地",
      "井下救护基地",
      "救护中转基地"
    ],
    "zh": "新鲜风流基地",
    "category": "underground",
    "defEn": "A designated underground staging and command location established in verified, uncontaminated intake air as close as safely practicable to an incident area during mine rescue operations. Rescue teams check equipment, coordinate communications, and deploy from the fresh air base into smoky or irrespirable workings.",
    "defZh": "矿山应急救援期间在经检测确认无污染的新鲜进风流中设立的井下集结与指挥据点，通常布置在距灾区安全且便于推进的位置。救护队员在此检查装备、保持通信联络，并由此出发进入烟雾或有害气体区域执行搜救任务。"
  },
  {
    "id": "scba",
    "en": "Self-Contained Breathing Apparatus",
    "abbr": "SCBA",
    "aliases": [
      "breathing apparatus",
      "BA",
      "closed-circuit breathing apparatus",
      "CCBA",
      "正压式空气呼吸器",
      "呼吸器",
      "隔绝式呼吸器"
    ],
    "zh": "自给式空气呼吸器",
    "category": "underground",
    "defEn": "A high-capacity respiratory protection unit worn by emergency responders and mine rescue teams that supplies breathable air or oxygen from a carried cylinder for extended work in smoky, toxic, or oxygen-deficient atmospheres. Unlike a personal self-rescuer intended solely for escape, it supports sustained firefighting and rescue operations.",
    "defZh": "供矿山救护队与应急救援人员佩戴的大容量隔绝式呼吸防护装备，通过随身气瓶持续供应可呼吸空气或氧气，以支持在烟雾、有毒或缺氧环境中长时间作业。与仅用于撤离逃生的自救器不同，自给式空气呼吸器适用于主动灭火和搜救任务。"
  },
  {
    "id": "gas-detector",
    "en": "Gas Detector",
    "abbr": "",
    "aliases": [
      "multi-gas detector",
      "personal gas monitor",
      "gas monitor",
      "four-gas monitor",
      "多气体检测仪",
      "便携式气体检测仪",
      "井下气体监测仪"
    ],
    "zh": "气体检测仪",
    "category": "underground",
    "defEn": "A portable personal or fixed electronic monitoring instrument used underground to continuously measure oxygen concentration and detect hazardous gases such as carbon monoxide, nitrogen dioxide, hydrogen sulphide, or methane. Audible, visual, and vibrating alarms alert personnel promptly when concentrations reach unsafe levels.",
    "defZh": "用于井下连续监测氧气浓度并检测一氧化碳、二氧化氮、硫化氢或甲烷等有害气体的便携式或固定式电子仪表。当气体浓度接近或超过安全限值时，仪器会通过声、光及振动报警及时提醒人员采取防护或撤离措施。"
  },
  {
    "id": "carbon-monoxide",
    "en": "Carbon Monoxide",
    "abbr": "CO",
    "aliases": [
      "CO gas",
      "whitedamp",
      "white damp",
      "一氧化碳气体",
      "白瓦斯"
    ],
    "zh": "一氧化碳",
    "category": "underground",
    "defEn": "A colourless, odourless, and highly toxic gas generated underground by diesel exhaust, blasting, mine fires, and incomplete combustion during spontaneous heating. Because it rapidly impairs oxygen transport in the blood, continuous gas monitoring and strict exposure limits are essential in underground mines.",
    "defZh": "无色、无味且剧毒的有害气体，在井下主要来源于柴油设备尾气、爆破炮烟、矿井火灾以及自燃发火过程中的不完全燃烧。由于一氧化碳会迅速阻碍血液输氧，井下必须开展连续监测并严格执行职业接触限值。"
  },
  {
    "id": "methane",
    "en": "Methane",
    "abbr": "CH₄",
    "aliases": [
      "CH4",
      "firedamp",
      "mine gas",
      "coal seam gas",
      "甲烷",
      "瓦斯",
      "矿井瓦斯",
      "沼气"
    ],
    "zh": "甲烷 / 瓦斯",
    "category": "underground",
    "defEn": "A colourless, odourless, and highly flammable gas occurring widely in coal seams and occasionally encountered in metalliferous or evaporite mines. Within a specific concentration range in air it forms an explosive mixture, making ventilation dilution, continuous gas detection, and ignition control critical safety safeguards.",
    "defZh": "无色、无味且高度易燃的气体，广泛赋存于煤层中，在部分金属矿与蒸发岩矿山中亦可遇到。甲烷在空气中达到一定浓度范围时会形成爆炸性混合气体，因此风流稀释、连续检测与火源管控是关键的矿井安全措施。"
  },
  {
    "id": "oxygen-deficiency",
    "en": "Oxygen Deficiency",
    "abbr": "",
    "aliases": [
      "oxygen-deficient atmosphere",
      "low oxygen",
      "blackdamp",
      "black damp",
      "hypoxia",
      "缺氧",
      "低氧环境",
      "窒息性气体环境"
    ],
    "zh": "缺氧环境",
    "category": "underground",
    "defEn": "An underground atmosphere in which oxygen concentration drops below safe breathable levels due to displacement by other gases, oxidation of rock or timber, or poor air exchange in stagnant, unventilated headings. Because low oxygen provides no sensory warning, pre-entry gas testing and reliable ventilation are vital to prevent rapid asphyxiation.",
    "defZh": "因其他气体置换、岩石或坑木氧化消耗或独头盲巷长期无风、空气交换不良而导致氧浓度低于安全呼吸水平的井下环境。由于缺氧缺乏明显感官预警，入内前气体检测与可靠通风是防止人员迅速窒息的关键措施。"
  },
  {
    "id": "spontaneous-combustion",
    "en": "Spontaneous Combustion",
    "abbr": "",
    "aliases": [
      "sponcom",
      "spontaneous heating",
      "self-heating",
      "sulphide oxidation heating",
      "sulfide oxidation heating",
      "煤层自燃",
      "矿石自燃",
      "自燃"
    ],
    "zh": "自燃发火",
    "category": "underground",
    "defEn": "Self-heating and eventual ignition of reactive materials — such as coal or high-sulphide ore and waste rock — driven by exothermic oxidation without an external flame or spark. Controlling air ingress, monitoring indicator gases such as carbon monoxide, and sealing mined-out zones are primary defences against underground self-heating.",
    "defZh": "煤炭或高硫矿石、废石等活性物料在无外部明火或火花引燃条件下，因放热氧化不断蓄热并最终引发燃烧的现象。控制漏风供氧、监测一氧化碳等标志性气体并及时密闭采空区，是防治井下自燃发火的主要手段。"
  },
  {
    "id": "inrush",
    "en": "Inrush",
    "abbr": "",
    "aliases": [
      "water inrush",
      "mine inrush",
      "mudrush",
      "mud rush",
      "slurry inrush",
      "突水",
      "透水",
      "溃泥",
      "涌泥"
    ],
    "zh": "透水溃泥",
    "category": "underground",
    "defEn": "A sudden, uncontrolled inflow of water, saturated mud, tailings, or wet backfill into active underground workings from flooded historical openings, aquifers, surface water bodies, or wet drawpoints. Because inrushes can inundate mine levels with little warning, probe drilling, dewatering, and engineered bulkheads are core preventive controls.",
    "defZh": "来自积水老空区、含水层、地表水体或饱水出矿口的水、泥浆、尾矿或湿充填料突然失控涌入井下作业空间的严重灾害。由于透水溃泥往往突发性极强，超前探放水、疏干排水及工程防水密闭墙是核心防控措施。"
  },
  {
    "id": "airblast",
    "en": "Airblast",
    "abbr": "",
    "aliases": [
      "air blast",
      "windblast",
      "wind blast",
      "collapse airblast",
      "空气冲击波",
      "采空区气浪",
      "暴风冲击"
    ],
    "zh": "冲击气浪",
    "category": "underground",
    "defEn": "In underground mining, a violent, high-velocity surge of compressed air expelled through underground drives when a large rock mass collapses suddenly into an open void, such as a major stope collapse or caving hang-up release. Airblasts can generate destructive overpressures capable of damaging ventilation structures, overturning equipment, and injuring personnel well away from the collapse zone.",
    "defZh": "在地下矿山中，大体积岩体突然垮落坠入采空区（如大型空场顶板冒落或崩落法悬顶突然失稳）时，急剧压缩并沿井下巷道高速喷射而出的强烈气浪。冲击气浪可产生破坏性超压，足以摧毁通风构筑物、掀翻设备并危及远离垮落区的人员安全。"
  },
  {
    "id": "fire-suppression-system",
    "en": "Fire Suppression System",
    "abbr": "",
    "aliases": [
      "vehicle fire suppression",
      "automatic fire suppression",
      "AFFF system",
      "deluge system",
      "车载灭火系统",
      "自动灭火系统",
      "井下消防系统"
    ],
    "zh": "灭火系统",
    "category": "production",
    "defEn": "An automatic or manually activated extinguishing system — commonly using dry chemical powder, foam, or water mist — installed on mining mobile equipment and in fuel bays, workshops, and electrical rooms to control fires rapidly at their source. In underground mines, fast fire suppression is vital because smoke can spread quickly through the ventilation circuit.",
    "defZh": "安装在矿用移动设备、加油站、维修车间或硐室及配电室等处的自动或手动灭火装置，常用干粉、泡沫或水雾介质在火源初期快速控火。在地下矿山中，及时灭火尤为关键，因为火灾烟气会迅速随通风回路蔓延。"
  },
  {
    "id": "critical-control-management",
    "en": "Critical Control Management",
    "abbr": "CCM",
    "aliases": [
      "critical controls",
      "fatal risk management",
      "ICMM CCM",
      "关键风险控制",
      "致命风险控制",
      "关键控制管理"
    ],
    "zh": "关键控制措施管理",
    "category": "production",
    "defEn": "A structured mining safety framework focused on identifying, assigning clear accountability for, and routinely verifying the vital few controls whose failure could allow a fatal or catastrophic incident. Rather than diluting attention across minor hazards, it concentrates operational assurance on high-consequence risks such as ground collapse, fires, inrushes, and vehicle interactions.",
    "defZh": "聚焦于识别、明确责任人并定期验证少数核心防护措施的结构化矿山安全管理体系，一旦这些关键控制措施失效便可能引发亡人或灾难性事故。该方法避免将管理精力平均分散在轻微隐患上，而是把现场核查重点集中在冒顶、火灾、透水及车辆碰撞等高后果风险上。"
  },

  // =========================================================================
  // Batch 9 Expansion — Underground Equipment & Operations, Open-Pit Mining,
  // Mineral Processing & Tailings, and Geological Exploration (40 terms)
  // =========================================================================
  {
    "id": "charge-up-rig",
    "en": "Charge-Up Rig",
    "abbr": "",
    "aliases": [
      "explosive charging rig",
      "charging rig",
      "charge wagon",
      "ANFO charger",
      "乳化装药台车",
      "井下装药车",
      "爆破装药台车"
    ],
    "zh": "装药台车",
    "category": "production",
    "defEn": "A mobile, rubber-tyred underground vehicle fitted with an elevating work basket and bulk-explosive pumping system for loading blastholes in development headings and production stopes. Mechanised charging improves loading efficiency and placement consistency while supporting safer blast preparation from beneath supported ground.",
    "defZh": "配备升降作业平台与散装炸药泵送系统的井下无轨自行式设备，用于在掘进工作面和采场炮孔中开展装药作业。机械化装药可提高装药效率与一致性，并改善爆破准备阶段的作业安全性。"
  },
  {
    "id": "shotcrete-sprayer",
    "en": "Shotcrete Sprayer",
    "abbr": "",
    "aliases": [
      "shotcrete rig",
      "mechanised shotcrete sprayer",
      "mechanized shotcrete sprayer",
      "sprayer rig",
      "喷浆台车",
      "喷射混凝土台车",
      "混凝土湿喷机"
    ],
    "zh": "湿喷台车",
    "category": "rockmass",
    "defEn": "A self-propelled underground mobile rig equipped with an articulated spraying boom, concrete pump, and accelerator dosing unit for applying wet-mix shotcrete onto freshly excavated rock faces. Remote-controlled boom operation allows crews to install surface support from beneath already supported ground.",
    "defZh": "配备多关节喷射机械臂、混凝土泵送单元及速凝剂计量系统的井下自行式支护设备，用于向新开挖岩面喷射湿拌混凝土。借助遥控喷射臂，操作人员可在已支护区域内完成表面支护作业。"
  },
  {
    "id": "integrated-tool-carrier",
    "en": "Integrated Tool Carrier",
    "abbr": "",
    "aliases": [
      "IT",
      "ITC",
      "IT loader",
      "utility loader",
      "mine utility vehicle",
      "井下多功能车",
      "综合工具车",
      "辅助作业车"
    ],
    "zh": "多功能服务车",
    "category": "underground",
    "defEn": "A versatile rubber-tyred underground utility loader fitted with a quick-coupler boom that accepts interchangeable attachments such as forks, work baskets, material jibs, and buckets. It supports routine mine services including hanging ventilation ducts, extending water and air pipes, and delivering ground-support consumables.",
    "defZh": "装有快速连接机构的多用途井下轮胎式辅助设备，可根据任务切换货叉、高空作业篮、吊臂或铲斗等属具。它广泛承担井下风筒吊挂、风水电管路延伸及支护材料转运等日常辅助作业。"
  },
  {
    "id": "rockbreaker",
    "en": "Rockbreaker",
    "abbr": "",
    "aliases": [
      "boom-mounted rockbreaker",
      "hydraulic rockbreaker",
      "rock breaker",
      "stationary rockbreaker",
      "固定式破碎锤",
      "液压破碎锤",
      "格筛破碎锤"
    ],
    "zh": "破碎锤",
    "category": "production",
    "defEn": "A hydraulically driven percussion hammer mounted on an articulated boom at a grizzly, drawpoint, or primary crusher station to break oversized rock boulders. Using a rockbreaker reduces blockages in the ore-handling circuit and minimises the need for hazardous secondary blasting.",
    "defZh": "安装在格筛、出矿口或粗碎站处的机械臂式液压冲击破碎装置，用于就地解小超规格大块矿岩。使用破碎锤既可防止溜矿与破碎系统堵塞，也能显著减少风险较高的二次爆破作业。"
  },
  {
    "id": "grizzly",
    "en": "Grizzly",
    "abbr": "",
    "aliases": [
      "grizzly screen",
      "grizzly bars",
      "scalping grizzly",
      "ore pass grizzly",
      "固定格筛",
      "溜井格筛",
      "条筛"
    ],
    "zh": "格筛",
    "category": "underground",
    "defEn": "A heavy-duty frame of parallel steel rails or bars installed across an ore pass, chute, or crusher feed opening to screen out oversized boulders before they enter the handling system. By trapping large rocks on top for mechanical breaking, a grizzly helps prevent severe ore-pass hang-ups and equipment damage.",
    "defZh": "架设在溜矿井井口、放矿溜槽或破碎机给料口上方的一组重型平行钢轨或钢格栅，用于拦截超规格大块矿岩进入运矿系统。格筛可将大块截留在筛面以便及时破岩，从而减少溜井卡堵和设备损坏。"
  },
  {
    "id": "headframe",
    "en": "Headframe",
    "abbr": "",
    "aliases": [
      "head frame",
      "pithead frame",
      "poppet head",
      "winding tower",
      "竖井井架",
      "提升井架",
      "天轮架"
    ],
    "zh": "井架",
    "category": "underground",
    "defEn": "The tall structural steel or concrete tower erected directly over a mine shaft to support the top sheave wheels and guide hoisting ropes between the surface winder and underground skips or cages. Alongside bearing hoisting loads, the headframe typically houses skip-dumping facilities and shaft collar infrastructure.",
    "defZh": "矗立在矿山竖井井口上方的高耸钢结构或混凝土构筑物，用于支承天轮并导向连接地表提升机与井下箕斗或罐笼的提升钢丝绳。井架不仅承担提升荷载，通常还集成卸载设施与井口作业结构。"
  },
  {
    "id": "sill-pillar",
    "en": "Sill Pillar",
    "abbr": "",
    "aliases": [
      "horizontal pillar",
      "level pillar",
      "mining sill pillar",
      "水平矿柱",
      "中段底柱",
      "水平隔离矿柱"
    ],
    "zh": "底柱",
    "category": "underground",
    "defEn": "A horizontal or sub-horizontal slab of rock or ore left between vertically stacked stoping horizons or mining levels to maintain local and regional stability. Because stresses concentrate strongly in narrowing sill pillars as upper and lower stopes converge, their geometry, sequencing, and recovery require careful geotechnical evaluation.",
    "defZh": "留设在上下相邻采场中段或回采盘区之间的水平或近水平矿岩柱，用于维持局部与区域围岩稳定。随着上下部采场逐步逼近，底柱内往往形成显著应力集中，其尺寸留设、回采顺序与回收方案需经过审慎的岩土评估。"
  },
  {
    "id": "drawbell",
    "en": "Drawbell",
    "abbr": "",
    "aliases": [
      "draw bell",
      "extraction bell",
      "caving drawbell",
      "受矿漏斗",
      "出矿漏斗",
      "拉底漏斗"
    ],
    "zh": "放矿漏斗",
    "category": "underground",
    "defEn": "A funnel-shaped void excavated above extraction drawpoints in block caving, panel caving, or open stoping to channel broken ore smoothly towards loading drives. Well-formed drawbells help promote uniform ore flow, limit hang-ups, and protect the surrounding extraction-level pillars.",
    "defZh": "在自然崩落法、盘区崩落法或空场法出矿口上方爆破形成的漏斗状空间，用于将上部崩落或爆破的矿石顺畅导入出矿巷道。形状规整的放矿漏斗有助于保持均匀放矿、减少卡堵并保护出矿水平矿柱稳定。"
  },
  {
    "id": "undercut",
    "en": "Undercut",
    "abbr": "",
    "aliases": [
      "undercutting",
      "undercut level",
      "undercut drive",
      "拉底",
      "拉底水平",
      "下部拉底"
    ],
    "zh": "拉底工程",
    "category": "underground",
    "defEn": "A horizontal excavation blasted across the base of an ore column or stope block to remove support from beneath the rock mass, create initial expansion void, or establish a lower extraction horizon. In block and panel caving, progressive undercutting is the primary step that initiates and sustains upward gravity caving.",
    "defZh": "在矿块或采场底部开掘并爆破形成的水平拉空工程，用于解除上部矿岩支撑、提供初始补偿空间或形成下部出矿水平。在自然崩落法与盘区崩落法中，推进拉底工程是诱发并维持矿体自下而上持续崩落的核心环节。"
  },
  {
    "id": "secondary-blasting",
    "en": "Secondary Blasting",
    "abbr": "",
    "aliases": [
      "secondary breakage",
      "pop shooting",
      "plaster shooting",
      "mudcapping",
      "boulder blasting",
      "二次破岩",
      "大块二次爆破",
      "解小爆破"
    ],
    "zh": "二次爆破",
    "category": "production",
    "defEn": "Additional blasting carried out after a primary production blast to break oversized boulders or clear hung-up rock in drawpoints, muckpiles, or open-pit benches so material can be safely loaded and crushed. Because it often involves unconfined charges and elevated flyrock or concussion risk, operations aim to minimise it through good primary fragmentation and mechanical rockbreakers.",
    "defZh": "在主生产爆破之后针对残留超规格大块或出矿口卡堵岩块实施的补充爆破（如浅孔爆破或裸露药包爆破），以便装载机和破碎机安全处理。由于二次爆破往往伴随飞石与冲击波风险，矿山通常优先通过优化主爆块度及采用破碎锤来减少其使用。"
  },
  {
    "id": "boxcut",
    "en": "Boxcut",
    "abbr": "",
    "aliases": [
      "box cut",
      "decline boxcut",
      "portal boxcut",
      "open-cut trench",
      "明槽",
      "露天开沟",
      "斜坡道明槽"
    ],
    "zh": "拉沟",
    "category": "openpit",
    "defEn": "An initial excavated trench or open cut dug into the surface to expose a shallow orebody, establish the first working bench of an open pit, or create a stable highwall face for an underground decline portal. Careful slope drainage and wall reinforcement around a boxcut are essential when it serves as a long-term underground access entry.",
    "defZh": "在地表先行开挖的初始沟槽或明槽，用于揭露浅部矿体、建立露天矿首个工作台阶，或为地下斜坡道硐口形成稳定的采场高帮。当拉沟作为长期地下通道入口时，做好周边防排水与高帮支护尤为关键。"
  },
  {
    "id": "pre-stripping",
    "en": "Pre-Stripping",
    "abbr": "",
    "aliases": [
      "prestripping",
      "pre-strip",
      "overburden stripping",
      "capital stripping",
      "预剥离",
      "前期剥离",
      "超前剥离"
    ],
    "zh": "基建剥离",
    "category": "openpit",
    "defEn": "The large-scale excavation and removal of soil, weathered overburden, and barren waste rock before commercial ore mining begins in an open pit or new pushback. Pre-stripping establishes safe bench geometry and exposes continuous ore faces ready for scheduled production.",
    "defZh": "在露天矿正式投产或新分期扩帮进入矿石回采前，先行大规模剥除表土、覆盖层及无矿废石的作业阶段。基建剥离用于形成安全规范的台阶几何形态，并为后续按计划连续采矿揭露矿体工作面。"
  },
  {
    "id": "flitch",
    "en": "Flitch",
    "abbr": "",
    "aliases": [
      "mining flitch",
      "bench flitch",
      "selective flitch",
      "水平分层",
      "薄分层开采",
      "台阶分层"
    ],
    "zh": "采掘分层",
    "category": "openpit",
    "defEn": "A thin horizontal slice excavated as a vertical subdivision of a full open-pit bench, commonly mined in two or more passes after blasting. Mining in flitches allows excavators to follow irregular ore–waste boundaries more closely, reducing dilution and improving ore selectivity.",
    "defZh": "将完整露天工作台阶沿垂向细分后逐层采掘的较薄水平分层，通常在爆破后分两层或多层铲装。采用采掘分层有助于挖掘机更贴合不规则矿岩界线作业，从而减少矿石贫化并提高选择性开采效果。"
  },
  {
    "id": "free-digging",
    "en": "Free-Digging",
    "abbr": "",
    "aliases": [
      "free dig",
      "free digging",
      "free-dig material",
      "direct excavation",
      "直接挖掘",
      "无爆破挖掘",
      "自由挖掘"
    ],
    "zh": "免爆直挖",
    "category": "openpit",
    "defEn": "The direct excavation of soft, weathered, or unconsolidated overburden and ore by hydraulic excavators, shovels, or loaders without requiring prior drilling and blasting. Where ground conditions allow free-digging, mines save explosives cost and avoid blast-induced disturbance to adjacent pit walls.",
    "defZh": "对于强风化、松软或松散的覆盖层与矿体，无需预先穿孔爆破即可直接由挖掘机、电铲或装载机铲装的作业方式。在地质条件允许免爆直挖的区域，矿山既可节省爆破成本，也能避免爆破对邻近边坡造成扰动。"
  },
  {
    "id": "in-pit-dumping",
    "en": "In-Pit Dumping",
    "abbr": "",
    "aliases": [
      "in-pit waste dump",
      "pit backfilling",
      "in-pit backfill",
      "内排",
      "采坑回填",
      "内排土"
    ],
    "zh": "坑内排土",
    "category": "openpit",
    "defEn": "The practice of hauling and tipping waste rock into previously mined-out portions of an open pit rather than transporting it to an external surface waste rock dump. In-pit dumping shortens haulage distances, reduces surface land disturbance, and can assist progressive rehabilitation and final highwall buttressing.",
    "defZh": "将露天剥离废石直接排弃至已采毕露天坑区域、而非运往外部排土场的作业方式。坑内排土能够缩短卡车运距、减少地表占地扰动，并有助于渐进式复垦以及对终了采场高帮起到反压稳定作用。"
  },
  {
    "id": "strip-mining",
    "en": "Strip Mining",
    "abbr": "",
    "aliases": [
      "strip mine",
      "area strip mining",
      "contour strip mining",
      "露天条采",
      "条带开采",
      "剥离开采"
    ],
    "zh": "条带式露天开采",
    "category": "openpit",
    "defEn": "A surface mining method well suited to shallow, flat-lying tabular deposits — such as coal seams, bauxite, or mineral sands — in which overburden is removed in successive parallel strips to expose the underlying resource. Waste excavated from each new strip is typically cast directly into the adjacent mined-out strip to enable continuous backfilling and rehabilitation.",
    "defZh": "适用于埋藏较浅、近水平层状矿床（如煤层、铝土矿或重砂矿）的地表开采方法，按平行条带依次剥离覆盖层并采出下部矿产。新开条带剥离出的废石通常直接内排至相邻已采空条带中，便于连续回填与生态复垦。"
  },
  {
    "id": "electric-rope-shovel",
    "en": "Electric Rope Shovel",
    "abbr": "",
    "aliases": [
      "rope shovel",
      "cable shovel",
      "electric mining shovel",
      "power shovel",
      "钢绳电铲",
      "电铲",
      "机械正铲"
    ],
    "zh": "矿用电铲",
    "category": "openpit",
    "defEn": "A very large, electrically powered crawler-mounted surface shovel that uses wire-rope hoists and a rigid dipper handle to load ultra-class haul trucks in high-tonnage open-pit mines. Compared with diesel hydraulic excavators, electric rope shovels offer high bucket capacity and long service life at the cost of lower mobility due to trailing power cables.",
    "defZh": "由电力驱动、采用钢丝绳提升机构与刚性斗杆的大型履带式露天装载设备，广泛用于特大型露天矿为巨型矿用卡车装车。与柴油液压挖掘机相比，矿用电铲单斗容积大、使用寿命长，但因拖曳高压电缆而转场机动性相对较低。"
  },
  {
    "id": "dragline",
    "en": "Dragline",
    "abbr": "",
    "aliases": [
      "walking dragline",
      "dragline excavator",
      "吊斗铲",
      "步履式拉铲",
      "拉铲"
    ],
    "zh": "拉铲挖掘机",
    "category": "openpit",
    "defEn": "A massive surface excavating machine featuring a long lattice boom and a large bucket suspended on hoist and drag wire ropes, commonly moved on walking shoes across strip-mining benches. Draglines strip thick overburden efficiently at low unit cost by pulling material towards the machine and casting it directly across the active pit into the mined-out strip.",
    "defZh": "配备超长桁架臂架及由提升绳和牵引绳悬吊大型铲斗的超大型露天剥离设备，多采用步履式行走机构在条带式露天矿作业。拉铲挖掘机通过向机身方向拖挖覆盖层并直接跨坑抛卸至已采空条带，实现高效率、低单耗的大规模剥离。"
  },
  {
    "id": "rotary-blasthole-drill",
    "en": "Rotary Blasthole Drill",
    "abbr": "",
    "aliases": [
      "rotary drill",
      "tricone drill",
      "surface blasthole drill",
      "open-pit drill rig",
      "露天牙轮钻机",
      "旋转穿孔钻机",
      "露天潜孔钻机"
    ],
    "zh": "牙轮钻机",
    "category": "openpit",
    "defEn": "A heavy track-mounted surface drill rig that applies high downward pulldown force and continuous rotation to a roller-cone bit while flushing cuttings out with compressed air to drill large-diameter production blastholes on open-pit benches. It is the primary drilling machine for high-volume hard-rock surface blasting.",
    "defZh": "露天矿台阶穿孔作业的主力重型履带式钻机，通过向三牙轮钻头施加较大轴压与连续回转破碎岩石，并利用压缩空气排出岩粉，以钻凿大孔径生产炮孔。牙轮钻机广泛适用于大规模硬岩露天矿的台阶爆破穿孔。"
  },
  {
    "id": "backbreak",
    "en": "Backbreak",
    "abbr": "",
    "aliases": [
      "blast backbreak",
      "crest backbreak",
      "wall backbreak",
      "帮壁后裂",
      "爆破后冲",
      "台阶后裂"
    ],
    "zh": "爆破后裂",
    "category": "openpit",
    "defEn": "Unwanted blast-induced rock fracturing and displacement extending behind the planned final dig limit or design bench crest in an open pit. Excessive backbreak flattens the bench face angle, narrows the catch berm, and leaves loose crest rock that elevates rockfall risk.",
    "defZh": "露天台阶爆破过程中，超出设计最终开挖线或坡顶线向保留岩体内部延伸的非计划爆破破裂与松动现象。严重的爆破后裂会使台阶坡面角变缓、缩窄安全平台宽度，并形成松动坡顶增加落石风险。"
  },
  {
    "id": "mineral-liberation",
    "en": "Mineral Liberation",
    "abbr": "",
    "aliases": [
      "liberation",
      "ore liberation",
      "liberation size",
      "单体解离",
      "解离度",
      "矿物解离"
    ],
    "zh": "矿物单体解离",
    "category": "processing",
    "defEn": "The physical detachment of valuable ore minerals from surrounding gangue minerals into discrete particles during crushing and grinding. Achieving sufficient mineral liberation exposes the target minerals so downstream processes such as gravity separation, froth flotation, or leaching can recover them effectively.",
    "defZh": "在破碎与磨矿过程中，将有用矿石矿物从伴生脉石矿物中机械剥离出来、使其成为相互独立单体颗粒的过程。达到充分的矿物单体解离，是重选、浮选或浸出等后续选冶工序有效回收有用矿物的前提。"
  },
  {
    "id": "bond-work-index",
    "en": "Bond Work Index",
    "abbr": "BWi",
    "aliases": [
      "Bond ball mill work index",
      "BBWi",
      "work index",
      "grindability index",
      "球磨功指数",
      "磨矿功指数",
      "邦德磨矿功指数"
    ],
    "zh": "邦德功指数",
    "category": "processing",
    "defEn": "A standard laboratory comminution index measuring an ore's resistance to grinding, expressed in energy per unit mass (typically kilowatt-hours per tonne). Metallurgists and plant designers use the Bond Work Index to size grinding mills and estimate the electrical power required to reach a target grind size.",
    "defZh": "通过标准实验室试验测得的衡量矿石抗磨碎难易程度的常用指标，通常以单位质量能耗（千瓦时/吨）表示。选矿工程师依据邦德功指数估算达到目标磨矿细度所需的电耗，并用于磨机规格选型与碎磨流程评估。"
  },
  {
    "id": "high-pressure-grinding-rolls",
    "en": "High-Pressure Grinding Rolls",
    "abbr": "HPGR",
    "aliases": [
      "high pressure grinding rolls",
      "roller press",
      "HPGR crusher",
      "高压辊磨",
      "辊压机"
    ],
    "zh": "高压辊磨机",
    "category": "processing",
    "defEn": "A comminution machine that compresses a bed of crushed ore between two counter-rotating rolls under very high pressure, inducing intense inter-particle breakage and micro-cracking. HPGR circuits are widely adopted in hard-rock plants to improve energy efficiency and reduce downstream ball-mill grinding demand.",
    "defZh": "利用两个相向旋转的重型压辊对矿石料层施加极高压力、通过颗粒间相互挤压破碎并产生微裂纹的碎磨设备。高压辊磨机在硬岩选矿厂中广泛用于降低碎磨综合能耗并减轻后续球磨机负荷。"
  },
  {
    "id": "magnetic-separation",
    "en": "Magnetic Separation",
    "abbr": "",
    "aliases": [
      "magnetic concentrator",
      "low-intensity magnetic separation",
      "LIMS",
      "WHIMS",
      "磁选法",
      "磁力选矿",
      "磁选机"
    ],
    "zh": "磁选",
    "category": "processing",
    "defEn": "A physical mineral concentration method that passes dry crushed ore or wet slurry through a magnetic field to separate strongly or weakly magnetic minerals — such as magnetite — from non-magnetic gangue. It is also used ahead of crushers and conveyors with tramp-iron magnets to protect equipment from scrap steel.",
    "defZh": "使干式矿料或湿式矿浆通过磁场，利用矿物磁性差异将强磁性或弱磁性矿物（如磁铁矿）与非磁性脉石分离的物理选矿方法。此外，选厂破碎与胶带系统前端也常配置除铁磁选装置，以防金属杂物损坏设备。"
  },
  {
    "id": "pressure-oxidation",
    "en": "Pressure Oxidation",
    "abbr": "POX",
    "aliases": [
      "autoclave oxidation",
      "pressure leaching",
      "sulphide pressure oxidation",
      "sulfide pressure oxidation",
      "高压氧化",
      "热压氧化",
      "加压浸出"
    ],
    "zh": "加压氧化",
    "category": "processing",
    "defEn": "A hydrometallurgical pre-treatment process in which refractory sulphide gold ore or concentrate is oxidised in high-temperature, high-pressure autoclaves injected with oxygen. Breaking down the encapsulating sulphide matrix liberates microscopic gold particles so conventional cyanide leaching can achieve substantially higher recovery.",
    "defZh": "在高温高压釜内通入氧气，将难处理硫化金矿石或金精矿中的硫化物矿物彻底氧化分解的湿法预处理工艺。通过破坏包裹金粒的硫化物晶格，使微细粒金充分暴露，从而大幅提高后续氰化浸出的选矿回收率。"
  },
  {
    "id": "preg-robbing",
    "en": "Preg-Robbing",
    "abbr": "",
    "aliases": [
      "preg robbing",
      "carbonaceous preg-robbing",
      "gold preg-robbing",
      "吸附劫金",
      "碳质劫金",
      "劫金"
    ],
    "zh": "劫金现象",
    "category": "processing",
    "defEn": "A metallurgical interference during gold cyanidation in which naturally occurring organic carbon or certain clay minerals in the ore prematurely adsorb dissolved gold-cyanide complexes from solution. Because this gold reports to the tailings instead of the activated carbon circuit, preg-robbing ores reduce recovery and often require pre-treatment or modified leaching strategies.",
    "defZh": "金矿氰化浸出过程中，矿石中天然存在的有机碳质物或特定黏土矿物抢先吸附溶液中已溶解金氰络合物的不利选冶现象。被劫夺的金会随尾矿流失而降低选矿回收率，因此劫金矿石往往需要预处理或调整浸出工艺。"
  },
  {
    "id": "cyanide-detoxification",
    "en": "Cyanide Detoxification",
    "abbr": "",
    "aliases": [
      "cyanide detox",
      "cyanide destruction",
      "CN detox",
      "WAD cyanide destruction",
      "尾矿破氰",
      "含氰尾矿解毒",
      "氰化物破坏"
    ],
    "zh": "破氰处理",
    "category": "processing",
    "defEn": "Chemical treatment of gold-plant tailings slurry or process water prior to discharge into a tailings storage facility to oxidise toxic free and weak-acid-dissociable cyanide into far less hazardous compounds. Effective cyanide detoxification protects wildlife and groundwater while supporting site environmental compliance.",
    "defZh": "在金矿选厂尾矿浆或工艺水排入尾矿库之前，采用化学氧化等工艺将有毒游离氰化物及弱酸解离氰化物转化为低毒或无害产物的环保处理过程。规范的破氰处理是保护野生动物、地下水安全及满足矿山环保合规的重要措施。"
  },
  {
    "id": "upstream-raise",
    "en": "Upstream Raise",
    "abbr": "",
    "aliases": [
      "upstream tailings dam",
      "upstream construction",
      "upstream embankment",
      "上游法筑坝",
      "上游式尾矿坝",
      "上游法"
    ],
    "zh": "上游式筑坝",
    "category": "processing",
    "defEn": "A staged tailings dam construction method in which each new embankment lift is built progressively inward over previously deposited tailings beach material. While it uses the least construction fill volume, its structural integrity relies heavily on wide beaches, low phreatic surfaces, and strict protection against static or seismic liquefaction.",
    "defZh": "随着库容需求增加，将后续各期子坝逐步向尾矿库内侧已沉积的尾矿干滩上叠加筑高的尾矿坝筑坝方法。上游式筑坝所需筑坝土石方量较少，但其稳定性高度依赖较宽的干滩、较低的浸润线及对静态与地震液化的严格防控。"
  },
  {
    "id": "downstream-raise",
    "en": "Downstream Raise",
    "abbr": "",
    "aliases": [
      "downstream tailings dam",
      "downstream construction",
      "downstream embankment",
      "下游法筑坝",
      "下游式尾矿坝",
      "下游法"
    ],
    "zh": "下游式筑坝",
    "category": "processing",
    "defEn": "A staged tailings dam construction method in which each successive lift is placed entirely outward on the downstream slope of the starter embankment using engineered rockfill or earthfill. Because no embankment lifts rest on unconsolidated tailings, downstream raises generally provide the highest seismic and static stability at the cost of larger fill volumes and footprint.",
    "defZh": "将后续各期子坝全部筑于初期坝下游外坡一侧、全部采用工程填筑岩土材料加高的尾矿坝筑坝方法。由于坝体不坐落在未固结尾砂之上，下游式筑坝通常具备最高的静力与抗震稳定性，但填筑工程量与占地面积也相应更大。"
  },
  {
    "id": "centreline-raise",
    "en": "Centreline Raise",
    "abbr": "",
    "aliases": [
      "centerline raise",
      "centreline tailings dam",
      "centerline tailings dam",
      "centreline construction",
      "中线法筑坝",
      "中线式尾矿坝",
      "中线法"
    ],
    "zh": "中线式筑坝",
    "category": "processing",
    "defEn": "A staged tailings dam construction method in which successive lifts are built vertically along the original crest axis of the starter dam, placing fill partly over the tailings beach and partly on the downstream slope. It represents an engineering compromise between the lower material requirements of upstream raises and the higher structural stability of downstream raises.",
    "defZh": "沿初期坝顶中轴线垂直向上逐期加高、同时将部分筑坝料铺设在尾矿干滩侧且主要结构位于下游坡一侧的尾矿坝筑坝方法。中线式筑坝在工程填筑量与坝体抗滑抗震稳定性之间取得了折中平衡。"
  },
  {
    "id": "geochemical-survey",
    "en": "Geochemical Survey",
    "abbr": "",
    "aliases": [
      "geochemistry",
      "soil sampling",
      "stream sediment sampling",
      "rock chip sampling",
      "化探",
      "地球化学勘探",
      "土壤地球化学测量"
    ],
    "zh": "地球化学勘查",
    "category": "geology",
    "defEn": "The systematic collection and laboratory analysis of soil, stream sediment, rock chip, vegetation, or water samples across an exploration area to detect elevated concentrations of target or pathfinder elements. Plotting these geochemical anomalies helps geologists narrow large tenements down to priority drill targets.",
    "defZh": "在勘查区内系统采集土壤、水系沉积物、岩石碎块、植物或水样并进行化学分析，以圈定成矿元素或伴生指示元素异常的找矿方法。结合地质填图解析地球化学异常，可帮助地质人员将大范围矿权区逐步缩小至重点钻探靶区。"
  },
  {
    "id": "air-core-drilling",
    "en": "Air-Core Drilling",
    "abbr": "AC",
    "aliases": [
      "aircore drilling",
      "air core",
      "AC drilling",
      "air-core rig",
      "空气岩心钻探",
      "AC钻探",
      "气举反循环浅钻"
    ],
    "zh": "空气岩心钻探",
    "category": "geology",
    "defEn": "A rapid, cost-effective shallow exploration drilling technique using dual-tube rods, a steel or tungsten-carbide blade bit, and compressed air to return relatively clean weathered rock chips and core-like pieces from unconsolidated cover and regolith. It is widely used in early-stage exploration to test geochemical anomalies down to fresh bedrock refusal before deeper reverse circulation (RC) or diamond drilling.",
    "defZh": "使用双壁钻杆、刮刀钻头与压缩空气将松散覆盖层和风化壳中的岩屑及柱状岩心样返送至地表的快速、低成本浅层勘探钻进方法。空气岩心钻探常用于早期找矿阶段，在开展更深的反循环或金刚石钻探前，钻至新鲜基岩遇阻为止以检验地球化学异常。"
  },
  {
    "id": "core-recovery",
    "en": "Core Recovery",
    "abbr": "",
    "aliases": [
      "total core recovery",
      "TCR",
      "drill core recovery",
      "岩心采取率",
      "岩心回收率",
      "总岩心采取率"
    ],
    "zh": "岩心采取率",
    "category": "geology",
    "defEn": "The total length of rock core actually recovered from a diamond drill core barrel, expressed as a percentage of the total interval length drilled in a run. Monitoring core recovery helps geologists judge assay sample reliability and alerts geotechnical engineers to heavily fractured, weathered, or cavity-prone ground.",
    "defZh": "金刚石钻探单回次实际从岩心管中取出的岩心总长度占该回次钻进进尺长度的百分比。核查岩心采取率既可评估化验样品的代表性与可靠性，也能提示岩土工程师关注强破碎、强风化或溶蚀空洞发育地段。"
  },
  {
    "id": "oriented-core",
    "en": "Oriented Core",
    "abbr": "",
    "aliases": [
      "core orientation",
      "orientated core",
      "oriented diamond core",
      "定向岩心",
      "岩心定向",
      "定向取心"
    ],
    "zh": "定向岩心",
    "category": "geology",
    "defEn": "Diamond drill core marked at the bottom of the hole with a physical reference mark before being broken off so its original three-dimensional orientation in the rock mass can be reconstructed at surface. Oriented core allows geologists and geotechnical engineers to measure the true dip and dip direction of veins, faults, and joint sets.",
    "defZh": "在井底折断提取前利用定向工具标定基准参考线的金刚石钻探岩心，回到地表后可还原其在地下岩体中的原始三维空间方位。借助定向岩心，地质与岩土工程师能够准确量测矿脉、断层及节理组的真实倾角与倾向。"
  },
  {
    "id": "downhole-survey",
    "en": "Downhole Survey",
    "abbr": "",
    "aliases": [
      "drillhole survey",
      "borehole survey",
      "gyro survey",
      "hole deviation survey",
      "孔内测斜",
      "钻孔轨迹测量",
      "陀螺测斜"
    ],
    "zh": "钻孔测斜",
    "category": "geology",
    "defEn": "The measurement of drillhole azimuth and inclination at intervals along a borehole using gyroscopic or magnetic instruments to track how the hole bends away from its planned trajectory. Accurate downhole surveys ensure mineralised intercepts and geological contacts are positioned reliably in three-dimensional models.",
    "defZh": "使用陀螺仪或磁性测斜仪沿钻孔不同深度分段测定方位角与倾角，以追踪钻孔偏离设计轨迹程度的测量作业。准确的钻孔测斜数据是确保矿化见矿段与地质界线在三维模型中精确定位的基础。"
  },
  {
    "id": "true-width",
    "en": "True Width",
    "abbr": "",
    "aliases": [
      "true thickness",
      "orebody true width",
      "apparent width",
      "downhole width",
      "真厚",
      "矿体真厚度",
      "视厚度"
    ],
    "zh": "真厚度",
    "category": "geology",
    "defEn": "The actual perpendicular thickness of an orebody or mineralised zone measured normal to its strike and dip, rather than the longer apparent intercept length recorded when a drillhole intersects the zone at an oblique angle. Distinguishing true width from downhole length is essential when interpreting exploration results and estimating resource volume.",
    "defZh": "垂直于矿体走向与倾向测得的实际法向厚度，区别于钻孔斜穿矿体时记录到的偏长孔深见矿长度（视厚度）。在解读勘探见矿报告和估算资源体积时，区分真厚度与钻孔视厚度至关重要。"
  },
  {
    "id": "channel-sampling",
    "en": "Channel Sampling",
    "abbr": "",
    "aliases": [
      "channel sample",
      "face channel sampling",
      "trench channel sampling",
      "槽样采集",
      "掌子面刻槽取样",
      "刻槽采样"
    ],
    "zh": "刻槽取样",
    "category": "geology",
    "defEn": "A geological sampling method that cuts a continuous, uniform-cross-section groove across an exposed rock face — such as a surface trench, outcrop, or underground development face — to collect all rock material along a defined interval. When cut carefully perpendicular to mineralisation, channel sampling provides a representative sample for grade estimation and grade control.",
    "defZh": "在探槽、地表露头或井下掘进工作面等暴露岩面上，按一定规格连续刻凿均匀沟槽并收集全部碎屑的地质取样方法。沿垂直矿化走向布置的刻槽取样能够提供代表性良好的样品，常用于品位估算与生产品位控制。"
  },
  {
    "id": "infill-drilling",
    "en": "Infill Drilling",
    "abbr": "",
    "aliases": [
      "resource infill drilling",
      "definition drilling",
      "close-spaced drilling",
      "加密钻进",
      "储量加密钻探",
      "勘探网加密"
    ],
    "zh": "加密钻探",
    "category": "geology",
    "defEn": "Drilling additional exploration or resource-definition holes at tighter spacing between existing drillholes within a known mineralised zone. Infill drilling improves understanding of geological and grade continuity, reduces estimation uncertainty, and supports upgrading Mineral Resources to higher-confidence categories.",
    "defZh": "在已知矿化范围内既有钻孔之间按更密网度补充施工的勘探或资源界定钻孔。加密钻探能够提高对地质构造与品位连续性的认识、降低估算不确定性，并支持将矿产资源量升级至更高置信度类别。"
  },
  {
    "id": "greenfields-exploration",
    "en": "Greenfields Exploration",
    "abbr": "",
    "aliases": [
      "greenfield exploration",
      "grassroots exploration",
      "early-stage exploration",
      "新区勘查",
      "草根勘探",
      "绿地找矿"
    ],
    "zh": "绿地勘探",
    "category": "geology",
    "defEn": "Early-stage mineral exploration undertaken in largely unexplored or untested territory well away from active mines and established mineral deposits. While greenfields programmes face lower discovery odds and longer development timelines, they represent the main pathway to discovering entirely new mineral districts.",
    "defZh": "在远离现有在产矿山和已知矿床、勘查程度较低的陌生区域开展的早期矿产找矿工作。尽管绿地勘探发现成矿的概率相对较低、前期周期更长，但它是发现全新大型成矿区带的主要途径。"
  },
  {
    "id": "brownfields-exploration",
    "en": "Brownfields Exploration",
    "abbr": "",
    "aliases": [
      "brownfield exploration",
      "near-mine exploration",
      "mine-site exploration",
      "矿区周边勘查",
      "近矿勘探",
      "老矿山深边部找矿"
    ],
    "zh": "棕地勘探",
    "category": "geology",
    "defEn": "Mineral exploration conducted within or immediately adjacent to an existing mining operation or known orebody to test depth extensions, parallel lodes, or nearby satellite targets. Because discoveries can leverage existing processing plants, permits, and haulage infrastructure, brownfields exploration typically carries lower technical risk and faster payback than greenfields work.",
    "defZh": "在现有在产矿山内部或其紧邻周边开展的找矿勘查，重点追索已知矿体的深部延深、平行矿脉或邻近卫星靶区。由于新发现资源可依托既有选厂、矿权及基础设施开发，棕地勘探通常较绿地勘探风险更低、转化更快。"
  },

  // =========================================================================
  // Batch 10 Expansion — Geotechnical Engineering, Ground Support & Monitoring,
  // Underground Mining Methods, Mine Hydrogeology & Environment, and
  // Occupational Health & Safety (40 terms)
  // =========================================================================
  {
    "id": "inclinometer",
    "en": "Inclinometer",
    "abbr": "",
    "aliases": [
      "borehole inclinometer",
      "slope inclinometer",
      "inclinometer casing",
      "深层测斜仪",
      "钻孔测斜仪",
      "边坡测斜仪"
    ],
    "zh": "测斜仪",
    "category": "rockmass",
    "defEn": "A geotechnical monitoring instrument lowered along a grooved borehole casing to measure subsurface lateral ground displacement at successive depths. Repeated inclinometer surveys help locate active shear planes and track movement rates inside open-pit slopes, tailings embankments, and weak underground ground.",
    "defZh": "沿钻孔内带导槽测斜管下放、用于分段量测地下不同深度水平位移的岩土监测仪器。通过定期复测测斜仪数据，可识别露天边坡、尾矿坝体或软弱围岩内部的潜在滑动面位置并跟踪变形速率。"
  },
  {
    "id": "time-domain-reflectometry",
    "en": "Time Domain Reflectometry",
    "abbr": "TDR",
    "aliases": [
      "TDR cable",
      "TDR monitoring",
      "coaxial cable monitoring",
      "时域反射法",
      "时域反射仪",
      "同轴电缆剪切监测"
    ],
    "zh": "时域反射监测",
    "category": "rockmass",
    "defEn": "A subsurface deformation monitoring technique that sends electrical pulses along a grouted coaxial cable installed in a borehole and analyses reflected signals to pinpoint where the cable is sheared or kinked. Time domain reflectometry provides an economical way to detect rock-mass shear zones in pit slopes, hangingwalls, and caving footprints.",
    "defZh": "向注浆固定在钻孔中的同轴电缆发射电脉冲并分析反射波形，从而定位电缆受剪切变形或折弯深度的深层岩土监测技术。时域反射监测经济高效，常用于探测露天边坡、采场上盘及崩落影响区内的岩体剪切带。"
  },
  {
    "id": "crackmeter",
    "en": "Crackmeter",
    "abbr": "",
    "aliases": [
      "crack meter",
      "vibrating wire crackmeter",
      "wire extensometer",
      "jointmeter",
      "测缝计",
      "地表裂缝计",
      "表面位移计"
    ],
    "zh": "裂缝计",
    "category": "rockmass",
    "defEn": "A surface or near-surface geotechnical gauge mounted across a tension crack, joint, or structural fracture to measure ongoing opening, closing, or shear movement. Crackmeters are widely deployed along open-pit crests, underground pillars, and concrete structures to provide early warning of accelerating instability.",
    "defZh": "跨接安装在张拉裂缝、节理或结构裂隙两侧的岩土监测仪表，用于持续量测裂缝的张开、闭合或错动位移。裂缝计广泛应用于露天坡顶、井下矿柱及支护结构表面，为岩体加速失稳提供早期预警。"
  },
  {
    "id": "self-drilling-anchor",
    "en": "Self-Drilling Anchor",
    "abbr": "SDA",
    "aliases": [
      "self-drilling bolt",
      "hollow-bar anchor",
      "hollow-bar bolt",
      "自进式锚杆",
      "中空自钻锚杆",
      "自钻式注浆锚杆"
    ],
    "zh": "自钻式锚杆",
    "category": "rockmass",
    "defEn": "A hollow threaded steel bar fitted with a sacrificial drill bit that drills into the rock mass, remains permanently in the hole as the reinforcement tendon, and serves as the grouting conduit in a single operation. Self-drilling anchors are especially effective in heavily fractured, squeezing, or collapsing ground where conventional boreholes will not stay open.",
    "defZh": "前端配一次性钻头的中空全螺纹钢锚杆，可在单次作业中完成钻进并直接留置孔内充当注浆通道与加固筋材。自钻式锚杆特别适用于强破碎、挤压变形或易塌孔围岩，能够克服常规钻孔成孔困难的问题。"
  },
  {
    "id": "excavation-damage-zone",
    "en": "Excavation Damage Zone",
    "abbr": "EDZ",
    "aliases": [
      "excavation disturbed zone",
      "blast damage zone",
      "rock mass damage zone",
      "围岩松动圈",
      "开挖扰动区",
      "围岩损伤区"
    ],
    "zh": "开挖损伤区",
    "category": "rockmass",
    "defEn": "The annulus of fractured, dilated, and weakened rock surrounding an underground opening created by blasting energy and mining-induced stress redistribution. Because the excavation damage zone exhibits lower strength and higher permeability than undisturbed rock, it strongly governs ground support demand and local groundwater seepage.",
    "defZh": "地下工程开挖后，受爆破冲击与围岩应力重分布共同作用而在巷道或采场周边形成的破裂、剪胀及强度劣化环带。由于开挖损伤区的岩体强度降低且渗透性增大，它直接影响围岩支护需求与局部渗水特征。"
  },
  {
    "id": "stress-shadow",
    "en": "Stress Shadow",
    "abbr": "",
    "aliases": [
      "stress relaxation zone",
      "destressed zone",
      "relaxation zone",
      "应力松弛区",
      "卸压区",
      "低应力区"
    ],
    "zh": "应力阴影区",
    "category": "rockmass",
    "defEn": "A region of substantially reduced compressive stress formed in the rock mass adjacent to an excavated stope, void, or caved zone because regional stresses flow around the opening instead of through it. While a stress shadow can lower rockburst risk in deep mines, excessive loss of clamping stress across joints can promote unravelling and stope hangingwall dilution.",
    "defZh": "地下采场、空区或崩落区周边因区域地应力绕流而形成的压应力显著降低区域。尽管应力阴影区在深井开采中有助于缓解高应力岩爆风险，但结构面法向夹紧力过度丧失往往会诱发围岩松动垮落与采场上盘贫化。"
  },
  {
    "id": "abutment-stress",
    "en": "Abutment Stress",
    "abbr": "",
    "aliases": [
      "abutment pressure",
      "mining abutment stress",
      "induced abutment stress",
      "支承压力",
      "边界支承压力",
      "矿柱支承应力"
    ],
    "zh": "支承应力",
    "category": "rockmass",
    "defEn": "Elevated compressive stress transferred onto unmined rock walls, pillars, and development headings flanking an active stope, longwall face, or caving front as load is shed from the extracted void. Managing abutment stress through careful stope sequencing and enhanced support helps prevent squeezing ground, slabbing, and rockbursts.",
    "defZh": "矿体采出后原岩荷载向采空区周边转移，并集中作用于采场端壁、矿柱、长壁工作面前方或崩落边界未采岩体上的高应力。通过优化采场回采顺序与加强支护来管控支承应力，可有效降低挤压大变形、板裂及岩爆风险。"
  },
  {
    "id": "kinematic-analysis",
    "en": "Kinematic Analysis",
    "abbr": "",
    "aliases": [
      "kinematic stability analysis",
      "stereonet kinematic analysis",
      "structural kinematic analysis",
      "运动学稳定性分析",
      "赤平投影运动学分析",
      "结构面运动学分析"
    ],
    "zh": "运动学分析",
    "category": "rockmass",
    "defEn": "A geometric screening method, typically performed on a stereonet, that evaluates whether measured discontinuity orientations and an excavation or slope face allow rock blocks to move freely into the opening. Kinematic analysis identifies potential planar, wedge, and toppling failure modes before detailed force-based limit-equilibrium or numerical calculations are undertaken.",
    "defZh": "通常借助赤平投影图开展的几何判别方法，用于检验实测结构面产状与边坡或地下开挖面的空间组合是否满足岩块自由滑移或倾倒的几何条件。运动学分析可在开展极限平衡或数值计算前，快速筛查潜在的平面滑动、楔体失稳与倾倒破坏模式。"
  },
  {
    "id": "joint-compressive-strength",
    "en": "Joint Compressive Strength",
    "abbr": "JCS",
    "aliases": [
      "joint wall compressive strength",
      "Barton-Bandis JCS",
      "节理壁抗压强度",
      "结构面壁岩强度",
      "节理面强度"
    ],
    "zh": "节理面抗压强度",
    "category": "rockmass",
    "defEn": "The effective uniaxial compressive strength of the rock forming the wall surfaces of a discontinuity, commonly estimated in the field with a Schmidt rebound hammer or reduced from intact rock strength where weathering or alteration is present. Together with the joint roughness coefficient, it is a core input to the empirical Barton-Bandis joint shear strength criterion.",
    "defZh": "节理或结构面壁面表层岩石的有效单轴抗压强度，现场常采用回弹仪估算，并在结构面存在风化或蚀变时相对完整岩石强度予以折减。它与节理粗糙度系数（JRC）共同构成经典巴顿—班迪斯（Barton-Bandis）结构面抗剪强度准则的核心参数。"
  },
  {
    "id": "triaxial-test",
    "en": "Triaxial Test",
    "abbr": "",
    "aliases": [
      "triaxial compression test",
      "confined compression test",
      "rock triaxial test",
      "三轴试验",
      "岩石三轴试验",
      "常规三轴压缩试验"
    ],
    "zh": "三轴压缩试验",
    "category": "rockmass",
    "defEn": "A standard laboratory rock-mechanics test in which a cylindrical core specimen is subjected to hydraulic confining pressure around its sides while axial load is increased to failure. Performing triaxial tests across multiple confining pressures establishes intact rock strength envelopes used to derive Mohr-Coulomb and Hoek-Brown parameters.",
    "defZh": "岩体力学室内标准试验之一，在向圆柱形岩心试件侧面施加恒定液压围压的条件下持续增加轴向荷载直至试件破坏，以测定岩石在三向应力状态下的力学行为。开展不同围压下的多组三轴压缩试验可拟合完整岩石强度包络线，用于确定莫尔-库仑与霍克-布朗准则参数。"
  },
  {
    "id": "bench-stoping",
    "en": "Bench Stoping",
    "abbr": "",
    "aliases": [
      "longhole benching",
      "narrow-vein bench stoping",
      "bench-and-fill stoping",
      "地下台阶空场法",
      "台阶回采法",
      "深孔台阶空场法"
    ],
    "zh": "台阶空场采矿法",
    "category": "underground",
    "defEn": "A mechanised underground open-stoping method for steep, narrow orebodies in which ore blocks (benches) between closely spaced sublevels are drilled and blasted in retreat along strike into an open slot. Broken ore is bogged from the lower sill drive, and waste rock backfill may be tipped progressively from the upper sublevel to limit open wall spans.",
    "defZh": "适用于急倾斜窄矿体的机械化地下空场采矿方法，在间距较小的相邻分段之间布置炮孔，向切割槽方向后退式爆破回采矿石台阶。爆落矿石由下部分段巷道铲运出矿，必要时可从上分段持续溜放废石充填以控制暴露壁面跨度。"
  },
  {
    "id": "uphole-retreat",
    "en": "Uphole Retreat",
    "abbr": "",
    "aliases": [
      "up-hole retreat",
      "uphole benching",
      "blind uphole stoping",
      "上向深孔后退法",
      "上向孔后退式开采",
      "上向扇形孔后退采矿法"
    ],
    "zh": "上向炮孔后退式采矿法",
    "category": "underground",
    "defEn": "An underground stoping variant in which fans of upward blastholes are drilled from a single lower sill drive and fired in retreat without excavating an upper drill drive. Uphole retreat reduces development costs and is widely applied in steep narrow veins, upper-level remnants, and crown-pillar stopes where top access is impractical.",
    "defZh": "仅依托单一底部凿岩出矿巷道向上钻凿扇形炮孔并逐排后退爆破的地下采矿方法，无需开掘顶部凿岩巷道。上向炮孔后退式采矿法可有效减少采准掘进工程量，常用于急倾斜窄矿脉、上部残矿及不便布置顶部巷道的顶柱回采。"
  },
  {
    "id": "resuing",
    "en": "Resuing",
    "abbr": "",
    "aliases": [
      "resue mining",
      "resue stoping",
      "split blasting",
      "剥离分采法",
      "选别分采法",
      "窄矿脉分采"
    ],
    "zh": "分采法",
    "category": "underground",
    "defEn": "A highly selective underground mining method for very narrow, high-grade veins in which the barren wall rock and the thin ore vein are blasted and removed in separate passes. By keeping waste rock segregated from the broken ore, resuing minimises dilution and preserves mill feed grade despite its lower productivity and higher labour intensity.",
    "defZh": "针对极薄高品位矿脉采用的高选择性地下采矿方法，将脉旁围岩与薄矿脉分次爆破并分别清理出矿。通过避免废石混入矿石流，分采法虽生产效率较低、人工投入较大，但能显著降低贫化率并保障入选品位。"
  },
  {
    "id": "square-set-stoping",
    "en": "Square-Set Stoping",
    "abbr": "",
    "aliases": [
      "square set mining",
      "square-set timbering",
      "方框支柱采矿法",
      "木方框支架法"
    ],
    "zh": "方框支架采矿法",
    "category": "underground",
    "defEn": "A classical supported underground mining method in which ore is excavated in small cubic blocks and immediately replaced with interlocking rectangular timber frames, often supplemented by waste backfill. Although largely replaced by modern mechanised cut-and-fill mining, square-set stoping remains a foundational textbook method for weak, irregular, high-grade orebodies.",
    "defZh": "一种经典的支护式地下采矿方法，将矿体按小块段逐次采出并立即架设相互咬合的矩形木方框支架，常配合废石充填以支承松软围岩。尽管现代机械化充填采矿法已基本取代该方法，方框支架采矿法仍是教材中针对极不稳固高品位矿体的代表性范例。"
  },
  {
    "id": "top-slicing",
    "en": "Top Slicing",
    "abbr": "",
    "aliases": [
      "top-slice caving",
      "top slicing method",
      "分层崩落采矿法",
      "顶部分层崩落法"
    ],
    "zh": "下向分层崩落法",
    "category": "underground",
    "defEn": "A classical underground caving method in which ore is extracted in horizontal slices starting at the top of the orebody and progressing downward, allowing the overlying waste rock or capping to collapse onto a timber mat after each slice. Though largely superseded by mechanised sublevel and block caving, top slicing illustrates high-recovery caving in weak, heavy ground.",
    "defZh": "从矿体顶部开始自上而下逐层水平回采的经典地下崩落采矿法，每采完一个分层即允许上覆废石或表岩垮落至铺设的隔离假顶之上。虽然该方法已大多被机械化分段崩落法和自然崩落法替代，但仍是软弱重地压矿体高回采率崩落开采的重要教材案例。"
  },
  {
    "id": "pillar-recovery",
    "en": "Pillar Recovery",
    "abbr": "",
    "aliases": [
      "pillar extraction",
      "pillar robbing",
      "secondary pillar extraction",
      "矿柱回收",
      "残柱回采",
      "二次矿柱回采"
    ],
    "zh": "矿柱回采",
    "category": "underground",
    "defEn": "The planned secondary extraction of structural pillars — such as rib, sill, or crown pillars — that were originally left in place to support primary stopes or workings. Pillar recovery requires careful stress assessment, backfilling, or controlled caving because removing load-bearing pillars redistributes ground stresses across surrounding excavations.",
    "defZh": "在一期采场回采完成并经充填或采取受控崩落措施后，对前期留设用于支承围岩的间柱、底柱或顶柱实施二次回采的作业。由于拆除承压矿柱会引起周边围岩地应力剧烈重分布，矿柱回采前必须开展严谨的应力与稳定性评估。"
  },
  {
    "id": "cave-propagation",
    "en": "Cave Propagation",
    "abbr": "",
    "aliases": [
      "caving propagation",
      "cave growth",
      "caveability",
      "自然崩落扩展",
      "冒落向上扩展",
      "可崩性"
    ],
    "zh": "崩落扩展",
    "category": "underground",
    "defEn": "The progressive upward fracturing and caving of the rock mass above an undercut in block or panel caving, driven by gravity and induced stresses as broken ore is drawn from below. Monitoring cave propagation with microseismic arrays and borehole instruments helps engineers verify continuous caving and prevent hazardous air-gap formation.",
    "defZh": "自然崩落法或盘区崩落法形成拉底空间并从底部持续放矿后，上覆岩体在重力与诱导应力共同作用下逐级破裂并向上自然冒落扩展的过程。利用微震监测和钻孔仪表跟踪崩落扩展进程，有助于确认岩体持续可崩并防范空顶气隙带来的冲击气浪风险。"
  },
  {
    "id": "draw-control",
    "en": "Draw Control",
    "abbr": "",
    "aliases": [
      "drawpoint control",
      "draw management",
      "caving draw control",
      "出矿控制",
      "放矿管理",
      "均衡放矿"
    ],
    "zh": "放矿控制",
    "category": "underground",
    "defEn": "The systematic scheduling and tracking of ore tonnage bogged from each drawpoint in block caving, panel caving, or sublevel caving operations. Disciplined draw control maintains even cave propagation, limits early waste dilution, and helps manage abutment stresses and mudrush hazards.",
    "defZh": "在自然崩落法、盘区崩落法或分段崩落法中，对各出矿口放矿量与放矿顺序进行的精细化计划调度与跟踪管理。严格的放矿控制有助于维持崩落面均匀推进、抑制废石过早混入贫化，并降低支承应力异常集中和溃泥风险。"
  },
  {
    "id": "hang-up",
    "en": "Hang-Up",
    "abbr": "",
    "aliases": [
      "hangup",
      "drawpoint hang-up",
      "ore pass hang-up",
      "arched boulder blockage",
      "溜井卡堵",
      "放矿口卡堵",
      "悬拱堵塞"
    ],
    "zh": "卡斗",
    "category": "underground",
    "defEn": "A blockage formed when oversized boulders interlock into a stable arch or when wet fine material bridges across a drawpoint, chute, or ore pass, halting gravity flow of broken rock. Clearing a hang-up is a high-risk underground task typically managed remotely with water cannons, drill booms, or specialised secondary blasting to keep crews away from the brow.",
    "defZh": "超规格大块矿岩相互咬合成拱或潮湿细料黏结架桥，导致出矿口、放矿溜槽或溜矿井内矿石重力自流中断的堵塞现象。处理卡斗属于高风险井下作业，通常需借助远距离遥控钻机、高压水枪或专用二次爆破手段消除，避免人员接近危险眉线区域。"
  },
  {
    "id": "subsidence",
    "en": "Subsidence",
    "abbr": "",
    "aliases": [
      "surface subsidence",
      "mining subsidence",
      "subsidence trough",
      "subsidence crater",
      "开采沉陷",
      "采动沉陷",
      "地表塌陷"
    ],
    "zh": "地表沉陷",
    "category": "underground",
    "defEn": "The downward sinking, trough formation, or surface caving of overlying strata and ground surface caused by underground extraction such as block caving, sublevel caving, longwall mining, or pillar collapse. Predicting and monitoring the subsidence zone is essential for protecting surface infrastructure, managing surface water inflow, and defining safe exclusion boundaries.",
    "defZh": "自然崩落法、分段崩落法、长壁开采或矿柱失稳等地下采矿活动引起上覆岩层移动并波及地表所造成的下沉盆地或塌陷坑现象。预测与监测地表沉陷影响范围对于保护地表设施、控制地表水灌入井下及划定安全警戒边界至关重要。"
  },
  {
    "id": "aquitard",
    "en": "Aquitard",
    "abbr": "",
    "aliases": [
      "confining layer",
      "confining bed",
      "aquiclude",
      "隔水层",
      "相对隔水层",
      "弱透水岩层"
    ],
    "zh": "弱透水层",
    "category": "geology",
    "defEn": "A low-permeability geological stratum — such as clay, siltstone, or tightly cemented shale — that transmits groundwater very slowly compared with an adjacent aquifer. Aquitards compartmentalise mine hydrogeological systems and can trap elevated pore water pressures behind open-pit slopes or above underground workings.",
    "defZh": "相较邻近含水层渗透性极低、地下水运移十分缓慢的岩土层，如黏土层、粉砂岩或致密页岩。弱透水层常将矿区地下水系统分割为不同水文单元，并可能在露天边坡后缘或地下工程顶板上方滞留较高的孔隙水压力。"
  },
  {
    "id": "confined-aquifer",
    "en": "Confined Aquifer",
    "abbr": "",
    "aliases": [
      "artesian aquifer",
      "pressurised aquifer",
      "pressurized aquifer",
      "承压水层",
      "自流含水层",
      "承压含水岩层"
    ],
    "zh": "承压含水层",
    "category": "geology",
    "defEn": "A fully saturated aquifer bounded above and below by low-permeability confining layers so that its groundwater is pressurised above the top of the aquifer, causing water levels in penetrating bores to rise above the aquifer roof. Excavating near or breaching a confined aquifer without advance depressurisation can trigger artesian inflows, pit-floor heave, or sudden underground water inrushes.",
    "defZh": "顶底板均受低渗透性隔水层或弱透水层约束、层内地下水水头高于含水层顶板、钻孔揭露时水位会上升至顶板以上的饱水含水层。若未提前疏干降压便在承压含水层附近开挖或将其揭露，易引发自流涌水、露天坑底隆起甚至井下突水事故。"
  },
  {
    "id": "hydraulic-gradient",
    "en": "Hydraulic Gradient",
    "abbr": "",
    "aliases": [
      "piezometric gradient",
      "head gradient",
      "water head gradient",
      "水力梯度",
      "渗流坡降",
      "水头梯度"
    ],
    "zh": "水力坡度",
    "category": "geology",
    "defEn": "The rate of change in hydraulic head per unit distance along a groundwater flow path, representing the driving potential behind subsurface flow. Steep hydraulic gradients around deep open pits, tailings embankments, and underground excavations elevate seepage velocities and outward seepage forces acting on slopes and dams.",
    "defZh": "地下水沿渗流路径单位长度上的水头损失或水头变化率，是驱动地下水运移的动力指标。在深大露天采坑、尾矿坝体或地下开挖空间周边，过大的水力坡度会增大渗流流速和指向临空面的渗透力，威胁边坡与坝体稳定。"
  },
  {
    "id": "transmissivity",
    "en": "Transmissivity",
    "abbr": "",
    "aliases": [
      "aquifer transmissivity",
      "hydraulic transmissivity",
      "透水系数",
      "含水层导水系数",
      "导水率"
    ],
    "zh": "导水系数",
    "category": "geology",
    "defEn": "A hydrogeological property describing the capacity of an aquifer to transmit groundwater horizontally across its entire saturated thickness, calculated as hydraulic conductivity multiplied by saturated thickness. Mine hydrogeologists rely on transmissivity values to design dewatering borefields and forecast mine inflow volumes.",
    "defZh": "表征含水层在整个饱水厚度范围内水平导水能力的水文地质参数，等于渗透系数与含水层饱水厚度的乘积。矿山水文地质工程师常依据导水系数设计疏干井网布置并预测矿山涌水量。"
  },
  {
    "id": "pumping-test",
    "en": "Pumping Test",
    "abbr": "",
    "aliases": [
      "aquifer test",
      "pump test",
      "step-drawdown test",
      "含水层抽水试验",
      "抽水测试",
      "水文抽水试验"
    ],
    "zh": "抽水试验",
    "category": "geology",
    "defEn": "A controlled field hydrogeological test in which groundwater is pumped from a test bore while water-level drawdown and subsequent recovery are recorded in both the pumping bore and nearby observation bores. Pumping tests characterise aquifer transmissivity, storage properties, and fault or boundary behaviour needed for dewatering design.",
    "defZh": "在试验钻孔内按受控流量（定流量或阶梯流量）抽水，并同步观测抽水孔及周边观测孔水位降深与恢复过程的现场水文地质试验。抽水试验用于测定含水层导水系数、储水特征及断层水文边界性质，是矿山疏干排水设计的重要依据。"
  },
  {
    "id": "seepage",
    "en": "Seepage",
    "abbr": "",
    "aliases": [
      "seepage flow",
      "groundwater seepage",
      "tailings seepage",
      "渗漏",
      "地下渗流",
      "坝体渗流"
    ],
    "zh": "渗流",
    "category": "geology",
    "defEn": "The slow movement and emergence of water through porous soils, fractured rock masses, waste rock dumps, or tailings embankments driven by a hydraulic gradient. Monitoring and intercepting seepage is critical both for maintaining slope and dam stability and for preventing process water or acidic drainage from leaving the mine site.",
    "defZh": "水在水力坡度驱动下通过多孔土体、裂隙岩体、排土场或尾矿坝体缓慢运移并渗出的现象。监测并截排渗流对于保障边坡与尾矿坝体稳定，以及防止含药剂废水或酸性矿山排水向矿区外迁移均至关重要。"
  },
  {
    "id": "acid-base-accounting",
    "en": "Acid-Base Accounting",
    "abbr": "ABA",
    "aliases": [
      "ABA testing",
      "static geochemical testing",
      "net acid production potential",
      "NAPP",
      "acid neutralising capacity",
      "acid neutralizing capacity",
      "酸碱核算",
      "产酸中和平衡测试",
      "净产酸潜能"
    ],
    "zh": "酸碱平衡测试",
    "category": "geology",
    "defEn": "A suite of static geochemical laboratory tests that compares a rock or tailings sample's maximum acid-generating potential from sulphide minerals against its natural acid-neutralising capacity (primarily from carbonate minerals). Acid-base accounting helps classify waste materials as potentially acid forming or non-acid forming so mines can design selective placement and drainage controls.",
    "defZh": "通过一组静态地球化学室内试验，对比岩石或尾矿样品中硫化物氧化的最大产酸潜能与碳酸盐矿物固有的中和能力的方法。酸碱平衡测试可将废石与尾矿划分为潜在产酸岩石和非产酸岩石，为分类排土与酸性矿山排水防控提供依据。"
  },
  {
    "id": "leachate",
    "en": "Leachate",
    "abbr": "",
    "aliases": [
      "mine leachate",
      "waste dump leachate",
      "tailings leachate",
      "淋滤液",
      "废石渗滤液",
      "浸出渗滤液"
    ],
    "zh": "渗滤液",
    "category": "geology",
    "defEn": "Water that has percolated through waste rock dumps, ore stockpiles, tailings, or heap-leach pads, dissolving soluble salts, metals, acid, or residual reagents along its path. Collecting, monitoring, and treating leachate prevents degraded mine water from contaminating surrounding soil, streams, and aquifers.",
    "defZh": "降水或地表水渗透穿过排土场、矿堆、尾矿库或堆浸场的过程中，溶解并携带其中可溶性盐分、金属离子、酸性物质或残余药剂所形成的液体。收集、监测并妥善处理渗滤液，可防止劣质矿山废水污染周边土壤、地表水与含水层。"
  },
  {
    "id": "contact-water",
    "en": "Contact Water",
    "abbr": "",
    "aliases": [
      "mine contact water",
      "affected water",
      "site contact runoff",
      "受影响矿区水",
      "矿区受污染径流",
      "矿山接触水"
    ],
    "zh": "接触水",
    "category": "geology",
    "defEn": "Rainfall runoff or seepage that has come into physical contact with active pits, disturbed mining areas, ore stockpiles, waste rock dumps, or tailings facilities and may carry elevated sediment, salinity, or metals. Effective mine water management diverts clean non-contact stormwater away from operations so only contact water requires containment, reuse, or treatment.",
    "defZh": "与在采采坑、扰动地表、矿堆、排土场或尾矿设施发生过物理接触，从而可能携带较高悬浮泥沙、盐度或金属离子的降雨径流与渗水。完善的矿山水平衡管理会通过截洪设施将洁净非接触雨水导流外排，仅对接触水进行收集、回用或达标处理。"
  },
  {
    "id": "cover-system",
    "en": "Cover System",
    "abbr": "",
    "aliases": [
      "store-and-release cover",
      "engineered cover",
      "waste rock cover",
      "tailings cover",
      "capping system",
      "蓄水蒸发覆盖层",
      "阻隔覆盖层",
      "废石场覆盖层"
    ],
    "zh": "封场覆盖层",
    "category": "openpit",
    "defEn": "An engineered multi-layer soil or benign-rock cap placed over waste rock dumps, reactive tailings, or disturbed landforms during mine rehabilitation and closure. Cover systems — including low-permeability barrier covers and arid-climate store-and-release covers — limit rainfall infiltration and oxygen ingress while providing a stable growth medium for revegetation.",
    "defZh": "在矿山复垦与闭坑阶段铺设于排土场、产酸尾矿库或扰动场地表面的工程化多层土石覆盖结构。封场覆盖层（包括低渗透阻隔型覆盖层与干旱区蓄水—蒸发型覆盖层）可有效抑制雨水下渗与氧气进入，并为植被恢复提供稳定基质。"
  },
  {
    "id": "occupational-exposure-limit",
    "en": "Occupational Exposure Limit",
    "abbr": "OEL",
    "aliases": [
      "workplace exposure standard",
      "WES",
      "threshold limit value",
      "TLV",
      "permissible exposure limit",
      "PEL",
      "职业暴露限值",
      "工作场所接触限值",
      "容许浓度"
    ],
    "zh": "职业接触限值",
    "category": "production",
    "defEn": "The statutory or guideline upper limit on the airborne concentration of a hazardous substance — such as respirable dust, diesel particulate matter, or toxic gas — to which most workers may be exposed over a defined period without generally suffering adverse health effects. Occupational hygienists measure worker exposure against these limits to verify whether ventilation, dust suppression, and respiratory controls are adequate.",
    "defZh": "法规或标准规定的作业场所空气中有害物质（如呼吸性粉尘、柴油颗粒物或有毒气体）浓度上限，人员在规定接触时间内处于该限值以下通常不会造成职业健康损害。职业卫生人员通过将现场检测结果与职业接触限值对比，验证通风、抑尘与呼吸防护措施是否有效。"
  },
  {
    "id": "whole-body-vibration",
    "en": "Whole-Body Vibration",
    "abbr": "WBV",
    "aliases": [
      "WBV exposure",
      "equipment vibration",
      "seat vibration",
      "全身性振动",
      "整车振动暴露"
    ],
    "zh": "全身振动",
    "category": "production",
    "defEn": "Mechanical vibration and jarring transmitted through a seat or operator platform into the entire body while operating mobile mining equipment such as haul trucks, loaders, bulldozers, and graders. Prolonged exposure to high vibration levels — amplified by rough haul roads and worn seat suspension — increases the risk of chronic lower-back and spinal disorders.",
    "defZh": "驾驶或操作矿用卡车、铲运机、推土机及平地机等移动设备时，经座椅或站立平台传导至操作人员全身的机械振动与颠簸冲击。若运输道路凹凸不平或座椅减振失效，长期暴露于较高强度的全身振动会显著增加慢性腰背部及脊柱损伤风险。"
  },
  {
    "id": "hand-arm-vibration",
    "en": "Hand-Arm Vibration",
    "abbr": "HAV",
    "aliases": [
      "hand-arm vibration syndrome",
      "HAVS",
      "vibration white finger",
      "localised vibration",
      "localized vibration",
      "局部振动",
      "手臂振动",
      "手传振动病"
    ],
    "zh": "手传振动",
    "category": "production",
    "defEn": "Localised mechanical vibration transmitted into a worker's hands and arms from handheld percussive or rotary equipment such as airleg rock drills, jackhammers, and impact wrenches. Repeated high exposure can cause vascular, nerve, and joint damage collectively known as hand-arm vibration syndrome.",
    "defZh": "使用气腿式凿岩机、风镐或冲击扳手等手持式冲击或旋转工具时，直接传导至作业人员手部与手臂的局部机械振动。长期反复暴露于高强度手传振动可引起末梢血管、神经及骨关节损伤，临床上统称为手传振动病。"
  },
  {
    "id": "fatigue-management",
    "en": "Fatigue Management",
    "abbr": "",
    "aliases": [
      "fatigue risk management",
      "FRMS",
      "shift fatigue",
      "operator fatigue",
      "疲劳风险管理",
      "作业疲劳管控",
      "倒班疲劳管理"
    ],
    "zh": "疲劳管理",
    "category": "production",
    "defEn": "A structured workplace safety approach to recognising and controlling reduced alertness caused by extended shifts, night work, disrupted sleep cycles, or long remote-site rosters. Effective fatigue management combines sensible roster design, work-hour limits and minimum rest periods, operator alertness monitoring, and a supportive reporting culture before tiredness leads to an incident.",
    "defZh": "针对长班次、夜班倒班、昼夜节律紊乱及偏远矿区轮班制度导致的警觉性下降，系统性识别与管控作业疲劳的安全管理方法。有效的疲劳管理结合合理排班、工作时长限制与最低休息保障、操作人员警觉性监测及鼓励提前报备疲倦的职场文化，防止疲劳引发事故。"
  },
  {
    "id": "hydrogen-sulphide",
    "en": "Hydrogen Sulphide",
    "abbr": "H₂S",
    "aliases": [
      "hydrogen sulfide",
      "H2S",
      "stinkdamp",
      "rotten egg gas",
      "sour gas",
      "硫化氢气体",
      "臭瓦斯"
    ],
    "zh": "硫化氢",
    "category": "underground",
    "defEn": "A colourless, flammable, and acutely toxic mine gas with a characteristic rotten-egg odour at low concentrations, generated by decaying organic matter, stagnant mine water, or chemical reactions involving sulphide minerals and acid. Because higher concentrations rapidly dull the sense of smell, electronic gas detection and reliable ventilation are essential controls.",
    "defZh": "一种无色、易燃且具有剧毒的矿井有害气体，低浓度时带有典型臭鸡蛋气味，可由有机物腐败、老空区积水或硫化物与酸性水反应产生。由于高浓度硫化氢会迅速麻痹人的嗅觉神经，井下必须依靠电子气体检测仪与可靠通风加以防控。"
  },
  {
    "id": "nitrogen-dioxide",
    "en": "Nitrogen Dioxide",
    "abbr": "NO₂",
    "aliases": [
      "NO2",
      "oxides of nitrogen",
      "NOx",
      "nitrous fumes",
      "氮氧化物",
      "硝烟",
      "二氧化氮气体"
    ],
    "zh": "二氧化氮",
    "category": "underground",
    "defEn": "A reddish-brown, highly irritant toxic gas generated underground by diesel engine exhaust and incomplete detonation of nitrate-based explosives. Inhaling nitrogen dioxide can severely irritate the deep airways and trigger delayed fluid accumulation in the lungs hours after exposure, making ventilation clearance and gas monitoring vital.",
    "defZh": "井下柴油设备尾气排放及含硝酸盐炸药不完全爆轰产生的红棕色强刺激性有毒气体。吸入二氧化氮可损伤深部呼吸道并在接触数小时后诱发迟发性肺水肿，因此充分的通风排烟与气体监测尤为关键。"
  },
  {
    "id": "bowtie-analysis",
    "en": "Bowtie Analysis",
    "abbr": "",
    "aliases": [
      "bow-tie analysis",
      "bowtie diagram",
      "bow-tie risk assessment",
      "领结图法",
      "领结风险分析",
      "蝴蝶结分析"
    ],
    "zh": "领结图分析",
    "category": "production",
    "defEn": "A visual risk-assessment method that places a central unwanted event — such as a ground collapse or underground fire — between its initiating threats and preventive controls on the left, and its mitigating controls and potential consequences on the right. Mining operations widely pair bowtie analysis with critical control management to clarify and verify high-consequence hazard barriers.",
    "defZh": "一种直观的图形化风险分析方法，以某一不希望发生的重大失控事件（风险分析中称顶事件，如冒顶垮塌或井下火灾）为中心，左侧梳理致因威胁与预防控制措施，右侧展示减缓控制措施与潜在后果。矿山企业广泛将领结图分析与关键控制措施管理结合使用，以明确并核查高后果风险的各道防线。"
  },
  {
    "id": "near-miss",
    "en": "Near Miss",
    "abbr": "",
    "aliases": [
      "near hit",
      "close call",
      "high-potential incident",
      "HPI",
      "险兆事件",
      "高潜在风险事件",
      "虚惊事件"
    ],
    "zh": "未遂事件",
    "category": "production",
    "defEn": "An unplanned workplace event that did not cause injury, illness, or equipment damage, but had the clear potential to do so under slightly different timing or positioning. Encouraging open reporting and investigation of near misses — particularly high-potential incidents — enables mines to strengthen controls before a serious injury occurs.",
    "defZh": "虽未造成人员伤害、职业病或设备损毁，但在时机或位置稍有差异时便极可能酿成事故的非计划性现场事件。鼓励透明报告并深入调查未遂事件（尤其是高潜在后果事件），有助于矿山在重大事故发生前及时补强安全防线。"
  },
  {
    "id": "stored-energy",
    "en": "Stored Energy",
    "abbr": "",
    "aliases": [
      "residual energy",
      "hazardous energy",
      "gravitational energy",
      "hydraulic stored energy",
      "残余能量",
      "储存能量",
      "危险能量"
    ],
    "zh": "蓄积能量",
    "category": "production",
    "defEn": "Residual gravitational, mechanical, hydraulic, pneumatic, electrical, or thermal energy remaining inside machinery, suspended loads, pressurised hoses, compressed springs, or stressed rock even after the primary power source is switched off. Identifying, dissipating, or mechanically restraining stored energy is a mandatory step during isolation before maintenance begins.",
    "defZh": "在主动力源切断后，仍残留在机械设备、悬吊重物、承压液压管路、受压弹簧或高应力岩体中的重力势能、机械能、液压能、气压能、电能或热能。在设备检修与能量隔离过程中，必须先识别、释放或机械锁定全部蓄积能量，以防意外释放伤人。"
  },
  {
    "id": "health-surveillance",
    "en": "Health Surveillance",
    "abbr": "",
    "aliases": [
      "occupational health surveillance",
      "medical surveillance",
      "health monitoring",
      "occupational health monitoring",
      "职业健康检查",
      "职业健康监测",
      "健康监护"
    ],
    "zh": "职业健康监护",
    "category": "production",
    "defEn": "A structured occupational medicine programme — including periodic lung-function testing, chest imaging, hearing checks, and biological screening — conducted for workers exposed to respirable dust, noise, vibration, or hazardous chemicals. Health surveillance helps detect work-related illness early while indicating whether workplace hygiene controls need reinforcement.",
    "defZh": "针对接触呼吸性粉尘、噪声、振动或有害化学物质的作业人员开展的系统性职业医学监测计划，涵盖定期肺功能检查、胸部影像筛查、听力测试及生物监测等。职业健康监护既能早期发现职业相关健康异常，也能反馈检验现场职业卫生控制措施是否需要加强。"
  },

  // =========================================================================
  // Batch 11 Expansion — Open Pit Mining & Waste Dumping, Processing,
  // Tailings & Water Treatment, Drill, Blast & Haulage Equipment, and
  // Exploration Geology & Resource Estimation (40 terms)
  // =========================================================================
  {
    "id": "bench-height",
    "en": "Bench Height",
    "abbr": "",
    "aliases": [
      "single bench height",
      "double bench height",
      "working bench height",
      "台阶高",
      "工作台阶高度"
    ],
    "zh": "台阶高度",
    "category": "openpit",
    "defEn": "The vertical distance between the crest and toe of a single excavated bench in an open pit. Bench height is selected to balance excavator digging reach, grade-control selectivity, drilling and blasting efficiency, and local slope stability.",
    "defZh": "露天矿单个开采台阶坡顶与坡脚之间的垂直高差。台阶高度的确定通常需综合权衡挖掘机作业高度、品位控制选择性、穿孔爆破效率以及局部边坡稳定性。"
  },
  {
    "id": "minimum-mining-width",
    "en": "Minimum Mining Width",
    "abbr": "MMW",
    "aliases": [
      "min mining width",
      "minimum working width",
      "minimum pushback width",
      "最小开采宽度",
      "最小平盘宽度",
      "最小采掘带宽度"
    ],
    "zh": "最小工作平盘宽度",
    "category": "openpit",
    "defEn": "The narrowest horizontal operating width required on an open-pit bench or pushback so loading equipment and haul trucks can manoeuvre, load, and travel safely and efficiently. Maintaining adequate minimum mining width is an essential practical constraint during pit optimisation, pushback sequencing, and final pit-bottom design.",
    "defZh": "露天矿工作台阶或分期扩帮区域内，满足挖掘机装车、矿用卡车调头及安全高效运输所需的最小水平作业宽度。在露天境界优化、分期扩帮排程及坑底收尾设计中，保证足够的最小工作平盘宽度是重要的工程约束条件。"
  },
  {
    "id": "drop-cut",
    "en": "Drop Cut",
    "abbr": "",
    "aliases": [
      "dropcut",
      "sinking cut",
      "bench drop cut",
      "露天开段沟",
      "下掘开段沟",
      "新水平掘沟"
    ],
    "zh": "开段沟",
    "category": "openpit",
    "defEn": "An initial sunken excavation blasted and dug below an active open-pit bench floor to establish a new lower working bench and create a free face for subsequent bench mining. Because a drop cut is tightly confined on multiple sides, blasting and drainage require extra care compared with standard open-face bench blasts.",
    "defZh": "在现有露天矿工作台阶底盘向下爆破并开挖的初始下沉沟槽，用于开辟下一新工作台阶并为后续台阶正常开采创造自由面。由于开段沟四周受围岩夹制较强且常处于坑内低洼处，其爆破设计与排水控制通常比常规台阶爆破要求更高。"
  },
  {
    "id": "switchback",
    "en": "Switchback",
    "abbr": "",
    "aliases": [
      "ramp switchback",
      "haul ramp switchback",
      "hairpin turn",
      "折返坡道",
      "折返弯道",
      "折返坑线",
      "回头弯"
    ],
    "zh": "折返道",
    "category": "openpit",
    "defEn": "A sharp reversal built into an open-pit haul ramp that redirects truck traffic in the opposite direction while maintaining a manageable ramp gradient within the pit geometry. Switchbacks are used when wall constraints, geology, or pit shape prevent a continuous spiral ramp, though they slow haulage and increase tyre wear.",
    "defZh": "露天矿运输坡道上设置的急转折返段，使矿用卡车改变行驶方向并继续沿可控坡度上下矿坑。当边帮空间、地质条件或采坑几何形态不便布置连续螺旋坡道时常采用折返道，但其会降低行车速度并加剧轮胎磨损。"
  },
  {
    "id": "bank-cubic-metre",
    "en": "Bank Cubic Metre",
    "abbr": "BCM",
    "aliases": [
      "bank cubic meter",
      "loose cubic metre",
      "loose cubic meter",
      "LCM",
      "in-situ volume",
      "自然方",
      "原状立方米",
      "松方",
      "虚方"
    ],
    "zh": "实方",
    "category": "openpit",
    "defEn": "One cubic metre of rock, ore, or soil measured in its undisturbed, in-situ state before blasting or excavation, used as the standard volume unit for open-pit earthmoving schedules and contracts. It is contrasted with the loose cubic metre (LCM), which measures the expanded volume of the same material after breaking and loading.",
    "defZh": "矿岩或土体在未经爆破与开挖扰动的原状状态下所占的一立方米体积，是露天矿土石方工程量计量与剥离计划的常用体积单位。实方通常与爆破铲装后体积膨胀形成的松方（虚方，LCM）相对照使用。"
  },
  {
    "id": "swell-factor",
    "en": "Swell Factor",
    "abbr": "",
    "aliases": [
      "volume swell",
      "rock swell",
      "earthmoving swell",
      "loose-to-bank ratio",
      "松散率",
      "体积松散系数",
      "松方系数"
    ],
    "zh": "松散系数",
    "category": "openpit",
    "defEn": "A measure of the percentage or ratio by which rock or soil expands in volume after blasting or excavation because air voids form between broken fragments. Accurate swell factors are essential for sizing haul-truck bodies, estimating stockpile volumes, and calculating total waste rock dump capacity.",
    "defZh": "矿岩或土体经爆破或开挖破碎后，因块体间产生空隙而导致松散体积相对原状体积增大的比例或系数。合理选取松散系数对核算矿用卡车车厢容积、矿堆方量及排土场总容积至关重要。"
  },
  {
    "id": "daylighting",
    "en": "Daylighting",
    "abbr": "",
    "aliases": [
      "daylighting structure",
      "daylighting plane",
      "daylight condition",
      "slope daylighting",
      "坡面出露",
      "顺坡出露",
      "临空出露"
    ],
    "zh": "结构面出露",
    "category": "openpit",
    "defEn": "The geometric condition in which a dipping geological discontinuity — such as a fault, joint, bedding plane, or wedge intersection — emerges onto an excavated pit bench face or slope wall. When a structure daylights at an angle flatter than the slope face and steeper than its friction angle, the rock mass loses toe restraint and becomes kinematically free to slide.",
    "defZh": "断层、节理、层面或楔体交线等倾斜地质结构面在露天采场台阶坡面或边帮上露头临空的几何状态。当不利结构面顺坡出露且其倾角小于边坡角、大于结构面摩擦角时，岩体失去坡脚约束，便具备发生平面或楔体滑动的运动学条件。"
  },
  {
    "id": "slope-buttress",
    "en": "Slope Buttress",
    "abbr": "",
    "aliases": [
      "buttress",
      "toe buttress",
      "waste rock buttress",
      "buttressing",
      "坡脚压脚",
      "压脚反压",
      "抗滑压脚"
    ],
    "zh": "坡脚反压体",
    "category": "openpit",
    "defEn": "A compacted or dumped mass of competent waste rock placed against the toe of an unstable open-pit slope or waste dump to add dead weight and increase resisting forces against sliding. Buttressing is a widely used remediation measure when slope movement threatens active ramps, portals, or final walls, provided adequate space is available at the toe.",
    "defZh": "堆筑于不稳定露天边坡或排土场坡脚处的块石或废石反压结构，通过增加坡脚自重和抗滑阻力来抑制边坡滑动变形。在坡脚具备布置空间的情况下，设置坡脚反压体是保护运输坡道、硐口或采场高帮的常用边坡治理措施。"
  },
  {
    "id": "diversion-drain",
    "en": "Diversion Drain",
    "abbr": "",
    "aliases": [
      "diversion channel",
      "interceptor drain",
      "perimeter drain",
      "surface water diversion",
      "截水沟",
      "防洪沟",
      "排洪沟"
    ],
    "zh": "截洪沟",
    "category": "openpit",
    "defEn": "An excavated channel or bunded trench constructed upslope around the perimeter of an open pit or waste rock dump to intercept natural stormwater runoff before it enters disturbed mining areas. Keeping clean surface water out of pit slopes and dumps reduces erosion, lowers pore water pressures, and minimises the volume of contact water requiring site management.",
    "defZh": "修筑于露天采场或排土场上游外围的排水沟渠或堤沟组合设施，用于在天然地表径流进入矿区扰动范围前将其拦截并引排至安全区域。有效截排外部雨水可减少边坡和排土场冲刷、降低孔隙水压力，并减少需要管理的矿区接触水总量。"
  },
  {
    "id": "angle-of-repose",
    "en": "Angle of Repose",
    "abbr": "",
    "aliases": [
      "repose angle",
      "natural angle of repose",
      "rill angle",
      "自然安息角",
      "休止角",
      "自然休止角"
    ],
    "zh": "安息角",
    "category": "openpit",
    "defEn": "The steepest natural angle relative to the horizontal at which loose, dry broken rock or granular material can come to rest without slumping or rolling downslope. In open-pit mining, angle of repose governs the natural rill slope of active waste rock dump faces and ore stockpiles before final shaping for rehabilitation.",
    "defZh": "松散干燥的破碎矿岩或颗粒物料在自然堆积状态下保持稳定而不发生滑塌或滚落的最大水平倾角。在露天矿中，安息角决定了排土场作业边坡及矿堆在未整形复垦前的自然堆积坡面形态。"
  },
  {
    "id": "paddock-dumping",
    "en": "Paddock Dumping",
    "abbr": "",
    "aliases": [
      "paddock dump",
      "paddock tipping",
      "格状排土",
      "平铺堆排",
      "分堆排土"
    ],
    "zh": "堆垛排土",
    "category": "openpit",
    "defEn": "A waste rock dump construction method in which haul trucks tip discrete loads tightly side by side across a flat lift surface before bulldozers push and level the heaps into a compacted layer. Compared with tipping over a high dump edge, paddock dumping reduces coarse-rock segregation, limits air and water ingress into reactive waste, and lowers tip-head edge hazards.",
    "defZh": "矿用卡车在平坦排土平台上按网格紧邻卸放单个料堆，随后由推土机推平并压实形成薄层的排土作业方式。与沿高边坡边缘倾倒相比，堆垛排土可减轻粗细块石离析、抑制空气与水分进入潜在产酸废石，并降低排土边缘作业风险。"
  },
  {
    "id": "tip-head",
    "en": "Tip Head",
    "abbr": "",
    "aliases": [
      "tiphead",
      "dump face",
      "dumping face",
      "end tipping",
      "end dumping",
      "排土工作面",
      "卸载眉线",
      "端头排土"
    ],
    "zh": "排土前沿",
    "category": "openpit",
    "defEn": "The active advancing crest edge of a waste rock dump or stockpile lift where haul trucks reverse to discharge loads, or short-dump back from the edge for a bulldozer to push over the face. Because freshly tipped rock can settle or slump unexpectedly, tip heads require safety bunds, regular crack inspections, and strict operating procedures.",
    "defZh": "排土场或矿堆台阶正在向前推进的卸载坡顶边缘区域，矿用卡车在此倒车直接向坡面倾倒，或距边缘一定距离提前卸载再由推土机推排。由于新排散体易发生沉降或塌肩，排土前沿必须设置安全挡墙、加强裂缝巡检并严格执行现场作业规程。"
  },
  {
    "id": "circulating-load",
    "en": "Circulating Load",
    "abbr": "",
    "aliases": [
      "circulating load ratio",
      "grinding circulating load",
      "closed-circuit load",
      "返砂比",
      "磨矿循环负荷",
      "返砂量"
    ],
    "zh": "循环负荷",
    "category": "processing",
    "defEn": "The stream of coarse oversize particles returned from a classifier — such as a hydrocyclone or screen — back to a grinding mill for further size reduction in a closed-circuit comminution loop, usually expressed as a percentage of fresh mill feed tonnage. Maintaining an appropriate circulating load improves grinding efficiency and reduces over-grinding of fine valuable minerals.",
    "defZh": "在闭路磨矿流程中，经水力旋流器或筛分设备分级后返回磨矿机重新磨碎的粗粒返砂量，通常以占新给矿量的百分比表示。维持合理的循环负荷有助于提高磨矿效率，并减少有用矿物的过磨损失。"
  },
  {
    "id": "carbon-regeneration",
    "en": "Carbon Regeneration",
    "abbr": "",
    "aliases": [
      "thermal regeneration",
      "carbon reactivation",
      "regeneration kiln",
      "炭再生",
      "活性炭热再生",
      "再生窑"
    ],
    "zh": "活性炭再生",
    "category": "processing",
    "defEn": "The process of restoring the gold-adsorption activity of barren activated carbon after elution by removing accumulated inorganic scale and heating the carbon in a controlled, low-oxygen regeneration kiln to drive off organic foulants. Effective carbon regeneration keeps gold adsorption kinetics strong across carbon-in-leach (CIL) and carbon-in-pulp (CIP) circuits and lowers soluble gold losses to tailings.",
    "defZh": "载金炭完成解吸后，通过酸洗除垢并在低氧再生窑中受控加热去除有机污染物，以恢复贫炭吸附活性的选厂工序。良好的活性炭再生可维持炭浸法（CIL）或炭浆法（CIP）流程的吸金速率，减少尾矿中的可溶金损失。"
  },
  {
    "id": "bio-oxidation",
    "en": "Bio-Oxidation",
    "abbr": "BIOX",
    "aliases": [
      "biooxidation",
      "bacterial oxidation",
      "biological oxidation",
      "sulphide bio-oxidation",
      "sulfide bio-oxidation",
      "细菌氧化",
      "生物预氧化",
      "微生物氧化"
    ],
    "zh": "生物氧化",
    "category": "processing",
    "defEn": "A biological pre-treatment process for refractory gold ores and flotation concentrates in which specialised acid-loving bacteria oxidise iron and arsenic sulphide minerals in aerated, agitated tanks. Breaking down the encapsulating sulphide matrix exposes microscopic gold particles so they can be recovered efficiently in downstream cyanide leaching.",
    "defZh": "针对难处理金矿石或浮选金精矿的一种生物预处理工艺，利用嗜酸氧化菌在充气搅拌槽内分解包裹金粒的黄铁矿、毒砂等硫化物矿物。硫化物晶格被氧化破坏后，微细粒金得以充分暴露，从而在后续氰化浸出工序中获得较高回收率。"
  },
  {
    "id": "smelting",
    "en": "Smelting",
    "abbr": "",
    "aliases": [
      "gold smelting",
      "bullion smelting",
      "smelting furnace",
      "火法熔炼",
      "金泥熔炼",
      "熔炼浇铸"
    ],
    "zh": "熔炼",
    "category": "processing",
    "defEn": "A high-temperature pyrometallurgical process in which metal-bearing concentrates, precipitates, or electrowon gold sludge are heated and chemically reduced or melted with fluxes in a furnace to separate molten metal (or matte) from lighter waste slag. In gold processing plants, gold-room smelting produces poured doré bars ready for shipment to a commercial refinery.",
    "defZh": "在高温炉内将金属精矿、沉淀物或电积金泥与熔剂共同熔融，利用密度与化学性质差异使熔融金属与熔渣分离的火法冶金过程。在金矿选厂中，冶炼室通过熔炼浇铸产出合质金锭，再送往精炼厂进一步提纯。"
  },
  {
    "id": "filter-press",
    "en": "Filter Press",
    "abbr": "",
    "aliases": [
      "plate-and-frame filter press",
      "pressure filter",
      "tailings filter press",
      "filter cake",
      "板框压滤机",
      "厢式压滤机",
      "压滤脱水"
    ],
    "zh": "压滤机",
    "category": "processing",
    "defEn": "A mechanical solid-liquid separation unit in which slurry is pumped under pressure into chambers lined with filter cloth to squeeze out filtrate water and leave behind a low-moisture solid filter cake. Filter presses are widely used in mining to dewater flotation concentrates, prepare tailings for paste fill plants, and produce dry-stack tailings.",
    "defZh": "通过高压将矿浆或尾矿浆泵入覆有滤布的滤室，挤出滤液并截留低含水率滤饼的机械固液分离设备。压滤机广泛用于矿山精矿脱水、膏体充填站尾砂过滤以及干排尾矿制备。"
  },
  {
    "id": "spigotting",
    "en": "Spigotting",
    "abbr": "",
    "aliases": [
      "tailings spigotting",
      "spigot discharge",
      "sub-aerial deposition",
      "支管分散放矿",
      "坝前放矿",
      "支管放矿",
      "多孔放矿"
    ],
    "zh": "分散放矿",
    "category": "processing",
    "defEn": "The controlled discharge of tailings slurry through multiple small-diameter branch pipes (spigots) spaced along a tailings dam embankment crest. Rotating active spigots promotes even tailings deposition, builds a wide, well-drained tailings beach against the wall, and shifts the decant pond away from the embankment for improved stability.",
    "defZh": "沿尾矿坝坝顶布设多个小口径放矿支管并轮换开启，使尾矿浆均匀排入库内的尾矿排放方式。分散放矿有利于形成宽阔、排水良好的尾矿干滩，并将澄清水池推离坝体，从而提升尾矿坝运行稳定性。"
  },
  {
    "id": "spillway",
    "en": "Spillway",
    "abbr": "",
    "aliases": [
      "emergency spillway",
      "TSF spillway",
      "dam spillway",
      "非常溢洪道",
      "尾矿库溢洪道",
      "排洪道"
    ],
    "zh": "溢洪道",
    "category": "processing",
    "defEn": "An engineered overflow channel or hydraulic structure constructed around the perimeter or at an abutment of a tailings storage facility or water dam to safely discharge excess stormwater during extreme rainfall events. Properly sized spillways work alongside adequate freeboard to prevent uncontrolled water overtopping and erosion of the dam crest.",
    "defZh": "修建于尾矿库或蓄水坝周边或坝端的工程泄流通道，用于在极端强降雨工况下安全排泄库内超额洪水。合理设计的溢洪道与安全超高共同保障水体不会漫顶冲刷坝体。"
  },
  {
    "id": "geomembrane-liner",
    "en": "Geomembrane Liner",
    "abbr": "",
    "aliases": [
      "HDPE liner",
      "geomembrane",
      "synthetic liner",
      "pond liner",
      "TSF liner",
      "土工膜",
      "高密度聚乙烯土工膜",
      "防渗膜"
    ],
    "zh": "防渗土工膜",
    "category": "processing",
    "defEn": "A very low-permeability synthetic polymer sheet — most commonly high-density polyethylene (HDPE) — welded into a continuous barrier beneath tailings storage facilities, heap leach pads, and process or evaporation ponds. Geomembrane liners restrict seepage of process chemicals or saline water into underlying soils and groundwater.",
    "defZh": "铺设并焊接于尾矿库底、堆浸场垫层及工艺水池或蒸发池底部的极低渗透性高分子合成防渗片材，最常见材质为高密度聚乙烯（HDPE）。防渗土工膜可有效阻隔含药剂工艺水或高盐废水向下覆土层和地下水渗漏。"
  },
  {
    "id": "reverse-osmosis",
    "en": "Reverse Osmosis",
    "abbr": "RO",
    "aliases": [
      "RO plant",
      "RO desalination",
      "membrane desalination",
      "反渗透水处理",
      "反渗透淡化",
      "反渗透脱盐"
    ],
    "zh": "反渗透",
    "category": "processing",
    "defEn": "A pressure-driven membrane water-treatment process that forces saline or brackish water through a semi-permeable membrane to separate dissolved salts and impurities from purified permeate water. Remote mines in arid regions rely heavily on reverse osmosis plants to supply drinking water and low-salinity process water while managing the concentrated brine reject.",
    "defZh": "施加高压迫使苦咸水或高盐矿井水透过半透膜，从而截留溶解盐类与杂质并产出淡水（产水）的膜法水处理技术。干旱偏远矿区广泛采用反渗透水处理站制备生活饮用水及低盐工艺用水，同时配套处置浓缩盐水。"
  },
  {
    "id": "lime-neutralisation",
    "en": "Lime Neutralisation",
    "abbr": "",
    "aliases": [
      "lime neutralization",
      "acid neutralisation",
      "acid neutralization",
      "lime dosing",
      "石灰中和法",
      "酸性水中和",
      "石灰投加中和"
    ],
    "zh": "石灰中和",
    "category": "processing",
    "defEn": "A widely used mine water-treatment and plant-conditioning process in which quicklime or hydrated lime is added to acidic mine drainage or process slurry to raise pH and precipitate dissolved heavy metals as solid hydroxides. In gold plants, lime dosing also maintains alkaline slurry conditions during cyanide leaching to prevent toxic hydrogen cyanide gas formation.",
    "defZh": "向酸性矿山排水或选矿矿浆中投加生石灰或熟石灰，以提高水体 pH 值并使溶解重金属生成氢氧化物沉淀的常用矿山水处理与调浆工艺。在金矿氰化浸出中，石灰投加还用于维持矿浆碱性环境，防止产生剧毒氰化氢气体。"
  },
  {
    "id": "total-dissolved-solids",
    "en": "Total Dissolved Solids",
    "abbr": "TDS",
    "aliases": [
      "dissolved solids",
      "water salinity",
      "saline mine water",
      "溶解性总固体",
      "总溶固",
      "水体矿化度"
    ],
    "zh": "总溶解固体",
    "category": "processing",
    "defEn": "A measure of the combined concentration of all inorganic salts, minerals, and small organic molecules dissolved in a water sample that pass through a fine laboratory filter. Monitoring TDS is critical at mines with saline groundwater because high salinity affects equipment corrosion, reagent consumption, reverse osmosis performance, and environmental discharge compliance.",
    "defZh": "表征水样中能够通过微孔滤膜的全部溶解性无机盐类、矿物质及少量溶解有机物总浓度的水质指标。在高盐地下水矿区，监测总溶解固体对评估设备腐蚀、选矿药剂消耗、反渗透脱盐负荷及环保排放合规十分关键。"
  },
  {
    "id": "total-suspended-solids",
    "en": "Total Suspended Solids",
    "abbr": "TSS",
    "aliases": [
      "suspended solids",
      "suspended sediment",
      "non-filterable residue",
      "悬浮物",
      "悬浮固体",
      "总悬浮物"
    ],
    "zh": "总悬浮固体",
    "category": "processing",
    "defEn": "The dry mass concentration of undissolved solid particles — such as silt, clay, fine rock flour, and organic matter — retained on a standard laboratory filter after filtering a water sample. Mines track TSS across sediment ponds, clarifiers, and discharge points to verify settling efficiency and prevent turbid runoff from harming downstream waterways.",
    "defZh": "水样经标准滤膜过滤后截留在滤膜上的未溶解固体颗粒（如粉砂、黏土、细岩粉及悬浮有机物）烘干后的质量浓度。矿山常在沉淀池、澄清设施及外排口监测总悬浮固体，以检验沉降处理效果并防止浑浊径流污染下游水体。"
  },
  {
    "id": "sub-drill",
    "en": "Sub-Drill",
    "abbr": "",
    "aliases": [
      "subdrill",
      "sub-drilling",
      "subdrilling",
      "overdrill",
      "超深",
      "底孔超深",
      "钻孔超深"
    ],
    "zh": "炮孔超深",
    "category": "production",
    "defEn": "The additional hole length drilled below the planned bench floor elevation in open-pit or bench blastholes so explosive energy breaks cleanly through the rock toe. Insufficient sub-drill leaves hard, uneven toe humps that hinder loading, whereas excessive sub-drill wastes explosives and damages the top rock and crest of the bench below.",
    "defZh": "露天台阶或地下台阶爆破穿孔时，炮孔底部特意超出设计台阶底盘标高向下多钻的附加深度，以确保底部矿岩充分破碎。炮孔超深不足易残留难挖的根底，超深过大则会浪费炸药并损伤下部台阶上部岩体与坡顶。"
  },
  {
    "id": "peak-particle-velocity",
    "en": "Peak Particle Velocity",
    "abbr": "PPV",
    "aliases": [
      "blast vibration",
      "ground vibration",
      "vibration monitoring",
      "峰值质点速度",
      "爆破振速",
      "爆破振动速度"
    ],
    "zh": "质点峰值振速",
    "category": "production",
    "defEn": "The maximum speed at which rock or soil particles oscillate as a blast-induced seismic wave passes a monitoring geophone, widely used as the primary engineering metric for blast ground vibration. Mines monitor PPV to protect nearby open-pit slopes, underground openings, tailings embankments, and surrounding structures or communities.",
    "defZh": "爆破地震波传播经过监测点时，岩土介质质点振动所达到的最大瞬时速度，是国际和国内通用的爆破振动强度核心评价指标。矿山通过布设测振仪监测质点峰值振速，以保护邻近露天边坡、井下巷道、尾矿坝及周边建构筑物安全。"
  },
  {
    "id": "smooth-blasting",
    "en": "Smooth Blasting",
    "abbr": "",
    "aliases": [
      "smooth wall blasting",
      "perimeter blasting",
      "contour blasting",
      "cushion blasting",
      "光爆",
      "周边爆破",
      "轮廓爆破"
    ],
    "zh": "光面爆破",
    "category": "production",
    "defEn": "A controlled wall-blasting technique in which closely spaced, lightly charged perimeter holes are fired last in the blast sequence to shear cleanly along the final excavation profile. Widely used in underground development headings and slope trim cuts, smooth blasting minimises overbreak, reduces rock-mass blast damage, and lowers ground support and scaling demand.",
    "defZh": "沿开挖最终轮廓线布置间距较密、装药量较轻的周边炮孔，并在爆破起爆顺序末尾起爆以使围岩沿设计轮廓平滑剪断的控制爆破技术。光面爆破广泛应用于地下掘进工作面与边坡修整作业，可显著减少超挖与爆破损伤，降低撬毛和支护工作量。"
  },
  {
    "id": "muckpile",
    "en": "Muckpile",
    "abbr": "",
    "aliases": [
      "muck pile",
      "blast muckpile",
      "broken rock pile",
      "爆破矿堆",
      "矿岩爆堆",
      "爆落矿堆"
    ],
    "zh": "爆堆",
    "category": "production",
    "defEn": "The heap of fragmented ore or waste rock formed on a bench or underground heading floor immediately after a blast. Muckpile shape, looseness, and horizontal throw directly influence excavator or load-haul-dump (LHD) loader digging productivity, bucket fill factors, and ore-waste dilution control.",
    "defZh": "爆破后在露天台阶或地下掘进工作面底板上形成的爆落矿岩堆积体。爆堆的形态、松散程度及前冲抛掷距离直接影响挖掘机或铲运机的铲装效率、满斗率以及矿石贫化控制。"
  },
  {
    "id": "haul-cycle-time",
    "en": "Haul Cycle Time",
    "abbr": "",
    "aliases": [
      "truck cycle time",
      "haulage cycle",
      "load-haul-dump cycle",
      "卡车循环时间",
      "装运循环周期",
      "汽车运输周期"
    ],
    "zh": "运输循环时间",
    "category": "production",
    "defEn": "The total time required for a haul truck or load-haul-dump (LHD) loader to complete one full production loop — including spotting, loading, hauling loaded, queuing and tipping, and returning empty to the loading face. Shortening haul cycle times through well-maintained haul roads, efficient dispatch, and balanced loader-truck matching directly increases mine haulage capacity.",
    "defZh": "矿用卡车或铲运机完成一次完整装运作业循环所需的总时间，涵盖调车对位、装车、重车运行、排队卸载及空车返回等环节。通过改善道路维护、优化调度与合理车铲配比来缩短运输循环时间，可直接提升矿山运能。"
  },
  {
    "id": "payload",
    "en": "Payload",
    "abbr": "",
    "aliases": [
      "truck payload",
      "bucket payload",
      "payload management",
      "rated payload",
      "载重量",
      "实载量",
      "矿卡载重"
    ],
    "zh": "有效载荷",
    "category": "production",
    "defEn": "The actual mass of ore or waste rock carried inside a haul truck tray, loader bucket, or hoisting skip during a single production trip. Modern mines track payload with onboard weighing systems to prevent both under-loading (which lowers fleet productivity) and overloading (which accelerates tyre, structural, and braking wear and increases safety risk).",
    "defZh": "矿用卡车车厢、铲运机铲斗或提升箕斗在单趟作业中实际装载的矿岩质量。现代矿山普遍借助车载称重系统实时监控有效载荷，既避免欠载造成运能浪费，也防止超载引发轮胎、车架及制动系统过早损毁与安全隐患。"
  },
  {
    "id": "equipment-availability",
    "en": "Equipment Availability",
    "abbr": "",
    "aliases": [
      "mechanical availability",
      "physical availability",
      "fleet availability",
      "设备可动率",
      "设备完好率",
      "机械可用率"
    ],
    "zh": "设备可用率",
    "category": "production",
    "defEn": "The proportion of total calendar or scheduled time that a mining machine — such as a drill rig, excavator, load-haul-dump (LHD) loader, or haul truck — is mechanically fit and ready for work rather than down for planned maintenance or unplanned breakdowns. Availability is tracked alongside equipment utilisation to measure fleet reliability and plan mine production schedules.",
    "defZh": "在计划日历时间或排班时间内，凿岩台车、挖掘机、铲运机或矿用卡车等矿山设备处于机械完好、随时可投入作业状态（未因计划检修或故障停机）的时间占比。现场常将设备可用率与设备利用率结合跟踪，以衡量车队可靠性并编制生产计划。"
  },
  {
    "id": "belt-conveyor",
    "en": "Belt Conveyor",
    "abbr": "",
    "aliases": [
      "conveyor belt",
      "overland conveyor",
      "mine conveyor",
      "decline conveyor",
      "皮带输送机",
      "胶带输送机",
      "皮带机"
    ],
    "zh": "带式输送机",
    "category": "production",
    "defEn": "A continuous bulk material-handling system that transports crushed ore or waste rock on an endless reinforced rubber belt supported by idler rollers and driven by motorised pulleys. Belt conveyors are widely used in crushing and stockpiling circuits, overland haulage corridors, and inclined underground declines where steady, high-tonnage transport reduces truck haulage cost and diesel emissions.",
    "defZh": "以由托辊支承、电动滚筒驱动的环形强化橡胶输送带连续运送破碎矿石或废石的散料输送设备。带式输送机广泛用于破碎与堆场系统、长距离地表运输廊道以及大型地下斜坡道运输，可在高运量工况下显著降低卡车运距与柴油排放。"
  },
  {
    "id": "step-out-drilling",
    "en": "Step-Out Drilling",
    "abbr": "",
    "aliases": [
      "stepout drilling",
      "extensional drilling",
      "exploration step-out",
      "延伸钻探",
      "追索钻探",
      "外扩钻探"
    ],
    "zh": "外推钻探",
    "category": "geology",
    "defEn": "Exploration drilling positioned outside the currently defined footprint of a known orebody to test whether mineralisation continues along strike, down dip, or down plunge. Successful step-out drilling expands the total mineralised envelope and supports Mineral Resource growth, in contrast to infill drilling inside known limits.",
    "defZh": "布置在已圈定矿体边界之外的勘探钻探工程，用于验证矿化体沿走向、倾向深部或倾伏方向是否继续延伸。与在已知范围内提高置信度的加密钻探不同，外推钻探的核心目标是扩大矿体边界并实现资源量增储。"
  },
  {
    "id": "plunge",
    "en": "Plunge",
    "abbr": "",
    "aliases": [
      "plunge angle",
      "shoot plunge",
      "fold plunge",
      "trend and plunge",
      "倾伏",
      "矿体倾伏",
      "倾伏向与倾伏角"
    ],
    "zh": "倾伏角",
    "category": "geology",
    "defEn": "The vertical angle measured downward from the horizontal to a linear geological feature — such as an ore shoot axis, fold hinge, or structural intersection lineation — along its compass trend. Identifying the plunge of high-grade shoots is critical for aiming exploration drilling and planning underground mine development in structurally controlled gold deposits.",
    "defZh": "富矿柱轴线、褶皱枢纽或结构面交线等线状地质要素沿其倾伏方向与水平面之间的向下夹角。在受构造控制的硬岩金矿中，准确掌握富矿体倾伏角对布置深部找矿钻孔与规划地下矿山开拓方向尤为关键。"
  },
  {
    "id": "ore-shoot",
    "en": "Ore Shoot",
    "abbr": "",
    "aliases": [
      "high-grade shoot",
      "gold shoot",
      "mineralised shoot",
      "mineralized shoot",
      "富矿体",
      "富矿带",
      "矿柱状富矿段"
    ],
    "zh": "富矿柱",
    "category": "geology",
    "defEn": "A concentrated, higher-grade linear or tabular zone of mineralisation located within a broader vein, shear zone, or host structure. In hard-rock gold mines, ore shoots commonly form along fault bends, fold hinges, or structural intersections and often dictate stope layout and mine economics.",
    "defZh": "赋存于更宽大矿脉、剪切带或含矿构造内部、矿石品位显著富集的柱状或板状高品位矿化段。在硬岩金矿中，富矿柱常受断层转折端、褶皱转折带或构造交汇部位控制，往往直接决定采场布置与矿山经济效益。"
  },
  {
    "id": "orogenic-gold-deposit",
    "en": "Orogenic Gold Deposit",
    "abbr": "",
    "aliases": [
      "orogenic gold",
      "lode gold deposit",
      "mesothermal gold deposit",
      "shear-hosted gold",
      "造山型金矿床",
      "造山带金矿",
      "脉状金矿"
    ],
    "zh": "造山型金矿",
    "category": "geology",
    "defEn": "A major class of structurally controlled hard-rock gold deposits formed from deep metamorphic fluids channelled along regional faults and shear zones during mountain-building (orogenic) tectonic events. Hosting much of Western Australia's and Victoria's gold production, orogenic gold deposits typically occur as quartz-carbonate veins and altered wall-rock lodes with strong structural continuity down plunge.",
    "defZh": "在造山构造运动过程中，深部变质成矿热液沿区域断层与剪切带运移沉淀形成的一类重要构造控制型硬岩金矿床。造山型金矿是西澳大利亚与维多利亚州等地的主要金矿类型，多以石英—碳酸盐脉及蚀变围岩矿脉形式产出，常沿构造倾伏方向具有较强深部延伸性。"
  },
  {
    "id": "wireframe",
    "en": "Wireframe",
    "abbr": "",
    "aliases": [
      "wireframe model",
      "3D wireframe",
      "geological wireframe",
      "orebody wireframe",
      "solid model",
      "线框模型",
      "矿体线框",
      "三角网模型"
    ],
    "zh": "三维线框模型",
    "category": "geology",
    "defEn": "A three-dimensional digital surface or closed solid built from interconnected triangles to represent geological contacts, mineralised envelopes, faults, pit shells, or underground excavations in mine-planning software. Closed orebody wireframes constrain block-model volume and ensure grade estimation stays within geologically interpreted boundaries.",
    "defZh": "在矿业三维软件中由相互连接的三角网构建而成的数字曲面或封闭实体，用于表达地质界线、矿体包络面、断层、露天境界或井下开挖空间。封闭矿体三维线框模型用于约束块体模型体积，确保品位估值严格限定在地质解译边界内。"
  },
  {
    "id": "geological-domain",
    "en": "Geological Domain",
    "abbr": "",
    "aliases": [
      "estimation domain",
      "resource domain",
      "mineralisation domain",
      "mineralization domain",
      "domaining",
      "估算域",
      "矿化域",
      "地质分区"
    ],
    "zh": "地质域",
    "category": "geology",
    "defEn": "A three-dimensional subdivision of a mineral deposit defined by shared lithology, structural orientation, alteration, weathering state, and grade-distribution characteristics for Mineral Resource estimation. Separating distinct geological domains prevents high-grade mineralisation from being artificially smeared into barren wall rock during interpolation.",
    "defZh": "在矿产资源量估算中，依据一致的岩性、构造产状、蚀变特征、风化程度及品位分布规律对矿床划分出的三维地质单元。合理划分地质域可在空间插值过程中防止高品位矿化信息被人为涂抹扩散至无矿围岩中。"
  },
  {
    "id": "compositing",
    "en": "Compositing",
    "abbr": "",
    "aliases": [
      "sample compositing",
      "drillhole compositing",
      "length-weighted compositing",
      "composite sample",
      "等长组合",
      "样长组合",
      "组合样"
    ],
    "zh": "样品组合",
    "category": "geology",
    "defEn": "The mathematical combination of raw drillhole assay intervals of varying lengths into regular, equal-length sample intervals using length-weighted (and, where needed, density-weighted) averaging before resource modelling. Compositing gives every data point consistent sample-length support so statistical summaries, variograms, and kriging weights are not biased by irregular sampling intervals.",
    "defZh": "在开展资源量建模之前，将原始钻孔中长短不一的化验样段按样长加权（必要时结合体积密度加权）合并为等长规则样段的数学处理步骤。样品组合可确保各数据点具有一致的样长支撑尺度，避免不均匀采样长度对统计分析、变异函数及克里金估值权重产生偏差。"
  },
  {
    "id": "inverse-distance-weighting",
    "en": "Inverse Distance Weighting",
    "abbr": "IDW",
    "aliases": [
      "inverse distance",
      "inverse distance squared",
      "ID2",
      "IDW interpolation",
      "距离反比法",
      "反距离幂次法",
      "距离倒数加权法"
    ],
    "zh": "反距离加权法",
    "category": "geology",
    "defEn": "A deterministic spatial interpolation method used in block modelling that estimates an unknown block grade as a weighted average of surrounding drillhole composites, giving closer samples higher weight according to an inverse power of distance. Because it is transparent and does not require a fitted variogram, IDW is widely used for early-stage estimates and as an independent cross-check against kriging.",
    "defZh": "块体模型品位估值中常用的确定性空间插值方法，按周边钻孔组合样到目标块体距离的倒数幂次分配权重，距离越近的样品权重越高。由于原理直观且不依赖拟合变异函数，反距离加权法常用于早期资源估算或作为克里金法估值的独立交叉校核。"
  },

  // =========================================================================
  // Batch 12 Expansion — Long-Form Ep09–18 Core Concepts, Shorts Day 58–267
  // Field Terms, and Australian Hard-Rock Gold Mining (40 terms)
  // =========================================================================
  {
    "id": "stope-optimisation",
    "en": "Stope Optimisation",
    "abbr": "",
    "aliases": [
      "stope optimization",
      "stope optimiser",
      "stope optimizer",
      "Mineable Shape Optimizer",
      "MSO",
      "采场形态优化",
      "可采形态优化",
      "采场边界优化"
    ],
    "zh": "采场优化",
    "category": "underground",
    "defEn": "A computer-based mine-planning process that evaluates a geological block model under defined cut-off grade, minimum mining width, and geometric rules to generate economically favourable underground stope shapes — widely performed with commercial stope-optimisation tools such as Mineable Shape Optimizer (MSO). Optimised shapes serve as an initial economic framework and still require geotechnical stability checks, access layout, and scheduling before becoming an approved stope design.",
    "defZh": "在给定截止品位、最小开采宽度和几何约束条件下，利用计算机对地质块体模型进行分析以生成经济合理地下采场形态的规划过程，行业内常使用 Mineable Shape Optimizer（MSO）等商业软件完成。优化输出的采场形态仅构成初步经济方案，仍需完成岩土稳定性校核、通道布置与生产排程后才能形成获批的采场设计。"
  },
  {
    "id": "stope-slot",
    "en": "Stope Slot",
    "abbr": "",
    "aliases": [
      "open stope slot",
      "slot opening",
      "slot blasting",
      "切割槽",
      "拉槽",
      "采场拉槽"
    ],
    "zh": "采场切割槽",
    "category": "underground",
    "defEn": "An initial narrow void blasted across the full height and width of an underground stope — typically opened outwards from a raise — to create the first free face and expansion space for broken rock before main production rings are fired. Establishing a clean stope slot is critical in open stoping because subsequent production rings cannot break reliably without sufficient void volume.",
    "defZh": "在地下采场主排生产炮孔起爆之前，沿采场全高与全宽先行爆破形成的窄长初始空腔（通常依托切割天井向外扩槽形成），为后续矿石爆破提供首个自由面和碎胀补偿空间。在空场采矿法中，能否顺利拉通采场切割槽至关重要，若补偿空间不足，后续生产排孔将难以有效崩矿。"
  },
  {
    "id": "decline-gradient",
    "en": "Decline Gradient",
    "abbr": "",
    "aliases": [
      "ramp gradient",
      "decline grade",
      "decline slope",
      "haulage gradient",
      "斜坡道纵坡",
      "斜坡道坡率"
    ],
    "zh": "斜坡道坡度",
    "category": "underground",
    "defEn": "The steepness of an underground decline, commonly expressed as a vertical-to-horizontal ratio, percentage, or inclination angle, governing how quickly the tunnel gains depth relative to its driven length. Steeper gradients shorten the decline itself, whereas flatter gradients ease loaded haul-truck travel and reduce heat and wear; the chosen gradient depends on site fleet and design standards.",
    "defZh": "地下斜坡道的倾斜陡缓程度，通常以垂直高差与水平距离之比、百分比或倾角表示，决定了巷道每掘进单位长度所能延深的垂高。较陡的坡度可缩短斜坡道掘进总长度，较缓的坡度则更利于重车爬坡、降低设备发热与损耗，具体设计坡度取决于矿山车型与设计标准。"
  },
  {
    "id": "developed-ore",
    "en": "Developed Ore",
    "abbr": "",
    "aliases": [
      "developed ore inventory",
      "developed stocks",
      "ready-to-mine ore",
      
      "备采矿量"
    ],
    "zh": "采准矿量",
    "category": "underground",
    "defEn": "Underground ore blocks that have already been accessed by mine development headings — such as declines, level accesses, and ore drives — and prepared to the point where production drilling and stoping can follow. Maintaining an adequate developed ore buffer gives an underground mine scheduling flexibility when ground conditions, water, or equipment delays slow new development.",
    "defZh": "已由斜坡道、中段通道及沿脉采准巷道等开拓与采准工程揭露并完成前期准备、可供后续生产凿岩与采场回采的地下矿块储备。保持合理的采准矿量缓冲，有助于地下矿山在遇到围岩条件变化、涌水或设备延误导致掘进放缓时维持生产排程弹性。"
  },
  {
    "id": "shotcrete-early-strength",
    "en": "Shotcrete Early Strength",
    "abbr": "",
    "aliases": [
      "early-age shotcrete strength",
      "shotcrete re-entry strength",
      "early strength gain",
      "喷砼早期强度",
      "喷射混凝土早强",
      "喷浆早期强度"
    ],
    "zh": "喷射混凝土早期强度",
    "category": "rockmass",
    "defEn": "The strength developed by freshly sprayed shotcrete during its initial curing period after application, which is influenced by mix design, accelerator dosing, rock temperature, and layer thickness. Underground mines typically verify early strength using site-approved testing methods rather than elapsed time alone before releasing a freshly sprayed heading for re-entry, with minimum requirements set by site ground-support procedures.",
    "defZh": "新喷射混凝土在施工后初期养护阶段所增长的强度，受配合比、速凝剂掺量、围岩温度及喷层厚度等因素影响。地下矿山通常依据现场认可的检测方法而非仅凭等待时间来核验早期强度，并在达到现场支护规程规定的要求后方允许人员返回新喷掘进工作面。"
  },
  {
    "id": "core-discing",
    "en": "Core Discing",
    "abbr": "",
    "aliases": [
      "core disking",
      "discing",
      "disking",
      "stress discing",
      "岩芯饼化",
      "岩心圆盘化",
      "饼化岩心"
    ],
    "zh": "岩心饼化",
    "category": "rockmass",
    "defEn": "A drilling phenomenon in which intact diamond drill core fractures naturally into a stack of thin, closely spaced, often saddle-shaped discs as it is cut from the rock mass. Core discing is commonly recognised by geotechnical engineers as a qualitative indicator of high in-situ stress relative to intact rock strength, though drilling practices can also contribute.",
    "defZh": "金刚石钻探取心过程中，完整岩心在钻取卸荷时自然断裂成一叠紧密排列、常呈马鞍状薄饼片的现象。岩土工程师通常将岩心饼化视为原岩应力相对完整岩石强度偏高的定性警示信号，不过钻进操作因素也可能促成该现象。"
  },
  {
    "id": "stress-concentration",
    "en": "Stress Concentration",
    "abbr": "",
    "aliases": [
      "stress concentration factor",
      "excavation stress concentration",
      "hoop stress concentration",
      "应力集中系数",
      "围岩应力集中"
    ],
    "zh": "应力集中",
    "category": "rockmass",
    "defEn": "The localised build-up of rock stress around the boundary of an excavation, sharp corner, borehole, or geological irregularity as regional stresses divert around the opening or feature. High stress concentration can initiate slabbing, spalling, or rockbursting where local stresses approach or exceed rock mass strength, making opening geometry and alignment important geotechnical considerations.",
    "defZh": "区域地应力绕过开挖空间、尖角、钻孔或地质不规则部位发生重分布时，在局部边界区域产生高于原岩应力的应力集聚现象。当局部集中应力接近或超过围岩强度时，可能诱发板裂、剥落甚至岩爆，因此开挖断面形态与布置方位是岩土设计的重要考量。"
  },
  {
    "id": "brazilian-test",
    "en": "Brazilian Test",
    "abbr": "",
    "aliases": [
      "Brazilian tensile test",
      "indirect tensile test",
      "splitting tensile test",
      "巴西圆盘劈裂试验",
      "间接抗拉试验",
      "岩石劈裂试验"
    ],
    "zh": "巴西劈裂试验",
    "category": "rockmass",
    "defEn": "A standard laboratory rock-mechanics test in which a thin cylindrical disc cut from drill core is compressed diametrically across its curved edge until it splits along the loaded diameter. Because direct tension testing of brittle rock is difficult, the Brazilian test is widely used to estimate indirect tensile strength for intact rock characterisation.",
    "defZh": "岩石力学室内常用标准试验之一，对由钻孔岩心切割而成的薄圆盘试件沿直径方向施加径向压缩荷载，直至试件沿受压直径方向劈裂破坏。由于脆性岩石直接拉伸试验操作困难，工程上广泛采用巴西劈裂试验估算完整岩石的间接抗拉强度。"
  },
  {
    "id": "geological-structure",
    "en": "Geological Structure",
    "abbr": "",
    "aliases": [
      
      
      "structural feature",
      "构造特征",
      "岩体构造",
      "地质构造面"
    ],
    "zh": "地质构造",
    "category": "geology",
    "defEn": "Naturally occurring geometric features and planes of weakness formed in rock by tectonic deformation or deposition — including joints, faults, shear zones, folds, foliation, and bedding. In mining, the location, orientation, and infill condition of geological structures strongly influence both orebody geometry and the stability of open-pit slopes and underground excavations.",
    "defZh": "岩石在构造变形或沉积作用过程中天然形成的几何形态与软弱面特征，包括节理、断层、剪切带、褶皱、面理和层理等。在矿山工程中，地质构造的位置、产状与充填物特征既控制矿体形态，也深刻影响露天边坡与地下开挖空间的稳定性。"
  },
  {
    "id": "fault-gouge",
    "en": "Fault Gouge",
    "abbr": "",
    "aliases": [
      "gouge",
      "clay gouge",
      "fault clay",
      "断层黏土",
      "断层泥带"
    ],
    "zh": "断层泥",
    "category": "geology",
    "defEn": "Very fine-grained, soft, clay-rich crushed rock formed by grinding and chemical alteration along a fault plane during rock displacement. Fault gouge typically has very low shear strength and can act as a low-permeability barrier that traps groundwater behind a rock face until intersected by excavation.",
    "defZh": "岩体沿断层面相对错动研磨并伴随化学蚀变所形成的极细粒、松软富黏土碎裂物质。断层泥通常抗剪强度很低，且可形成低渗透性阻水带，易在岩面后方滞留地下水直至开挖揭露。"
  },
  {
    "id": "face-mapping",
    "en": "Face Mapping",
    "abbr": "",
    "aliases": [
      "underground face mapping",
      "heading mapping",
      "geological face mapping",
      "掌子面编录",
      "工作面编录",
      "巷道素描"
    ],
    "zh": "工作面地质编录",
    "category": "geology",
    "defEn": "The systematic underground observation and sketching — or digital photogrammetric capture — of rock types, mineralised veins, alteration, faults, and joint orientations on an exposed, supported development heading face. Carried out by mine geologists and geotechnical engineers before shotcrete obscures the rock, face mapping informs grade control, geological models, and ground-support reviews.",
    "defZh": "在地下掘进工作面完成支护后、喷射混凝土覆盖岩面之前，由矿山地质师或岩土工程师系统观察并绘制（或通过摄影测量记录）暴露岩面的岩性、矿脉、蚀变、断层及节理产状的工作。工作面地质编录为品位控制、地质模型更新及围岩支护评估提供关键一手资料。"
  },
  {
    "id": "xrf",
    "en": "X-Ray Fluorescence",
    "abbr": "XRF",
    "aliases": [
      "pXRF",
      "portable XRF",
      "handheld XRF",
      "XRF analyser",
      "XRF analyzer",
      "X射线荧光光谱",
      "便携式XRF",
      "手持XRF"
    ],
    "zh": "X 射线荧光分析",
    "category": "geology",
    "defEn": "An analytical technique that irradiates a sample with X-rays and measures the characteristic secondary X-rays emitted to identify and estimate elemental concentrations. Both laboratory and portable X-ray fluorescence (XRF) analysers are widely used for rapid pathfinder-element screening and lithological logging, though shallow penetration depth and detection limits mean portable units do not replace accredited laboratory assays for gold grade reporting.",
    "defZh": "用 X 射线激发样品并检测其发射的特征次级 X 射线，从而识别元素种类并估算含量的分析技术。室内及便携式 X 射线荧光分析仪广泛用于伴生指示元素快速筛查与岩性编录，但受探测深度较浅和检出限限制，便携式设备不能替代具备资质实验室的规范化验用于金品位报告。"
  },
  {
    "id": "break-even-cut-off-grade",
    "en": "Break-Even Cut-off Grade",
    "abbr": "",
    "aliases": [
      "breakeven cut-off grade",
      "break-even cutoff grade",
      "full cut-off grade",
      "保本截止品位",
      "全成本截止品位"
    ],
    "zh": "盈亏平衡截止品位",
    "category": "production",
    "defEn": "The minimum ore grade at which expected recoverable metal revenue just equals all applicable costs of mining, processing, administration, and selling that rock. Which cost lines are included — such as development or sustaining capital — varies by mine and planning purpose, so the cost basis must always be stated alongside the grade.",
    "defZh": "预期可回收金属销售收入恰好抵消开采、选矿、管理及销售等全部相关成本所需的最低矿石品位。不同矿山和规划阶段纳入的成本项目（如矿山开拓费或维持性资本支出）可能不同，因此引用盈亏平衡截止品位时必须明确其成本口径。"
  },
  {
    "id": "marginal-cut-off-grade",
    "en": "Marginal Cut-off Grade",
    "abbr": "",
    "aliases": [
      "marginal cutoff grade",
      "incremental cut-off grade",
      "operational cut-off grade",
      "增量截止品位",
      "运营截止品位"
    ],
    "zh": "边际截止品位",
    "category": "production",
    "defEn": "A lower cut-off grade that counts only the remaining incremental costs still to be incurred — such as haulage, processing, and selling — when earlier costs like mine development or blasting have already been spent or are unavoidable. It is commonly applied to already-broken ore or development rock when spare processing plant capacity is available, though exact terminology varies between mines.",
    "defZh": "在矿山开拓或爆破等前期成本已经发生或不可避免时，仅计入后续尚未发生的增量成本（如运输、选矿与销售费用）所算得的较低截止品位。当选矿厂存在富余处理能力时，边际截止品位常用于判断已爆落矿岩或掘进副产矿石的去向，但各矿山对相关术语的叫法可能有所差异。"
  },
  {
    "id": "high-grading",
    "en": "High-Grading",
    "abbr": "",
    "aliases": [
      "high grading",
      "cherry-picking ore",
      "采富弃贫开采",
      "高品位选采"
    ],
    "zh": "采富弃贫",
    "category": "production",
    "defEn": "In mine planning, the practice of selectively extracting only the highest-grade portions of a deposit for short-term financial gain while leaving lower-grade economic ore behind without a viable plan to recover it later, potentially sterilising resources. It is distinct from a planned life-of-mine cut-off strategy, and in site slang the term can also refer to the theft of high-grade ore specimens.",
    "defZh": "在采矿规划中，指为追求短期收益而只挑采矿床中品位最高的部分、并在缺乏合理后续回收方案的情况下遗弃仍具经济价值的低品位矿石的做法，可能导致剩余资源呆滞损失。它区别于基于全矿服务年限统筹制定的截止品位策略；在矿区俗语中，英文 high-grading 有时也指盗窃高品位矿石标本。"
  },
  {
    "id": "ring-drilling",
    "en": "Ring Drilling",
    "abbr": "",
    "aliases": [
      "production ring",
      "stope ring",
      "fan drilling",
      "longhole ring",
      "扇形孔凿岩",
      "采场排孔",
      "扇形炮孔"
    ],
    "zh": "扇形中深孔凿岩",
    "category": "production",
    "defEn": "An underground production drilling method in which a longhole drill rig drills fans or complete rings of radiating blastholes across an orebody cross-section from a supported sublevel drill drive. Each ring is charged and fired in sequence towards an open stope slot, with ring burden, toe spacing, and hole angles engineered for the site's rock mass and stope geometry.",
    "defZh": "在已支护的地下分段凿岩巷道内，使用深孔凿岩台车沿矿体横断面按扇形或环形布置钻凿一排排放射状生产炮孔的凿岩方式。各排炮孔依次装药并向采场切割槽方向起爆，具体排距、孔底距及倾角均需结合矿山岩体条件与采场几何形态设计。"
  },
  {
    "id": "drillhole-deviation",
    "en": "Drillhole Deviation",
    "abbr": "",
    "aliases": [
      "borehole deviation",
      "hole deviation",
      "blasthole deviation",
      "钻孔弯曲",
      "炮孔偏斜",
      "深孔偏斜"
    ],
    "zh": "钻孔偏斜",
    "category": "production",
    "defEn": "The unintended drift of an exploration or production borehole away from its planned azimuth, inclination, and trajectory as hole length increases, driven by collar alignment errors, drill-string bending, and dipping rock foliation or contacts. In longhole stoping, excessive drillhole deviation causes uneven fragmentation, ore loss, and hangingwall or footwall dilution, and is one factor that limits practical sublevel spacing.",
    "defZh": "勘探钻孔或生产炮孔在钻进过程中因开孔定位误差、钻具弯曲以及倾斜岩石面理或地质接触面影响，随孔深增加而逐渐偏离设计方位角、倾角与轨迹的现象。在深孔采矿法中，严重的钻孔偏斜会导致爆破块度不均、矿石损失及上下盘贫化，也是制约分段高度设置的重要因素之一。"
  },
  {
    "id": "cash-cost",
    "en": "Cash Cost",
    "abbr": "",
    "aliases": [
      "C1 cash cost",
      "total cash cost",
      "direct cash cost",
      "C1成本",
      "单位现金成本",
      "生产现金成本"
    ],
    "zh": "现金成本",
    "category": "production",
    "defEn": "A direct mine-level unit cost metric — often reported as C1 or total cash cost per ounce or tonne of payable metal — capturing ongoing operating costs such as mining, processing, site administration, and refining charges, sometimes net of by-product credits. Because cash cost excludes sustaining capital, corporate overheads, and many non-operating expenses, it represents a narrower cost view than all-in sustaining cost (AISC), and exact inclusions vary between companies.",
    "defZh": "衡量矿山现场直接生产支出的单位成本指标（常以每盎司或每吨计价金属的 C1 现金成本或总现金成本表示），涵盖采矿、选矿、矿区管理及精炼等日常运营费用，有时会扣减副产品收入（即计入副产品抵扣）。由于现金成本通常不含维持性资本支出、总部管理费及多项非经营性费用，其口径窄于全维持成本（AISC），且各企业具体计入项目可能存在差异。"
  },
  {
    "id": "by-product-credit",
    "en": "By-Product Credit",
    "abbr": "",
    "aliases": [
      "byproduct credit",
      "co-product credit",
      "by-product revenue",
      "副产品收益抵扣",
      "副产品冲减成本",
      "伴生金属抵扣"
    ],
    "zh": "副产品抵扣",
    "category": "production",
    "defEn": "An accounting adjustment used in mining cost reporting — such as cash cost and all-in sustaining cost (AISC) — in which revenue earned from secondary metals like copper or silver is subtracted from total costs before dividing by primary metal output. Large by-product credits can substantially lower a mine's reported unit cost for its primary metal and can even make the reported figure negative without changing underlying mining costs.",
    "defZh": "在现金成本与全维持成本（AISC）等矿业单位成本核算中，将铜、银等伴生副产品金属的销售收入从总成本中扣减后再除以主金属产量的会计调整做法。当伴生金属收入较高时，副产品抵扣会显著拉低主金属的账面单位成本，甚至出现负值，但这并不会改变矿山实际的采选生产成本。"
  },
  {
    "id": "ore-loss",
    "en": "Ore Loss",
    "abbr": "",
    "aliases": [
      "mining ore loss",
      "unrecovered ore",
      "mining loss",
      "开采损失",
      "矿石损失率",
      
    ],
    "zh": "矿石损失",
    "category": "production",
    "defEn": "Economically mineable ore that is left unextracted in pillars or bench remnants, abandoned in blasted muckpiles, or mistakenly sent to a waste rock dump instead of the processing plant, in either underground or open-pit mining. Unlike dilution, which shows up quickly as lower head grade at the mill, ore loss often leaves head grade unchanged and can go unnoticed without careful stope or bench surveys and mine reconciliation.",
    "defZh": "在采矿作业中未能采出、遗留在矿柱或爆堆内，或因误判而被运往排土场的经济可采矿石。不同于会直接拉低选厂入选品位的矿石贫化，矿石损失往往不会改变入磨品位，若不结合采场测量和生产对账，通常更难被及时察觉。"
  },
  {
    "id": "delay-blasting",
    "en": "Delay Blasting",
    "abbr": "",
    "aliases": [
      "millisecond delay blasting",
      "short-delay blasting",
      "blast timing",
      "delay timing",
      "毫秒微差爆破",
      "延期爆破",
      "分段延期爆破"
    ],
    "zh": "微差爆破",
    "category": "production",
    "defEn": "A blasting technique in which individual blastholes or rows are initiated in a planned sequence separated by very short time intervals using non-electric or electronic delay detonators. Firing charges sequentially rather than simultaneously creates progressive free faces, improves rock fragmentation, and helps control ground vibration and wall damage.",
    "defZh": "利用导爆管延期雷管或电子雷管，使各炮孔或各排炮孔按设计起爆顺序以极短时间间隔依次起爆的爆破技术。与齐发爆破相比，微差爆破能够逐次形成新的自由面、改善爆破块度，并有助于控制爆破振动和减轻对保留岩壁的损伤。"
  },
  {
    "id": "fly-in-fly-out",
    "en": "Fly-In Fly-Out",
    "abbr": "FIFO",
    "aliases": [
      "FIFO roster",
      "FIFO mining",
      "FIFO worker",
      "fly in fly out",
      "远程通勤轮班",
      "飞进飞出",
      "矿区轮班通勤"
    ],
    "zh": "飞进飞出轮班制",
    "category": "production",
    "defEn": "A remote-site workforce arrangement widely used in Australia and other mining regions in which employees fly from residential cities or regional hubs to a mine site, live in on-site camp accommodation for a scheduled block of shifts (a swing), and fly home for rest days. Roster patterns vary widely by operation and role and are managed alongside fatigue-management and health-and-safety programmes.",
    "defZh": "澳大利亚等国的偏远矿区广泛采用的用工与通勤模式，员工乘飞机往返居住城市与矿区，在矿区营地集中住宿并连续工作一个班期后，再飞回家休整。具体排班周期因矿山与岗位而异，并需配套疲劳管理及职业健康安全计划共同实施。"
  },
  {
    "id": "insar",
    "en": "Interferometric Synthetic Aperture Radar",
    "abbr": "InSAR",
    "aliases": [
      "satellite InSAR",
      "radar interferometry",
      "satellite deformation monitoring",
      "合成孔径雷达干涉",
      "星载雷达监测",
      "卫星形变监测"
    ],
    "zh": "合成孔径雷达干涉测量",
    "category": "openpit",
    "defEn": "A satellite-based remote-sensing technique that compares phase differences between repeated radar passes over the same area to detect millimetre-scale ground-surface movement across wide footprints. Mining operations use interferometric synthetic aperture radar (InSAR) alongside ground-based monitoring to track regional subsidence and movement on open-pit highwalls, waste rock dumps, and tailings embankments over time, though revisit intervals and vegetation or rapid disturbance can limit coverage.",
    "defZh": "通过对比卫星对同一区域多次雷达过境回波的相位差，在大范围内监测毫米级地表位移变化的遥感技术。矿山常将合成孔径雷达干涉测量与地面监测手段配合使用，用于长期跟踪区域地表沉陷、露天采场高帮变形、以及排土场和尾矿坝体变形，但其监测效果受重访周期、植被覆盖及地表剧烈扰动影响。"
  },
  {
    "id": "inverse-velocity-method",
    "en": "Inverse Velocity Method",
    "abbr": "",
    "aliases": [
      "inverse velocity",
      "Fukuzono method",
      "slope failure forecasting",
      "倒数速度法",
      "边坡临滑预报",
      "反速度曲线"
    ],
    "zh": "反速度法",
    "category": "openpit",
    "defEn": "A geotechnical slope-monitoring analysis technique — originating from Fukuzono's creep-rupture model — that plots the reciprocal of measured surface displacement velocity against time during accelerating slope movement. As velocity rises towards failure, the inverse-velocity trend approaches the horizontal time axis, helping geotechnical teams assess accelerating trends alongside site trigger action response plans (TARPs), though it cannot predict failure timing with certainty.",
    "defZh": "源于 Fukuzono 蠕变破坏模型的边坡监测分析方法，在边坡进入加速变形阶段时，将实测位移速度的倒数随时间绘制成曲线。随着变形速率加快，反速度曲线趋向时间横轴，可辅助岩土团队结合现场触发行动响应计划（TARP）研判加速趋势，但该方法不能确定性地预测失稳时刻。"
  },
  {
    "id": "blast-movement",
    "en": "Blast Movement",
    "abbr": "",
    "aliases": [
      "blast heave",
      "ore movement",
      "blast movement monitor",
      "BMM",
      "爆破抛掷位移",
      "矿体爆破位移",
      "爆破移位"
    ],
    "zh": "爆破位移",
    "category": "openpit",
    "defEn": "The three-dimensional horizontal and vertical shift of ore and waste rock during open-pit bench blasting as explosive energy heaves and throws the rock mass into a muckpile. Measuring or modelling blast movement allows mine geologists to translate pre-blast ore–waste boundaries to their post-blast positions so excavators can reduce ore loss and dilution.",
    "defZh": "露天台阶爆破过程中，矿岩在炸药能量作用下产生隆起与抛掷并最终形成爆堆时所发生的三维水平及垂向位移。通过实测或模拟爆破位移，矿山地质师可将爆前圈定的矿岩界线校正至爆后实际位置，帮助挖掘机减少矿石损失与贫化。"
  },
  {
    "id": "catchment-ditch",
    "en": "Catchment Ditch",
    "abbr": "",
    "aliases": [
      "rockfall catch ditch",
      "rockfall ditch",
      "catch trench",
      "落石沟",
      "防落石沟",
      "截石沟"
    ],
    "zh": "落石拦截沟",
    "category": "openpit",
    "defEn": "An excavated trench or shaped depression — often paired with a low rockfill bund — positioned at the toe of a steep rock slope, open-pit highwall, or haul road cut to trap falling, bouncing, or rolling rocks before they reach active work areas or traffic lanes. Ditch width, depth, and clean-out frequency depend on slope height, bench geometry, and site rockfall assessments.",
    "defZh": "开挖在陡峭岩坡、露天采场高帮或运输道路切坡坡脚处的沟槽（常配合低矮碎石挡墙），用于在落石进入作业区或行车道前拦截坠落、弹跳或滚落的岩块。落石拦截沟的宽度、深度及清渣频次取决于边坡高度、台阶几何形态和现场落石风险评估。"
  },
  {
    "id": "dig-block",
    "en": "Dig Block",
    "abbr": "",
    "aliases": [
      "dig polygon",
      "ore mark-up",
      "digging block",
      "flitch polygon",
      "采矿块段",
      "铲装块段",
      "品位圈定块段"
    ],
    "zh": "采掘块段",
    "category": "openpit",
    "defEn": "A three-dimensional ore or waste parcel designed by mine geologists from grade-control drilling and blasting data on an open-pit bench or flitch, with each block assigned a specific destination such as high-grade ore, low-grade stockpile, or waste rock dump. Dig blocks are marked out on the muckpile or loaded into excavator guidance screens so operators separate ore from waste accurately during loading.",
    "defZh": "矿山地质师依据露天台阶或采掘分层上的品位控制钻探与爆破数据圈定的三维矿岩块段，明确标示各块段的类别与去向（如高品位矿石、低品位矿堆或排土场）。采掘块段通常通过现场撒线插旗或导入挖掘机导航系统进行标识，指导铲装作业准确实现矿岩分采。"
  },
  {
    "id": "trim-blasting",
    "en": "Trim Blasting",
    "abbr": "",
    "aliases": [
      "trim blast",
      "wall control blasting",
      "limit blasting",
      "buffer blasting",
      "修帮爆破",
      "临帮控制爆破",
      "靠帮控制爆破"
    ],
    "zh": "靠帮爆破",
    "category": "openpit",
    "defEn": "A controlled open-pit blasting practice used along the final bench perimeter — typically employing tighter drill patterns, lighter explosive loads, and carefully timed delays — to excavate the last strip of rock beside a final pit wall while limiting blast-induced backbreak. Often used alongside pre-split blasting, trim blasting helps preserve the design bench face angle and catch berm width.",
    "defZh": "在露天矿最终边帮附近实施的控制爆破作业，通常采用较密孔网、较小装药量及合理微差延期起爆，以采出紧邻最终边帮的最后一条矿岩带并减轻爆破后裂损伤。靠帮爆破常与预裂爆破配合使用，有助于保持设计的台阶坡面角与安全平台宽度。"
  },
  {
    "id": "photogrammetry",
    "en": "Photogrammetry",
    "abbr": "",
    "aliases": [
      "drone photogrammetry",
      "UAV photogrammetry",
      "aerial photogrammetry",
      "3D photogrammetry",
      "无人机航测",
      "三维摄影测量",
      "数字摄影测量"
    ],
    "zh": "摄影测量",
    "category": "openpit",
    "defEn": "A remote-measurement technique that reconstructs scaled three-dimensional surface models from overlapping digital photographs captured by drones, aircraft, or handheld cameras. In open-pit and underground mines, photogrammetry is widely used for topographic surveying, stockpile volume checks, and geotechnical mapping of discontinuity orientations on highwalls and faces without placing personnel beneath exposed rock.",
    "defZh": "利用无人机、航空平台或手持相机拍摄多角度重叠影像，经解算重建具有真实尺度的三维地表或岩面模型的测量技术。在露天矿和地下矿中，摄影测量广泛用于地形测绘、矿堆方量核查，以及在人员不进入暴露岩面下方的情况下开展采场高帮与工作面结构面产状编录。"
  },
  {
    "id": "low-grade-stockpile",
    "en": "Low-Grade Stockpile",
    "abbr": "LGS",
    "aliases": [
      "marginal stockpile",
      "low-grade ore stockpile",
      "marginal ore stockpile",
      "低品位矿石堆",
      "边际品位矿堆",
      "表外矿堆"
    ],
    "zh": "低品位矿堆",
    "category": "openpit",
    "defEn": "A dedicated surface stockpile where mineralised rock that sits above marginal economic value — yet below the current preferred mill feed cut-off grade — is stored separately from barren waste rock during mining. Keeping low-grade ore segregated allows an operation to prioritise higher-grade ore through the processing plant while preserving the option to reclaim and process the stockpiled material later in the mine life or under more favourable economics.",
    "defZh": "专用于存放特定矿化岩石的地表矿堆，这类岩石品位高于边际经济门槛、但低于当前选矿厂优先入选截止品位，需与废石分开堆存。单独堆存低品位矿石可使选矿厂优先处理高品位矿石，同时保留在矿山服务中后期或经济条件改善时重新装运入选的选择权。"
  },
  {
    "id": "starter-embankment",
    "en": "Starter Embankment",
    "abbr": "",
    "aliases": [
      "starter dam",
      "initial embankment",
      "starter wall",
      "初期子坝",
      "尾矿初期坝",
      "起步坝"
    ],
    "zh": "初期坝",
    "category": "processing",
    "defEn": "The initial engineered earthfill or rockfill dam constructed before tailings deposition begins, establishing the first storage capacity and base embankment geometry of a tailings storage facility (TSF). Subsequent staged embankment raises — whether upstream, downstream, or centreline — are built progressively ahead of rising tailings levels throughout the mine life.",
    "defZh": "在尾矿库开始排放尾矿之前先行修筑的工程化土石坝体，为尾矿库（TSF）提供初始库容及基础断面形态。在矿山运营期间，后续各期上游式、下游式或中线式加高子坝均需随尾矿面上升而超前分期筑高。"
  },
  {
    "id": "consequence-category",
    "en": "Consequence Category",
    "abbr": "",
    "aliases": [
      "TSF consequence category",
      "dam consequence classification",
      "hazard category",
      "GISTM consequence",
      "尾矿库后果分类",
      "溃坝后果等级",
      "尾矿库等别"
    ],
    "zh": "后果等级",
    "category": "processing",
    "defEn": "A classification assigned to a tailings storage facility (TSF) or water dam based on the potential severity of harm to people, communities, infrastructure, and the environment if a failure were to occur. Importantly, consequence category reflects potential impact rather than the likelihood of failure, and determines the required design, monitoring, and governance standards under applicable regulatory or industry frameworks.",
    "defZh": "依据尾矿库（TSF）或蓄水坝一旦失事可能对人员生命、周边社区、基础设施及生态环境造成的潜在影响严重程度所划分的级别。需要明确的是，后果等级衡量的是潜在破坏后果而非失事概率，并决定该设施在法规或行业框架下须满足的设计、监测与治理标准。"
  },
  {
    "id": "underdrainage",
    "en": "Underdrainage",
    "abbr": "",
    "aliases": [
      "TSF underdrainage",
      "underdrain system",
      "basal drainage",
      "filter drain",
      "排渗系统",
      "坝基排渗",
      "尾矿库排渗系统"
    ],
    "zh": "库底排渗",
    "category": "processing",
    "defEn": "An engineered network of permeable aggregate layers, geotextile filters, and perforated collection pipes installed beneath a tailings storage facility (TSF) or embankment base to collect seepage water safely. Effective underdrainage helps lower the phreatic surface within the tailings mass and embankment, accelerates consolidation, improves embankment stability, and returns recovered water to the process water circuit.",
    "defZh": "铺设在尾矿库（TSF）库底或坝基下方的工程化排渗网络，通常由透水碎石料层、反滤土工布与打孔集水管组成，用于安全导排渗水。良好的库底排渗有助于降低尾矿堆积体及坝体内浸润线、促进尾砂固结、提升坝体稳定性，并将收集的渗水回输至工艺水循环系统。"
  },
  {
    "id": "mill-critical-speed",
    "en": "Mill Critical Speed",
    "abbr": "",
    "aliases": [
      "critical speed",
      "ball mill critical speed",
      "centrifuging speed",
      "球磨机临界转速",
      "临界转速"
    ],
    "zh": "磨机临界转速",
    "category": "processing",
    "defEn": "The theoretical rotational speed of a tumbling grinding mill — such as a ball mill or semi-autogenous grinding (SAG) mill — at which centrifugal force pins the outermost grinding media and ore against the inner shell liner instead of letting them cascade or cataract. Grinding mills are operated below critical speed so media continually lift and fall to break ore efficiently, with exact operating speeds tailored to mill diameter and liner design.",
    "defZh": "球磨机或半自磨机（SAG）等筒式磨机的理论临界转速，在此转速下最外层磨矿介质和矿石会因离心力紧贴筒壁衬板随筒体整周旋转，不再发生泻落或抛落冲击。生产中磨机均需在低于临界转速的区间运行，使磨矿介质持续提升跌落以有效粉碎矿石，具体工作转速取决于磨机直径与衬板设计。"
  },
  {
    "id": "sensor-based-ore-sorting",
    "en": "Sensor-Based Ore Sorting",
    "abbr": "",
    "aliases": [
      "ore sorting",
      "optical sorting",
      "XRT sorting",
      "pre-concentration sorting",
      "光电选矿",
      "智能矿石分选",
      "传感器分选",
      "矿石预选"
    ],
    "zh": "传感器矿石分选",
    "category": "processing",
    "defEn": "An automated pre-concentration process in which crushed rock particles are scanned by sensors — such as optical cameras, X-ray transmission, laser, or electromagnetic detectors — and high-pressure air jets or mechanical diverters eject barren waste rock (or, in some setups, the ore) in mid-flight before grinding. Rejecting waste ahead of the grinding circuit can lift mill head grade and reduce grinding energy, water, and tailings volumes where ore mineralogy provides a measurable sensor contrast.",
    "defZh": "利用光学成像、X 射线透射、激光或电磁等传感器识别破碎矿块的特征差异，并通过高压气流喷嘴或机械分流装置在矿石进磨前将无矿废石（部分工况下为矿石）精准抛出的自动化预选工艺。当矿石与脉石具备可识别的物理特征差异时，采用传感器矿石分选可提高入磨品位，并减少磨矿能耗、用水量与尾矿排量。"
  },
  {
    "id": "autogenous-grinding-mill",
    "en": "Autogenous Grinding Mill",
    "abbr": "AG",
    "aliases": [
      "AG mill",
      "autogenous mill",
      "autogenous grinding",
      "自磨",
      "无介质磨机"
    ],
    "zh": "自磨机",
    "category": "processing",
    "defEn": "A large-diameter rotating tumbling mill that breaks coarse ore solely through rock-on-rock impact and abrasion without adding steel grinding balls. Compared with a semi-autogenous grinding (SAG) mill, an autogenous grinding (AG) mill avoids steel-ball consumption but is more sensitive to variations in ore hardness and feed size distribution.",
    "defZh": "不添加钢球等外部磨矿介质、完全依靠粗大矿块自身在大型旋转筒体内相互冲击和研磨来粉碎矿石的磨矿设备。与半自磨机（SAG）相比，自磨机可省去钢球消耗，但对入选矿石硬度与给矿粒度分布变化的敏感度更高。"
  },
  {
    "id": "tailings-retreatment",
    "en": "Tailings Retreatment",
    "abbr": "",
    "aliases": [
      "tailings reprocessing",
      "tailings remining",
      "tailings re-mining",
      "historical tailings retreatment",
      "尾矿再处理",
      "老尾矿再选",
      "尾矿二次回收"
    ],
    "zh": "尾矿再选",
    "category": "processing",
    "defEn": "The excavation or hydraulic reclamation and reprocessing of previously deposited historical tailings to recover residual gold or other metals that earlier processing technology left behind or that have become economic under modern metal prices. Tailings retreatment can also allow legacy tailings to be re-deposited into modern, engineered tailings storage facilities (TSFs) with improved environmental controls.",
    "defZh": "对历史上已堆存的老尾矿进行重新采掘或水力回采并再次选冶加工，以回收早期选矿工艺未能充分提取或在当前金属价格下具备经济价值的残留金或其他金属的作业。尾矿再选也有助于将历史遗留尾矿转存至符合现代工程与环保标准的尾矿库（TSF）中。"
  },
  {
    "id": "tailings-grade",
    "en": "Tailings Grade",
    "abbr": "",
    "aliases": [
      "tails grade",
      "residue grade",
      "tailings assay",
      "尾砂品位",
      "浸渣品位",
      "尾矿含金品位"
    ],
    "zh": "尾矿品位",
    "category": "processing",
    "defEn": "The concentration of valuable metal remaining in the final tailings stream leaving a processing plant after all recovery stages. Tracking tailings grade — split where applicable into solid residue and solution components — alongside head grade allows metallurgists to monitor metallurgical recovery and detect leach, adsorption, or flotation losses promptly.",
    "defZh": "选矿厂完成全部回收工序后，随最终尾矿排出的物料中所残留的有用金属含量。选矿工程师将尾矿品位（适用时分别监测固体尾渣与液相组分）与入选品位对照分析，可持续掌握选矿回收率并及时排查浸出、吸附或浮选环节的金属损失。"
  },
  {
    "id": "pregnant-solution",
    "en": "Pregnant Solution",
    "abbr": "PLS",
    "aliases": [
      "pregnant leach solution",
      "pregnant liquor",
      "gold-bearing solution",
      "富液",
      "含金浸出液",
      "浸出贵液"
    ],
    "zh": "贵液",
    "category": "processing",
    "defEn": "A hydrometallurgical process liquid that carries dissolved target metals from leaching or carbon elution to metal recovery stages such as carbon adsorption, solvent extraction, or electrowinning. Once the valuable metal has been stripped out, the depleted return liquid is termed barren solution.",
    "defZh": "湿法冶金中经浸出或活性炭解吸后含有已溶解目标金属、正待送往活性炭吸附、溶剂萃取或电积等回收工序的工艺溶液。经提取目标金属后金属浓度显著降低的回用液体则相应称为贫液。"
  },
  {
    "id": "roasting",
    "en": "Roasting",
    "abbr": "",
    "aliases": [
      "ore roasting",
      "sulphide roasting",
      "sulfide roasting",
      "fluidised bed roasting",
      "fluidized bed roasting",
      "氧化焙烧",
      "硫化物焙烧",
      "难处理金矿焙烧"
    ],
    "zh": "焙烧",
    "category": "processing",
    "defEn": "A high-temperature thermal pre-treatment process in which refractory sulphide gold ore or flotation concentrate is heated in air or oxygen — commonly in a fluidised-bed roaster — to oxidise encapsulating sulphide minerals into porous calcine and remove carbonaceous matter prior to cyanide leaching. Because roasting generates sulphur dioxide and potentially arsenic-bearing off-gases, modern roasters require dedicated gas-cleaning and environmental control systems.",
    "defZh": "难处理硫化金矿石或浮选金精矿的一种高温热预处理工艺，通常在沸腾焙烧炉等设备内通入空气或氧气加热，将包裹金粒的硫化物矿物氧化为多孔焙砂并脱除碳质物，以利后续氰化浸出提金。由于焙烧会产生二氧化硫及可能含砷的烟气，现代焙烧设施必须配套专门的烟气净化与环保治理系统。"
  }
];
