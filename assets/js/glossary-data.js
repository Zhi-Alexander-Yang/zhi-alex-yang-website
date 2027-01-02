/**
 * Bilingual Mining & Geotechnical Glossary (800 introductory terms).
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
    defZh: "采场暴露面面积与其周长的比值，是评估空场采场壁面稳定性的常用几何指标。",
    exEn: "After extending the stope strike by five metres, the geotech recalculated the hydraulic radius before approving the firing.",
    exZh: "采场走向延长五米后，岩土工程师在批准爆破前重新核算了水力半径。"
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
    defZh: "反映暴露面上某局部点到周边边界或约束（如围岩端壁、矿柱）距离的几何参数，适用于不规则采场形状的局部稳定性评估。",
    exEn: "Because the stope wall tapered near the northern pillar, we mapped the effective radius factor to check local stability.",
    exZh: "由于采场壁面靠近北侧矿柱处逐渐收窄，我们绘制了有效半径系数图来评估局部稳定性。"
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
    defZh: "综合修正岩体质量以及地应力、节理产状与重力因素的经验指标，用于表征采场暴露面自身的稳定能力。",
    exEn: "Once core logging updated the rock quality, the team revised the Stability Number (N′) for the hangingwall.",
    exZh: "岩心编录更新了岩体质量数据后，团队重新计算了上盘的稳定性数。"
  },
  {
    id: "q-system",
    en: "Q-System",
    abbr: "Q",
    aliases: ["Q system", "Q-value", "Barton Q"],
    zh: "Q 系统",
    category: "rockmass",
    defEn: "An empirical rock mass classification method for underground excavations that accounts for block size, joint surface shear strength, water conditions, and active stress conditions.",
    defZh: "广泛用于地下工程的经验岩体分级体系，综合考虑岩体块度、节理面抗剪特性、地下水条件及地应力状态。",
    exEn: "The shift geologist mapped the fresh heading and entered the joint data into the Q-System to confirm ground conditions.",
    exZh: "当班地质师对新掘进工作面编录后，将节理数据录入 Q 系统以核实围岩条件。"
  },
  {
    id: "rmr",
    en: "Rock Mass Rating",
    abbr: "RMR",
    aliases: ["Bieniawski RMR"],
    zh: "岩体质量分级",
    category: "rockmass",
    defEn: "A geomechanical classification scheme that rates rock mass quality from intact rock strength, core fracturing, discontinuity conditions, and groundwater.",
    defZh: "根据完整岩石强度、裂隙发育程度、结构面特征及地下水条件对岩体质量进行综合评分的地质力学分级方法。",
    exEn: "Before finalising the decline design, the consultant compiled Rock Mass Rating data from six exploration holes along the alignment.",
    exZh: "在确定斜坡道设计前，咨询工程师汇总了沿线六个勘探孔的岩体质量分级数据。"
  },
  {
    id: "gsi",
    en: "Geological Strength Index",
    abbr: "GSI",
    zh: "地质强度指标",
    category: "rockmass",
    defEn: "A field-observation index estimating rock mass quality from rock structure blockiness and discontinuity surface condition, often used when estimating rock mass strength.",
    defZh: "依据现场地质观察到的岩体结构块度与结构面特征来评估岩体质量的指标，常用于岩体强度估算。",
    exEn: "The geotechnical engineer inspected the blocky exposure at the brow and recorded a lower Geological Strength Index on the mapping sheet.",
    exZh: "岩土工程师检查了眉线处块状暴露岩面，并在编录表上记录了更低的地质强度指标。"
  },
  {
    id: "rqd",
    en: "Rock Quality Designation",
    abbr: "RQD",
    zh: "岩石质量指标",
    category: "rockmass",
    defEn: "A standard drill-core logging index defined as the combined length of intact, sound rock core pieces longer than 10 cm expressed as a percentage of the total drill run length, used to indicate rock mass fracturing intensity.",
    defZh: "钻孔岩心编录中的基础指标，指长度大于 10 cm 的完整岩心段累计长度占钻进回次总长度的比例，用于反映岩体的破碎与裂隙发育程度。",
    exEn: "The core technician measured each intact core stick in the tray to calculate the Rock Quality Designation for that drill run.",
    exZh: "岩心技术员量取岩心箱内各段完整岩心长度，以计算该钻进回次的岩石质量指标。"
  },
  {
    id: "stope",
    en: "Stope",
    abbr: "",
    aliases: ["open stope", "空场采场"],
    zh: "采场",
    category: "underground",
    defEn: "An underground production excavation formed by blasting and extracting ore from an orebody, leaving an open void that may later be backfilled.",
    defZh: "通过爆破与出矿从矿体中采出矿石所形成的地下生产空间，采完后可保持空场或进行充填。",
    exEn: "Production stopped loading from the northern stope after the surveyor spotted fresh slabbing along the upper brow.",
    exZh: "测量员发现上部眉线出现新的片帮后，生产班组暂停了北侧采场的出矿作业。"
  },
  {
    id: "hangingwall",
    en: "Hangingwall",
    abbr: "HW",
    aliases: ["hanging wall", "上盘围岩"],
    zh: "上盘",
    category: "underground",
    defEn: "The country rock mass or exposed wall lying immediately above an inclined orebody or underground stope.",
    defZh: "位于倾斜矿体或地下采场上方的围岩及其暴露壁面。",
    exEn: "The cavity scan showed minor overbreak on the hangingwall, so the engineer adjusted the next ring layout.",
    exZh: "空区扫描显示上盘出现轻微超挖，工程师随即调整了下一排炮孔的布置。"
  },
  {
    id: "footwall",
    en: "Footwall",
    abbr: "FW",
    aliases: ["foot wall", "下盘围岩"],
    zh: "下盘",
    category: "underground",
    defEn: "The country rock mass or exposed wall lying immediately beneath an inclined orebody or underground stope.",
    defZh: "位于倾斜矿体或地下采场下方的围岩及其暴露壁面。",
    exEn: "Because the ore dipped steeply, the loader operator watched the footwall contact closely to avoid scraping waste rock.",
    exZh: "矿体倾角较陡，铲运机司机紧盯下盘界线，避免铲入过多废石。"
  },
  {
    id: "dilution",
    en: "Dilution",
    abbr: "",
    aliases: ["ore dilution", "waste dilution", "贫化率", "矿石贫化"],
    zh: "贫化",
    category: "production",
    defEn: "Waste rock or backfill material mixed with extracted ore during mining, reducing the average grade sent for processing.",
    defZh: "采矿过程中废石或充填体混入采出矿石的现象，会降低送往选厂的矿石平均品位。",
    exEn: "Mill head grade dropped this week because unplanned wall sloughing added extra dilution to the ore stream.",
    exZh: "由于采场壁面非计划垮落增加了贫化，本周选厂入选品位有所下降。"
  },
  {
    id: "elos",
    en: "Equivalent Linear Overbreak / Slough",
    abbr: "ELOS",
    aliases: ["overbreak", "slough", "超挖"],
    zh: "等效线性超挖",
    category: "underground",
    defEn: "A measure expressing unplanned wall failure volume averaged over an exposed stope surface area as an equivalent uniform depth of overbreak.",
    defZh: "将采场壁面非计划垮落体积按暴露面积平均后折算出的等效超挖厚度，用于衡量超挖与贫化情况。",
    exEn: "After surveying the mined void, the engineer calculated the ELOS for each stope wall to review blasting performance.",
    exZh: "采空区扫描完成后，工程师计算了各采场壁面的等效线性超挖，以复盘爆破效果。"
  },
  {
    id: "cable-bolt",
    en: "Cable Bolt",
    abbr: "",
    aliases: ["cablebolt", "钢绞线锚索", "预应力锚索"],
    zh: "锚索",
    category: "rockmass",
    defEn: "A long, flexible steel strand grouted into a borehole to provide deep ground reinforcement across wide spans, intersections, or stope walls.",
    defZh: "注浆锚固在深孔中的高强度柔性钢绞线构件，常用于大跨度巷道、交叉口或采场壁面的深部加固。",
    exEn: "Before opening the wide four-way intersection, the crew installed a ring of six-metre cable bolts across the backs.",
    exZh: "揭露大跨度十字交叉口前，作业班组在顶板打设了一排六米长的锚索。"
  },
  {
    id: "friction-bolt",
    en: "Friction Bolt",
    abbr: "",
    aliases: ["friction stabilizer", "管缝式锚杆"],
    zh: "摩擦锚杆",
    category: "rockmass",
    defEn: "A tubular steel rock bolt that grips the borehole wall by radial friction — either driven into a slightly undersized hole or expanded against the wall with water pressure — to provide immediate ground support.",
    defZh: "依靠管状杆体与孔壁之间的径向摩擦力提供即时支护的锚杆，可打入孔径略小于杆体的钻孔，也可用水压使杆体膨胀贴紧孔壁。",
    exEn: "The jumbo operator pinned the mesh to the freshly scaled heading using friction bolts before advancing the next round.",
    exZh: "掘进台车司机在刚撬毛的掘进工作面上用摩擦锚杆挂好金属网，再推进下一个循环。"
  },
  {
    id: "shotcrete",
    en: "Shotcrete",
    abbr: "",
    aliases: ["sprayed concrete", "喷浆", "喷砼"],
    zh: "喷射混凝土",
    category: "rockmass",
    defEn: "Pneumatically sprayed concrete applied to excavated rock faces to provide surface retention, seal fractured ground, and support loose rock between bolts.",
    defZh: "通过喷射工艺附着于开挖岩面的混凝土支护层，用于封闭裂隙岩面并协同锚杆托住松动岩块。",
    exEn: "The sprayer applied a layer of shotcrete over the fractured backs and waited for it to cure before bolting resumed.",
    exZh: "喷浆工在破碎顶板上喷涂了一层喷射混凝土，待养护达标后再恢复锚杆支护。"
  },
  {
    id: "paste-fill",
    en: "Paste Fill",
    abbr: "",
    aliases: ["paste backfill", "cemented paste backfill", "CPB"],
    zh: "膏体充填",
    category: "underground",
    defEn: "An engineered high-density mixture of dewatered tailings, water, and binder pumped or gravity-fed into mined stopes to provide regional and adjacent-stope support.",
    defZh: "由脱水尾矿、水与胶凝材料配制的高浓度膏状充填料，泵送或自流输送入采空区以支撑围岩并辅助邻近采场回采。",
    exEn: "The backfill crew inspected the bulkhead and flushed the pipeline before pumping paste fill into the completed stope.",
    exZh: "充填班组检查完挡墙并冲洗管路后，才开始向回采完毕的采场泵送膏体充填。"
  },
  {
    id: "crown-pillar",
    en: "Crown Pillar",
    abbr: "",
    aliases: ["surface crown pillar", "顶板矿柱"],
    zh: "顶柱",
    category: "underground",
    defEn: "A horizontal or sub-horizontal body of rock retained above an underground excavation to maintain overall stability and separate it from upper working horizons or the surface.",
    defZh: "留设在地下采场或采空区上方的水平或近水平岩柱，用于维持整体稳定并隔离上部作业区或地表。",
    exEn: "The team placed monitoring prisms above the open pit floor to track any movement in the underlying crown pillar.",
    exZh: "团队在露天坑底上方布设了监测棱镜，以跟踪下方顶柱是否发生变形。"
  },
  {
    id: "rib-pillar",
    en: "Rib Pillar",
    abbr: "",
    aliases: ["采场间柱", "隔离矿柱"],
    zh: "间柱",
    category: "underground",
    defEn: "A vertical or sub-vertical wall of rock left between adjacent stopes to carry redistributed loads and limit open excavation spans.",
    defZh: "留设在相邻采场之间的竖直或近竖直岩柱，用于承担重新分布的地压荷载并限制单次开挖跨度。",
    exEn: "Because the adjacent stope showed stress cracking, the planning engineer widened the planned rib pillar before issuing the firing pack.",
    exZh: "鉴于相邻采场出现应力裂缝，规划工程师在签发爆破包前加宽了设计间柱。"
  },
  {
    id: "seismicity",
    en: "Mining-induced Seismicity",
    abbr: "",
    aliases: ["microseismicity", "induced seismicity", "seismic event", "微震", "矿震"],
    zh: "采矿诱发地震活动",
    category: "rockmass",
    defEn: "Ground vibration and rock mass energy release triggered by stress redistribution around underground excavations and geological structures during mining.",
    defZh: "地下采矿引发围岩应力重分布及地质构造活动时所产生的岩体能量释放与地面震动（包括微震及较强矿震）。",
    exEn: "Following the production blast, the control room monitored mining-induced seismicity closely before clearing crews to re-enter the level.",
    exZh: "生产爆破后，调度室密切监测采矿诱发地震活动，确认平稳后才允许人员重返该中段。"
  },
  {
    id: "fos",
    en: "Factor of Safety",
    abbr: "FoS",
    aliases: ["FOS", "FS", "SF", "safety factor"],
    zh: "安全系数",
    category: "rockmass",
    defEn: "The ratio of resisting capacity to driving load or demand in a geotechnical analysis, used to evaluate relative stability margins.",
    defZh: "岩土工程分析中抵抗能力与驱动荷载的比值，用于评估相对稳定裕度。",
    exEn: "Adding horizontal drain holes lowered water pressure behind the slope and improved the calculated Factor of Safety.",
    exZh: "增设水平泄水孔降低了边坡后的水压，使计算得出的安全系数有所提高。"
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
    defZh: "通常呈螺旋形或折返形布置的缓倾斜地下巷道，是无轨采矿设备从地表或上部中段通往深部作业面的主要通道。",
    exEn: "Haul trucks slowed along the wet spiral decline while the grader cleared loose spillage from the wheel tracks.",
    exZh: "平地机清理轮迹上的散落矿渣时，井下卡车沿着潮湿的螺旋斜坡道减速通行。"
  },
  {
    id: "shaft",
    en: "Shaft",
    abbr: "",
    aliases: ["mine shaft", "hoisting shaft", "主井", "副井", "立井"],
    zh: "竖井",
    category: "underground",
    defEn: "A vertical or near-vertical underground excavation extending from the surface or between mine horizons, used for hoisting ore, transporting personnel and materials, or providing main ventilation.",
    defZh: "由地表向下或在中段之间开掘的竖直或近竖直井筒，用于提升矿石、运送人员与物料或承担主通风功能。",
    exEn: "During the scheduled maintenance window, riggers inspected the skip guides and ropes inside the main hoisting shaft.",
    exZh: "在计划检修窗口期间，索具工检查了主提升竖井内的箕斗导轨和钢丝绳。"
  },
  {
    id: "portal",
    en: "Portal",
    abbr: "",
    aliases: ["decline portal", "adit portal", "boxcut portal", "斜坡道口", "平硐口"],
    zh: "硐口",
    category: "underground",
    defEn: "The reinforced entrance where an underground decline, adit, or tunnel transitions from an open surface excavation or boxcut into the underground rock mass.",
    defZh: "地下斜坡道、平硐或隧洞从露天开挖区或明槽进入地下岩体的加固入口部位。",
    exEn: "Heavy rain washed mud toward the boxcut, so the crew checked the drainage trenches and mesh above the portal.",
    exZh: "暴雨将泥浆冲向明槽，作业人员随即检查了硐口上方的排水沟和金属网。"
  },
  {
    id: "drift",
    en: "Drift",
    abbr: "",
    aliases: ["drive", "ore drive", "level drive", "平巷", "沿脉巷道"],
    zh: "沿脉平巷",
    category: "underground",
    defEn: "A horizontal or gently graded underground tunnel driven roughly parallel to the strike of an orebody or mineralised zone to provide access for exploration, drilling, or ore extraction.",
    defZh: "大致沿矿体或矿化带走向掘进的水平或微倾斜地下巷道，用于探矿、凿岩或采矿作业通行。",
    exEn: "The geologist sampled the fresh face along the ore drift to confirm whether mineralisation continued to the south.",
    exZh: "地质师在矿体沿脉平巷的新工作面取样，以确认矿化是否继续向南延伸。"
  },
  {
    id: "crosscut",
    en: "Crosscut",
    abbr: "",
    aliases: ["cross-cut", "cross cut", "X-cut", "石门", "穿脉平巷"],
    zh: "穿脉",
    category: "underground",
    defEn: "A horizontal underground tunnel driven approximately perpendicular to the strike of an orebody to connect main access drives with production headings or to intersect mineralised zones.",
    defZh: "大致垂直于矿体走向掘进的水平巷道，用于连接主要运输巷道与采矿工作面或穿切矿化带。",
    exEn: "Development crews turned off the footwall drive and mined a twenty-metre crosscut to reach the eastern orebody.",
    exZh: "掘进班组从下盘巷道转弯，掘出一条二十米长的穿脉以揭露东侧矿体。"
  },
  {
    id: "raise",
    en: "Raise",
    abbr: "",
    aliases: ["rise", "slot raise", "vent raise", "ventilation raise", "反井", "切割天井"],
    zh: "天井",
    category: "underground",
    defEn: "A vertical or steeply inclined underground opening excavated upward between two levels, commonly used for ventilation airways, escapeways, ore passes, or stope slotting.",
    defZh: "在两个中段之间自下而上掘进的竖直或急倾斜地下通道，常用于通风、安全逃生、溜矿或采场拉槽。",
    exEn: "The raiseboring crew collared the ventilation raise on the upper level to improve airflow to the deeper headings.",
    exZh: "天井钻机班组在上部中段开孔施工通风天井，以改善深部掘进工作面的风流。"
  },
  {
    id: "sublevel",
    en: "Sublevel",
    abbr: "",
    aliases: ["sub-level", "分段平巷"],
    zh: "分段",
    category: "underground",
    defEn: "An intermediate horizontal working horizon developed between main mine levels to provide access for production drilling, blasting, and ore loading in methods such as sublevel open stoping.",
    defZh: "在主中段之间增设的中间水平作业层，在分段空场法等采矿工艺中用于凿岩、爆破与出矿作业。",
    exEn: "Production drillers moved their rig to the upper sublevel to complete the remaining rings before slot firing.",
    exZh: "采矿凿岩工将台车移至上部分段，以便在拉槽爆破前打完剩余排面炮孔。"
  },
  {
    id: "drawpoint",
    en: "Drawpoint",
    abbr: "",
    aliases: ["draw point", "brow", "出矿进路", "放矿口"],
    zh: "出矿口",
    category: "underground",
    defEn: "A short underground opening at the base of a stope or caving zone where broken ore flows down for loading by underground loaders, often requiring reinforced brow support.",
    defZh: "位于采场或崩落区底部的出矿通道口，爆落或崩落的矿石经此汇集并由井下铲运设备装运，其眉线部位通常需要加强支护。",
    exEn: "The remote loader cleared oversized boulders from the drawpoint brow so ore could flow smoothly again.",
    exZh: "遥控铲运机清除了出矿口眉线处的大块矿石，使矿石重新顺畅溜出。"
  },
  {
    id: "ore-pass",
    en: "Ore Pass",
    abbr: "",
    aliases: ["orepass", "rock pass", "waste pass", "溜井"],
    zh: "溜矿井",
    category: "underground",
    defEn: "A vertical or steeply inclined underground opening through which broken ore travels by gravity from upper production levels to a lower haulage, loading, or crushing horizon.",
    defZh: "利用重力将上部生产中段爆落的矿石溜放至下部运输、装载或破碎中段的竖直或急倾斜通道。",
    exEn: "Dumping into the main ore pass paused after a hang-up blocked ore from reaching the lower haulage level.",
    exZh: "主溜矿井发生卡堵、矿石无法下放到下部运输中段后，现场暂停了卸矿作业。"
  },
  {
    id: "backfill",
    en: "Backfill",
    abbr: "",
    aliases: ["mine fill", "fill", "rock fill", "CRF", "CAF", "充填体", "回填"],
    zh: "充填",
    category: "underground",
    defEn: "Waste rock, tailings, sand, or cemented mixtures placed into mined-out underground stopes — and the process of placing them — to support surrounding rock walls, reduce surface subsidence, and allow extraction of adjacent ore.",
    defZh: "将废石、尾砂或胶结混合料回填入地下采空区的工艺及所形成的充填体，用于支撑围岩、控制地表沉降并保障邻近矿体回采。",
    exEn: "Mining of the adjacent secondary stope was delayed until the cemented backfill reached its required curing time.",
    exZh: "邻近二期采场的回采推迟进行，直到胶结充填体达到所需的养护时间。"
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
    defZh: "安设在岩石钻孔内的钢质杆体或管状支护构件，用于锚固裂隙岩块、增强开挖周边围岩的自稳能力。",
    exEn: "After inspecting the cracked shoulder, the supervisor ordered two additional rock bolts before allowing the truck to pass.",
    exZh: "检查完出现裂隙的帮部后，班长要求补打两根锚杆再允许卡车通行。"
  },
  {
    id: "resin-bolt",
    en: "Resin Bolt",
    abbr: "",
    aliases: ["resin-grouted bolt", "rebar bolt", "resin rebar", "螺纹钢锚杆", "树脂锚固锚杆"],
    zh: "树脂锚杆",
    category: "rockmass",
    defEn: "A deformed or threaded steel rock bolt bonded into a borehole with fast-setting resin cartridges, providing stiff, high-load ground reinforcement in permanent or higher-demand excavations.",
    defZh: "采用快凝树脂药卷将螺纹钢或带肋钢筋杆体锚固于岩孔中的锚杆，刚度与承载力较高，常用于服务期较长或支护需求较高的巷道。",
    exEn: "The crew installed threaded resin bolts in the permanent crusher chamber where stiffer long-term reinforcement was needed.",
    exZh: "班组在需要更高刚度长期支护的永久破碎硐室内安装了螺纹树脂锚杆。"
  },
  {
    id: "wire-mesh",
    en: "Wire Mesh",
    abbr: "",
    aliases: ["weld mesh", "rock mesh", "steel mesh", "screen", "钢筋网", "铁丝网"],
    zh: "金属网",
    category: "rockmass",
    defEn: "Welded or woven steel wire sheets pinned tightly against excavated rock roofs and walls by rock bolts to contain loose rock fragments between bolt locations.",
    defZh: "通过锚杆紧贴固定于巷道顶板与两帮岩面的焊接或编织钢丝网，用于兜住锚杆之间的松散碎石与掉块。",
    exEn: "The operator reported a torn sheet of wire mesh trapping loose scats, so the area was barricaded for rehab.",
    exZh: "司机报告一块金属网破损并兜住了松散碎石，现场随即设障准备返修。"
  },
  {
    id: "scaling",
    en: "Scaling",
    abbr: "",
    aliases: ["check scaling", "mechanical scaling", "hydro-scaling", "barring down", "检撬", "撬帮问顶"],
    zh: "撬毛",
    category: "rockmass",
    defEn: "The controlled removal of loose, fractured, or potentially detachable rock slabs from freshly blasted or exposed backs and walls using a scaling bar or mechanised scaler.",
    defZh: "使用撬棍或机械撬毛台车，有控制地清除爆破后或暴露岩面顶板与两帮上的松动浮石及潜在危岩的作业。",
    exEn: "After washing down the heading, the crew completed mechanised scaling across the backs and walls before bolting began.",
    exZh: "冲洗掘进工作面后，班组先对顶板和两帮完成机械撬毛，再开始锚杆支护。"
  },
  {
    id: "rockburst",
    en: "Rockburst",
    abbr: "",
    aliases: ["rock burst", "strainburst", "strain burst", "dynamic failure", "冲击地压"],
    zh: "岩爆",
    category: "rockmass",
    defEn: "A sudden, violent failure and ejection of rock caused by the rapid release of stored strain energy in highly stressed underground rock masses, often triggered by mining-induced seismicity.",
    defZh: "高地应力地下岩体中积聚的弹性应变能骤然释放所引发的剧烈岩体破坏与弹射现象，常由采矿诱发地震活动触发。",
    exEn: "Following a minor rockburst on the lower level, the area remained closed while geotechs assessed support damage.",
    exZh: "下部中段发生一次小型岩爆后，该区域保持封闭，由岩土工程师评估支护受损情况。"
  },
  {
    id: "ucs",
    en: "Uniaxial Compressive Strength",
    abbr: "UCS",
    aliases: ["unconfined compressive strength", "sigma c", "σc", "σci", "抗压强度"],
    zh: "单轴抗压强度",
    category: "rockmass",
    defEn: "The maximum axial compressive stress an unconfined intact rock core specimen can sustain before failing in a standard laboratory test, used as a baseline index of intact rock strength (strength class thresholds vary by classification system).",
    defZh: "无侧限完整岩石试件在标准室内试验中发生破坏前所能承受的最大轴向压应力，是衡量完整岩石强度的基础指标（强弱等级划分阈值因不同分级体系而异）。",
    exEn: "The laboratory returned the uniaxial compressive strength results for the basalt core so we could update the rock mass model.",
    exZh: "实验室返回了玄武岩岩心的单轴抗压强度结果，我们据此更新了岩体模型。"
  },
  {
    id: "hoek-brown",
    en: "Hoek-Brown Criterion",
    abbr: "",
    aliases: ["Hoek-Brown", "Hoek Brown", "HB criterion", "Hoek-Brown failure criterion", "霍克布朗准则"],
    zh: "霍克-布朗准则",
    category: "rockmass",
    defEn: "A widely used empirical nonlinear strength criterion for estimating the strength of intact rock and jointed rock masses from parameters such as UCS, GSI, and rock-type constants; exact parameter formulations vary by published version.",
    defZh: "广泛应用于岩石力学的经验非线性强度准则，结合单轴抗压强度、地质强度指标（GSI）及岩性常数估算完整岩石与节理岩体强度；具体参数表达随发表版本而异。",
    exEn: "The geotechnical engineer applied the Hoek-Brown Criterion in the numerical model to estimate jointed rock mass strength around the cavern.",
    exZh: "岩土工程师在数值模型中采用霍克-布朗准则，以估算硐室周边节理岩体的强度。"
  },
  {
    id: "mohr-coulomb",
    en: "Mohr-Coulomb Criterion",
    abbr: "",
    aliases: ["Mohr-Coulomb", "Mohr Coulomb", "MC criterion", "cohesion", "friction angle", "莫尔库仑准则"],
    zh: "莫尔-库仑准则",
    category: "rockmass",
    defEn: "A classic linear shear strength criterion relating a material's shear resistance to normal stress through two parameters — cohesion and internal friction angle — widely used in soil and rock stability analysis.",
    defZh: "经典的线性抗剪强度准则，通过黏聚力与内摩擦角两个参数建立抗剪强度与法向应力的关系，广泛用于岩土体与结构面稳定性分析。",
    exEn: "To check sliding along the clay-filled fault, the analyst used the Mohr-Coulomb Criterion with shear test parameters.",
    exZh: "为校核含泥断层的滑移风险，分析人员结合剪切试验参数采用了莫尔-库仑准则。"
  },
  {
    id: "in-situ-stress",
    en: "In-situ Stress",
    abbr: "",
    aliases: ["in situ stress", "virgin stress", "principal stress", "field stress", "地应力", "初始地应力"],
    zh: "原岩应力",
    category: "rockmass",
    defEn: "The natural three-dimensional stress state existing inside a rock mass prior to excavation, governed by overburden depth, rock density, and regional tectonic forces.",
    defZh: "工程开挖前岩体内部天然存在的三维应力状态，主要由上覆岩层自重及区域构造应力共同控制。",
    exEn: "Before extending development deeper, the team reviewed local in-situ stress directions to orient the new decline favourably.",
    exZh: "向深部延深开拓前，团队复核了当地原岩应力方向，以优化新斜坡道的布置方位。"
  },
  {
    id: "wedge-failure",
    en: "Wedge Failure",
    abbr: "",
    aliases: ["structural wedge", "key block", "rock wedge", "wedge", "楔形体破坏", "楔体垮落"],
    zh: "楔体失稳",
    category: "rockmass",
    defEn: "A structurally controlled failure mode in which two or more intersecting geological discontinuities isolate a rock block that slides out of an open pit slope or falls into an underground excavation.",
    defZh: "受地质结构面控制的典型破坏模式，指两组及以上相交结构面切割出孤立岩块并沿交线从露天边坡滑出或坍入地下空间。",
    exEn: "Two intersecting joint sets daylighted on the wall, prompting extra bolting to prevent a wedge failure into the drive.",
    exZh: "两组相交节理在帮部出露，现场随即加强锚杆支护以防巷道内发生楔体失稳。"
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
    defZh: "露天矿开采中自上而下形成的阶梯状水平工作平台，用于凿岩、爆破、装运作业及边坡几何形态控制。",
    exEn: "The excavator finished loading ore on the southern bench while surveyors pegged the next blast boundary behind it.",
    exZh: "挖掘机在南侧台阶完成装矿，同时测量员在后方标定下一轮爆破边界。"
  },
  {
    id: "berm",
    en: "Berm",
    abbr: "",
    aliases: ["catch berm", "catch bench", "safety berm", "windrow", "清扫平台", "马道", "安全挡墙"],
    zh: "安全平台",
    category: "openpit",
    defEn: "In open pit slope design, a flat horizontal ledge left between excavated bench faces to catch falling rock fragments and reduce the overall slope angle; in haulage contexts, the term can also refer to a protective earthen ridge along a road edge.",
    defZh: "在露天边坡设计中，指留设于相邻台阶坡面之间的水平平台，用于拦截滚石并减缓总体边坡角（亦常见「清扫平台」）；在运输道路语境下也可指路缘安全挡墙。",
    exEn: "A small rockfall stopped cleanly on the catch berm below, keeping loose debris clear of the active haul road.",
    exZh: "一处小型落石被下方的安全平台稳稳拦住，没有碎石滚落到在用运输道路上。"
  },
  {
    id: "highwall",
    en: "Highwall",
    abbr: "",
    aliases: ["high wall", "pit wall", "final wall", "终了边帮", "采场边帮", "高边坡", "高帮", "最终边帮"],
    zh: "采场高帮",
    category: "openpit",
    defEn: "The steep, unexcavated rock face or primary wall bounding an open pit or surface excavation, whose long-term stability is monitored throughout mining.",
    defZh: "露天矿或地表采场周边未开挖一侧形成的陡峭岩质边坡或主要边帮，在开采全周期内均需持续监测其稳定性。",
    exEn: "Slope radar detected accelerating movement on the western highwall, so the pit supervisor evacuated machinery from the pit floor.",
    exZh: "边坡雷达监测到西侧采场高帮出现加速位移，露天班长立即将坑底设备全部撤离。"
  },
  {
    id: "bench-face-angle",
    en: "Bench Face Angle",
    abbr: "BFA",
    aliases: ["batter angle", "batter", "bench slope angle", "台阶面角"],
    zh: "台阶坡面角",
    category: "openpit",
    defEn: "The inclination angle of an individual excavated bench face measured from the horizontal, commonly called the batter angle in Australia and governed by geological structure and wall-control blasting.",
    defZh: "单个露天台阶坡面与水平面之间的夹角（澳大利亚现场亦常称 batter angle），主要受地质结构面产状与靠帮控制爆破质量影响。",
    exEn: "Post-blast survey pickups showed the excavated bench face angle was steeper than designed along the foliated zone.",
    exZh: "爆后测量数据显示，片理发育带处实际开挖出的台阶坡面角比设计更陡。"
  },
  {
    id: "inter-ramp-angle",
    en: "Inter-Ramp Angle",
    abbr: "IRA",
    aliases: ["interramp angle", "inter-ramp slope angle", "坡间角", "台阶组合坡角"],
    zh: "阶段边坡角",
    category: "openpit",
    defEn: "The average slope angle measured across a series of benches between haul ramps (from the toe of the lowest bench to the crest of the highest bench in the stack), excluding the width of haul ramps.",
    defZh: "两条运输坡道之间一组连续台阶的平均边坡角（从该段最低台阶坡脚量至最高台阶坡顶），不包含运输坡道本身的宽度。",
    exEn: "Widening two catch berms in weathered ground flattened the inter-ramp angle between the upper and middle haul ramps.",
    exZh: "在风化带加宽两级安全平台后，上下两条运输坡道之间的阶段边坡角有所放缓。"
  },
  {
    id: "overall-slope-angle",
    en: "Overall Slope Angle",
    abbr: "OSA",
    aliases: ["overall pit slope", "final slope angle", "总边坡角", "总体边坡角"],
    zh: "最终边坡角",
    category: "openpit",
    defEn: "The average inclination angle of an open pit wall measured from the toe of the lowest bench to the crest of the highest bench, incorporating all benches, berms, and haul ramps.",
    defZh: "从露天坑最底部台阶坡脚到最顶部台阶坡顶所测得的平均边坡角，综合计入了所有台阶、安全平台及运输坡道。",
    exEn: "Adding a wider switchback ramp lowered the overall slope angle and slightly increased the pit's waste stripping volume.",
    exZh: "增设更宽的折返坡道降低了最终边坡角，也使露天坑的废石剥离量略有增加。"
  },
  {
    id: "stripping-ratio",
    en: "Stripping Ratio",
    abbr: "SR",
    aliases: ["strip ratio", "waste to ore ratio", "剥离比"],
    zh: "剥采比",
    category: "openpit",
    defEn: "The ratio of the volume or mass of waste rock and overburden that must be removed to the volume or mass of ore extracted in an open pit mine.",
    defZh: "露天开采中需要剥离的废石及覆盖层量与采出矿石量之间的比值（按体积或质量计），是衡量露天开采经济性的关键指标。",
    exEn: "As the pit deepened and waste thickness grew, the mine planner recalculated the stripping ratio for the next cutback.",
    exZh: "随着露天坑加深、废石厚度增大，矿山规划师重新核算了下一期扩帮的剥采比。"
  },
  {
    id: "overburden",
    en: "Overburden",
    abbr: "",
    aliases: ["regolith", "waste cover", "表土覆盖层", "上覆岩土"],
    zh: "覆盖层",
    category: "openpit",
    defEn: "The soil, alluvium, weathered rock, and barren material overlying an orebody that must be stripped before open pit ore extraction can proceed.",
    defZh: "覆盖在矿体上方的表土、冲积物、强风化岩层及其他无经济价值岩土体，露天采矿前需先进行剥离。",
    exEn: "Excavators and dump trucks spent the first month stripping clay overburden before exposing fresh bedrock at the pit crest.",
    exZh: "挖掘机和自卸车首月集中剥离黏土覆盖层，随后在坑顶揭露出新鲜基岩。"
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
    defZh: "赋存于岩土体孔隙与裂隙中的地下水所产生的压力，会降低结构面上的有效法向应力，从而削弱边坡或地下开挖体的稳定性。",
    exEn: "Vibrating-wire piezometers showed rising pore water pressure behind the east wall after three days of heavy rain.",
    exZh: "连续三天强降雨后，振弦式渗压计显示东帮后方的孔隙水压力明显上升。"
  },
  {
    id: "dewatering",
    en: "Dewatering",
    abbr: "",
    aliases: ["mine dewatering", "depressurization", "pit dewatering", "矿山排水", "疏干"],
    zh: "疏干排水",
    category: "geology",
    defEn: "The controlled removal or lowering of groundwater around an open pit or underground mine using pumping bores, sumps, or drain holes to maintain dry working areas and reduce pore water pressure.",
    defZh: "通过抽水井、集水坑或泄水孔等手段有控制地疏排地下水或降低地下水位，以改善作业条件并降低孔隙水压力。",
    exEn: "Pumps ran continuously through the wet season so dewatering stayed ahead of the sinking pit floor.",
    exZh: "雨季期间水泵持续运转，确保疏干排水进度始终超前于露天坑底的下降速度。"
  },
  {
    id: "water-table",
    en: "Water Table",
    abbr: "",
    aliases: ["phreatic surface", "groundwater table", "潜水面", "浸润面"],
    zh: "地下水位",
    category: "geology",
    defEn: "The upper surface of the zone of saturation in rock or soil below which pores and fractures are filled with groundwater at or above atmospheric pressure.",
    defZh: "岩土体中饱和带的上界面，其下方孔隙与裂隙均被地下水充满且水压力等于或大于大气压力。",
    exEn: "Monitoring bores confirmed that pumping had lowered the local water table below the next planned production bench.",
    exZh: "监测井证实，抽水已将当地地下水位降至下一计划生产台阶以下。"
  },
  {
    id: "fault",
    en: "Fault",
    abbr: "",
    aliases: ["geological fault", "fault zone", "shear zone", "断层带"],
    zh: "断层",
    category: "geology",
    defEn: "A geological fracture or zone of fractures in rock along which measurable relative displacement has occurred, often creating persistent weak zones that influence excavation stability and groundwater flow.",
    defZh: "岩体中两侧岩块发生明显相对位移的断裂构造或破碎带，常形成贯通性软弱带并显著影响工程稳定与地下水渗流。",
    exEn: "Development slowed when the heading crossed a wet fault, requiring shotcrete and tighter bolt spacing.",
    exZh: "掘进工作面穿过一条含水断层时进尺放缓，现场采取了喷射混凝土并加密锚杆间距。"
  },
  {
    id: "joint",
    en: "Joint",
    abbr: "",
    aliases: ["rock joint", "discontinuity", "joint set", "结构面", "裂隙"],
    zh: "节理",
    category: "geology",
    defEn: "A naturally occurring fracture in a rock mass with little or no visible shear displacement parallel to the fracture surface, commonly forming systematic sets that control rock block size and failure paths.",
    defZh: "岩体中天然发育、沿裂面几乎没有明显剪切位移的断裂面，常成组出现并控制岩体块度及潜在滑移面。",
    exEn: "The geologist measured dip and dip direction along the main joint set to check whether blocks could slide into the drive.",
    exZh: "地质师量测了主节理组的倾角与倾向，以判断岩块是否可能滑入巷道。"
  },
  {
    id: "weathering",
    en: "Weathering",
    abbr: "",
    aliases: ["rock weathering", "oxidation", "weathering grade", "风化作用", "风化程度"],
    zh: "风化",
    category: "geology",
    defEn: "The physical breakdown and chemical alteration of rock near the Earth's surface caused by water, air, and biological activity, which progressively reduces intact strength (weathering grade scales vary by classification standard).",
    defZh: "近地表岩石在水、大气及生物等作用下发生的物理破碎与化学分解过程，会逐步降低岩石强度（具体风化等级划分标准因规范体系而异）。",
    exEn: "Intense weathering near the pit crest turned the granite crumbly, so the crew switched to gentler batters and tighter monitoring.",
    exZh: "坑顶附近的强烈风化使花岗岩变得松散，现场随即放缓台阶坡面并加强监测。"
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
    defZh: "炮孔排至最近自由面的垂直距离（或相邻炮孔排之间的距离），直接影响爆破块度分布与岩体抛掷效果。",
    exEn: "The shotfirer checked the laser face profile because excessive front-row burden can cause poor breakage and heavy toe.",
    exZh: "爆破员核查了激光断面扫描结果，因为首排抵抗线过大会导致爆破块度变差并留根底。"
  },
  {
    id: "spacing",
    en: "Spacing",
    abbr: "",
    aliases: ["hole spacing", "blasthole spacing", "炮孔间距"],
    zh: "孔距",
    category: "production",
    defEn: "The distance measured between adjacent blastholes within the same row of a blast pattern, designed together with burden to distribute explosive energy evenly across the rock mass.",
    defZh: "爆破布孔中同一排相邻炮孔之间的中心距离，与抵抗线协同设计以实现炸药能量在岩体中的均匀分布。",
    exEn: "To improve fragmentation in the harder dolerite, the drill-and-blast engineer tightened both burden and spacing on the next pattern.",
    exZh: "为改善较坚硬辉绿岩中的爆破块度，钻爆工程师在下一轮布孔中同时缩小了抵抗线和孔距。"
  },
  {
    id: "stemming",
    en: "Stemming",
    abbr: "",
    aliases: ["blast stemming", "stemming material", "堵塞", "填塞"],
    zh: "炮孔堵塞",
    category: "production",
    defEn: "Inert material such as crushed aggregate or drill cuttings placed in the collar section of a blasthole above the explosive charge to confine blast gases, improve breakage, and limit flyrock and airblast.",
    defZh: "装填在炮孔上部炸药柱与孔口之间的惰性材料（如碎石或岩粉），用于封闭爆生气体、提高破岩效率并减少飞石与空气冲击波。",
    exEn: "The blast crew loaded crushed aggregate as stemming in every blasthole collar to confine gas pressure and reduce flyrock.",
    exZh: "爆破班组在每个炮孔孔口都装填碎石作为炮孔堵塞，以约束爆生气体并减少飞石。"
  },
  {
    id: "powder-factor",
    en: "Powder Factor",
    abbr: "PF",
    aliases: ["specific charge", "explosive factor", "单耗", "炸药消耗量"],
    zh: "炸药单耗",
    category: "production",
    defEn: "The quantity of explosive consumed per unit volume or mass of rock broken (typically expressed in kg/m³ or kg/t), serving as an indicator of blast energy intensity that varies with rock properties and mining method.",
    defZh: "爆破单位体积或单位质量岩石所消耗的炸药量（通常以 kg/m³ 或 kg/t 表示），用于衡量爆破能量强度，实际数值随岩性与采矿方法而异。",
    exEn: "When oversize boulders kept jamming the crusher, the engineer reviewed the blast log and slightly increased the powder factor.",
    exZh: "当大块矿石频频卡堵破碎机时，工程师复核了爆破记录并小幅提高了炸药单耗。"
  },
  {
    id: "cut-off-grade",
    en: "Cut-off Grade",
    abbr: "COG",
    aliases: ["cutoff grade", "cut off grade"],
    zh: "截止品位",
    category: "production",
    defEn: "The minimum valuable metal or mineral concentration required for rock to be economically classified and processed as ore rather than waste; exact cut-off values depend on commodity price, operating costs, and processing recovery.",
    defZh: "区分可经济回收的矿石与废石所需的最低有用金属或矿物含量；具体数值取决于金属价格、采选成本及选矿回收率等因素。",
    exEn: "Grade control assays placed that ore block below the cut-off grade, so dispatch routed those truckloads to the waste dump.",
    exZh: "生产取样化验显示该矿块品位低于截止品位，调度随即将这批矿车派往废石场。"
  },
  {
    id: "mining-recovery",
    en: "Mining Recovery",
    abbr: "",
    aliases: ["ore recovery", "stope recovery", "recovery", "矿石回采率"],
    zh: "回采率",
    category: "production",
    defEn: "The proportion of planned or in-situ ore actually extracted and delivered from a stope or open pit bench during mining, typically tracked alongside dilution during mine reconciliation.",
    defZh: "采矿过程中实际采出并运出的矿石量占计划回采或原地矿石量的比例，常与贫化率一并用于矿山生产对账评估。",
    exEn: "Reconciliation showed lower mining recovery in that stope because broken ore was left behind in an inaccessible corner.",
    exZh: "生产对账显示该采场回采率偏低，原因是有部分爆落矿石遗留在设备够不到的死角。"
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
    "defZh": "为使地下开挖空间在服务期内保持稳定与安全而在围岩中或岩面上设置的支护体系。",
    "exEn": "Entry beyond the last row of bolts was prohibited until full ground support had been installed and signed off.",
    "exZh": "在全套围岩支护安装完毕并签字验收前，严禁人员越过最后一排锚杆进入前方区域。"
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
    "defZh": "通过锚杆、锚索等锚固于岩体内部的构件，提高岩体自身承载能力的加固措施，区别于仅托住表面松动岩块的表面支护。",
    "exEn": "Because the deeper drive carried heavier rock loads, the team added long bolts for deeper ground reinforcement beyond surface mesh.",
    "exZh": "由于深部巷道承受的地压更大，团队在挂网之外增打长锚杆以实现更深层的围岩加固。"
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
    "defZh": "开挖后较早施作的支护，用于控制围岩早期变形并提供即时稳定性，为后续支护创造条件。",
    "exEn": "Immediately after scaling the freshly blasted face, the jumbo crew installed bolts and mesh as primary support.",
    "exZh": "新爆破工作面撬毛完成后，掘进台车班组立即施作锚杆和金属网作为一次支护。"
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
    "defZh": "在一次支护之后根据需要增设或施作的最终支护，用于提供长期稳定性或满足开挖空间的服务要求。",
    "exEn": "Before converting the intersection into a main loading bay, the cable bolter installed long cables as secondary support.",
    "exZh": "在将该交叉口改造为主装矿硐室前，锚索台车补打了长锚索作为二次支护。"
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
    "defZh": "能够在矿震（采矿诱发地震事件）或岩爆等快速动力加载过程中吸收能量并约束岩体的支护体系。",
    "exEn": "In the seismically active deep zone, the team switched the heading to dynamic support using yielding bolts and heavy mesh.",
    "exZh": "在微震活跃的深部区域，团队将该掘进工作面改为采用让压锚杆和重型金属网的抗动载支护。"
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
    "defZh": "在持续承载的同时允许围岩发生受控变形的支护形式，适用于刚性支护容易因地压变形而过载的围岩条件。",
    "exEn": "Rigid bolts kept snapping in the squeezing ground, so the mine changed to yielding support to accommodate closure safely.",
    "exZh": "刚性锚杆在挤压变形围岩中频频断裂，矿山随即改用让压支护以安全适应巷道收敛。"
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
    "defZh": "依靠孔底机械胀壳装置锚固的锚杆，安装后可较快施加预紧力。",
    "exEn": "The crew tensioned a row of mechanical bolts in competent granite where the expansion shells anchored firmly at the hole end.",
    "exZh": "班组在完整花岗岩中张拉了一排机械式锚杆，其孔底胀壳锚固得十分牢固。"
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
    "defZh": "通过孔内浆液与围岩黏结的锚杆，荷载沿杆体的黏结长度传递至围岩。",
    "exEn": "For the permanent underground workshop, the contractor installed grouted bolts along the arched backs for durable long-term reinforcement.",
    "exZh": "在永久井下维修硐室的拱形顶板上，承包商安装了注浆锚杆以提供耐久的长期加固。"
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
    "defZh": "在围岩大变形或动力加载下能够受控变形、同时继续提供支护作用的锚杆。",
    "exEn": "After a nearby seismic event, inspection showed the yielding bolts had elongated slightly while still holding the broken rock tight.",
    "exZh": "附近发生矿震后，现场检查发现让压锚杆略有伸长，但仍牢牢托住了破碎围岩。"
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
    "defZh": "安装在锚杆螺母或杆头下方并紧贴岩面的钢板，用于把锚杆荷载分散到更大范围的岩面上。",
    "exEn": "The shift boss noticed a deformed bearing plate bowing outward under load and logged the area for geotechnical inspection.",
    "exZh": "班长发现一块锚杆托盘受压明显鼓曲，随即将该区域报请岩土工程师检查。"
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
    "defZh": "掺有短纤维的喷射混凝土，纤维分布于混凝土基体中，可提高开裂后的韧性与裂缝控制能力。",
    "exEn": "The batch plant mixed synthetic fibres into the load so the crew could spray fibre-reinforced shotcrete across the blocky intersection.",
    "exZh": "搅拌站向拌合料中掺入合成纤维，以便作业人员在块状交叉口喷涂纤维喷射混凝土。"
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
    "defZh": "在地下开挖空间内架设的预制钢质框架，可提供即时结构支护，常用于围岩条件较差的地段。",
    "exEn": "When the decline hit weak clay-rich ground near the fault, crews erected steel sets tightly lagged against the arch.",
    "exZh": "斜坡道在断层附近遇到软弱富泥岩层时，班组沿拱部紧密架设了型钢支架。"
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
    "defZh": "由钢筋焊接成格栅状的轻型钢架，沿开挖轮廓架设，通常与喷射混凝土结合形成支护结构。",
    "exEn": "In the poor portal ground, miners assembled a lightweight lattice girder flush with the profile before encapsulating it in shotcrete.",
    "exZh": "在硐口软弱围岩段，矿工沿开挖轮廓拼装好轻型格栅钢架，随后用喷射混凝土将其包裹。"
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
    "defZh": "针对特定开挖空间与围岩条件，对锚杆、金属网、喷射混凝土等支护构件的类型与间距所作的组合布置。",
    "exEn": "Before drilling resumed in the weaker shear zone, the engineer issued a revised support pattern with tighter bolt spacing.",
    "exZh": "在较软弱剪切带恢复掘进前，工程师签发了加密锚杆间距的调整后支护布置。"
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
    "defZh": "隧洞或地下开挖空间底部的弧形结构，在需要闭合支护环时构成支护环的下部。",
    "exEn": "Severe floor heave cracked the main access drive, so the crew excavated and cast a curved concrete invert to close the ring.",
    "exZh": "严重底鼓导致主巷道底板开裂，班组随即开挖并浇筑了弧形混凝土仰拱以形成闭合支护环。"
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
    "defZh": "对已安装锚杆或锚索施加拉力，以检验其锚固性能及荷载—位移特性的现场试验。",
    "exEn": "The geotechnical technician ran a pull test on three freshly installed friction bolts to verify anchorage in the altered rock.",
    "exZh": "岩土技术员对三根新安装的摩擦锚杆做了锚杆拉拔试验，以检验蚀变岩中的锚固效果。"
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
    "defZh": "反复量测地下开挖空间相对两侧测点之间的距离，以跟踪巷道或硐室随时间发生的收敛变形。",
    "exEn": "Surveyors took weekly convergence monitoring readings across the main crusher chamber to confirm wall closure had stabilised.",
    "exZh": "测量员每周对主破碎硐室开展收敛监测，以确认两帮变形已经趋于稳定。"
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
    "defZh": "安装在钻孔内、用于量测岩体不同深度处相对于参考点位移的监测仪器。",
    "exEn": "The borehole extensometer in the intersection backs detected deeper movement that was not yet visible on the shotcrete surface.",
    "exZh": "安装在交叉口顶板钻孔内的多点位移计监测到深部岩体位移，而喷射混凝土表面尚未显现。"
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
    "defZh": "利用传感器探测并定位岩体中的小型地震事件，以识别采矿诱发岩体破裂发生的位置和时间。",
    "exEn": "Microseismic monitoring picked up a cluster of small events along the fault just hours after the afternoon stope firing.",
    "exZh": "下午采场爆破后仅数小时，微震监测就在断层沿线捕捉到一簇小型微震事件。"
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
    "defZh": "用于估算采矿前或采矿过程中岩体内部应力大小与方向的现场或室内测试方法。",
    "exEn": "Before designing the deeper crusher chamber, specialists carried out borehole stress measurement from a nearby crosscut.",
    "exZh": "在设计深部破碎硐室前，专业团队从邻近穿脉钻孔开展了地应力测量。"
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
    "defZh": "在分段巷道中凿岩爆破、使矿石落入空场采场，再从采场底部出矿口装运的地下采矿方法。",
    "exEn": "With steep, competent walls and vertical sublevel spacing already developed, the mine selected sublevel open stoping for the lower block.",
    "exZh": "鉴于围岩陡倾且稳固、分段巷道已形成，矿山对下部矿块选用了分段空场法。"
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
    "defZh": "采用深孔凿岩爆破使矿石落入采场空区的空场采矿方法，通常从下部中段或出矿口装运矿石。",
    "exEn": "Production drillers drilled twenty-metre upholes and downholes from the drive as part of the longhole open stoping sequence.",
    "exZh": "采矿凿岩工在巷道内施作二十米长的上向孔和下向孔，按深孔空场法顺序推进回采。"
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
    "defZh": "分层回采矿石并将采空区充填的采矿方法，可自下而上（上向）也可自上而下（下向）推进。上向回采时充填体是下一分层的工作平台，下向回采时充填体则成为头顶的人工顶板。",
    "exEn": "Because the narrow orebody had weak walls, the mine used cut-and-fill mining, taking one slice and filling before advancing upward.",
    "exZh": "由于薄矿体围岩较软弱，矿山采用充填采矿法，每回采一个分层便及时充填再向上推进。"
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
    "defZh": "充填采矿法的一种形式，先回采一系列平行进路并充填，再回采相邻进路中的矿石。",
    "exEn": "Where the orebody widened in poor ground, crews switched to drift-and-fill mining and backfilled each heading before cutting the next.",
    "exZh": "在软弱围岩且矿体变宽的地段，班组改用进路充填法，每采完一条进路先充填再掘下一条。"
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
    "defZh": "适用于水平或缓倾斜矿体的采矿方法，开挖矿房的同时留设矿柱或岩柱支撑顶板。",
    "exEn": "In the flat-lying potash seam, production crews advanced parallel headings using room-and-pillar mining while leaving regular square pillars intact.",
    "exZh": "在近水平钾盐矿层中，生产班组采用房柱采矿法推进平行矿房，并按规律保留方形矿柱。"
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
    "defZh": "通过底部拉底使大体积矿体在重力与地应力作用下逐步破裂、崩落，并从下方放出崩落矿石的大规模地下采矿方法。",
    "exEn": "After finishing the undercut level under the large low-grade deposit, the operation began drawing broken rock under block caving.",
    "exZh": "在大型低品位矿体底部完成拉底中段施工后，矿山启动自然崩落法开始放矿。"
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
    "defZh": "在分段巷道中向上爆破矿石并从该分段巷道端部出矿，同时使上覆废石随之崩落的采矿方法。",
    "exEn": "Under sublevel caving, loaders bogged ore from the drift face until waste dilution from the caved overburden appeared at the brow.",
    "exZh": "采用分段崩落法时，铲运机在巷道端头持续出矿，直至眉线处出现上部崩落废石。"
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
    "defZh": "将矿体划分为若干盘区并依次拉底、崩落的采矿方法，而不是将整个矿块一次性崩落。",
    "exEn": "Rather than undercutting the entire footprint at once, the mine adopted panel caving to advance extraction gradually across adjacent panels.",
    "exZh": "矿山没有一次性对整个矿体底部拉底，而是采用盘区崩落法沿相邻盘区逐步推进回采。"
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
    "defZh": "适用于急倾斜矿体的采矿方法，将爆落矿石暂时留在采场内支撑两帮并作为作业平台，回采期间只放出保持作业空间所需的矿石，其余在采场回采结束后集中放出。",
    "exEn": "Using shrinkage stoping in the steep vein, the crew drew just enough ore to maintain headroom beneath the supported backs.",
    "exZh": "在急倾斜矿脉采用留矿法时，班组只放出适量矿石，在已支护顶板下留出足够作业空间。"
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
    "defZh": "采用大直径垂直深孔、分段装药并自下而上爆破回采的深孔空场采矿方法。",
    "exEn": "With vertical crater retreat, the blast crew charged short decks at the bottom of large vertical holes and blasted upward in slices.",
    "exZh": "采用垂直深孔后退式采矿法时，爆破班组在大直径垂直孔底部装短药包并自下而上分层爆破。"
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
    "defZh": "主要用于煤矿开采的方法，沿煤层推进长工作面，支架随工作面移动，采空区顶板随之垮落或充填。",
    "exEn": "As the shearer cut along the coal face during longwall mining, powered roof supports stepped forward in sequence behind it.",
    "exZh": "长壁开采期间，采煤机沿煤壁割煤推进，液压支架在后方依次前移。"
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
    "defZh": "采场回采与充填的计划顺序，其安排需兼顾围岩稳定、生产连续性和作业通道。",
    "exEn": "The planning team revised the stope sequencing on the lower level to prevent stress concentrating in the central pillar.",
    "exZh": "规划团队调整了下部中段的采场回采顺序，以避免应力集中在中央矿柱。"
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
    "defZh": "在回采顺序第一阶段开采的采场，通常在一期采场之间留设矿柱或未采矿块供后期回采。",
    "exEn": "After finishing the primary stope, crews poured paste fill so the adjacent ore block could be mined safely later.",
    "exZh": "一期采场回采结束后，班组灌注了膏体充填，以便后续安全开采相邻矿块。"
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
    "defZh": "在相邻一期采场回采完成（按采矿方法要求需充填的，还须完成充填）后再开采的采场。",
    "exEn": "Geotechs checked the cured fill walls on both sides before signing off production drilling in the secondary stope.",
    "exZh": "岩土工程师核查了两侧已养护的充填体壁面，随后批准二期采场开始凿岩。"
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
    "defZh": "回采方向逐步退向主运输通道或井筒的开采方式，采空区留在回采工作面之后。",
    "exEn": "Using retreat mining, crews started at the far end of the orebody and worked back towards the decline access.",
    "exZh": "采用后退式开采，班组从矿体远端开始，逐步向斜坡道方向退采。"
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
    "defZh": "为进入矿体并为生产做准备而掘进竖井、斜坡道、中段巷道及其他井巷工程的工作。",
    "exEn": "Underground jumbo crews focused on mine development all quarter, pushing the decline and level accesses ahead of the production schedule.",
    "exZh": "掘进班组整季专注矿山开拓，将斜坡道和中段巷道进度推到生产计划前面。"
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
    "defZh": "地下巷道向前推进的端部工作面，在此进行凿岩、爆破、出渣和支护安装等作业。",
    "exEn": "The shift supervisor inspected the freshly washed heading and checked ventilation duct placement before letting the jumbo set up.",
    "exZh": "当班班长检查了刚冲洗过的掘进工作面和风筒位置，确认后才让台车进场。"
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
    "defZh": "地下矿山的主要水平开采层位，通常在同一标高布置运输、通风、行人巷道及辅助硐室等井巷工程。",
    "exEn": "Electricians isolated power along the eastern haulage drive while pump crews installed a new booster station on that level.",
    "exZh": "泵站班组在该中段安装新加压泵站期间，电工隔离了东侧运输巷道的电源。"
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
    "defZh": "井下设置的受保护空间，供作业人员在紧急情况下避险并等待救援或安全撤离。",
    "exEn": "During the morning pre-start, the rescue officer checked oxygen cylinders, seals, and phone lines inside the main refuge chamber.",
    "exZh": "班前检查时，救护员核查了主避难舱（室）内的氧气瓶、密封条和通讯电话。"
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
    "defZh": "地下开挖空间岩体发生非计划垮落或脱落的现象，以顶板冒落为主，有时也发生在两帮或肩部，常发生在未支护区域，或支护不足、失效之处。",
    "exEn": "After spotting fresh rock debris on the floor, the supervisor barricaded the drive and reported a minor fall of ground.",
    "exZh": "发现底板有新掉落的碎岩后，班长立即封锁巷道并上报了一起轻微冒顶片帮。"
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
    "exEn": "Mapping along the back showed the quartz vein turning slightly east, so geologists updated the orebody strike in the model.",
    "exZh": "顶板编录显示石英脉略微向东偏转，地质师随即更新了模型中的矿体走向。",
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
    "exEn": "Because the orebody dip flattened near the lower level, engineers checked whether broken rock would still rill cleanly to drawpoints.",
    "exZh": "由于下部中段的矿体倾角变缓，工程师核查了爆落矿石能否顺畅溜至出矿口。",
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
    "exEn": "The geologist measured the fault's dip direction with a compass to check whether it sloped down into the open pit.",
    "exZh": "地质师用罗盘量测了断层的倾向，以确认它是否朝露天坑内倾斜。",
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
    "exEn": "Tracing the same fracture across three benches showed high persistence, so the engineer rechecked the wall stability model.",
    "exZh": "这条裂隙连续穿过三个台阶、延展性很强，工程师随即重新校核了边坡模型。",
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
    "exEn": "The geotechnical engineer matched a profile comb against the rock fracture to estimate its Joint Roughness Coefficient during core logging.",
    "exZh": "岩土工程师在岩心编录时用轮廓梳比对裂隙面，估算其节理粗糙度系数。",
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
    "exEn": "Soft clay joint infill oozed out of the wall fracture after rainfall, prompting tighter monitoring of that bench.",
    "exZh": "降雨后帮部裂隙里挤出软黏土状结构面充填物，现场随即加强了该台阶监测。",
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
    "exEn": "Driving parallel to the steep foliation caused heavy wall overbreak, so planners rotated the next access heading slightly.",
    "exZh": "沿陡倾面理方向掘进导致两帮严重超挖，规划师遂微调了下一条巷道的方位。",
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
    "exEn": "On the north pit wall, thin shale bedding dipped into the excavation and required gentler bench angles.",
    "exZh": "北帮露天边坡的薄层页岩层理向坑内倾斜，现场因此采用了更缓的台阶坡角。",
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
    "exEn": "After plotting two hundred mapped joints on a stereonet, the geotech spotted a clear wedge intersection daylighting on the east wall.",
    "exZh": "将两百条编录节理绘入赤平投影图后，岩土工程师发现东帮存在明显出露楔体。",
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
    "exEn": "Because rock quality changed sharply across the shear zone, the team split the eastern pit wall into a separate geotechnical domain.",
    "exZh": "剪切带两侧岩体质量变化明显，团队遂将东帮单独划为一个岩土工程分区。",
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
    "exEn": "Even though core samples tested strong, closely spaced joints made the overall rock mass around the intersection far weaker.",
    "exZh": "尽管岩心试件测试强度很高，但密集节理使交叉口周边的整体岩体明显偏弱。",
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
    "exEn": "The technician selected unfractured pieces of core to measure the strength of the intact rock in the compression rig.",
    "exZh": "技术员挑选无裂隙的岩心段送入压力机，测试完整岩石的抗压强度。",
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
    "exEn": "Direct shear testing on clay-coated joints showed much lower shear strength than clean fractures from the same drill hole.",
    "exZh": "含泥节理的直剪试验表明，其抗剪强度远低于同一钻孔中的洁净裂隙面。",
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
    "exEn": "The laboratory ran Brazilian disc tests on core slices to estimate the granite's tensile strength for back-span modelling.",
    "exZh": "实验室对岩心切片做巴西劈裂试验，以估算花岗岩抗拉强度并用于顶板模拟。",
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
    "exEn": "Strain gauges mounted on the core sample gave the Young's modulus needed to calibrate deformation in the numerical model.",
    "exZh": "贴在岩心试件上的应变片测出了弹性模量，用于标定数值模型中的变形参数。",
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
    "exEn": "Before running the deep stope stress simulation, the engineer checked the basalt's Poisson's ratio from the triaxial lab report.",
    "exZh": "运行深部采场应力模拟前，工程师从三轴试验报告核对了玄武岩的泊松比。",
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
    "exEn": "In the core shed, the geologist ran a quick point load test on fresh core chunks to estimate relative rock strength.",
    "exZh": "在岩心库里，地质师用新取岩心块快速做了一次点荷载试验，以估算岩石相对强度。",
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
    "exEn": "Floor heave and bowed mesh in the lower decline pointed to squeezing ground, so engineers switched to yielding support.",
    "exZh": "下部斜坡道出现底鼓和金属网鼓包，表明遇到挤压性围岩，工程师随即改用让压支护。",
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
    "exEn": "High stress along the deep haulage drive caused fresh rock slabbing behind the mesh, so crews scheduled prompt rehabilitation.",
    "exZh": "深部运输巷道的高应力导致金属网后出现新的岩石板裂，班组随即安排返修。",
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
    "exEn": "Before widening the underground crusher chamber, the geotechnical team used numerical modelling to check stress concentrations around the pillars.",
    "exZh": "扩挖井下破碎硐室前，岩土团队通过数值模拟校核了周边矿柱的应力集中情况。",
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
    "exEn": "Heavy overnight rain flooded the bottom ramp of the open pit, halting haulage until pumps cleared the sump.",
    "exZh": "夜间暴雨淹没了露天矿底部坡道，运输作业暂停，直到水泵抽干集水坑。",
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
    "exEn": "Surveyors spotted fresh cracking behind the upper bench crest and set up an exclusion bund to keep light vehicles clear.",
    "exZh": "测量员在上部台阶坡顶后方发现新裂缝，随即筑起警戒土堤禁止轻型车靠近。",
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
    "exEn": "The excavator cleaned loose blast rubble back to the design bench toe so the haul road stayed at full width.",
    "exZh": "挖掘机将爆堆浮渣清理到设计台阶坡脚处，确保运输道路保持足宽。",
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
    "exEn": "Radar alarms warned of an impending slope failure on the south wall, giving supervisors time to evacuate every machine safely.",
    "exZh": "雷达预警南帮即将发生边坡失稳，班长及时将坑内所有设备安全撤离。",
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
    "exEn": "Wet clay along a daylighting shale band triggered a small planar failure that dropped onto the catch berm below.",
    "exZh": "出露页岩层中的湿黏土引发了一次小型平面滑动，岩块落在了下方安全平台上。",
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
    "exEn": "Steep joints dipping back into the west wall let tall rock columns lean outward, creating a risk of toppling failure.",
    "exZh": "西帮陡倾节理向坡内倾斜，柱状岩块向外倾倒，形成了倾倒破坏风险。",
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
    "exEn": "After days of rain saturated the weathered waste dump, slumping along a curved scarp signalled an early circular failure.",
    "exZh": "连日降雨使风化排土场饱水，坡顶出现弧形下错，显露出早期圆弧滑动迹象。",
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
    "exEn": "A loose boulder broke free from the upper batter, so the pit controller closed the ramp below until the rockfall was cleared.",
    "exZh": "上部坡面一块松动大石滚落，露天调度随即封闭下方坡道直至清理完落石。",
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
    "exEn": "During the morning wall inspection, the geotech painted stakes across a new tension crack behind the crest to track widening.",
    "exZh": "早班边坡巡检时，岩土工程师在坡顶后的新张拉裂缝两侧钉桩标记，以跟踪其张开情况。",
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
    "exEn": "Accounting for scattered joint strength data, the consultant calculated both the factor of safety and the probability of failure for that wall.",
    "exZh": "考虑到节理强度数据离散，咨询工程师同时核算了该边帮的安全系数和破坏概率。",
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
    "exEn": "The slope engineer ran a Limit Equilibrium Method check across the weathered wall after piezometers recorded rising groundwater levels.",
    "exZh": "渗压计测得地下水位上升后，边坡工程师采用极限平衡法复核了风化边帮稳定性。",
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
    "exEn": "Operators parked the mobile slope stability radar across the pit to scan the newly exposed east wall around the clock.",
    "exZh": "作业人员将移动式边坡稳定性雷达架设在对面，对新揭露的东帮实施全天候扫描。",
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
    "exEn": "Surveyors reviewed weekly prism monitoring trends on the west wall and saw steady readings after the extra drains started flowing.",
    "exZh": "测量员复核了西帮每周的棱镜监测趋势，增设排水孔出水后读数已趋于平稳。",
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
    "exEn": "When wall movement crossed the first alert threshold, the shift boss followed the Trigger Action Response Plan and notified the geotech.",
    "exZh": "边帮位移达到一级预警时，班长按触发行动响应计划立即通知岩土工程师。",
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
    "exEn": "Heavy inflows of groundwater filled the blastholes overnight, forcing the blast crew to switch from dry explosive to emulsion.",
    "exZh": "夜间大量地下水涌入炮孔，爆破班组不得不将干孔炸药换为乳化炸药。",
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
    "exEn": "The exploration hole intercepted a fractured sandstone aquifer, so hydrogeologists planned extra production bores to depressurise the pit wall.",
    "exZh": "勘探孔钻遇裂隙砂岩含水层，水文地质师随即规划增打抽水井为边帮降压。",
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
    "exEn": "Because the clay-rich siltstone had very low permeability, water drained slowly even after new horizontal bores were drilled.",
    "exZh": "由于富黏土粉砂岩渗透性极低，即便增打了水平钻孔，地下水疏排依然缓慢。",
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
    "exEn": "The hydrogeologist downloaded data from the east-wall piezometer to check whether pumping had reduced water pressure behind the slope.",
    "exZh": "水文地质师下载了东帮渗压计数据，以确认抽水是否降低了边坡后方的水压。",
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
    "exEn": "Clear water streamed steadily from each newly drilled horizontal drain along the wet bench toe, easing pressure behind the face.",
    "exZh": "潮湿台阶坡脚新打的水平排水孔持续流出清水，有效缓解了坡面后方的水压。",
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
    "exEn": "Lowering pore water pressure behind the slope increased the effective stress across the bedding planes and improved wall stability.",
    "exZh": "降低边坡后方的孔隙水压力提高了层理面上的有效应力，改善了边帮稳定性。",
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
    "exEn": "Before charging began, the shotfirer dipped every blasthole with a weighted tape to check for depth loss or water.",
    "exZh": "装药前，爆破员用测深绳逐一测量每个炮孔，核查是否存在塌孔或积水。",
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
    "exEn": "After the heading was bolted and marked up, the operator trammed the twin-boom jumbo in to drill the face round.",
    "exZh": "掘进工作面完成支护和画线后，司机将双臂凿岩台车开入工作面打眼。",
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
    "exEn": "The shotfirer checked the delay number on each electronic detonator before tying the perimeter holes into the firing circuit.",
    "exZh": "爆破员核对了每发电子雷管的延期编号，随后将周边孔接入起爆网络。",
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
    "exEn": "Since the upper bench holes were completely dry, the blast crew loaded bulk ANFO with the mobile mixing truck.",
    "exZh": "上部台阶炮孔完全干燥，爆破班组用混装车装填了散装铵油炸药。",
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
    "exEn": "Because groundwater kept seeping into the lower pit holes, the shotfirer pumped water-resistant emulsion explosive instead of dry product.",
    "exZh": "坑底炮孔不断渗入地下水，爆破员改用抗水性强的乳化炸药泵送装药。",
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
    "exEn": "The jumbo driller kept the parallel burn cut holes straight so the centre of the heading would pull cleanly.",
    "exZh": "凿岩台车司机保证直眼掏槽的平行孔打直，确保工作面中部爆破拉槽顺畅。",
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
    "exEn": "Firing the slot raise first opened a clean free face so the production rings could break cleanly into the stope.",
    "exZh": "先爆破切割天井形成清晰的自由面，后续采矿排面炮孔才能顺畅崩落入采场。",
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
    "exEn": "To protect the final pit wall from backbreak, the drill-and-blast team used pre-split blasting along the eastern limit.",
    "exZh": "为防止最终边帮产生后冲损伤，钻爆团队沿东侧终了边界实施了预裂爆破。",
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
    "exEn": "The loader operator reported smoother bogging and fewer oversize rocks after the new blast pattern improved fragmentation.",
    "exZh": "新爆破布孔改善了爆破块度，铲运机司机反馈出矿更顺畅、大块明显减少。",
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
    "exEn": "Spotting an unexploded primer in the muckpile, the operator stopped bogging immediately and called the shotfirer to handle the misfire.",
    "exZh": "在爆堆中发现未爆起爆药包后，司机立即停止出矿并通知爆破员按规程处理盲炮。",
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
    "exEn": "Sentries cleared all vehicles outside the blast exclusion zone so no one was exposed to potential flyrock during firing.",
    "exZh": "警戒员将所有车辆清出爆破警戒区，确保起爆期间无人面临爆破飞石风险。",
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
    "exEn": "Crews waited at the surface crib room through the full re-entry time until gas monitors and geotechs cleared the level.",
    "exZh": "班组在地表休息室等足返回时间，直到气体检测达标且岩土工程师确认安全后才下井。",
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
    "exEn": "Once the heading fumes cleared and scaling finished, the loader operator started bogging broken waste from the face.",
    "exZh": "掘进工作面排烟并撬毛完成后，铲运机司机开始出渣，将爆落废石运离工作面。",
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
    "exEn": "The operator switched the LHD into remote-control mode to bog ore safely past the open stope brow.",
    "exZh": "司机将铲运机切至遥控模式，安全越过采场眉线进行出矿作业。",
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
    "exEn": "A loaded haul truck climbed slowly up the decline while light vehicles pulled into passing bays to give way.",
    "exZh": "重载矿用卡车沿斜坡道缓步上坡，轻型车辆纷纷驶入错车硐室让行。",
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
    "exEn": "Grade control geologists pegged separate bays on the pad so high-grade ore went to its own stockpile.",
    "exZh": "品位控制地质师在场地标出分区，确保高品位矿石单独卸入对应矿堆。",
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
    "exEn": "Front-end loaders blended ore from three fingers on the ROM pad to keep crusher feed grade steady.",
    "exZh": "装载机在原矿堆场从三个分矿堆配矿，以保持送往破碎机的入选品位稳定。",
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
    "exEn": "Ore hoisting paused for two hours while maintenance crews replaced a worn pulley liner at the shaft headframe.",
    "exZh": "检修班组在竖井井架更换磨损的天轮衬垫，矿井提升作业随之暂停两小时。",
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
    "exEn": "Before adding another underground haul truck, the vent officer checked whether mine ventilation could dilute the extra diesel exhaust.",
    "exZh": "增加井下矿用卡车前，通风专员核查了矿井通风风量能否稀释新增柴油尾气。",
    "en": "Mine Ventilation",
    "id": "mine-ventilation",
    "zh": "矿井通风"
  },
  {
    "abbr": "",
    "aliases": [
      "secondary ventilation",
      "局扇通风",
    ],
    "category": "underground",
    "defEn": "A fan and duct system that ventilates a dead-end heading the main airflow cannot reach, either blowing fresh air in or exhausting used air out.",
    "defZh": "用局部通风机和风筒为独头掘进工作面通风的方式，可压入新鲜空气，也可抽出污风。",
    "exEn": "Miners extended the flexible duct to keep auxiliary ventilation blowing fresh air right into the advancing development face.",
    "exZh": "矿工接长柔性风筒，确保局部通风持续将新鲜风流送到向前推进的掘进工作面。",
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
    "exEn": "Blast fumes from the lower production stopes vented straight into the return airway without passing through active work zones.",
    "exZh": "下部采场的炮烟直接排入回风巷道，不会流经其他正在作业的区域。",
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
    "exEn": "After sampling confirmed payable gold grades at the face, trucks hauled the blasted ore directly to the crusher pad.",
    "exZh": "取样确认工作面金品位达标后，矿用卡车将爆落矿石直接运往破碎场地。",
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
    "exEn": "Development in the barren footwall drive produced mostly waste rock, which trucks hauled out for backfill and road sheeting.",
    "exZh": "无矿下盘巷道掘进产出的多为废石，卡车将其运出用于充填和铺路。",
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
    "exEn": "Step-out drilling intersected high-grade sulphides forty metres further north, extending the known limits of the orebody.",
    "exZh": "外扩钻探在向北四十米处揭露高品位硫化物，进一步扩大了已知矿体范围。",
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
    "exEn": "Assay results from the face chips showed higher copper grade than expected, so the planner flagged the heading for priority mining.",
    "exZh": "工作面刻槽样化验显示铜品位高于预期，规划师随即将该工作面列为优先回采区。",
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
    "exEn": "Geologists weighed wax-coated core pieces in water to measure bulk density accurately before updating the tonnage estimate.",
    "exZh": "地质师对封蜡岩心进行水下称重以精准测定体积密度，再更新矿石吨位估算。",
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
    "exEn": "Underground crews collared a diamond drilling fan from the exploration cuddy to collect intact core for geology and geotechnical logging.",
    "exZh": "井下钻机班组在探矿硐室施作扇形金刚石钻探，以取回完整岩心做地质与岩土编录。",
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
    "exEn": "On the open pit bench, the grade control geologist painted bright ore and waste boundaries before the excavator began digging.",
    "exZh": "在露天台阶上，品位控制地质师在挖掘机开挖前用亮色油漆标出了矿岩界线。",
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
    "exEn": "Once new infill assays were loaded into the block model, engineers reshaped the stope outline to exclude low-grade edges.",
    "exZh": "将新加密钻孔化验数据导入块体模型后，工程师修整了采场边界以剔除低品位边角。",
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
    "exEn": "Monthly mine reconciliation revealed the mill received more tonnes at a slightly lower grade than predicted, pointing to extra dilution.",
    "exZh": "月度生产对账显示选厂实收矿量偏高、品位略低，说明开采中混入了额外贫化。",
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
    "exEn": "Before releasing the new drilling results publicly, the geology manager checked that sampling and QAQC reporting followed the JORC Code.",
    "exZh": "公开披露新钻探成果前，地质经理核查了取样与质控报告是否符合 JORC 规范。",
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
    "exEn": "Following a year of infill drilling, the team updated the project's Mineral Resource estimate ahead of the feasibility study.",
    "exZh": "经过一年加密钻探，团队在可行性研究前更新了该项目的矿产资源量估算。",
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
    "exEn": "The deep eastern zone remained an Inferred Mineral Resource, so geologists scheduled closer drilling before engineers could design stopes.",
    "exZh": "东侧深部矿带仍属推断资源量，地质师安排了加密钻探后工程师才能设计采场。",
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
    "exEn": "Closer drill spacing upgraded the central zone to an Indicated Mineral Resource, allowing engineers to include it in mine design.",
    "exZh": "加密钻孔使中部矿带升级为控制资源量，工程师得以将其纳入采矿设计。",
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
    "exEn": "Tightly spaced grade-control drilling gave enough confidence to classify the upper benches as a Measured Mineral Resource.",
    "exZh": "高密度品位控制钻探提供了充分依据，可将上部台阶划定为探明资源量。",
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
    "exEn": "After factoring in dilution, haulage costs, and metal recovery, the study team published the mine's updated Ore Reserve.",
    "exZh": "综合计入贫化、运输成本和选矿回收率后，研究团队发布了矿山更新后的矿石储量。",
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
    "exEn": "Applying mining and processing assumptions to the central Indicated blocks converted them into a Probable Ore Reserve for the five-year plan.",
    "exZh": "对中部控制矿块套用采选参数后，将其转化为五年规划中的可信储量。",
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
    "exEn": "Only the well-drilled upper zone with confirmed economic studies qualified as a Proved Ore Reserve in the annual statement.",
    "exZh": "年度报告中，只有钻探充分且经济论证完备的上部矿带才被列为证实储量。",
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
    "exEn": "Rising power prices and tighter water permits changed the modifying factors, trimming part of the resource from the final reserve.",
    "exZh": "电价上涨和用水许可趋严改变了转换因素，使部分资源量未能纳入最终储量。",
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
    "exEn": "The senior geologist inspected the core shed and reviewed the assay database before signing off the report as Competent Person.",
    "exZh": "高级地质师实地检查岩心库并复核化验数据库后，才以合资格人身份签署报告。",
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
    "exEn": "Operators slowed the conveyor feed into the processing plant while maintenance crews cleared a blocked chute ahead of the primary crusher.",
    "exZh": "维修班组清理粗碎机前的堵塞溜槽期间，操作工放慢了送入选矿厂的皮带给矿速度。",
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
    "exEn": "After harder basalt entered the circuit, operators adjusted the jaw gap during crushing to stop oversized rock reaching the stockpile.",
    "exZh": "较硬玄武岩进入流程后，操作工在破碎阶段调小颚口间隙，防止大块矿石进入矿堆。",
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
    "exEn": "The metallurgist checked the mill discharge sample because coarser grinding was leaving fine gold trapped inside sulphide particles.",
    "exZh": "选矿工程师核查了磨机排矿样，因为磨矿偏粗导致细粒金仍包裹在硫化物颗粒内。",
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
    "exEn": "Maintenance crews shut down the SAG mill on Tuesday morning to inspect worn shell liners and top up the steel ball charge.",
    "exZh": "周二上午检修班组停运半自磨机，检查磨损的筒体衬板并补充钢球装球量。",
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
    "exEn": "Control room operators trimmed water addition to the ball mill to keep slurry density steady after the ore hardness changed.",
    "exZh": "矿石硬度变化后，中控操作工调减了球磨机加水量，以保持排矿矿浆浓度稳定。",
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
    "exEn": "When a coarse sand roping issue appeared, the plant operator opened a spare hydrocyclone to restore clean size classification.",
    "exZh": "出现粗砂绳状排料后，选厂操作工启用一台备用水力旋流器以恢复正常分级。",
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
    "exEn": "The mill operator noticed rising pump pressure and flushed the transfer line before thickened slurry could sand out inside the pipe.",
    "exZh": "选厂操作工发现泵压升高，随即冲洗输送管路，防止变稠的矿浆在管内沉积堵塞。",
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
    "exEn": "Because the new stope carried abundant coarse free gold, the metallurgist checked the gravity separation circuit to capture it before leaching.",
    "exZh": "新采场含大量粗粒自然金，选矿工程师核查了重选流程，确保在浸出前先回收这部分金。",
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
    "exEn": "Seeing dark, sluggish bubbles in the rougher cells, the operator adjusted air flow and collector dosing during froth flotation.",
    "exZh": "看到粗选槽内泡沫发暗滞重后，操作工在浮选作业中调整了充气量和捕收剂用量。",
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
    "exEn": "After filter pressing reduced moisture, loaders weighed and loaded the copper concentrate into covered containers for port haulage.",
    "exZh": "压滤降低水分后，装载机将铜精矿过磅装入加盖集装箱，准备运往港口。",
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
    "exEn": "Operators checked tank pH and dissolved oxygen levels every shift to keep gold dissolution safe and steady during cyanide leaching.",
    "exZh": "操作工每班核查浸出槽 pH 值和溶氧水平，确保氰化浸出过程安全平稳。",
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
    "exEn": "Because the carbonaceous ore tended to rob dissolved gold, the plant ran a carbon-in-leach circuit to adsorb gold immediately.",
    "exZh": "由于含碳矿石易劫持已溶金，选矿厂采用炭浸法流程，在浸出的同时立即吸附金。",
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
    "exEn": "In the carbon-in-pulp plant, operators pumped loaded carbon counter-current up the adsorption tanks towards the elution column.",
    "exZh": "在炭浆法车间，操作工将载金炭逆流泵送至上游吸附槽，准备送往解吸柱。",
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
    "exEn": "Technicians walked the stacked ore pad each morning to clear blocked drip lines during heap leaching.",
    "exZh": "技术员每天清晨巡查矿堆场地，及时疏通堆浸过程中堵塞的滴淋管线。",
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
    "exEn": "The plant crew screened out fine broken granules and added fresh activated carbon to keep gold adsorption efficiency up.",
    "exZh": "选厂班组筛除破碎细炭并补充新鲜活性炭，以维持浸出槽的金吸附效率。",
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
    "exEn": "Once carbon loading reached target, operators transferred the batch to the stripping column to begin hot caustic elution.",
    "exZh": "载金炭品位达标后，操作工将其送入解吸柱，启动高温碱液解吸作业。",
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
    "exEn": "Inside the secure gold room, technicians inspected the stainless-steel cathodes as gold plated out during electrowinning.",
    "exZh": "在受控金库内，技术员检查不锈钢阴极板，查看电积过程中金的沉积情况。",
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
    "exEn": "After smelting the dried gold sludge, technicians poured glowing metal into bar moulds to cast numbered doré bars.",
    "exZh": "熔炼烘干后的金泥后，技术员将熔融金属倒入锭模，浇铸出带编号的合质金。",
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
    "exEn": "Diagnostic leach tests flagged the deeper sulphide zone as refractory gold ore, so metallurgists tested pre-oxidation options before mining.",
    "exZh": "诊断浸出试验表明深部硫化物带属于难处理金矿石，选矿工程师遂在开采前试验预氧化工艺。",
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
    "exEn": "When rake torque started climbing on the tailings thickener, the operator increased underflow pumping to prevent the bed bogging down.",
    "exZh": "尾矿浓密机耙架扭矩开始上升时，操作工加大底流泵排量以防压耙。",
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
    "exEn": "Weekly plant accounting showed lower metallurgical recovery after oxidised clay ore entered the feed and slowed filtration.",
    "exZh": "周度选厂盘点显示，氧化黏土矿入磨影响过滤后，选矿回收率有所下降。",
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
    "exEn": "Blending higher-grade stope ore with stockpiled material helped the plant maintain a steady head grade all week.",
    "exZh": "将高品位采场矿石与矿堆存矿配矿后，选矿厂整周都保持了稳定的入选品位。",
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
    "exEn": "Operators rotated the discharge spigots along the dam wall so incoming tailings settled evenly across the storage area.",
    "exZh": "操作工沿坝顶轮换放矿支管，使排入的尾矿在库区内均匀沉积。",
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
    "exEn": "During the daily inspection, the technician checked seepage drains, piezometer logs, and pipelines around the tailings storage facility.",
    "exZh": "日常巡检时，技术员核查了尾矿库周边的渗流排水沟、渗压计记录和输送管路。",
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
    "exEn": "Following heavy storm runoff, geotechnical engineers walked the downstream toe of the tailings dam to check for wet spots or cracking.",
    "exZh": "暴雨径流过后，岩土工程师沿尾矿坝下游坡脚巡查，检查是否出现渗水或裂缝。",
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
    "exEn": "Before the wet season arrived, engineers surveyed the pond level to confirm the dam kept plenty of freeboard for storm rainfall.",
    "exZh": "雨季来临前，工程师实测了库内水位，确认坝体保留了足够应对暴雨的安全超高。",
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
    "exEn": "Geotechnical specialists drilled cone penetration tests through the saturated tailings to assess whether shaking could trigger liquefaction.",
    "exZh": "岩土专家在饱和尾矿层开展静力触探试验，评估震动是否可能诱发液化。",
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
    "exEn": "Environmental technicians sampled water at the waste dump toe to check pH and confirm no acid mine drainage was forming.",
    "exZh": "环保技术员在排土场坡脚取水样测 pH 值，确认未产生酸性矿山排水。",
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
    "exEn": "Dispatch routed trucks carrying sulphide-rich waste into an encapsulated cell designed for potentially acid forming material.",
    "exZh": "调度将装载高硫废石的卡车派往专用包裹单元，集中处置潜在产酸岩石。",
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
    "exEn": "Dozers pushed freshly tipped overburden along the top lift of the waste rock dump and shaped safety bunds at the edge.",
    "exZh": "推土机在排土场顶层平台推平新卸下的剥离废石，并在边缘修筑安全挡墙。",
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
    "exEn": "After reshaping the finished dump slopes, environmental crews spread topsoil and seeded native grasses for mine rehabilitation.",
    "exZh": "完成终了排土场削坡整形后，环保班组回铺表土并播撒原生草种开展矿山复垦。",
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
    "exEn": "Engineers updated the decommissioning budget and landform design early so funding and plans stayed ready for mine closure.",
    "exZh": "工程师提前更新了拆除预算与地貌整形设计，确保矿山闭坑资金和方案准备就绪。",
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
    "exEn": "The occupational hygienist clipped personal dust pumps onto drillers to monitor exposure to respirable crystalline silica around quartz-rich benches.",
    "exZh": "职业卫生专员为凿岩工佩戴个体采样泵，监测富石英台阶处的呼吸性结晶二氧化硅暴露。",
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
    "exEn": "Operators kept cab doors sealed, water sprays running, and respirators fitted to prevent long-term dust exposure that causes silicosis.",
    "exZh": "司机紧闭驾驶室门窗、开启喷雾并戴好防尘口罩，防止长期吸尘引发矽肺。",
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
    "exEn": "Fitters replaced a clogged exhaust filter on the underground loader after air monitoring showed rising diesel particulate matter on that level.",
    "exZh": "空气监测显示该中段柴油颗粒物升高后，机修工及时更换了铲运机堵塞的尾气滤芯。",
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
    "exEn": "On the deep, humid heading, supervisors rotated crews more often and stocked chilled electrolyte drinks to manage heat stress.",
    "exZh": "在高温高湿的深部掘进工作面，班长加密轮换班次并备足冰镇电解质水以防控热应激。",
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
    "exEn": "Before entering the crushing bay, every visitor checked their personal protective equipment, including hard hat, safety glasses, and earmuffs.",
    "exZh": "进入破碎车间前，每位访客都检查了安全帽、护目镜和耳罩等个体防护装备。",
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
    "exEn": "Before lifting the heavy crusher liner, the rigging crew walked through a Job Hazard Analysis to agree on drop-zone controls.",
    "exZh": "吊装重型破碎机衬板前，索具班组逐项完成作业危害分析，明确防坠落管控措施。",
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
    "exEn": "Each fitter attached their personal lock and tested the start button to verify zero-energy isolation before opening the conveyor guard.",
    "exZh": "打开皮带防护罩前，每名机修工都挂上个人锁并按启动钮验证能量隔离。",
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
    "exEn": "During pre-start checks, every underground worker inspected the moisture seal and case integrity on their self-contained self-rescuer before going down.",
    "exZh": "班前检查时，每名入井人员都先核查自救器的防潮封条和外壳完好情况再下井。",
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
    "defZh": "矿床中与有用矿石矿物伴生、没有经济价值的矿物或岩石。选矿的目的就是把有用矿物与脉石分离开。",
    "exEn": "Flotation operators adjusted frother addition so barren quartz gangue sank to tailings instead of diluting the copper concentrate.",
    "exZh": "浮选操作工调整了起泡剂用量，使无矿石英脉石沉入尾矿而不混入铜精矿。"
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
    "defZh": "使破碎后的矿石通过多孔筛板或金属筛网，按粒度大小分成不同粒级的作业。筛分常设在各段破碎之间，避免已达标的细粒矿石重复破碎。",
    "exEn": "Fine crushed ore dropped straight through the vibrating deck during screening, bypassing the secondary crusher to avoid over-grinding.",
    "exZh": "筛分过程中，细粒矿石直接透过振动筛网，绕过中碎机以避免过磨。"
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
    "defZh": "矿石在进入选别回收前被磨细的程度，常用 P80（即 80% 物料能够通过的筛孔尺寸）表示。目标磨矿细度因矿石性质和矿山条件而异，需在矿物单体解离与磨矿能耗、处理量之间权衡。",
    "exEn": "Technicians sieved cyclone overflow slurry every two hours to check whether grind size matched what the leach circuit needed.",
    "exZh": "技术员每两小时筛分一次旋流器溢流矿浆，核查磨矿细度是否满足浸出流程要求。"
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
    "defZh": "加入矿浆或工艺水中、使细小悬浮颗粒聚集成较大絮团的药剂，可加快颗粒在浓密机或水处理池中的沉降。药剂种类与用量取决于现场矿石和水质条件。",
    "exEn": "When cloudy overflow appeared at the thickener rim, the operator adjusted flocculant dosing to help fine solids settle faster.",
    "exZh": "浓密机溢流堰出现浑浊时，操作工微调絮凝剂投加量，加快细颗粒沉降。"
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
    "defZh": "在浮选、浸出、pH 调节或浓缩等选矿工序中加入的化学物质，用于帮助分离或回收有用矿物。药剂的储存、使用和投加须遵守现场安全规程与化学品管理规定。",
    "exEn": "Before mixing a fresh batch of lime, the operator wore chemical splash gear and checked the reagent safety data sheet.",
    "exZh": "配制新一批石灰前，操作工穿戴防化护具并核对了该选矿药剂的安全技术说明书。"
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
    "defZh": "从尾矿坝坝顶向库内澄清水区平缓延伸的尾矿沉积面。保持足够的干滩有助于使库内积水远离坝体，具体干滩长度要求由各尾矿库的工程设计确定。",
    "exEn": "The TSF operator opened the southern spigots to build up a wider tailings beach and push stored water away from the embankment.",
    "exZh": "尾矿库操作工开启南侧放矿管，加宽尾矿干滩，使库内积水远离坝体。"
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
    "defZh": "尾矿库内固体尾矿沉降后在表层汇集形成的较澄清水域，通常经回水设施抽回选矿厂循环利用。其位置与水面规模按各矿山尾矿库运行规程进行管控。",
    "exEn": "A floating barge pump pulled clear water from the central decant pond back to the processing plant for reuse.",
    "exZh": "浮船泵站从库区中部的澄清水池抽取清水，送回选矿厂循环利用。"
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
    "defZh": "经压滤等机械脱水工艺处理成含水率较低、非饱和滤饼状的尾矿，可运至堆场分层摊铺压实，而无需以液态尾矿浆形式筑坝贮存。是否适用取决于矿石性质、气候、处理规模和现场条件。",
    "exEn": "Haul trucks carted filtered cake from the filter plant and compacted dry-stack tailings in thin lifts across the storage pad.",
    "exZh": "卡车从压滤车间拉运滤饼，在堆场内分层摊铺压实形成干排尾矿。"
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
    "defZh": "经地球化学试验判定在暴露于空气和水后不易产酸的岩石或矿山废料，常用于构筑覆盖层、包裹潜在产酸废石（PAF）或一般排土场整形。具体分类依据取决于现场地球化学测试方案与评价要求。",
    "exEn": "Geochemists cleared the weathered sandstone bench as non-acid forming material, so crews used it to cap the completed waste dump.",
    "exZh": "地球化学师确认风化砂岩台阶属于非产酸岩石，班组随即用其覆盖终了排土场。"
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
    "defZh": "富含腐殖质、微生物和原生植物种子的天然表层土壤。采矿前通常先剥离并单独堆存，待复垦时再回铺以促进植被生长；具体剥离厚度因当地土壤剖面条件而异。",
    "exEn": "Scrapers stripped the dark upper topsoil ahead of the new pit cutback and stored it in marked windrows for later planting.",
    "exZh": "铲运机在新扩帮区开挖前先剥离深色表土，并分类堆存以备日后复垦种植。"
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
    "defZh": "在矿山其他区域继续开采的同时，对已完成作业的区域（如终了排土场边坡）及时开展整形、覆土和植被恢复，而不是等到闭坑后再集中治理。这种做法有助于减少水土流失、扬尘和后期闭坑负担。",
    "exEn": "While trucks still worked the northern pit, environmental crews seeded the finished southern dump slopes under progressive rehabilitation.",
    "exZh": "北采坑仍在生产的同时，环保班组已按渐进式复垦计划对终了南排土场边坡播草。"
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
    "defZh": "露天采矿和疏干排水停止后，地下水涌入与大气降水逐渐汇集在采坑内形成的水体。其最终水位、边坡稳定性及水质具有显著的场地差异性，需在矿山闭坑规划中专门评估。",
    "exEn": "Hydrogeologists modelled how fast groundwater would rebound after pumping stops to predict the final level and chemistry of the pit lake.",
    "exZh": "水文地质师模拟停抽后的地下水位恢复速度，以预测未来矿坑湖的水位与水质。"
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
    "defZh": "对一定时期内进入矿区、在矿区储存和循环利用、因蒸发或渗漏损失以及外排的全部水量进行系统核算的方法。矿山借助水平衡模型统筹供水保障、雨水调蓄与环保合规管理。",
    "exEn": "After unusually dry months cut bore yields, the environmental engineer updated the site water balance to review recycled mill supply.",
    "exZh": "持续干旱导致抽水井出水量下降后，环保工程师更新了矿区水平衡以核算回水供应。"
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
    "defZh": "通过减缓地表径流或矿山排水流速，使水中悬浮泥沙沉降到底部的工程水池，以便澄清后的水回用或合规排放。池体容积与排放水质标准取决于矿区水文条件和环保审批要求。",
    "exEn": "After heavy rain washed mud off the haul roads, excavators cleaned trapped silt from the sediment pond before the next storm.",
    "exZh": "暴雨冲下运输道路泥沙后，挖掘机在下一场雨前清理了沉淀池内淤积的泥砂。"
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
    "defZh": "在运输道路、矿堆、破碎站及井下工作面采取的防止粉尘扬起的作业与环保措施，如洒水车洒水、喷雾、道路抑尘剂和密闭罩等。具体做法因气候、物料性质和现场条件而异。",
    "exEn": "Two water carts ran continuous loops along the main haul road during dry winds to maintain effective dust suppression.",
    "exZh": "干燥大风天气里，两台洒水车在主运输道路循环洒水，确保持续有效抑尘。"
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
    "defZh": "在矿山项目立项或重大扩建获批前，系统评估其可能产生的环境与社会影响，并提出规避和减缓措施的法定程序。具体流程与法规要求因所在国家和地区而异。",
    "exEn": "Before seeking approval to expand the western pit, consultants gathered fauna, noise, and groundwater studies for the Environmental Impact Assessment.",
    "exZh": "申请西采坑扩建审批前，咨询团队汇集了动植物、噪声和地下水研究用于环境影响评价。"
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
    "defZh": "将危害控制措施按有效性从高到低排序的通用安全框架，依次为消除、替代、工程控制、管理控制和个体防护装备（PPE）。它强调优先从源头消除或通过工程手段控制风险，而不是先依赖个人防护用品。",
    "exEn": "Applying the hierarchy of controls, engineers installed remote bogging cameras to remove operators from the brow rather than relying only on signs.",
    "exZh": "工程师按风险控制层级思路装设遥控出矿摄像头，让人员撤离眉线而非仅靠警示牌。"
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
    "defZh": "作业人员在开工前自行开展的简短五步安全自查，通常包括停下观察周边环境、识别危害、评估风险、落实控制措施并在确认安全后再作业。具体表单与步骤措辞因矿山而异。",
    "exEn": "Before uncoupling the pressurised air hose, the tradesperson paused to complete a Take 5 and bled the line safely.",
    "exZh": "拆卸带压风管前，维修工停下来完成作业前五步安全检查，并先安全泄压。"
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
    "defZh": "在开展动火、受限空间进入或动土等较高风险或非常规作业前须办理的书面授权许可，用于逐项核实危害、能量隔离和签批手续。适用范围与审批流程由各矿山现场规程规定。",
    "exEn": "The welder waited for the area supervisor to verify gas checks and sign the Permit to Work before starting hot work.",
    "exZh": "焊工等区域主管核实气体检测结果并签发作业许可证后，才开始动火作业。"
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
    "defZh": "封闭或半封闭、并非为人员长期居留设计的空间（如储罐、溜槽、矿仓或水池），常因出入口受限、缺氧、有毒有害气体或物料掩埋而存在严重风险。进入前须按现场规程办理许可、检测气体并落实应急救援措施。",
    "exEn": "Before anyone climbed inside the empty thickener tank, the standby person tested atmosphere readings under the confined space entry procedure.",
    "exZh": "人员进入放空的浓密机槽前，监护人按受限空间作业规程先检测了内部气体。"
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
    "defZh": "人员在存在坠落高差且可能造成伤害的位置进行的作业，常见于高位平台、破碎机、选厂固定设施或大型设备检修。判定高度阈值、培训资质及防坠落要求因所在法规和矿山标准而异。",
    "exEn": "Riggers clipped their harnesses onto certified anchor points and tethered hand tools while working at heights above the crusher deck.",
    "exZh": "在破碎机平台上方开展高处作业时，索具工将安全带挂在认证锚点并系好防坠工具绳。"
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
    "defZh": "因爆破、未支护岩面、吊装作业或边坡移动等风险而划定并围蔽的区域，禁止人员和设备进入。警戒范围以及解除警戒、重新进入的审批条件均按现场安全规程执行。",
    "exEn": "When radar detected accelerating movement on the east batter, the supervisor barricaded the pit floor as an exclusion zone.",
    "exZh": "雷达监测到东帮坡面位移加速后，班长立即在坑底拉设围挡划定警戒区。"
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
    "defZh": "设在地下矿山入口处的实体或电子牌板，每名人员入井前挂上个人识别牌、出井后取下。它用于实时掌握井下在岗人员名单，在应急撤离和救援时尤为关键。",
    "exEn": "After returning to surface at shift change, every crew member removed their brass ID disc from the underground tag board.",
    "exZh": "交接班升井回到地表后，每名班组成员都从入井挂牌板上取下了个人铜牌。"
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
    "defZh": "因长期或反复暴露在凿岩机、风机、破碎机及矿用设备等高噪声环境中造成的不可逆听力损伤。职业噪声接触限值及听力保护计划由当地法规与矿山标准规定。",
    "exEn": "Miners wore properly fitted earplugs around the operating jumbo and primary fans to protect themselves against noise-induced hearing loss.",
    "exZh": "矿工在运转的凿岩台车和主通风机旁规范佩戴耳塞，以预防噪声性听力损失。"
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
    "defZh": "将地表或上部中段的新鲜空气引入井下各作业中段的竖直或急倾斜井巷通道，与回风巷道共同构成矿井的主通风回路。",
    "exEn": "Cool intake air poured down the newly holed fresh air raise, dropping temperatures across the deeper production sublevels.",
    "exZh": "新贯通的进风天井源源不断引入凉爽新风，使深部生产分段的温度明显下降。"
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
    "defZh": "安装在地表或井下主风路上的大型通风设备，通过产生风压差驱动新鲜风流流经整个矿井通风网络。风机风量与布置方案依据各矿井的巷道阻力与设备负荷设计。",
    "exEn": "Ventilation technicians switched duty to the standby unit on surface while fitters greased bearings on the main primary fan.",
    "exZh": "机修工为地表主通风机加注轴承润滑脂期间，通风技术员将风流切换至备用机组。"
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
    "defZh": "安设在井下风路中的密闭门，既允许人员和车辆通行，又防止进风流与回风流相通。如果风门敞开未关，可能导致风流短路，使作业面风量不足。",
    "exEn": "The haul truck driver waited for the first ventilation door to close behind them before opening the second airlock door.",
    "exZh": "矿用卡车司机等身后第一道风门完全关闭后，再开启第二道风门，避免风流短路。"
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
    "defZh": "同时反映空气温度与湿度的温度指标，可衡量人体依靠出汗散热的难易程度。地下矿山常通过监测湿球温度来防控热应激，具体作业限值与降温管控措施按法规和现场规程执行。",
    "exEn": "The ventilation officer measured wet-bulb temperature at the deep heading face to decide whether extra cooling or shorter shifts were needed.",
    "exZh": "通风专员在深部掘进工作面实测湿球温度，以判断是否需要加强降温或缩短班次。"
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
    "defZh": "在露天坑底或井下中段低洼处开挖的汇水空间（地下矿山亦常称水仓），用于汇集地下水、雨水及生产排水，再由水泵抽排至地表或上一级排水站。其容积与泵排配置取决于矿山涌水与暴雨条件。",
    "exEn": "After night-shift drilling increased water make, the nipper started the submersible pump to draw down the level sump.",
    "exZh": "夜班凿岩导致涌水增加后，辅助工启动潜水泵抽排该中段集水坑的积水。"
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
    "defZh": "布置在露天坑周边、坑内或地下矿山附近的钻井，井内安装抽水泵，用于在开采前预先降低地下水位。井深、井距和抽水量均取决于具体矿区的水文地质条件。",
    "exEn": "Electricians restored power to the northern dewatering bore so perimeter pumping could keep pulling groundwater down ahead of mining.",
    "exZh": "电工恢复了北侧疏干井供电，使周边抽水系统继续在开采前预先降低地下水位。"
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
    "defZh": "因抽水疏干而在抽水井或采矿空间周边引起的地下水位或水头下降幅度。水位降深的速率和影响范围取决于具体矿区的岩体渗透性与含水层储水条件。",
    "exEn": "Piezometers around the western wall confirmed steady drawdown after three new perimeter bores ran continuously for a month.",
    "exZh": "三口新周边井连续抽水一月后，西帮渗压计显示当地已形成稳定水位降深。"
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
    "defZh": "进入露天采场或地下矿井的地下水与地表水流。估算和监测矿山涌水是配置水泵、水仓和蓄水设施的基础，其大小随地质构造、开采深度和季节性降雨而显著变化。",
    "exEn": "Following the cyclone rain, engineers tracked rising mine inflow into the lower pit sumps to size extra portable pumps.",
    "exZh": "热带气旋降雨后，工程师监测涌入坑底集水坑的矿山涌水增幅，以便加配移动水泵。"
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
    "defZh": "同时测量角度与距离以获取精确三维坐标的电子测量仪器。矿山测量员在露天矿和地下矿中用它进行放样、实测开挖轮廓以及监测边坡棱镜位移。",
    "exEn": "The surveyor set up a total station on a known wall station to mark centre-line lasers for the next development cut.",
    "exZh": "测量员在已知导线点架设全站仪，为下一循环掘进标定巷道中线激光点。"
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
    "defZh": "安装在伸缩杆上的激光扫描设备，可在人员不进入采空区的前提下伸入已出矿的地下采场，获取实际空区的三维模型。将扫描结果与设计模型对比，可用于衡量超挖、贫化和回采率。",
    "exEn": "Staying safely behind the brow, the surveyor extended the Cavity Monitoring System into the empty stope to scan the final void.",
    "exZh": "测量员安全站在眉线后方，将采空区激光扫描系统伸入空采场扫描最终空区形态。"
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
    "defZh": "测点、露天台阶或井下中段相对于某一选定基准面的垂直高度。有些矿山以海平面为基准，也有些矿山会采用加偏移量的现场独立基准，以避免井下出现负标高。",
    "exEn": "Before firing the floor bench, the blast engineer checked the design reduced level so trucks would have a smooth ramp tie-in.",
    "exZh": "底板台阶爆破前，爆破工程师核对了设计标高，确保与运输坡道平顺衔接。"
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
    "defZh": "矿山现场专用的三维坐标体系，通常由北坐标、东坐标和标高组成，有时会旋转以贴合矿体走向，广泛用于钻探、测量和采矿图纸。与国家或区域地图坐标系对接时，必须进行严格的坐标转换。",
    "exEn": "Before importing regional satellite imagery into the planning software, the surveyor transformed all coordinates into the local mine grid.",
    "exZh": "将区域卫星影像导入规划软件前，测量员把所有坐标统一转换到了本地矿山坐标系。"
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
    "defZh": "按计划开采完矿山现有经济可采储量预计所需的剩余运营年限，也常指涵盖生产、基础设施与闭坑在内的全生命周期规划（LOM 计划）。随着储量、成本和金属价格变化，该规划会定期滚动更新。",
    "exEn": "Adding the newly proven southern orebody extended the projected life of mine by four years in the annual planning review.",
    "exZh": "年度规划评审中，新增探明的南侧矿体使预计矿山服务年限延长了四年。"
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
    "defZh": "综合成本、金属价格、选矿回收率和岩土边坡角等参数，对块体模型开展计算机经济分析并生成一系列嵌套境界壳，以确定经济合理的露天最终境界的方法。详细台阶与运输坡道设计需结合现场条件在其后完成。",
    "exEn": "With updated haulage costs and flatter east-wall slope angles, the planning engineer re-ran pit optimisation to test the final shell.",
    "exZh": "更新运输成本并放缓东帮边坡角后，规划工程师重新运行露天境界优化以复核终了境界。"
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
    "defZh": "将露天矿边帮按阶段分期向外扩展开采的作业阶段（而非一次性剥离至最终境界）。合理划分分期扩帮有助于提前采出矿石并推迟废石剥离，具体分期几何形态因矿而异。",
    "exEn": "Excavators began stripping topsoil along the eastern rim to open the next pushback while ore mining continued at the pit bottom.",
    "exZh": "坑底持续出矿的同时，挖掘机已在东侧坑顶剥离表土，启动下一阶段分期扩帮。"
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
    "defZh": "沿露天采场边帮或在台阶之间修建的倾斜行车通道，供矿用卡车和移动设备在各工作台阶与坑口之间安全往返。坡道宽度、坡度及路缘安全挡墙均取决于卡车车型与矿山设计标准。",
    "exEn": "A grader smoothed corrugations along the eastern haul ramp so loaded trucks could climb steadily without spinning tyres.",
    "exZh": "平地机修整了东侧运输坡道上的搓板路，让重载卡车平稳爬坡不打滑。"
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
    "defZh": "采用双壁钻杆和压缩空气将破碎岩屑沿内管吹返地表的冲击钻探方法，取样速度快且相对不易受孔壁污染。它广泛用于矿产勘查和露天品位控制，具体适用性与钻孔深度取决于现场地层和地下水条件。",
    "exEn": "On the open pit bench, crews completed a grid of reverse circulation drilling to collect dry rock chips for grade control.",
    "exZh": "班组在露天台阶按网格开展反循环钻探，采集干燥岩屑用于品位控制。"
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
    "defZh": "对钻探取出的岩心开展系统观察与记录的工作，内容通常包括岩性、矿化、蚀变、风化及裂隙发育等地质与岩土特征。具体编录指标与分段要求按各项目规程执行。",
    "exEn": "In the core shed, the graduate geologist photographed wet trays and recorded veins, fractures, and lithology during core logging.",
    "exZh": "在岩心库里，见习地质师拍摄湿润岩心照片，并在岩心编录中记录矿脉、裂隙与岩性。"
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
    "defZh": "岩石单元的物理与矿物学特征（包括矿物成分、粒度、颜色与结构构造），用于将岩石划分为可填图的不同单元。岩性既是控制矿化分布的基础因素，也直接影响岩体强度。",
    "exEn": "Because support needs shifted sharply between soft shale and hard dolerite, the geotech checked the logged lithology along the drive.",
    "exZh": "软页岩与坚硬辉绿岩的支护需求差异明显，岩土工程师核对了巷道沿线的编录岩性。"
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
    "defZh": "有用或目标矿物在自然地质作用中于岩石内富集的过程，也指由此形成的含矿岩石带。并非所有矿化都构成矿石，是否具备经济可采性取决于品位、连续性、选冶特性及具体矿山成本。",
    "exEn": "Core logging spotted disseminated chalcopyrite mineralisation forty metres beyond the planned stope boundary, prompting follow-up sampling.",
    "exZh": "岩心编录在设计采场边界外四十米处发现浸染状黄铜矿矿化，团队随即安排补样。"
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
    "defZh": "岩石在热液流体、温度或压力作用下发生的矿物成分与结构变化。地质师常将蚀变晕作为找矿标志，岩土工程师也会重点关注蚀变，因为它可能使岩体变硬，也可能显著降低岩体强度。",
    "exEn": "Intense chlorite alteration along the shear zone softened the hangingwall rock, so engineers added extra cable bolts before stoping.",
    "exZh": "剪切带沿线强烈的绿泥石蚀变使上盘围岩变软，工程师在回采前增打了锚索。"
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
    "defZh": "包裹或赋存矿体、矿脉或矿化带的周边岩石。赋矿围岩的地质与力学性质不仅影响成矿过程，也直接关系到开采期间采场与巷道壁面的稳定性。",
    "exEn": "Even though the quartz vein was brittle, the massive basalt host rock stayed competent enough to hold wider stope spans.",
    "exZh": "尽管石英脉较脆，但块状玄武岩赋矿围岩足够稳固，可支撑较大采场跨度。"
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
    "defZh": "未被土壤或松散覆盖层遮盖、自然出露于地表的基岩或矿化构造。对露头进行地质填图和取样，是地表地质勘查的基础工作之一。",
    "exEn": "Field geologists chipped iron-stained quartz from a ridge outcrop and sent samples to the lab before planning any trenching.",
    "exZh": "野外地质师从山脊露头敲取铁染石英样送检，确认后再规划槽探工作。"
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
    "defZh": "通过地面、航空或井中观测岩石的磁性、密度、电性或地震波速等物理性质差异，圈定隐伏构造并指导或优化钻探靶区的勘查方法。物探方法的选择与解译取决于当地地质条件与矿床类型。",
    "exEn": "After an airborne geophysical survey highlighted a strong magnetic anomaly under cover, geologists collared two diamond holes to test it.",
    "exZh": "航空地球物理勘查在覆盖层下圈出强磁异常后，地质师布设两个金刚石钻孔进行验证。"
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
      "品位化验",
      "样品化验"
    ],
    "zh": "分析化验",
    "category": "geology",
    "defEn": "The laboratory chemical or analytical test performed on a prepared rock, core, chip, or plant sample to determine the concentration of target metals or elements. The analytical method chosen — such as fire assay for gold — depends on the commodity, expected grade range, and sample characteristics.",
    "defZh": "对制样后的岩石、岩心、岩屑或选厂样品进行室内化学或仪器测试，以测定目标金属或元素含量的工作。所选分析方法（如金矿常用的火试金法）取决于矿种、预期品位范围和样品性质。",
    "exEn": "Dispatch held the stockpiled ore on the pad until the laboratory returned the fire assay confirming payable gold grade.",
    "exZh": "调度将矿石暂存在堆场，待实验室返回火试金分析化验确认品位达标后再入磨。"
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
    "defZh": "通过在取样和化验流程中执行规范操作并插入标准样、空白样与重复样等控制样品，以检验数据准确度、精密度及防污染效果的质量管理体系。控制样插入比例与合格判据由各项目规程确定。",
    "exEn": "Because two certified standards drifted outside limits during Quality Assurance and Quality Control checks, geologists asked the lab to re-run that batch.",
    "exZh": "质量保证与质量控制核查发现两件标准样结果偏差超限，地质师要求实验室复测该批样品。"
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
    "defZh": "一类地质统计学插值方法，结合周边钻孔样品的距离与空间连续性模型为各样品分配权重，从而估算未知块体的品位。具体方法变体与搜索参数需依据矿床地质特征和取样网度确定。",
    "exEn": "The resource geologist used kriging to estimate gold grades across the central orebody blocks from the new infill drill holes.",
    "exZh": "资源地质师根据新加密钻孔数据，用克里金法估算了中部矿体各块体的金品位。"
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
    "defZh": "描述成对样品品位平均差异随间距与方向变化规律的地质统计曲线及数学模型。它用于刻画矿化空间连续性与各向异性，是克里金估值的重要基础输入。",
    "exEn": "After plotting the directional variogram, the geologist noticed stronger grade continuity along strike than across the vein width.",
    "exZh": "绘制方向性变异函数后，地质师发现沿矿脉走向的品位连续性明显好于垂直脉宽方向。"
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
    "defZh": "变异函数在极短样品间距处表现出的不连续跃变，综合反映了微尺度真实品位变化（如粗粒自然金的不均匀分布）以及取样、制样和化验误差。块金效应较高会增大局部品位不确定性，对取样规范要求更高。",
    "exEn": "Because coarse gold gave the deposit a high nugget effect, geologists collected larger samples to reduce assay scatter.",
    "exZh": "由于粗粒金导致矿床块金效应较高，地质师加大了样品重量以减小化验波动。"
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
    "defZh": "在块体品位估值前对极少数特高品位异常样品设定的上限值，以防个别极富样品过度拉高周边块体的估算金属量。是否截断及截断值的选取因矿床和地质分区而异，需结合统计分析与地质判断确定。",
    "exEn": "Before running the block estimate, the resource geologist applied a top-cut so two extreme gold assays would not inflate nearby blocks.",
    "exZh": "块体估值前，资源地质师进行了高品位截断，避免两件极富金样拉高周边块体。"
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
    "defZh": "在既定采矿方法、设备尺寸和品位控制条件下，矿山能够实际区分并分别按矿石或废石采出的最小岩体单元。其尺寸因矿山条件而异，直接影响储量估算中考虑的贫化与矿石损失程度。",
    "exEn": "Switching to smaller excavators allowed planners to shrink the selective mining unit and separate narrow ore zones from waste.",
    "exZh": "改用小型挖掘机后，规划师缩小了选择性开采单元，更精准区分薄矿带与废石。"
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
    "defZh": "反映高于截止品位的矿石总吨位及其平均品位随截止品位变化关系的曲线图。提高截止品位会减少矿石吨位并提高平均品位，常用于评估矿床对经济条件变化的敏感性。",
    "exEn": "The planning engineer reviewed the grade-tonnage curve to see how much ore tonnage would drop if cut-off grade rose.",
    "exZh": "规划工程师查看品位—吨位曲线，评估提高截止品位后矿石吨位会减少多少。"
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
    "defZh": "用于矿山长期资产的重大前期或持续投入，如选矿厂建设、井筒或斜坡道开拓、尾矿坝加高及大型设备购置，常细分为初期、扩产与维持性资本支出。具体归类遵循企业财务政策与会计准则。",
    "exEn": "Management deferred the crusher upgrade to next year so quarterly capital expenditure stayed within the mine's budget.",
    "exZh": "管理层将破碎机改造推迟至明年，使本季度资本性支出保持在矿山预算内。"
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
    "defZh": "维持矿山与选矿厂日常运行所需的持续性费用，包括人工、材料药剂、电力、燃油、炸药、维修及矿区管理等。运营成本常按单位采矿吨、入选吨或单位金属产量统计，各矿山差异较大。",
    "exEn": "Higher diesel and tyre prices pushed up monthly operating expenditure across the open-pit haulage fleet.",
    "exZh": "柴油和轮胎涨价推高了露天运输车队的月度运营成本。"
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
    "defZh": "在矿业尤其是黄金行业广泛使用的综合成本指标，在直接生产现金成本之外，进一步计入维持当前产能所需的特许权使用费、维持性资本支出、持续勘探、复垦摊销及总部管理费用等。具体口径遵循行业披露指引与公司财务附注。",
    "exEn": "In the quarterly review, rising sustaining development and paste costs pushed the operation's all-in sustaining cost higher.",
    "exZh": "季度复盘显示，维持性开拓和充填费用上涨推高了矿山的全维持成本。"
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
    "defZh": "按选定折现率将矿山项目未来各期预计现金流入与流出折算到当前时点后的净值总和，用于体现资金时间价值与项目风险。折现率、金属价格假设和税费参数均因项目而异。",
    "exEn": "Extending the underground decline looked attractive only after the financial model showed a stronger net present value for the deeper zone.",
    "exZh": "财务模型显示深部矿带带来更高的净现值后，延深斜坡道的方案才具备吸引力。"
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
    "defZh": "使矿山项目预计净现值等于零时的折现率，反映项目投入资本所隐含的年化回报水平。决策时通常将内部收益率与净现值结合，并对照各企业自身的基准收益率与风险偏好进行评估。",
    "exEn": "The study team compared each pit expansion option by checking both net present value and internal rate of return.",
    "exZh": "研究团队同时对比净现值和内部收益率，以评估不同露天扩建方案的优劣。"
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
    "defZh": "矿山销售精矿或金属产品时，从计价金属总价值中扣除冶炼费、精炼费、运费、杂质扣款及销售费用后实际获得的净收入。多金属矿山常以每吨矿石的净冶炼回报作为统一价值口径来确定截止标准，具体取决于选冶回收率与商业合同条款。",
    "exEn": "Because the stope contained copper, zinc, and silver together, planners used net smelter return to separate ore from waste.",
    "exZh": "由于该采场伴生铜、锌和银，规划师按净冶炼回报来划分矿石与废石。"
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
    "defZh": "综合评估矿床在技术、环保与经济上是否具备可采可建价值的系统研究，通常按概念研究、预可行性研究（PFS）到最终或银行级可行性研究（DFS/BFS）逐步深化。各阶段所需的工程深度与报告要求因项目和监管地区而异。",
    "exEn": "Before seeking board funding for the new shaft, engineers updated capital estimates and geotechnical designs for the feasibility study.",
    "exZh": "向董事会申请新竖井资金前，工程师更新了可行性研究中的投资估算与岩土设计。"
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
    "defZh": "矿山运营方因开采和销售矿产资源而向政府或私人权益方支付的费用，常按销售收入、净冶炼回报或利润的一定比例计取，或按单位产量定额计取。具体计费方式与费率取决于所在司法管辖区、矿种及商业协议。",
    "exEn": "At quarter end, the finance team reconciled shipped gold ounces to calculate the state mining royalty payment.",
    "exZh": "季度末，财务团队核对发运黄金盎司数，核算应缴纳的政府矿产特许权使用费。"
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
    "defZh": "依靠液压系统驱动的重型履带式采装设备，可配置为反铲或正铲型式，在露天矿中用于挖掘爆破后的矿石或废石并装入矿用卡车。设备吨级与铲斗规格需结合现场台阶几何、物料密度与卡车车队匹配选择。",
    "exEn": "The operator positioned the hydraulic excavator on the cleaned bench to load blasted waste directly into waiting haul trucks.",
    "exZh": "司机将液压挖掘机开上清理好的台阶，将爆落废石直接装入等候的矿用卡车。"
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
    "defZh": "前部装配铲斗的胶轮式移动装载机械，机动性强，广泛用于原矿堆场、矿堆倒运、破碎站给矿及露天工作面装车。与履带式挖掘机相比，轮式装载机转场迅速，但更依赖平整底板和良好的爆破块度。",
    "exEn": "On the ROM pad, the wheel loader trammed quickly between stockpiles to feed blended ore into the primary crusher hopper.",
    "exZh": "在原矿堆场，轮式装载机迅速往返于各矿堆间，将配好的矿石喂入粗碎矿仓。"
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
    "defZh": "配备大型前置推土铲（并常配后置松土器）的重型机械，用于排土场推排、钻孔平台整平、装车工作面清理、较软岩层松土以及复垦地形整形。现场可根据牵引力与机动性需求选用履带式或轮式推土机。",
    "exEn": "Between truck cycles, the bulldozer pushed spilled waste over the dump edge and shaped the safety bund neatly.",
    "exZh": "趁着卡车周期间隙，推土机将散落废石推向排土场边缘并修整好安全挡墙。"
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
    "defZh": "配备可调中置刮刀的轮式工程机械，用于维护矿山运输道路和坡道的平整度、路拱及排水条件。定期平路有助于减少矿卡轮胎损耗、提升运输循环效率并保障行车安全。",
    "exEn": "After heavy rain rutted the main ramp, dispatch sent the motor grader to crown the road and clear drainage channels.",
    "exZh": "暴雨把主坡道压出车辙后，调度派平地机修整路拱并清理排水沟。"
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
    "defZh": "专门用于在地下分段巷道内向采场向上或向下钻凿扇形或排状生产深孔的井下凿岩设备。钻孔孔径、长度和凿岩方式取决于采场设计与现场围岩条件。",
    "exEn": "Surveyors marked the ring lines on the walls before the crew trammed the longhole drill rig into the sublevel drive.",
    "exZh": "测量员在两帮标出炮孔排线后，班组将深孔凿岩台车开进分段巷道准备凿岩。"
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
    "defZh": "可在受保护操作位置完成钻孔并安装锚杆、金属网或锚索的机械化井下支护设备。采用锚杆台车可减少人员暴露于新开挖未支护岩面下的风险，并提高支护施工质量的一致性。",
    "exEn": "Operating from inside the enclosed cabin, the miner used the bolting rig to install mesh and friction bolts across the backs.",
    "exZh": "矿工在封闭驾驶室内操控锚杆台车，在顶板挂好金属网并打设摩擦锚杆。"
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
    "defZh": "先在两个水平之间钻出小直径导孔，再将大直径旋转扩孔钻头自下而上拉扩，从而无需爆破即可形成光滑圆形竖直或倾斜天井的机械掘进设备。具体扩孔直径与适用岩体条件因矿而异。",
    "exEn": "After drilling the pilot hole to the lower level, crews attached the reamer head to the raise boring machine and pulled upward.",
    "exZh": "向下一中段打通导孔后，班组在反井钻机上装好扩孔钻头，自下而上拉扩天井。"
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
    "defZh": "配备对讲机、警示灯、防滚架和高可视警示旗等矿山安全设施的四驱皮卡或小型通勤工具车，用于露天或井下矿区运送人员与工具。轻型车与重型矿山设备之间的分流与交互规则须严格按各矿山现场交通制度执行。",
    "exEn": "Before driving down the decline, the supervisor made positive radio contact and checked the flashing beacon on the light vehicle.",
    "exZh": "驶入斜坡道前，班长先用对讲机呼通联络，并检查矿用轻型车的警示灯是否正常。"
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
    "defZh": "实时监测矿山移动设备位置、载重、循环时间及停机延误的计算机追踪与调度平台，用于统筹采场装运、排土与配矿作业。具体功能模块与调度策略依据各矿山的车队配置和现场布置设定。",
    "exEn": "When the north shovel broke down, dispatch used the fleet management system to reroute empty trucks to the southern bench.",
    "exZh": "北侧电铲故障后，调度通过车队管理系统将空载卡车改派至南侧台阶装车。"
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
    "defZh": "由无人驾驶矿用卡车、车载感知传感器、高精度定位网络及中央监控系统组成的露天运输体系，无需驾驶室内司机即可沿规划路线运送矿石与废石。自动驾驶作业区划分、有人车辆交互规程与安全管理要求均由各矿山专门制定。",
    "exEn": "Before entering the driverless zone, the grader operator logged onto the autonomous haulage system so nearby trucks stayed clear.",
    "exZh": "进入无人区前，平地机司机先接入无人驾驶运输系统，确保周边矿卡自动避让。"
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
    "defZh": "借助视频监控、传感器与通信链路，在井下安全操作站或地表控制室远程操控井下移动设备（最常见为在空场采场内遥控铲运出矿）的作业方式。它可避免操作工进入未支护空区，相关警戒区与联锁保护按现场规程执行。",
    "exEn": "Working safely from the surface control station, the operator bogged the open stope via tele-remote operation using live cameras.",
    "exZh": "操作工安全身处地表控制室，依托实时视频画面开展远程遥控作业，完成空场出矿。"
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
    "defZh": "利用雷达、卫星定位、无线通信或摄像头等技术探测周边车辆、人员或固定障碍物，并向操作员发出预警（部分配置可联动减速或干预）的车载安全系统。它用于辅助态势感知，不能替代安全驾驶与矿山交通管控措施。",
    "exEn": "The collision avoidance system alerted the truck driver as a light vehicle approached around the blind ramp corner.",
    "exZh": "一辆矿用轻型车接近坡道盲弯时，防碰撞系统立即向卡车司机发出警报。"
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
    "defZh": "采集现场仪表与设备（如流量计、液位计、泵站、磨机和风机）实时运行数据，并支持中控室人员远程监控与调节的工业控制系统。各类报警阈值与自动联锁逻辑均针对具体选厂或矿山设施专门配置。",
    "exEn": "Control-room operators spotted a sudden thickener torque spike on the SCADA screen and increased underflow pumping right away.",
    "exZh": "中控操作工在数据采集与监控系统界面发现浓密机扭矩骤升，立即调大底流泵排量。"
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
    "defZh": "通过发射高频激光脉冲并测量反射回波时间，生成地表地形、露天边坡、矿堆或井下巷道高精度三维点云的遥感测量技术。激光雷达可搭载于三脚架、车辆、手持设备或无人机，广泛用于矿山测量、方量核对和岩体结构面填图。",
    "exEn": "The surveyor walked the freshly excavated decline with a handheld LiDAR unit to capture the actual tunnel profile quickly.",
    "exZh": "测量员手持激光雷达沿新掘斜坡道走测，快速获取了巷道实际开挖轮廓。"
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
    "defZh": "结合井下设备实时定位、空气质量传感器、变频风机与自动风量调节设施，按各作业面实际需求动态分配风流的自动化通风方式，而非所有风机长期恒定满负荷运行。具体控制逻辑与最低风量标准须遵守当地法规和矿井通风设计。",
    "exEn": "Once trucks left the lower level, ventilation on demand automatically ramped down the booster fan to save power.",
    "exZh": "卡车驶离下部中段后，按需通风系统自动降频调低辅助通风机转速以节省电耗。"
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
    "defZh": "设在矿区现场或远程城市的集中监控与协调中心，汇聚采矿、选矿、维修和物流等各环节的实时数据，对单座或多座矿山的运行进行协同调度。具体职责范围与控制权限因企业和矿山运营模式而异。",
    "exEn": "Planners at the remote integrated operations centre coordinated crusher maintenance with pit haulage so the stockpile stayed balanced.",
    "exZh": "远程综合运营中心的调度人员统筹破碎检修与露天运输，确保矿堆存量均衡。"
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
    "defZh": "施作于开挖暴露岩面上的支护构件（如金属网、喷射混凝土、钢带或薄喷支护材料），用于兜住松散岩块并抑制锚杆之间的围岩剥落。它与锚杆、锚索等内部围岩加固构件协同组成完整的围岩支护体系。",
    "exEn": "Because small rock chips kept popping between bolts, crews sprayed shotcrete for extra surface support before traffic resumed.",
    "exZh": "锚杆之间不断有碎石崩落，班组先喷射混凝土加强表面支护，再恢复车辆通行。"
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
    "defZh": "安装后即对开挖边界施加初始支护反力或预紧力的支护形式，如预应力锚杆或液压支柱。主动支护可在围岩发生明显变形前夹紧岩块，提高节理岩体的自稳能力。",
    "exEn": "In the blocky intersection, the crew tensioned bolts right after installation to provide active support and clamp the wedges early.",
    "exZh": "在块状交叉口，班组安装锚杆后立即施加预紧力，通过主动支护及早夹紧楔体。"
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
    "defZh": "安装时几乎不对岩体施加初始荷载、而是在围岩向开挖空间变形挤压时才逐步发挥承载作用的支护形式。地下矿山常见的无预紧全长注浆锚杆、摩擦锚杆和型钢支架均属于被动支护。",
    "exEn": "The geotech explained that untensioned grouted dowels act as passive support, taking load only as the surrounding rock starts moving.",
    "exZh": "岩土工程师解释说，无预紧注浆锚杆属于被动支护，要等围岩开始变形才受力。"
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
    "defZh": "地下开挖空间在不施加支护的情况下能够保持不发生冒落或失稳的时间。自稳时间主要受岩体质量、开挖跨度、地应力状态及地下水条件控制。",
    "exEn": "Because fractured shale had very short stand-up time, crews took shorter cuts and sprayed shotcrete immediately after scaling.",
    "exZh": "破碎页岩的自稳时间很短，班组随即缩短循环进尺，撬毛后立刻喷射混凝土。"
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
    "defZh": "表征地下开挖壁面径向收敛变形与维持平衡所需内部支护反力之间关系的力学曲线。它常与支护特征曲线配合使用，用于说明支护刚度及施作时机与围岩变形的相互作用。",
    "exEn": "Plotting the ground reaction curve helped the engineer decide how much convergence to allow before installing stiff secondary support.",
    "exZh": "绘制围岩特征曲线后，工程师确定了在施作刚性二次支护前可允许的围岩收敛量。"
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
    "defZh": "高应力或动载作用下开挖周边岩体破裂、剪胀并向开挖空间内部鼓出所引起的体积膨胀现象。控制围岩碎胀是高地压及采矿诱发地震活跃矿区选择表面支护与让压加固体系的核心考量。",
    "exEn": "Heavy mesh bagging along the deep wall showed noticeable rock mass bulking, so geotechs scheduled dynamic support rehabilitation.",
    "exZh": "深部巷道帮部金属网明显鼓包，显示已出现围岩碎胀，岩土工程师随即安排抗动载支护修复。"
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
    "defZh": "通过锚杆紧贴岩面敷设在相邻锚杆之间的扁平或异形钢条，用于在破碎岩段传递支护荷载并将金属网压紧于围岩表面。钢带广泛应用于节理发育的顶板、两帮及大跨度交叉口。",
    "exEn": "Where the shear band crossed the backs, the bolter pinned a heavy steel strap between bolts to hold the mesh tight.",
    "exZh": "剪切带穿过顶板处，锚杆台车在锚杆间固定了一道钢带，将金属网紧紧压贴岩面。"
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
    "defZh": "喷涂于开挖岩面的薄层快凝高分子或水泥基涂层，用于封闭裂隙、减轻围岩风化崩解并粘结锚杆之间的松散表层岩块。其支护效果很大程度上取决于岩面清理、潮湿程度及材料配方。",
    "exEn": "To stop moisture-sensitive mudstone from slaking on the airway walls, crews coated the rock face with a thin spray-on liner.",
    "exZh": "为防止遇水易风化的泥岩在风道壁面剥落，班组在岩面喷涂了一层薄喷支护材料。"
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
    "defZh": "在掘进工作面前方沿拱部轮廓以较小角度预先打入或注浆安设钢棒、钢管或自钻式锚杆的超前支护工艺。超前插杆支护在开挖前形成保护棚盖，有助于防止极破碎或断层带围岩发生坍塌冒落。",
    "exEn": "Before advancing the heading into the loose fault zone, the jumbo installed angled steel bars overhead as spiling.",
    "exZh": "掘进工作面进入松散断层带前，凿岩台车先沿拱部斜向上打入钢棒作为超前插杆支护。"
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
    "defZh": "沿长度方向每隔一定间距将钢绞线机械撑开形成鼓包或球节的变形锚索，可与孔内水泥浆形成更强的机械咬合。与光面钢绞线锚索相比，球节锚索在节理岩体中具有更高的黏结刚度与荷载传递能力。",
    "exEn": "Because plain strands risked slipping in the jointed ground, the crew grouted bulbed cable bolts across the wide intersection.",
    "exZh": "节理岩体中光面钢绞线易滑脱，班组在大跨度交叉口注浆安装了球节锚索。"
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
    "defZh": "内置树脂胶泥与隔离固化剂的密封柱状药卷，安装锚杆前先送入钻孔内。旋转插入锚杆时打破包装膜并充分搅拌两组分，使树脂快速固化并将锚杆与围岩牢固黏结。",
    "exEn": "Before spinning the threaded bar in, the bolter operator pushed three fresh resin capsules to the back of the drill hole.",
    "exZh": "旋入螺纹锚杆前，台车司机先将三支新鲜树脂药卷推至钻孔底部。"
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
    "defZh": "在压力作用下将流动的水泥浆或化学浆液注入岩体裂隙或钻孔中的工程措施，可用于封堵地下水涌水、加固破碎围岩或包裹锚固锚杆与锚索。浆液配比、注浆压力及孔网布置取决于现场地质与水文地质条件。",
    "exEn": "When water gushed from the probe hole ahead of the decline, crews paused development for pressure grouting to seal the fractures.",
    "exZh": "斜坡道超前探孔出现大量涌水后，班组暂停掘进，通过压力注浆封堵裂隙。"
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
    "defZh": "喷射混凝土施工过程中未能附着在岩面而弹落的部分物料，其中以粗骨料为主。回弹过高不仅造成材料浪费，还会改变实喷混凝土的配合比，因此喷嘴距离、角度与拌合料质量都是关键控制环节。",
    "exEn": "The nozzleman stepped closer and squared up to the wall to cut down excessive shotcrete rebound falling onto the floor.",
    "exZh": "喷浆工靠近岩面并调整喷射角度，减少落在地上的过量喷射混凝土回弹。"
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
    "defZh": "对既有井下巷道中因锈蚀、爆破或挤压变形受损，或不再适应当前围岩条件的原有支护进行更换或补强的作业。支护修复通常配合严格的撬毛与准入规程，以保障作业人员安全。",
    "exEn": "Before reopening the corroded return drive, crews barricaded the section and completed scaling and ground support rehabilitation.",
    "exZh": "重新启用锈蚀严重的回风巷道前，班组先设障封闭，完成了撬毛和支护修复。"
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
    "defZh": "串联安装在矿井主通风网络某一分支中的井下风机，用于提高该风路风压并保障远距离或高阻力采区的风量供应。辅助通风机的安设位置与风压参数须严格设计，以防引发风流循环。",
    "exEn": "Airflow dropped at the far eastern headings, so ventilation crews installed a booster fan in that branch to lift pressure.",
    "exZh": "东侧远端掘进工作面风量不足，通风班组在该分支加装了辅助通风机以提升风压。"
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
    "defZh": "安设在通风墙体上、开度可调的窗口或百叶装置，用于向阻力较小的风路人为增加局部风阻。通过限制该分支的过量风流，调节风窗可将更多风量分配至阻力较大的作业区域。",
    "exEn": "The vent technician narrowed the louvres on the upper ventilation regulator to push extra fresh air down to the deeper levels.",
    "exZh": "通风技术员关小上部中段调节风窗的百叶，把更多新鲜风流导向深部中段。"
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
    "defZh": "砌筑或架设在废弃巷道或联络穿脉中的永久或临时密闭构筑物，用于隔断风路。通风密闭墙可有效减少漏风，防止进风流与回风流之间发生短路。",
    "exEn": "After finishing the old exploration crosscut, crews built a concrete block ventilation stopping so intake air could not leak away.",
    "exZh": "旧探矿穿脉停用后，班组砌筑了混凝土砌块通风密闭墙，防止进风流漏失。"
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
    "defZh": "悬挂在井下巷道中、采用厚重阻燃织物制成的柔性风障，用于临时导流、分隔或引导风流进入作业区。导风帘常用于不宜砌筑刚性风墙或需兼顾车辆通行的短期通风控制场所。",
    "exEn": "Miners hung a heavy fire-resistant brattice across the unused stub to deflect fresh air cleanly past the active loading bay.",
    "exZh": "矿工在废弃短巷口挂上厚重阻燃导风帘，将新风顺畅导向正在作业的装矿硐室。"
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
    "defZh": "用于使两条井下风流在同一水平立体交叉而不相混合的密闭通风构筑物，通常使一条风流从另一条上方跨过。若采用下方穿行的方式实现同样隔离功能，则称为下穿风桥。",
    "exEn": "Where the new return drive crossed the main intake airway, crews erected a sealed steel overcast to keep both airstreams separate.",
    "exZh": "新回风巷道与主进风巷道相交处，班组架设了密闭钢制风桥，使两股风流互不混合。"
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
    "defZh": "由风机在正压状态下将新鲜空气经巷道或风筒压送至工作面、污风经回风巷排出（独头掘进局扇系统中沿敞开巷道返回）的通风方式。压入式通风因可使用柔性风筒，在独头掘进工作面的局部通风中应用最为广泛。",
    "exEn": "In the blind development heading, an auxiliary fan pushed fresh air right to the face through flexible ducting using forcing ventilation.",
    "exZh": "在独头掘进工作面，局扇通过柔性风筒采用压入式通风将新风直送工作面前端。"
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
    "defZh": "由风机在负压状态下将污风抽出矿井或作业区、从而促使新鲜风流沿进风通道自行流入的通风方式。主通风系统采用抽出式时，地表进风斜坡道与进风井口无需设置复杂风门，便于人员与车辆通行。",
    "exEn": "With surface main fans running exhaust ventilation, haul trucks entered the fresh-air decline freely.",
    "exZh": "地表主风机采用抽出式通风后，矿用卡车可直接驶入进风斜坡道。"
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
    "defZh": "表征井下巷道对风流阻碍程度的参数，由巷道长度、断面积、周长及壁面粗糙度等因素共同决定。巷道风阻越大，输送相同风量产生的风压损失越大，所需风机风压与能耗也越高。",
    "exEn": "Clearing spilled muck and redundant pipes from the return drive lowered airway resistance and lifted flow across the district.",
    "exZh": "清理回风巷道内的散渣和废弃管路降低了巷道风阻，使整个采区风量明显回升。"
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
    "defZh": "风流在经过急转弯、巷道交岔点、断面突变或井口等位置时，因流速或流向剧烈变化产生涡流而引起的额外风压损失。对主要风路交岔口和井口进行流线化修整，有助于降低局部阻力损失和风机能耗。",
    "exEn": "Smoothing the sharp ninety-degree bend at the fan collar reduced shock loss and saved power on the primary fan.",
    "exZh": "将风机井口处的直角急弯修顺后，降低了局部阻力损失，也节省了主风机电耗。"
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
    "defZh": "由于高差、地表气候及井下热源引起进风侧与回风侧空气密度不同，而在矿井通风回路中自然产生的风压差。随季节和昼夜气温变化，自然风压既可能辅助主通风机，也可能对其产生阻碍。",
    "exEn": "On frosty winter mornings, cold surface air boosted natural ventilation pressure and noticeably increased total airflow down the decline.",
    "exZh": "寒冷冬晨，地表冷空气增强了自然风压，使沿斜坡道下行的总进风量明显增大。"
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
    "defZh": "新鲜风流沿深竖井或斜坡道向下流动时，因受上方空气柱自重压缩而发生的自然升温现象。即使风流尚未吸收围岩和设备散热，空气自压缩也是深部地下矿山不可避免的主要热源之一。",
    "exEn": "Even before intake air reached any operating trucks, auto-compression warmed it steadily as it plunged down the deep shaft.",
    "exZh": "新风还没流经任何运转卡车，顺深竖井下行时的空气自压缩就已使其持续升温。"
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
    "defZh": "采矿扰动前深部岩体所处的自然未受干扰温度，随埋深增加按当地地温梯度升高。原始岩温是预测井下热负荷以及设计通风与降温系统的基础参数。",
    "exEn": "Before sizing the underground cooling plant, engineers logged borehole temperatures at depth to measure the virgin rock temperature accurately.",
    "exZh": "确定井下制冷站规模前，工程师测录深部钻孔温度，准确掌握了原始岩温。"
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
    "defZh": "在深部或高温矿井中，采用地表集中空气冷却器或井下冷水换热器等机械制冷设施降低进风温度与湿度的降温系统。当仅靠加大风量已难以维持安全的热环境条件时，通常需要引入矿井制冷降温。",
    "exEn": "As mining pushed deeper into hotter rock, adding surface mine refrigeration kept underground wet-bulb temperatures lower for crews.",
    "exZh": "随着开采向深部高温岩层推进，增设地表矿井制冷降温有效降低了井下作业区的湿球温度。"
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
    "defZh": "在井下各主要风路系统开展风量、风速、气压及干湿球温度等参数的现场实测工作。通风测定数据用于核验通风回路运行效果、查找漏风通道并校准矿井通风网络模型。",
    "exEn": "Over the weekend, ventilation engineers walked every main airway with anemometers and barometers to complete the quarterly ventilation survey.",
    "exZh": "周末，通风工程师携带风速表和气压计走遍各主要风道，完成了季度通风测定。"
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
    "defZh": "将分级脱泥后的选厂尾砂或河砂与水（可按需掺加胶凝材料）配制成料浆，经管道输送至采空区的地下充填方式。与膏体充填不同，水砂充填含有较多输送余水，须通过透水充填挡墙安全滤排。",
    "exEn": "While pumping classified tailings as hydraulic fill into the stope, crews checked the drainage pipes behind the barricade for steady flow.",
    "exZh": "向采场泵送分级尾砂进行水砂充填时，班组核查了挡墙后的滤水管是否排水顺畅。"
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
    "defZh": "将井下掘进废石或采石场碎石与水泥浆拌合后，通过卡车、铲运机或充填溜井填入采空区的工程充填方式。胶结废石充填养护硬化后比松散废石具有更高的刚度和自稳强度，有利于邻近采场安全回采。",
    "exEn": "Haul trucks tipped waste rock through a cement slurry spray bay to place cemented rock fill inside the completed primary stope.",
    "exZh": "卡车将废石经水泥浆喷淋站拌合后卸入已采完的一期采场，完成胶结废石充填。"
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
    "defZh": "由级配碎石骨料、砂、水与胶凝材料配制而成的高强度地下充填料，具有强度均匀、压缩性低的特点。胶结骨料充填常用于下向进路充填采矿或高应力矿柱回采等对充填体强度要求较高的工况。",
    "exEn": "To support mining directly underneath, the backfill team poured high-strength cemented aggregate fill across the lower sill cut.",
    "exZh": "为支撑正下方后续回采，充填团队在底部分层浇筑了高强度胶结骨料充填。"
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
    "defZh": "不掺加胶凝材料、直接将掘进废石或块石填入采空区的充填方式，可用于约束围岩、铺设作业底板并减少地表排废。由于缺乏黏聚力，非胶结废石充填体在邻近采场揭露时不能自行直立。",
    "exEn": "Because no adjacent secondary stope would expose that wall, loaders dumped loose development waste as uncemented rock fill.",
    "exZh": "由于该帮部不会被相邻二期采场揭露，铲运机直接倒入掘进废石作非胶结废石充填。"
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
    "defZh": "构筑在采场底部出矿口及联络巷道中的工程挡墙（常采用喷射混凝土、砌块、废石坝或滤水结构），用于在充填浇筑和养护期间拦挡湿充填料。挡墙失稳可能引发危险的充填料溃泄事故，因此其设计、施工质量与压力监测至关重要。",
    "exEn": "Before paste pumping started, the geotechnical engineer inspected the shotcrete fill barricade and verified its pressure sensors were live.",
    "exZh": "泵送膏体前，岩土工程师检查了喷射混凝土充填挡墙，并确认压力传感器在线正常。"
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
    "defZh": "在采场底部先行浇筑的膏体或胶结充填层，其胶凝材料掺量通常更高，覆盖出矿口眉线并经初步养护后再进行上部主采场连续充填。封底充填获得早期强度后，可有效降低上部充填料柱对充填挡墙产生的静水压力。",
    "exEn": "The paste plant pumped a higher-binder plug pour over the drawpoint brow and paused for curing before filling the upper stope.",
    "exZh": "充填站先向出矿口眉线上方泵送高灰砂比封底充填，待养护后再继续上部充填。"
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
    "defZh": "掺入尾矿、砂或废石中使其通过水化反应产生黏聚强度的胶结物质，常见包括普通硅酸盐水泥、矿渣粉和粉煤灰等。胶凝材料品种与掺量需综合平衡充填体目标强度、尾矿化学性质、养护速度与成本。",
    "exEn": "To lower costs without losing cured strength, metallurgists tested replacing part of the cement with slag as the backfill binder.",
    "exZh": "为在保证强度的前提下降低成本，技术人员试验用矿渣部分替代水泥作为充填胶凝材料。"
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
    "defZh": "胶结充填料填入采空区后，胶凝材料持续发生水化反应、使充填体强度逐步增长至满足邻近回采或揭露要求的过程与时间。养护速率及强度增长取决于胶凝材料体系、含水率、环境温度及排水条件。",
    "exEn": "Production held off firing the adjacent secondary stope until scheduled backfill curing finished and test cylinders reached target strength.",
    "exZh": "生产班组暂缓爆破邻近二期采场，直至充填体养护期满且试块达到目标强度。"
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
    "defZh": "充填体在沉降过程中借助与粗糙采场壁面之间的摩擦力，将部分自重传递至两侧围岩的力学机制，使采场底部的竖向应力低于全自重上覆压力，并降低充填挡墙的侧向压力。拱效应的显著程度取决于采场高宽比、壁面粗糙度及充填体抗剪特性。",
    "exEn": "Pressure cells at the stope base recorded lower vertical loads than full fill weight because wall friction created strong fill arching.",
    "exZh": "采场底部土压力盒测得的竖向荷载低于充填全重，表明壁面摩擦形成了明显的充填体拱效应。"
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
    "defZh": "将新拌膏体充填料或混凝土装入标准截锥形坍落度筒并垂直提起后，量测料体在自重下塌落高度的稠度检测方法。在膏体充填站中，常通过坍落度试验在管道可泵性与含水率、养护强度之间取得平衡。",
    "exEn": "Every two hours, the paste operator filled a cone and ran a slump test to verify the mix stayed pumpable.",
    "exZh": "膏体操作工每两小时做一次坍落度试验，以确认拌合料保持良好的可泵性。"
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
    "defZh": "由地表至井下的充填钻孔、井下输料钢管、阀门及冲洗管路组成的输送管网，依靠自流或泵送将膏体或水砂充填料从充填站送至各采场。合理的管路布置、压力监测与充后冲洗有助于防止堵管和管壁过度磨损。",
    "exEn": "After finishing the stope pour, operators flushed clean water through the backfill reticulation so leftover paste would not set inside pipes.",
    "exZh": "采场充填结束后，操作工立即用清水冲洗充填管网系统，防止残留膏体在管内凝固。"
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
    "defZh": "当邻近二期采场或下向分层回采后，已养护胶结充填体暴露出来的侧帮或悬露顶面。评估充填体暴露面的稳定性决定了胶凝材料掺量要求，并有助于控制充填体垮落和矿石贫化。",
    "exEn": "After bogging the secondary stope, the cavity scan confirmed the tall vertical fill exposure stayed intact with minimal sloughing.",
    "exZh": "二期采场出矿完毕后，空区扫描显示高大的竖直充填体暴露面基本完好、极少垮落。"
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
    "defZh": "在给定转速与叶片角度下，表征矿用通风机所产生风压、轴功率及效率随风量变化关系的性能曲线。风机特性曲线与矿井风阻特性曲线的交点即为风机的稳态工况点。",
    "exEn": "Before adjusting impeller blade pitch, the ventilation engineer checked the fan characteristic curve to verify pressure and power changes.",
    "exZh": "调整叶片安装角前，通风工程师查阅风机特性曲线，核实风压与功率变化。"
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
    "defZh": "反映矿井通风网络在不同风量下所需通风压力的抛物线型关系曲线，由全矿总风阻决定。将其与风机特性曲线绘制在同一坐标系中，即可确定通风系统正常运行时的风量与风压。",
    "exEn": "After holing the new exhaust raise, the engineer plotted the updated mine resistance curve to find the new operating airflow.",
    "exZh": "新回风天井贯通后，工程师重新绘制矿井风阻特性曲线，以确定系统新工况风量。"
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
    "defZh": "矿用通风机（尤以轴流式风机常见）在风网阻力过高时出现的气动不稳定工况，表现为气流在叶片表面脱离并引发剧烈风压波动、异响和强烈振动。风机若长期运行在失速区，易导致叶片疲劳损坏及井下风流紊乱。",
    "exEn": "Hearing heavy booming vibration from the surface axial fan, technicians checked regulator positions to pull the unit out of fan stall.",
    "exZh": "听到地表轴流风机发出沉闷异响并剧烈振动后，技术员立即核查风窗以解除风机失速。"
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
    "defZh": "安装在抽出式矿井通风机出口处、断面逐渐扩大的导流通道，用于降低排风流速并将部分动压转化为有效静压。通过回收出口动能，风机扩散器能够降低风机总电耗并减轻排气噪声。",
    "exEn": "During the scheduled shutdown, fitters patched corroded steel plates inside the exhaust evasé to keep pressure recovery efficient.",
    "exZh": "计划停机检修期间，机修工修补了排风口风机扩散器内锈蚀的钢板，以维持风压回收效率。"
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
    "defZh": "将主进风流分为多条并联风路，分别独立向不同中段或采区供风后再汇入回风系统的通风布置方式。与串联通风相比，并联分风不仅能为各作业区提供更洁净的新鲜风流，还可显著降低全矿通风总阻力。",
    "exEn": "Designing dedicated intake branches for each level enabled airflow splitting, delivering fresher air while cutting overall mine resistance.",
    "exZh": "为各中段布置独立进风分支实现了并联分风，既改善了新风品质又降低了全矿风阻。"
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
    "defZh": "新鲜进风未经作业区便通过未关闭的风门、破损密闭墙或未封堵联络巷直接漏入回风巷道的异常现象。风流短路会造成主通风机风量浪费，并迅速导致下游作业面供风不足。",
    "exEn": "Smoke-tube checks revealed air short-circuiting through a cracked stopping, starving the lower development headings of fresh air.",
    "exZh": "发烟管检测发现一处开裂密闭墙存在风流短路，导致下部掘进工作面新风不足。"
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
    "defZh": "在深部或远距离采区中，将经降温或除尘处理的部分回风按设计比例重新引入进风流以维持足够风速的工程通风措施。与严禁发生的无控循环风不同，受控循环风须配备连续气体监测、故障联锁停机保护并符合法规审批要求。",
    "exEn": "With continuous gas monitors and chilled coolers interlocked, the deep district ran approved controlled recirculation to maintain face air velocity.",
    "exZh": "在连续气体监测和制冷联锁保护下，深部采区启用获批的受控循环风以维持工作面风速。"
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
    "defZh": "在掘进巷道中将主抽出式风筒与靠近工作面的短段压入式局扇风筒重叠布置的局部通风方式。该布置既能以压入风流有效吹扫工作面，又能通过抽出风筒及时捕集粉尘与炮烟，避免污风沿巷道全长返流。",
    "exEn": "In the long, dusty heading, crews installed an exhaust line with a short forcing fan to run overlap ventilation cleanly.",
    "exZh": "在长距离高尘掘进工作面，班组配合主抽风筒加装短段压入局扇，实施混合式通风。"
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
    "defZh": "用于引导、分隔或调节井下风流的各类永久或临时工程设施的总称，包括通风密闭墙、风门、调节风窗、风桥、封闭墙及导风帘等。保持通风构筑物完好与低漏风率，对日常通风效率及火灾烟气隔离均至关重要。",
    "exEn": "After the heavy stope blast, the ventilation technician inspected every nearby ventilation control device for blast damage or leakage.",
    "exZh": "大规模采场爆破后，通风技术员逐一巡检周边通风构筑物，核查有无受损或漏风。"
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
    "defZh": "在不受水分蒸发和热辐射影响条件下，用普通温度计测得的空气温度。干球温度与湿球温度配合使用，可确定空气相对湿度，是井下热负荷与湿空气分析的基础参数。",
    "exEn": "At the deep decline heading, the technician recorded both dry-bulb temperature and wet-bulb readings to check local humidity.",
    "exZh": "在深部斜坡道掘进工作面，技术员同时测录干球温度和湿球读数以核查湿度情况。"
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
    "defZh": "综合自然湿球温度、黑球辐射温度（露天有太阳辐射时还包括干球温度）的复合热环境评价指标，用于衡量高温环境对作业人员产生的热应激负荷。矿山职业卫生管理常依据湿球黑球温度指导补水、轮休安排及降温措施。",
    "exEn": "On the hot afternoon shift, the hygienist checked the wet-bulb globe temperature on the crusher deck before setting rest breaks.",
    "exZh": "炎热的中班期间，职业卫生专员在破碎机平台实测湿球黑球温度，据此安排轮休。"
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
    "defZh": "用于测定井下巷道或风筒内空气流速的便携式或固定式仪表，常见类型包括叶轮式风速表和热线式风速仪。在通风检查和通风测定中，将实测平均风速乘以巷道断面积即可求得通过风量。",
    "exEn": "Holding a rotating-vane anemometer across the intake drive, the technician traversed the cross-section to measure average air velocity.",
    "exZh": "技术员手持叶轮式风速表在进风巷道断面均匀移动测风，求取平均风速。"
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
    "defZh": "工业炸药爆破后释放的有毒有害气体产物，主要包含一氧化碳和氮氧化物等。井下掘进或采场爆破后须依靠矿井通风将炮烟充分稀释并排出，露天爆区亦须确认烟羽消散至安全浓度后人员方可返回。",
    "exEn": "Crews stayed out of the lower sublevel until gas monitors confirmed ventilation had cleared all blast fumes from the heading.",
    "exZh": "班组一直留在下部分段外等候，直到气体检测仪确认通风已排尽工作面的爆破炮烟。"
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
    "defZh": "专门用于制备膏体充填料的地表工业设施，通过浓密机与过滤机对选厂尾矿进行脱水，再按配比精准计量胶凝材料与拌合水并搅拌成均匀膏体后送入井下充填管网。充填站的配料与拌合控制直接决定坍落度稳定性、管道压力和充填体养护强度。",
    "exEn": "When filter cake moisture crept up at the paste plant, operators trimmed mixing water so underground pipeline pressure stayed steady.",
    "exZh": "膏体充填站的滤饼水分略微升高时，操作工调减拌合水，保持井下管路压力稳定。"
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
    "defZh": "在回采中段底部预先构筑的高强度胶结充填层（必要时配筋或加网），以便后续下部采场在其下方安全回采。人工假顶可替代或缩减传统岩石底柱，从而显著提高矿体回采率。",
    "exEn": "Crews laid welded mesh on the floor and poured high-strength paste to form a reinforced sill mat for future underhand mining.",
    "exZh": "班组在底板铺设焊网并浇筑高强膏体，形成配筋人工假顶，供日后下向回采使用。"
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
    "defZh": "自上而下逐层回采矿石的充填采矿方法，每层进路均在已养护硬化的人工胶结充填顶板保护下进行作业。由于将作业面置于性能可控的人工顶板之下，下向充填采矿法特别适用于极破碎、挤压变形或岩爆高发矿体。",
    "exEn": "Because the narrow vein sat in squeezing ground, the mine used underhand cut-and-fill so crews always worked beneath engineered fill.",
    "exZh": "薄矿脉处于挤压性围岩中，矿山采用下向充填采矿法，让人员始终在人工顶板下作业。"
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
    "defZh": "选矿厂排出的未经分级脱泥、保留全部细粒级成分的完整尾矿物料。全尾砂广泛用于膏体充填，其中的细颗粒能够有效托举粗颗粒并保持水分，防止料浆在管道输送过程中发生沉降堵管。",
    "exEn": "Rather than cycloning out the fines, the paste plant pumped filtered full-plant tailings so the fines helped keep coarse grains suspended in the pipe.",
    "exZh": "膏体充填站没有旋流脱泥，直接泵送脱水后的全尾砂，细颗粒有助于粗颗粒在管内保持悬浮。"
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
    "defZh": "通常借助水力旋流器将矿浆或尾矿中的极细粒级黏土与矿泥分离去除的工艺过程。在选矿中脱泥有助于降低药剂消耗，而在地下充填中则用于制备透水性好、利于滤水的粗粒水砂充填料。",
    "exEn": "Hydrocyclones removed excess clay fines during desliming so the resulting hydraulic fill drained cleanly through the stope barricade.",
    "exZh": "尾砂脱泥阶段由水力旋流器去除多余细泥，使制得的水砂充填料能顺利经挡墙滤水。"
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
    "defZh": "充填料浆或膏体中固体颗粒所占的比例，工程上通常以质量百分比（或体积百分比）表示。料浆固体浓度的微小波动都会对膏体屈服应力、管输阻力、泌水量以及充填体养护强度产生显著影响。",
    "exEn": "A small jump in solids concentration drove pipeline pressure sharply upward, so the paste operator added trim water immediately.",
    "exZh": "料浆固体浓度小幅升高便引起管路压力骤增，膏体操作工立即补充了调稀水。"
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
    "defZh": "在尾矿与充填流变学中，使浓密尾矿或高浓度膏体充填料等非牛顿流体克服内部颗粒结构并开始流动所需的最小剪应力。合理控制屈服应力既可避免料浆在管内离析沉降，又能保证其在自流或泵送条件下顺畅输往采场。",
    "exEn": "The backfill engineer ran a rheometer check because high yield stress made the thickened paste too stiff to flow smoothly.",
    "exZh": "充填工程师用流变仪复测，因为屈服应力过高导致浓密膏体太稠、难以顺畅输送。"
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
    "defZh": "新浇筑的水砂或膏体充填料在固体颗粒沉降过程中析出、上浮至表面或向挡墙渗出的多余自由水。控制泌水量并确保其安全排出，有助于防止充填挡墙承受过高孔隙水压及避免充填体局部冲刷弱化。",
    "exEn": "After pausing the hydraulic fill pour, crews monitored the drain pipes behind the barricade until bleed water slowed to a trickle.",
    "exZh": "暂停水砂充填后，班组持续观察挡墙后滤水管，直到泌水减小为细流。"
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
    "defZh": "水砂充填体中输送余水在重力作用下向下滤排的速度，主要取决于尾砂粒度组成与残留细泥含量。保持足够的渗透速率可使充填体及时脱水固结，从而降低液化及充填挡墙超压失稳的风险。",
    "exEn": "The backfill technician tested the classified tailings in the lab because a slow percolation rate can delay drainage behind fill barricades.",
    "exZh": "充填技术员在实验室复测了分级尾砂，因为渗透速率过慢会拖慢挡墙后排水。"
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
    "defZh": "将充填料尽可能充分地充至采场或分层顶板下方、最大限度减小未充空隙的施工工艺。良好的接顶充填可增强对周边围岩的约束、抑制上盘剥落并提高区域地压控制效果。",
    "exEn": "Before releasing the adjacent secondary stope, engineers ran a cavity check to confirm tight filling had closed the roof gap.",
    "exZh": "批准回采邻近二期采场前，工程师核查空区，确认接顶充填已封实顶部空隙。"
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
    "defZh": "专门用于依靠重力将地表或上部中段的废石、碎石骨料或胶结废石料下放至下部回采中段的竖直或急倾斜天井。充填溜井可大幅缩短井下卡车运距，提升大宗废石充填作业效率。",
    "exEn": "Surface trucks tipped crushed waste down the main fill pass so underground loaders could backfill lower stopes without long hauls.",
    "exZh": "地表卡车将碎石废料卸入主充填溜井，供井下铲运机就近充填下部采场。"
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
    "defZh": "充填料在管路输送或向采场自由下落堆积过程中，粗颗粒与细粒尾砂或水泥浆发生分离的现象。严重离析会导致采场内出现胶结不良的粗骨料区和强度偏低的细泥富集带，削弱充填体均匀性与暴露面稳定性。",
    "exEn": "Dropping cemented rock fill from too high caused coarse boulders to roll aside, showing severe backfill segregation along the wall.",
    "exZh": "胶结废石充填落差过大导致大块滚向帮边，壁面出现明显充填料离析。"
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
    "defZh": "尾矿或矿井水中硫化物氧化生成的溶解性硫酸盐与已水化水泥产物发生化学反应，从而导致胶结充填体（以及喷射混凝土或混凝土）性能退化的现象。长期作用下，膨胀性反应产物与胶凝组分溶蚀会导致开裂并出现显著强度衰减。",
    "exEn": "Core samples drilled from the old sulphide paste stope showed softening and cracking caused by long-term sulphate attack.",
    "exZh": "从旧高硫膏体采场钻取的岩心出现软化和开裂，显示已遭受长期硫酸盐侵蚀。"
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
    "defZh": "独立于主斜坡道或主竖井之外的备用井下撤离通道，通常由专用梯子间逃生天井或另一条连通地表的井巷构成。第二安全出口须平时保持畅通、标识清晰并定期检查，在主通道因火灾、烟气或冒顶受阻时为井下人员提供基本撤离保障。",
    "exEn": "During the monthly safety walk, supervisors checked every ladder platform and sign along the escapeway raise serving as secondary egress.",
    "exZh": "月度安全巡检中，主管逐层核查了作为第二安全出口的逃生天井梯子间和标识。"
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
    "defZh": "在紧急情况下向矿井主进风流和压风管路中注入的强气味警报物质（警报所用浓度极低，视为无毒）（常用乙硫醇或冬青油类制剂），用于快速向全矿井下人员发出应急警示。由于气味随风流直达声光或无线信号难以覆盖的偏远工作面，它常作为井下紧急撤离或进入避难硐室的触发信号。",
    "exEn": "As soon as miners smelled wintergreen stench gas in the heading, they stopped work immediately and headed for the refuge chamber.",
    "exZh": "矿工在掘进工作面闻到冬青味恶臭警报气体后，立即停工撤往避难舱（室）。"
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
    "defZh": "经过专项训练并配备专业救援装备的矿山应急队伍，负责在火灾、冒顶、透水或有害气体超限等事故中开展井下搜救、灭火、急救和灾后恢复作业。队员需定期开展呼吸器操作、气体检测、低能见度搜寻及伤员转运等演练。",
    "exEn": "When smoke was reported near the lower workshop, the site mine rescue team briefed at surface and mobilised with full rescue gear.",
    "exZh": "下部维修硐室附近报告冒烟后，矿山救护队在地表简报并携全套装备迅速出动。"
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
    "defZh": "矿山应急救援期间在经检测确认无污染的新鲜进风流中设立的井下集结与指挥据点，通常布置在距灾区安全且便于推进的位置。救护队员在此检查装备、保持通信联络，并由此出发进入烟雾或有害气体区域执行搜救任务。",
    "exEn": "After gas readings confirmed clean intake air at the level junction, the rescue captain established the fresh air base there.",
    "exZh": "气体检测确认该中段交叉口为洁净新风后，救护队长随即在此设立新鲜风流基地。"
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
    "defZh": "供矿山救护队与应急救援人员佩戴的大容量隔绝式呼吸防护装备，通过随身气瓶持续供应可呼吸空气或氧气，以支持在烟雾、有毒或缺氧环境中长时间作业。与仅用于撤离逃生的自救器不同，自给式空气呼吸器适用于主动灭火和搜救任务。",
    "exEn": "Each responder checked cylinder pressure and facepiece seals on their SCBA before advancing from the fresh air base into smoke.",
    "exZh": "每名队员核查自给式空气呼吸器气瓶压力与面罩气密性后，才从基地挺进烟区。"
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
    "defZh": "用于井下连续监测氧气浓度并检测一氧化碳、二氧化氮、硫化氢或甲烷等有害气体的便携式或固定式电子仪表。当气体浓度接近或超过安全限值时，仪器会通过声、光及振动报警及时提醒人员采取防护或撤离措施。",
    "exEn": "Before entering the newly blasted heading, the shift boss held up a calibrated gas detector to confirm oxygen and fume levels.",
    "exZh": "进入新爆破的掘进工作面前，班长举起校准好的气体检测仪核查氧气和炮烟浓度。"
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
    "defZh": "无色、无味且剧毒的有害气体，在井下主要来源于柴油设备尾气、爆破炮烟、矿井火灾以及自燃发火过程中的不完全燃烧。由于一氧化碳会迅速阻碍血液输氧，井下必须开展连续监测并严格执行职业接触限值。",
    "exEn": "When the personal monitor alarmed for rising carbon monoxide near the bogger, the operator backed out into fresh air immediately.",
    "exZh": "铲运机旁随身仪表报出一氧化碳浓度升高后，司机立即倒车退至新风区。"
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
    "defZh": "无色、无味且高度易燃的气体，广泛赋存于煤层中，在部分金属矿与蒸发岩矿山中亦可遇到。甲烷在空气中达到一定浓度范围时会形成爆炸性混合气体，因此风流稀释、连续检测与火源管控是关键的矿井安全措施。",
    "exEn": "Continuous sensors along the coal face tracked methane levels closely so ventilation crews could act well before concentrations built up.",
    "exZh": "煤层工作面的连续传感器紧盯甲烷浓度，确保通风班组能在积聚前及时处置。"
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
    "defZh": "因其他气体置换、岩石或坑木氧化消耗或独头盲巷长期无风、空气交换不良而导致氧浓度低于安全呼吸水平的井下环境。由于缺氧缺乏明显感官预警，入内前气体检测与可靠通风是防止人员迅速窒息的关键措施。",
    "exEn": "Crews kept the unventilated disused drive barricaded because pre-entry testing warned of severe oxygen deficiency inside.",
    "exZh": "停风废弃巷道入内前检测显示存在严重缺氧环境，班组随即将该区域保持封闭。"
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
    "defZh": "煤炭或高硫矿石、废石等活性物料在无外部明火或火花引燃条件下，因放热氧化不断蓄热并最终引发燃烧的现象。控制漏风供氧、监测一氧化碳等标志性气体并及时密闭采空区，是防治井下自燃发火的主要手段。",
    "exEn": "Rising carbon monoxide trends behind the old coal seal alerted ventilation engineers to early heating from spontaneous combustion.",
    "exZh": "旧煤层密闭墙后一氧化碳持续走高，提醒通风工程师警惕自燃发火引起的早期蓄热。"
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
    "defZh": "来自积水老空区、含水层、地表水体或饱水出矿口的水、泥浆、尾矿或湿充填料突然失控涌入井下作业空间的严重灾害。由于透水溃泥往往突发性极强，超前探放水、疏干排水及工程防水密闭墙是核心防控措施。",
    "exEn": "Before developing towards the old flooded workings, crews drilled long cover probe holes to prevent an uncontrolled water inrush.",
    "exZh": "向积水老空区方向掘进前，班组施作长距离超前探孔，严防发生突水。"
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
    "defZh": "在地下矿山中，大体积岩体突然垮落坠入采空区（如大型空场顶板冒落或崩落法悬顶突然失稳）时，急剧压缩并沿井下巷道高速喷射而出的强烈气浪。冲击气浪可产生破坏性超压，足以摧毁通风构筑物、掀翻设备并危及远离垮落区的人员安全。",
    "exEn": "Geotechs monitored the growing air gap above the cave closely because a sudden crown collapse could drive a destructive airblast.",
    "exZh": "岩土工程师严密监测崩落区上方扩大的空隙，防范顶板骤然垮落引发冲击气浪。"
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
    "defZh": "安装在矿用移动设备、加油站、维修车间或硐室及配电室等处的自动或手动灭火装置，常用干粉、泡沫或水雾介质在火源初期快速控火。在地下矿山中，及时灭火尤为关键，因为火灾烟气会迅速随通风回路蔓延。",
    "exEn": "When hydraulic oil ignited near the loader's engine bay, the operator pulled the actuator to trigger the onboard fire suppression system.",
    "exZh": "铲运机发动机舱附近液压油起火时，司机立即拉动开关启动车载灭火系统。"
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
    "defZh": "聚焦于识别、明确责任人并定期验证少数核心防护措施的结构化矿山安全管理体系，一旦这些关键控制措施失效便可能引发亡人或灾难性事故。该方法避免将管理精力平均分散在轻微隐患上，而是把现场核查重点集中在冒顶、火灾、透水及车辆碰撞等高后果风险上。",
    "exEn": "During pre-shift checks, the superintendent verified barricade gauges and exclusion bunds under the site's critical control management programme.",
    "exZh": "班前巡查时，区长按矿山关键控制措施管理要求，重点核验挡墙压力表与警戒挡墙。"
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
    "defZh": "配备升降作业平台与散装炸药泵送系统的井下无轨自行式设备，用于在掘进工作面和采场炮孔中开展装药作业。机械化装药可提高装药效率与一致性，并改善爆破准备阶段的作业安全性。",
    "exEn": "Working from the basket beneath bolted backs, the shotfirer used the charge-up rig to pump emulsion into the face holes.",
    "exZh": "爆破员站在已支护顶板下的升降篮内，操作装药台车向工作面炮孔泵送乳化炸药。"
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
    "defZh": "配备多关节喷射机械臂、混凝土泵送单元及速凝剂计量系统的井下自行式支护设备，用于向新开挖岩面喷射湿拌混凝土。借助遥控喷射臂，操作人员可在已支护区域内完成表面支护作业。",
    "exEn": "Standing safely under supported ground, the operator steered the remote boom on the shotcrete sprayer to coat the freshly scaled backs.",
    "exZh": "操作工安全站在已支护区域，遥控湿喷台车机械臂向刚撬毛的顶板喷涂混凝土。"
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
    "defZh": "装有快速连接机构的多用途井下轮胎式辅助设备，可根据任务切换货叉、高空作业篮、吊臂或铲斗等属具。它广泛承担井下风筒吊挂、风水电管路延伸及支护材料转运等日常辅助作业。",
    "exEn": "Services crews fitted a work basket to the integrated tool carrier to hang new ventilation ducting along the decline backs.",
    "exZh": "辅助班组给多功能服务车换装作业篮，沿斜坡道顶板吊挂新的通风风筒。"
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
    "defZh": "安装在格筛、出矿口或粗碎站处的机械臂式液压冲击破碎装置，用于就地解小超规格大块矿岩。使用破碎锤既可防止溜矿与破碎系统堵塞，也能显著减少风险较高的二次爆破作业。",
    "exEn": "When a two-metre boulder bridged across the crusher throat, the operator swung the hydraulic rockbreaker over to split it safely.",
    "exZh": "一块两米大石卡住粗碎机给料口后，操作工挥动液压破碎锤将其安全解小。"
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
    "defZh": "架设在溜矿井井口、放矿溜槽或破碎机给料口上方的一组重型平行钢轨或钢格栅，用于拦截超规格大块矿岩进入运矿系统。格筛可将大块截留在筛面以便及时破岩，从而减少溜井卡堵和设备损坏。",
    "exEn": "Trucks tipped ore onto the heavy steel grizzly so oversized boulders stayed on top for breaking instead of blocking the ore pass.",
    "exZh": "卡车将矿石卸在重型钢格筛上，把大块截留在筛面破碎，避免堵塞下方溜矿井。"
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
    "defZh": "矗立在矿山竖井井口上方的高耸钢结构或混凝土构筑物，用于支承天轮并导向连接地表提升机与井下箕斗或罐笼的提升钢丝绳。井架不仅承担提升荷载，通常还集成卸载设施与井口作业结构。",
    "exEn": "During the planned maintenance stop, riggers climbed the shaft headframe with fall protection to inspect the top sheave wheels.",
    "exZh": "计划停机检修期间，索具工佩戴防坠装备登上竖井井架，检查顶部天轮状态。"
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
    "defZh": "留设在上下相邻采场中段或回采盘区之间的水平或近水平矿岩柱，用于维持局部与区域围岩稳定。随着上下部采场逐步逼近，底柱内往往形成显著应力集中，其尺寸留设、回采顺序与回收方案需经过审慎的岩土评估。",
    "exEn": "As upper and lower stopes converged, geotechs installed extra extensometers to monitor stress building inside the narrowing sill pillar.",
    "exZh": "上下采场逐步逼近时，岩土工程师增设多点位移计，监测收窄底柱内的应力积聚。"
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
    "defZh": "在自然崩落法、盘区崩落法或空场法出矿口上方爆破形成的漏斗状空间，用于将上部崩落或爆破的矿石顺畅导入出矿巷道。形状规整的放矿漏斗有助于保持均匀放矿、减少卡堵并保护出矿水平矿柱稳定。",
    "exEn": "Once surveyors confirmed the blasted drawbell had opened cleanly, production loaders began drawing broken ore from both extraction drives.",
    "exZh": "测量员确认爆破形成的放矿漏斗畅通后，铲运机开始从两侧出矿巷道出矿。"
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
    "defZh": "在矿块或采场底部开掘并爆破形成的水平拉空工程，用于解除上部矿岩支撑、提供初始补偿空间或形成下部出矿水平。在自然崩落法与盘区崩落法中，推进拉底工程是诱发并维持矿体自下而上持续崩落的核心环节。",
    "exEn": "Drillers advanced the horizontal undercut ring by ring across the block base so the overlying ore column could start caving.",
    "exZh": "凿岩工沿矿块底部逐排推进水平拉底工程，使上部矿柱得以启动自然崩落。"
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
    "defZh": "在主生产爆破之后针对残留超规格大块或出矿口卡堵岩块实施的补充爆破（如浅孔爆破或裸露药包爆破），以便装载机和破碎机安全处理。由于二次爆破往往伴随飞石与冲击波风险，矿山通常优先通过优化主爆块度及采用破碎锤来减少其使用。",
    "exEn": "Because the oversized boulder sat too far inside the drawpoint for the rockbreaker, authorised shotfirers prepared remote secondary blasting.",
    "exZh": "该大块卡在出矿口深处、破碎锤够不到，获授权的爆破员随即准备远程二次爆破。"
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
    "defZh": "在地表先行开挖的初始沟槽或明槽，用于揭露浅部矿体、建立露天矿首个工作台阶，或为地下斜坡道硐口形成稳定的采场高帮。当拉沟作为长期地下通道入口时，做好周边防排水与高帮支护尤为关键。",
    "exEn": "Excavators shaped the terraced surface boxcut and reinforced its end highwall before underground crews collared the new decline portal.",
    "exZh": "挖掘机先开挖台阶式地表拉沟并加固端头采场高帮，随后井下班组开凿新斜坡道硐口。"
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
    "defZh": "在露天矿正式投产或新分期扩帮进入矿石回采前，先行大规模剥除表土、覆盖层及无矿废石的作业阶段。基建剥离用于形成安全规范的台阶几何形态，并为后续按计划连续采矿揭露矿体工作面。",
    "exEn": "Haul fleets spent four months on pre-stripping weathered overburden along the eastern pushback before exposing the first ore bench.",
    "exZh": "运输车队在东侧分期扩帮区连续开展四个月基建剥离，才揭露出首个矿石台阶。"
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
    "defZh": "将完整露天工作台阶沿垂向细分后逐层采掘的较薄水平分层，通常在爆破后分两层或多层铲装。采用采掘分层有助于挖掘机更贴合不规则矿岩界线作业，从而减少矿石贫化并提高选择性开采效果。",
    "exEn": "To minimise waste dilution along the dipping contact, the excavator mined the ten-metre bench in two separate five-metre flitches.",
    "exZh": "为沿倾斜矿岩界线减少废石贫化，挖掘机将十米台阶分成两个五米采掘分层开采。"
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
    "defZh": "对于强风化、松软或松散的覆盖层与矿体，无需预先穿孔爆破即可直接由挖掘机、电铲或装载机铲装的作业方式。在地质条件允许免爆直挖的区域，矿山既可节省爆破成本，也能避免爆破对邻近边坡造成扰动。",
    "exEn": "Because the upper clay and weathered saprolite broke easily, excavators moved straight into free-digging without calling in the drill fleet.",
    "exZh": "上部黏土和强风化岩层松软易挖，挖掘机直接实施免爆直挖，无需钻机穿孔。"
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
    "defZh": "将露天剥离废石直接排弃至已采毕露天坑区域、而非运往外部排土场的作业方式。坑内排土能够缩短卡车运距、减少地表占地扰动，并有助于渐进式复垦以及对终了采场高帮起到反压稳定作用。",
    "exEn": "Once mining finished in the southern pit, dispatch routed waste trucks into in-pit dumping to shorten cycle times and buttress the wall.",
    "exZh": "南采坑开采完毕后，调度将废石卡车转入坑内排土，既缩短运距又反压边帮。"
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
    "defZh": "适用于埋藏较浅、近水平层状矿床（如煤层、铝土矿或重砂矿）的地表开采方法，按平行条带依次剥离覆盖层并采出下部矿产。新开条带剥离出的废石通常直接内排至相邻已采空条带中，便于连续回填与生态复垦。",
    "exEn": "Working across the shallow coal seam, crews used strip mining to cast overburden from each fresh cut directly into the mined strip behind.",
    "exZh": "在浅埋煤层作业时，班组采用条带式露天开采，将新条带剥离土直接排入后方已采空条带。"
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
    "defZh": "由电力驱动、采用钢丝绳提升机构与刚性斗杆的大型履带式露天装载设备，广泛用于特大型露天矿为巨型矿用卡车装车。与柴油液压挖掘机相比，矿用电铲单斗容积大、使用寿命长，但因拖曳高压电缆而转场机动性相对较低。",
    "exEn": "A cable crew moved the trailing power line safely before the electric rope shovel trammed across the bench to a fresh face.",
    "exZh": "电缆班组先安全移开拖曳电缆，矿用电铲随后移至台阶上的新装车工作面。"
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
    "defZh": "配备超长桁架臂架及由提升绳和牵引绳悬吊大型铲斗的超大型露天剥离设备，多采用步履式行走机构在条带式露天矿作业。拉铲挖掘机通过向机身方向拖挖覆盖层并直接跨坑抛卸至已采空条带，实现高效率、低单耗的大规模剥离。",
    "exEn": "Walking slowly along the wide strip bench, the dragline cast deep overburden cleanly across the pit onto the spoil pile.",
    "exZh": "拉铲挖掘机沿宽阔条带台阶缓步移动，将厚覆盖层直接跨坑抛卸至内排土堆。"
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
    "defZh": "露天矿台阶穿孔作业的主力重型履带式钻机，通过向三牙轮钻头施加较大轴压与连续回转破碎岩石，并利用压缩空气排出岩粉，以钻凿大孔径生产炮孔。牙轮钻机广泛适用于大规模硬岩露天矿的台阶爆破穿孔。",
    "exEn": "Guided by GPS coordinates on the bench, the rotary blasthole drill sank twenty-metre production holes across the hard granite pattern.",
    "exZh": "在台阶定位导航引导下，牙轮钻机按布孔方案在坚硬花岗岩中钻出二十米生产炮孔。"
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
    "defZh": "露天台阶爆破过程中，超出设计最终开挖线或坡顶线向保留岩体内部延伸的非计划爆破破裂与松动现象。严重的爆破后裂会使台阶坡面角变缓、缩窄安全平台宽度，并形成松动坡顶增加落石风险。",
    "exEn": "Heavy crest backbreak from the last firing left loose blocks behind the line, forcing crews to scale and widen the exclusion zone.",
    "exZh": "上一轮爆破引发严重坡顶爆破后裂，留下松动岩块，现场随即清理浮石并扩大警戒区。"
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
    "defZh": "在破碎与磨矿过程中，将有用矿石矿物从伴生脉石矿物中机械剥离出来、使其成为相互独立单体颗粒的过程。达到充分的矿物单体解离，是重选、浮选或浸出等后续选冶工序有效回收有用矿物的前提。",
    "exEn": "Microscopic checks on cyclone overflow showed poor mineral liberation, so metallurgists tightened the target grind size slightly.",
    "exZh": "旋流器溢流镜检显示矿物单体解离不充分，选矿工程师随即略微调细了目标磨矿细度。"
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
    "defZh": "通过标准实验室试验测得的衡量矿石抗磨碎难易程度的常用指标，通常以单位质量能耗（千瓦时/吨）表示。选矿工程师依据邦德功指数估算达到目标磨矿细度所需的电耗，并用于磨机规格选型与碎磨流程评估。",
    "exEn": "Before finalising mill sizing for the deeper basalt ore, metallurgists sent fresh core composites for a Bond Work Index test.",
    "exZh": "确定深部玄武岩矿石的磨机规格前，选矿工程师将新岩心组合样送测邦德功指数。"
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
    "defZh": "利用两个相向旋转的重型压辊对矿石料层施加极高压力、通过颗粒间相互挤压破碎并产生微裂纹的碎磨设备。高压辊磨机在硬岩选矿厂中广泛用于降低碎磨综合能耗并减轻后续球磨机负荷。",
    "exEn": "Routing hard crushed ore through the high-pressure grinding rolls micro-cracked the rock and trimmed power draw in the downstream ball mills.",
    "exZh": "坚硬矿石经高压辊磨机挤压产生微裂纹后，明显降低了下游球磨机的电耗负荷。"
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
    "defZh": "使干式矿料或湿式矿浆通过磁场，利用矿物磁性差异将强磁性或弱磁性矿物（如磁铁矿）与非磁性脉石分离的物理选矿方法。此外，选厂破碎与胶带系统前端也常配置除铁磁选装置，以防金属杂物损坏设备。",
    "exEn": "Wet drums in the magnetic separation circuit pulled magnetite cleanly out of the slurry while barren silica reported to tailings.",
    "exZh": "磁选流程中的湿式磁选筒将磁铁矿从矿浆中顺畅吸出，无矿石英则排入尾矿。"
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
    "defZh": "在高温高压釜内通入氧气，将难处理硫化金矿石或金精矿中的硫化物矿物彻底氧化分解的湿法预处理工艺。通过破坏包裹金粒的硫化物晶格，使微细粒金充分暴露，从而大幅提高后续氰化浸出的选矿回收率。",
    "exEn": "Because fine gold was locked inside pyrite grains, the plant treated the sulphide concentrate through pressure oxidation before cyanidation.",
    "exZh": "由于微细粒金被黄铁矿包裹，选矿厂先对硫化精矿实施加压氧化，再进入氰化浸出。"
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
    "defZh": "金矿氰化浸出过程中，矿石中天然存在的有机碳质物或特定黏土矿物抢先吸附溶液中已溶解金氰络合物的不利选冶现象。被劫夺的金会随尾矿流失而降低选矿回收率，因此劫金矿石往往需要预处理或调整浸出工艺。",
    "exEn": "Recovery dropped suddenly when black carbonaceous shale entered the mill, alerting metallurgists to active preg-robbing in the leach tanks.",
    "exZh": "黑色含碳页岩入磨后回收率骤降，提示选矿工程师浸出槽内出现了明显的劫金现象。"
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
    "defZh": "在金矿选厂尾矿浆或工艺水排入尾矿库之前，采用化学氧化等工艺将有毒游离氰化物及弱酸解离氰化物转化为低毒或无害产物的环保处理过程。规范的破氰处理是保护野生动物、地下水安全及满足矿山环保合规的重要措施。",
    "exEn": "Plant operators checked reagent dosing and discharge assays every shift to verify cyanide detoxification stayed on target before tailings left the mill.",
    "exZh": "选厂操作工每班核查药剂投加与排浆化验，确保尾矿外排前的破氰处理持续达标。"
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
    "defZh": "随着库容需求增加，将后续各期子坝逐步向尾矿库内侧已沉积的尾矿干滩上叠加筑高的尾矿坝筑坝方法。上游式筑坝所需筑坝土石方量较少，但其稳定性高度依赖较宽的干滩、较低的浸润线及对静态与地震液化的严格防控。",
    "exEn": "Before approving the next upstream raise lift, engineers checked beach widths and piezometers to confirm the underlying tailings were well drained.",
    "exZh": "批准下一期上游式筑坝子坝前，工程师核查干滩宽度和渗压计，确认下部尾砂排水充分。"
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
    "defZh": "将后续各期子坝全部筑于初期坝下游外坡一侧、全部采用工程填筑岩土材料加高的尾矿坝筑坝方法。由于坝体不坐落在未固结尾砂之上，下游式筑坝通常具备最高的静力与抗震稳定性，但填筑工程量与占地面积也相应更大。",
    "exEn": "Because the site lay in a high-rainfall, seismic region, designers built the tailings embankment using a rockfill downstream raise.",
    "exZh": "鉴于矿区降雨丰沛且地震风险较高，设计方采用废石填筑的下游式筑坝方案。"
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
    "defZh": "沿初期坝顶中轴线垂直向上逐期加高、同时将部分筑坝料铺设在尾矿干滩侧且主要结构位于下游坡一侧的尾矿坝筑坝方法。中线式筑坝在工程填筑量与坝体抗滑抗震稳定性之间取得了折中平衡。",
    "exEn": "Engineers selected a centreline raise to balance rockfill haulage volumes while keeping the main structural zone off the wet tailings beach.",
    "exZh": "工程师选用中线式筑坝，既控制废石填筑运量，又让主要受力坝体避开潮湿干滩。"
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
    "defZh": "在勘查区内系统采集土壤、水系沉积物、岩石碎块、植物或水样并进行化学分析，以圈定成矿元素或伴生指示元素异常的找矿方法。结合地质填图解析地球化学异常，可帮助地质人员将大范围矿权区逐步缩小至重点钻探靶区。",
    "exEn": "Field technicians collected grid soil samples across the tenement during the geochemical survey and outlined a clear gold-arsenic anomaly.",
    "exZh": "野外技术员在地球化学勘查中按网格采土化验，在矿权区内圈出清晰金砷异常。"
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
    "defZh": "使用双壁钻杆、刮刀钻头与压缩空气将松散覆盖层和风化壳中的岩屑及柱状岩心样返送至地表的快速、低成本浅层勘探钻进方法。空气岩心钻探常用于早期找矿阶段，在开展更深的反循环或金刚石钻探前，钻至新鲜基岩遇阻为止以检验地球化学异常。",
    "exEn": "The exploration crew ran shallow air-core drilling across the sandy cover to sample weathered bedrock down to blade refusal.",
    "exZh": "勘探班组在沙质覆盖层开展浅层空气岩心钻探，一直钻至风化基岩遇阻处取样。"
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
    "defZh": "金刚石钻探单回次实际从岩心管中取出的岩心总长度占该回次钻进进尺长度的百分比。核查岩心采取率既可评估化验样品的代表性与可靠性，也能提示岩土工程师关注强破碎、强风化或溶蚀空洞发育地段。",
    "exEn": "Core recovery dropped sharply inside the wet fault zone, so the driller switched to triple-tube barrels to protect the broken core.",
    "exZh": "钻入含水断层带后岩心采取率骤降，机长立即换用三层岩心管以保护破碎岩心。"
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
    "defZh": "在井底折断提取前利用定向工具标定基准参考线的金刚石钻探岩心，回到地表后可还原其在地下岩体中的原始三维空间方位。借助定向岩心，地质与岩土工程师能够准确量测矿脉、断层及节理组的真实倾角与倾向。",
    "exEn": "Marking bottom-of-hole lines on the oriented core let geologists measure the true dip and dip direction of every narrow quartz vein.",
    "exZh": "在定向岩心上标定孔底参考线后，地质师准确量出了各条薄石英脉的真实倾角与倾向。"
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
    "defZh": "使用陀螺仪或磁性测斜仪沿钻孔不同深度分段测定方位角与倾角，以追踪钻孔偏离设计轨迹程度的测量作业。准确的钻孔测斜数据是确保矿化见矿段与地质界线在三维模型中精确定位的基础。",
    "exEn": "When the gyroscopic downhole survey showed the deep hole drifting east, the geologist adjusted the next collar azimuth accordingly.",
    "exZh": "陀螺钻孔测斜显示深孔明显向东偏斜，地质师随即调整了下一钻孔的开孔方位角。"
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
    "defZh": "垂直于矿体走向与倾向测得的实际法向厚度，区别于钻孔斜穿矿体时记录到的偏长孔深见矿长度（视厚度）。在解读勘探见矿报告和估算资源体积时，区分真厚度与钻孔视厚度至关重要。",
    "exEn": "Although the oblique drill hole logged twelve metres of mineralisation, cross-section plotting showed the vein's true width was only six metres.",
    "exZh": "尽管斜钻孔见矿长十二米，剖面图解译表明该矿脉真厚度其实只有六米。"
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
    "defZh": "在探槽、地表露头或井下掘进工作面等暴露岩面上，按一定规格连续刻凿均匀沟槽并收集全部碎屑的地质取样方法。沿垂直矿化走向布置的刻槽取样能够提供代表性良好的样品，常用于品位估算与生产品位控制。",
    "exEn": "Using a battery saw across the clean drive wall, the geologist completed systematic channel sampling perpendicular to the mineralised shear.",
    "exZh": "地质师在冲洗干净的巷帮用便携锯垂直矿化剪切带切割，完成了系统刻槽取样。"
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
    "defZh": "在已知矿化范围内既有钻孔之间按更密网度补充施工的勘探或资源界定钻孔。加密钻探能够提高对地质构造与品位连续性的认识、降低估算不确定性，并支持将矿产资源量升级至更高置信度类别。",
    "exEn": "Two underground rigs completed infill drilling on a tighter grid to upgrade the central zone from Inferred to Indicated confidence.",
    "exZh": "两台井下钻机按更密网度完成加密钻探，以将中部矿带从推断升级至控制级别。"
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
    "defZh": "在远离现有在产矿山和已知矿床、勘查程度较低的陌生区域开展的早期矿产找矿工作。尽管绿地勘探发现成矿的概率相对较低、前期周期更长，但它是发现全新大型成矿区带的主要途径。",
    "exEn": "Geologists flew airborne magnetics and sampled regional streams during greenfields exploration over untested ground eighty kilometres from the nearest mine.",
    "exZh": "地质师在距最近矿山八十公里的空白区开展绿地勘探，实施航磁测量并采集水系沉积物样。"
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
    "defZh": "在现有在产矿山内部或其紧邻周边开展的找矿勘查，重点追索已知矿体的深部延深、平行矿脉或邻近卫星靶区。由于新发现资源可依托既有选厂、矿权及基础设施开发，棕地勘探通常较绿地勘探风险更低、转化更快。",
    "exEn": "Drilling from the deepest decline cuddy, the brownfields exploration team intersected a parallel gold lode just fifty metres off existing workings.",
    "exZh": "棕地勘探团队在最深斜坡道硐室打钻，距现有巷道仅五十米就揭露一条平行金矿脉。"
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
    "defZh": "沿钻孔内带导槽测斜管下放、用于分段量测地下不同深度水平位移的岩土监测仪器。通过定期复测测斜仪数据，可识别露天边坡、尾矿坝体或软弱围岩内部的潜在滑动面位置并跟踪变形速率。",
    "exEn": "Repeated readings down the east-wall inclinometer casing pinpointed a slow shear movement developing twenty-five metres behind the pit slope.",
    "exZh": "东帮测斜仪导管的连续复测锁定了边坡后方二十五米深处正在发展的缓慢剪切位移。"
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
    "defZh": "向注浆固定在钻孔中的同轴电缆发射电脉冲并分析反射波形，从而定位电缆受剪切变形或折弯深度的深层岩土监测技术。时域反射监测经济高效，常用于探测露天边坡、采场上盘及崩落影响区内的岩体剪切带。",
    "exEn": "Technicians pulsed the grouted slope cable during time domain reflectometry checks and spotted a sharp reflection kink at forty metres depth.",
    "exZh": "技术员开展时域反射监测向注浆电缆发射脉冲，在四十米深处捕捉到明显折弯反射峰。"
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
    "defZh": "跨接安装在张拉裂缝、节理或结构裂隙两侧的岩土监测仪表，用于持续量测裂缝的张开、闭合或错动位移。裂缝计广泛应用于露天坡顶、井下矿柱及支护结构表面，为岩体加速失稳提供早期预警。",
    "exEn": "After painting markers across the new pit-crest fissure, geotechs bolted a digital crackmeter across the gap to log hourly opening.",
    "exZh": "在露天坡顶新裂缝旁做好标记后，岩土工程师跨缝安装电子裂缝计逐小时监测张开量。"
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
    "defZh": "前端配一次性钻头的中空全螺纹钢锚杆，可在单次作业中完成钻进并直接留置孔内充当注浆通道与加固筋材。自钻式锚杆特别适用于强破碎、挤压变形或易塌孔围岩，能够克服常规钻孔成孔困难的问题。",
    "exEn": "Because conventional bolt holes collapsed immediately in the wet fault gouge, crews installed grouted self-drilling anchors to secure the arch.",
    "exZh": "常规锚杆孔在湿断层泥中瞬间塌孔，班组改用注浆自钻式锚杆加固拱部围岩。"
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
    "defZh": "地下工程开挖后，受爆破冲击与围岩应力重分布共同作用而在巷道或采场周边形成的破裂、剪胀及强度劣化环带。由于开挖损伤区的岩体强度降低且渗透性增大，它直接影响围岩支护需求与局部渗水特征。",
    "exEn": "Borehole camera checks showed open fractures extending about a metre into the backs, outlining the excavation damage zone around the drive.",
    "exZh": "钻孔电视显示顶板一米深内存在张开裂隙，圈定了巷道周边的开挖损伤区范围。"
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
    "defZh": "地下采场、空区或崩落区周边因区域地应力绕流而形成的压应力显著降低区域。尽管应力阴影区在深井开采中有助于缓解高应力岩爆风险，但结构面法向夹紧力过度丧失往往会诱发围岩松动垮落与采场上盘贫化。",
    "exEn": "Mining the lower orebody first put the hangingwall drive into a stress shadow, reducing clamping forces and causing blocks to loosen.",
    "exZh": "先采下部矿体使上盘巷道落入应力阴影区，夹紧应力减弱并引发局部岩块松动。"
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
    "defZh": "矿体采出后原岩荷载向采空区周边转移，并集中作用于采场端壁、矿柱、长壁工作面前方或崩落边界未采岩体上的高应力。通过优化采场回采顺序与加强支护来管控支承应力，可有效降低挤压大变形、板裂及岩爆风险。",
    "exEn": "As the open stope advanced, rising abutment stress along the end access drive triggered fresh slabbing and required heavier support.",
    "exZh": "随着空场采场推进，端头联络巷道承受的支承应力升高，引发新板裂并需加强支护。"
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
    "defZh": "通常借助赤平投影图开展的几何判别方法，用于检验实测结构面产状与边坡或地下开挖面的空间组合是否满足岩块自由滑移或倾倒的几何条件。运动学分析可在开展极限平衡或数值计算前，快速筛查潜在的平面滑动、楔体失稳与倾倒破坏模式。",
    "exEn": "Before running limit-equilibrium checks, the slope engineer ran a kinematic analysis on mapped joints to screen for daylighting wedges.",
    "exZh": "开展极限平衡验算前，边坡工程师先对编录节理做运动学分析，筛查可能出露的楔体。"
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
    "defZh": "节理或结构面壁面表层岩石的有效单轴抗压强度，现场常采用回弹仪估算，并在结构面存在风化或蚀变时相对完整岩石强度予以折减。它与节理粗糙度系数（JRC）共同构成经典巴顿—班迪斯（Barton-Bandis）结构面抗剪强度准则的核心参数。",
    "exEn": "The geotech tapped a Schmidt hammer along the weathered fracture face to estimate joint compressive strength for the shear calculation.",
    "exZh": "岩土工程师用回弹仪敲测风化裂隙壁面，估算节理面抗压强度以用于抗剪计算。"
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
    "defZh": "岩体力学室内标准试验之一，在向圆柱形岩心试件侧面施加恒定液压围压的条件下持续增加轴向荷载直至试件破坏，以测定岩石在三向应力状态下的力学行为。开展不同围压下的多组三轴压缩试验可拟合完整岩石强度包络线，用于确定莫尔-库仑与霍克-布朗准则参数。",
    "exEn": "The rock-mechanics lab ran a triaxial test series on basalt core cylinders to define the intact strength envelope for numerical modelling.",
    "exZh": "岩石力学实验室对玄武岩岩心开展多组三轴压缩试验，为数值模拟拟合完整岩石强度包络线。"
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
    "defZh": "适用于急倾斜窄矿体的机械化地下空场采矿方法，在间距较小的相邻分段之间布置炮孔，向切割槽方向后退式爆破回采矿石台阶。爆落矿石由下部分段巷道铲运出矿，必要时可从上分段持续溜放废石充填以控制暴露壁面跨度。",
    "exEn": "In the steep narrow vein, crews applied bench stoping between closely spaced sublevels and tipped waste fill progressively from above.",
    "exZh": "在急倾斜窄矿脉中，班组在密距分段间采用台阶空场采矿法，并自上分段持续溜放废石。"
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
    "defZh": "仅依托单一底部凿岩出矿巷道向上钻凿扇形炮孔并逐排后退爆破的地下采矿方法，无需开掘顶部凿岩巷道。上向炮孔后退式采矿法可有效减少采准掘进工程量，常用于急倾斜窄矿脉、上部残矿及不便布置顶部巷道的顶柱回采。",
    "exEn": "Without needing an upper drill drive, crews fired fans of upward rings under uphole retreat to recover the remnant ore block.",
    "exZh": "无需开掘上部凿岩巷道，班组采用上向炮孔后退式采矿法逐排爆破回收了残余矿块。"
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
    "defZh": "针对极薄高品位矿脉采用的高选择性地下采矿方法，将脉旁围岩与薄矿脉分次爆破并分别清理出矿。通过避免废石混入矿石流，分采法虽生产效率较低、人工投入较大，但能显著降低贫化率并保障入选品位。",
    "exEn": "Because the high-grade gold vein was under half a metre wide, miners used resuing to blast waste and ore separately.",
    "exZh": "这条高品位金脉不足半米宽，矿工采用分采法将围岩废石与矿脉分次爆破清理。"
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
    "defZh": "一种经典的支护式地下采矿方法，将矿体按小块段逐次采出并立即架设相互咬合的矩形木方框支架，常配合废石充填以支承松软围岩。尽管现代机械化充填采矿法已基本取代该方法，方框支架采矿法仍是教材中针对极不稳固高品位矿体的代表性范例。",
    "exEn": "During the mining history lecture, the professor showed old photographs of square-set stoping timber frames built inside weak high-grade veins.",
    "exZh": "采矿史课上，教授展示了过去在软弱高品位矿脉中采用方框支架采矿法架设木框的老照片。"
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
    "defZh": "从矿体顶部开始自上而下逐层水平回采的经典地下崩落采矿法，每采完一个分层即允许上覆废石或表岩垮落至铺设的隔离假顶之上。虽然该方法已大多被机械化分段崩落法和自然崩落法替代，但仍是软弱重地压矿体高回采率崩落开采的重要教材案例。",
    "exEn": "In the textbook case study on heavy ground, engineers compared historic top slicing beneath timber mats with modern sublevel caving.",
    "exZh": "在重地压矿体教材案例中，工程师对比了铺设假顶的传统下向分层崩落法与现代分段崩落法。"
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
    "defZh": "在一期采场回采完成并经充填或采取受控崩落措施后，对前期留设用于支承围岩的间柱、底柱或顶柱实施二次回采的作业。由于拆除承压矿柱会引起周边围岩地应力剧烈重分布，矿柱回采前必须开展严谨的应力与稳定性评估。",
    "exEn": "Only after adjacent paste-filled stopes cured fully did the planning team schedule pillar recovery on the central rib pillar.",
    "exZh": "待两侧膏体充填采场完全养护达标后，规划团队才安排对中央间柱实施矿柱回采。"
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
    "defZh": "自然崩落法或盘区崩落法形成拉底空间并从底部持续放矿后，上覆岩体在重力与诱导应力共同作用下逐级破裂并向上自然冒落扩展的过程。利用微震监测和钻孔仪表跟踪崩落扩展进程，有助于确认岩体持续可崩并防范空顶气隙带来的冲击气浪风险。",
    "exEn": "Microseismic sensors and deep extensometers tracked steady upward cave propagation after drawpoints began pulling ore beneath the undercut.",
    "exZh": "拉底下方出矿口开始放矿后，微震传感器和深孔位移计监测到岩体向上稳定崩落扩展。"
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
    "defZh": "在自然崩落法、盘区崩落法或分段崩落法中，对各出矿口放矿量与放矿顺序进行的精细化计划调度与跟踪管理。严格的放矿控制有助于维持崩落面均匀推进、抑制废石过早混入贫化，并降低支承应力异常集中和溃泥风险。",
    "exEn": "Production engineers enforced strict draw control across the extraction level so uneven bogging would not pull waste dilution down early.",
    "exZh": "生产工程师在出矿中段严格执行放矿控制，防止局部超放导致上部废石过早混入。"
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
    "defZh": "超规格大块矿岩相互咬合成拱或潮湿细料黏结架桥，导致出矿口、放矿溜槽或溜矿井内矿石重力自流中断的堵塞现象。处理卡斗属于高风险井下作业，通常需借助远距离遥控钻机、高压水枪或专用二次爆破手段消除，避免人员接近危险眉线区域。",
    "exEn": "When interlocking boulders formed a hang-up high in the drawpoint, the supervisor barricaded the brow and scheduled remote clearance.",
    "exZh": "大块岩块在出矿口上方咬合形成卡斗后，班长立即封闭眉线并安排远程处理。"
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
    "defZh": "自然崩落法、分段崩落法、长壁开采或矿柱失稳等地下采矿活动引起上覆岩层移动并波及地表所造成的下沉盆地或塌陷坑现象。预测与监测地表沉陷影响范围对于保护地表设施、控制地表水灌入井下及划定安全警戒边界至关重要。",
    "exEn": "Surveyors fenced off the predicted subsidence zone around the old cave footprint and moved surface drainage pipes outside the boundary.",
    "exZh": "测量员在预测地表沉陷区周边设障围蔽，并将地表排水管路改迁至警戒边界以外。"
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
    "defZh": "相较邻近含水层渗透性极低、地下水运移十分缓慢的岩土层，如黏土层、粉砂岩或致密页岩。弱透水层常将矿区地下水系统分割为不同水文单元，并可能在露天边坡后缘或地下工程顶板上方滞留较高的孔隙水压力。",
    "exEn": "Drilling showed a thick clay aquitard separating the shallow sand water from deeper rock, trapping higher pressure behind the lower wall.",
    "exZh": "钻探揭露一层厚黏土弱透水层阻隔了上下水力联系，使下部边帮后方滞留较高水压。"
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
    "defZh": "顶底板均受低渗透性隔水层或弱透水层约束、层内地下水水头高于含水层顶板、钻孔揭露时水位会上升至顶板以上的饱水含水层。若未提前疏干降压便在承压含水层附近开挖或将其揭露，易引发自流涌水、露天坑底隆起甚至井下突水事故。",
    "exEn": "Hydrogeologists depressurised the underlying confined aquifer with deep bores before excavating the final bench to prevent pit-floor heave.",
    "exZh": "开挖终了台阶前，水文地质师先打深井为下方承压含水层降压，防止露天坑底隆起。"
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
    "defZh": "地下水沿渗流路径单位长度上的水头损失或水头变化率，是驱动地下水运移的动力指标。在深大露天采坑、尾矿坝体或地下开挖空间周边，过大的水力坡度会增大渗流流速和指向临空面的渗透力，威胁边坡与坝体稳定。",
    "exEn": "Piezometers spaced back from the pit crest showed a steep hydraulic gradient, prompting engineers to add horizontal drains along the toe.",
    "exZh": "坡顶后方渗压计显示当地水力坡度很陡，工程师随即在坡脚增打水平排水孔。"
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
    "defZh": "表征含水层在整个饱水厚度范围内水平导水能力的水文地质参数，等于渗透系数与含水层饱水厚度的乘积。矿山水文地质工程师常依据导水系数设计疏干井网布置并预测矿山涌水量。",
    "exEn": "Because the fractured limestone had high transmissivity, fewer perimeter dewatering bores were needed to lower water levels ahead of mining.",
    "exZh": "裂隙灰岩导水系数较高，矿山只需布设较少周边疏干井即可在开采前有效降水。"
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
    "defZh": "在试验钻孔内按受控流量（定流量或阶梯流量）抽水，并同步观测抽水孔及周边观测孔水位降深与恢复过程的现场水文地质试验。抽水试验用于测定含水层导水系数、储水特征及断层水文边界性质，是矿山疏干排水设计的重要依据。",
    "exEn": "Hydrogeologists ran a seventy-two-hour pumping test on the new bore while logging drawdown across four nearby observation wells.",
    "exZh": "水文地质师对新井开展七十二小时抽水试验，同时记录周边四口观测井的水位降深。"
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
    "defZh": "水在水力坡度驱动下通过多孔土体、裂隙岩体、排土场或尾矿坝体缓慢运移并渗出的现象。监测并截排渗流对于保障边坡与尾矿坝体稳定，以及防止含药剂废水或酸性矿山排水向矿区外迁移均至关重要。",
    "exEn": "Environmental staff inspected the toe drain behind the tailings dam each morning to measure seepage flow and check water clarity.",
    "exZh": "环保人员每天清晨巡查尾矿坝坡脚排水沟，测量渗流流量并检查水质是否浑浊。"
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
    "defZh": "通过一组静态地球化学室内试验，对比岩石或尾矿样品中硫化物氧化的最大产酸潜能与碳酸盐矿物固有的中和能力的方法。酸碱平衡测试可将废石与尾矿划分为潜在产酸岩石和非产酸岩石，为分类排土与酸性矿山排水防控提供依据。",
    "exEn": "Before finalising the waste dump schedule, geochemists ran acid-base accounting on drill samples to separate potentially acid-forming rock from benign waste.",
    "exZh": "确定排土计划前，地球化学师对钻孔样品做了酸碱平衡测试，将产酸岩与无害废石区分开。"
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
    "defZh": "降水或地表水渗透穿过排土场、矿堆、尾矿库或堆浸场的过程中，溶解并携带其中可溶性盐分、金属离子、酸性物质或残余药剂所形成的液体。收集、监测并妥善处理渗滤液，可防止劣质矿山废水污染周边土壤、地表水与含水层。",
    "exEn": "A lined perimeter trench collected acidic leachate seeping from the old waste dump and pumped it to the neutralisation plant.",
    "exZh": "铺设防渗层的周边截水沟收集了旧排土场渗出的酸性渗滤液，并泵送至中和站处理。"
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
    "defZh": "与在采采坑、扰动地表、矿堆、排土场或尾矿设施发生过物理接触，从而可能携带较高悬浮泥沙、盐度或金属离子的降雨径流与渗水。完善的矿山水平衡管理会通过截洪设施将洁净非接触雨水导流外排，仅对接触水进行收集、回用或达标处理。",
    "exEn": "Clean diversion bunds routed hillside runoff around the pit so only dirty contact water flowed into the site storage dams.",
    "exZh": "洁净截洪坝将山坡雨水绕过采坑外排，使只有受扰动的接触水进入矿区蓄水池。"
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
    "defZh": "在矿山复垦与闭坑阶段铺设于排土场、产酸尾矿库或扰动场地表面的工程化多层土石覆盖结构。封场覆盖层（包括低渗透阻隔型覆盖层与干旱区蓄水—蒸发型覆盖层）可有效抑制雨水下渗与氧气进入，并为植被恢复提供稳定基质。",
    "exEn": "During closure earthworks, dozers placed a layered clay-and-topsoil cover system over the reactive waste dump to limit rainfall infiltration.",
    "exZh": "闭坑土方施工期间，推土机在产酸排土场上铺设多层黏土加表土封场覆盖层，抑制雨水下渗。"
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
    "defZh": "法规或标准规定的作业场所空气中有害物质（如呼吸性粉尘、柴油颗粒物或有毒气体）浓度上限，人员在规定接触时间内处于该限值以下通常不会造成职业健康损害。职业卫生人员通过将现场检测结果与职业接触限值对比，验证通风、抑尘与呼吸防护措施是否有效。",
    "exEn": "The hygienist reviewed shift dust samples against the occupational exposure limit before recommending extra water sprays at the crusher.",
    "exZh": "职业卫生专员将当班粉尘采样结果对照职业接触限值后，建议在破碎机旁增设喷雾。"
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
    "defZh": "驾驶或操作矿用卡车、铲运机、推土机及平地机等移动设备时，经座椅或站立平台传导至操作人员全身的机械振动与颠簸冲击。若运输道路凹凸不平或座椅减振失效，长期暴露于较高强度的全身振动会显著增加慢性腰背部及脊柱损伤风险。",
    "exEn": "After grading the corrugated haul ramp and servicing the seat suspension, truck drivers reported far less whole-body vibration.",
    "exZh": "推平搓板路坡道并检修座椅减振后，矿用卡车司机反馈全身振动明显减轻。"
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
    "defZh": "使用气腿式凿岩机、风镐或冲击扳手等手持式冲击或旋转工具时，直接传导至作业人员手部与手臂的局部机械振动。长期反复暴露于高强度手传振动可引起末梢血管、神经及骨关节损伤，临床上统称为手传振动病。",
    "exEn": "Supervisors rotated crew members off the airleg rock drill every hour to reduce prolonged hand-arm vibration during rehabilitation work.",
    "exZh": "班长在支护修复时每小时轮换气腿凿岩工，以减少长时间手传振动暴露。"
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
    "defZh": "针对长班次、夜班倒班、昼夜节律紊乱及偏远矿区轮班制度导致的警觉性下降，系统性识别与管控作业疲劳的安全管理方法。有效的疲劳管理结合合理排班、工作时长限制与最低休息保障、操作人员警觉性监测及鼓励提前报备疲倦的职场文化，防止疲劳引发事故。",
    "exEn": "When the night-shift operator reported feeling drowsy, the supervisor followed site fatigue management procedures and arranged an immediate rest break.",
    "exZh": "夜班司机报备困倦后，班长按现场疲劳管理规程立即为其安排停工休息。"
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
    "defZh": "一种无色、易燃且具有剧毒的矿井有害气体，低浓度时带有典型臭鸡蛋气味，可由有机物腐败、老空区积水或硫化物与酸性水反应产生。由于高浓度硫化氢会迅速麻痹人的嗅觉神经，井下必须依靠电子气体检测仪与可靠通风加以防控。",
    "exEn": "After the gas detector alarmed for hydrogen sulphide near the stagnant old sump, crews withdrew immediately and boosted ventilation.",
    "exZh": "旧积水坑附近气体检测仪报出硫化氢后，班组立即撤离并加大局部通风。"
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
    "defZh": "井下柴油设备尾气排放及含硝酸盐炸药不完全爆轰产生的红棕色强刺激性有毒气体。吸入二氧化氮可损伤深部呼吸道并在接触数小时后诱发迟发性肺水肿，因此充分的通风排烟与气体监测尤为关键。",
    "exEn": "Seeing brown fumes lingering after a damp bench blast, the shotfirer kept crews clear until monitoring confirmed nitrogen dioxide had dispersed.",
    "exZh": "潮湿台阶爆破后仍有红棕色炮烟滞留，爆破员要求人员远离直至测得二氧化氮散尽。"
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
    "defZh": "一种直观的图形化风险分析方法，以某一不希望发生的重大失控事件（风险分析中称顶事件，如冒顶垮塌或井下火灾）为中心，左侧梳理致因威胁与预防控制措施，右侧展示减缓控制措施与潜在后果。矿山企业广泛将领结图分析与关键控制措施管理结合使用，以明确并核查高后果风险的各道防线。",
    "exEn": "Before starting pit-wall rehabilitation, the safety team walked through the rockfall bowtie analysis to verify every preventive and mitigating control.",
    "exZh": "开展边帮治理前，安全团队梳理落石领结图分析，逐项核查预防与减缓措施。"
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
    "defZh": "虽未造成人员伤害、职业病或设备损毁，但在时机或位置稍有差异时便极可能酿成事故的非计划性现场事件。鼓励透明报告并深入调查未遂事件（尤其是高潜在后果事件），有助于矿山在重大事故发生前及时补强安全防线。",
    "exEn": "After a loose spanner fell into a barricaded drop zone, the rigger logged a near miss so crews could review tool tethering.",
    "exZh": "一把扳手坠入围蔽坠落区后，索具工如实上报未遂事件，以便班组复盘工具防坠。"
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
    "defZh": "在主动力源切断后，仍残留在机械设备、悬吊重物、承压液压管路、受压弹簧或高应力岩体中的重力势能、机械能、液压能、气压能、电能或热能。在设备检修与能量隔离过程中，必须先识别、释放或机械锁定全部蓄积能量，以防意外释放伤人。",
    "exEn": "Before unbolting the hydraulic crusher cylinder, the fitter bled the line pressure to release all stored energy safely.",
    "exZh": "拆卸破碎机液压缸前，机修工先给管路泄压，安全释放全部蓄积能量。"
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
    "defZh": "针对接触呼吸性粉尘、噪声、振动或有害化学物质的作业人员开展的系统性职业医学监测计划，涵盖定期肺功能检查、胸部影像筛查、听力测试及生物监测等。职业健康监护既能早期发现职业相关健康异常，也能反馈检验现场职业卫生控制措施是否需要加强。",
    "exEn": "Every year, underground drillers complete lung-function and hearing checks through the mine's health surveillance programme.",
    "exZh": "井下凿岩工每年都按矿山职业健康监护计划完成肺功能检查和听力测试。"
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
    "defZh": "露天矿单个开采台阶坡顶与坡脚之间的垂直高差。台阶高度的确定通常需综合权衡挖掘机作业高度、品位控制选择性、穿孔爆破效率以及局部边坡稳定性。",
    "exEn": "To improve ore selectivity in the narrow vein, mine planners trimmed the bench height in the upper pit pushback.",
    "exZh": "为提高薄矿脉开采选择性，规划人员调低了上部扩帮区的台阶高度。"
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
    "defZh": "露天矿工作台阶或分期扩帮区域内，满足挖掘机装车、矿用卡车调头及安全高效运输所需的最小水平作业宽度。在露天境界优化、分期扩帮排程及坑底收尾设计中，保证足够的最小工作平盘宽度是重要的工程约束条件。",
    "exEn": "Because the vein pinched to under a metre, planners checked the minimum mining width before widening the stope outline to include some waste.",
    "exZh": "矿脉收窄至不足一米，规划人员先核对最小开采宽度，再将采场轮廓外扩纳入部分废石。"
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
    "defZh": "在现有露天矿工作台阶底盘向下爆破并开挖的初始下沉沟槽，用于开辟下一新工作台阶并为后续台阶正常开采创造自由面。由于开段沟四周受围岩夹制较强且常处于坑内低洼处，其爆破设计与排水控制通常比常规台阶爆破要求更高。",
    "exEn": "Once the sump was pumped dry, drillers collared a confined drop cut in the pit floor to open the next bench.",
    "exZh": "集水坑抽干后，钻机班组在坑底开凿受限开段沟，以开辟下一新工作台阶。"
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
    "defZh": "露天矿运输坡道上设置的急转折返段，使矿用卡车改变行驶方向并继续沿可控坡度上下矿坑。当边帮空间、地质条件或采坑几何形态不便布置连续螺旋坡道时常采用折返道，但其会降低行车速度并加剧轮胎磨损。",
    "exEn": "Loaded haul trucks slowed to a crawl around the tight switchback while the grader kept the inner corner smooth and drained.",
    "exZh": "重载卡车在急弯折返道减速慢行，平地机同时保持内侧弯道平整排水。"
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
    "defZh": "矿岩或土体在未经爆破与开挖扰动的原状状态下所占的一立方米体积，是露天矿土石方工程量计量与剥离计划的常用体积单位。实方通常与爆破铲装后体积膨胀形成的松方（虚方，LCM）相对照使用。",
    "exEn": "At month end, surveyors compared drone pickups against the design surface to reconcile every bank cubic metre excavated by the contractor.",
    "exZh": "月末测量员将无人机实测面与设计面对比，核对承包商开挖的每一实方工程量。"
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
    "defZh": "矿岩或土体经爆破或开挖破碎后，因块体间产生空隙而导致松散体积相对原状体积增大的比例或系数。合理选取松散系数对核算矿用卡车车厢容积、矿堆方量及排土场总容积至关重要。",
    "exEn": "When calculating how many truck loads the blasted bench would take, the engineer applied the granite's swell factor to convert bank volume.",
    "exZh": "核算爆后台阶需多少车次拉运时，工程师按花岗岩松散系数将实方换算为松方。"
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
    "defZh": "断层、节理、层面或楔体交线等倾斜地质结构面在露天采场台阶坡面或边帮上露头临空的几何状态。当不利结构面顺坡出露且其倾角小于边坡角、大于结构面摩擦角时，岩体失去坡脚约束，便具备发生平面或楔体滑动的运动学条件。",
    "exEn": "Mapping along the freshly cut batter showed a dipping shale fault daylighting above the ramp, prompting immediate toe reinforcement.",
    "exZh": "新削坡面编录发现一条倾斜页岩断层在坡道上方出露，现场立即加固坡脚。"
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
    "defZh": "堆筑于不稳定露天边坡或排土场坡脚处的块石或废石反压结构，通过增加坡脚自重和抗滑阻力来抑制边坡滑动变形。在坡脚具备布置空间的情况下，设置坡脚反压体是保护运输坡道、硐口或采场高帮的常用边坡治理措施。",
    "exEn": "After radar showed steady movement on the weathered south wall, trucks dumped competent waste rock to build a slope buttress at the toe.",
    "exZh": "雷达测得风化南帮持续位移后，卡车在坡脚倾倒坚硬废石堆筑坡脚反压体。"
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
    "defZh": "修筑于露天采场或排土场上游外围的排水沟渠或堤沟组合设施，用于在天然地表径流进入矿区扰动范围前将其拦截并引排至安全区域。有效截排外部雨水可减少边坡和排土场冲刷、降低孔隙水压力，并减少需要管理的矿区接触水总量。",
    "exEn": "Before the wet season hit, dozers cleared silt and rocks from the upslope diversion drain so storm runoff would bypass the pit.",
    "exZh": "雨季来临前，推土机清除了上游截洪沟内的淤泥碎石，使暴雨径流绕开采坑。"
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
    "defZh": "松散干燥的破碎矿岩或颗粒物料在自然堆积状态下保持稳定而不发生滑塌或滚落的最大水平倾角。在露天矿中，安息角决定了排土场作业边坡及矿堆在未整形复垦前的自然堆积坡面形态。",
    "exEn": "Freshly tipped waste rock settled along its natural angle of repose before dozers later battered the dump slope down for rehabilitation.",
    "exZh": "新排废石先按自然安息角堆积，待后期复垦时再由推土机削坡放缓。"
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
    "defZh": "矿用卡车在平坦排土平台上按网格紧邻卸放单个料堆，随后由推土机推平并压实形成薄层的排土作业方式。与沿高边坡边缘倾倒相比，堆垛排土可减轻粗细块石离析、抑制空气与水分进入潜在产酸废石，并降低排土边缘作业风险。",
    "exEn": "Trucks switched to paddock dumping across the flat waste lift so dozers could compact the reactive sulphide rock into thin layers.",
    "exZh": "卡车在平坦排土平台改用堆垛排土，便于推土机将产酸废石推平压实成薄层。"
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
    "defZh": "排土场或矿堆台阶正在向前推进的卸载坡顶边缘区域，矿用卡车在此倒车直接向坡面倾倒，或距边缘一定距离提前卸载再由推土机推排。由于新排散体易发生沉降或塌肩，排土前沿必须设置安全挡墙、加强裂缝巡检并严格执行现场作业规程。",
    "exEn": "Before directing haul trucks to reverse, the dozer operator inspected the tip head for fresh crest cracks and dressed the safety bund.",
    "exZh": "引导卡车倒车卸料前，推土机司机先巡查排土前沿有无新裂缝并修整安全挡墙。"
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
    "defZh": "在闭路磨矿流程中，经水力旋流器或筛分设备分级后返回磨矿机重新磨碎的粗粒返砂量，通常以占新给矿量的百分比表示。维持合理的循环负荷有助于提高磨矿效率，并减少有用矿物的过磨损失。",
    "exEn": "When cyclone underflow thickened, the metallurgist checked the ball mill's circulating load to make sure coarse ore was not overloading the sump.",
    "exZh": "旋流器底流变稠时，选矿工程师核查球磨机循环负荷，防止粗粒返砂压满泵池。"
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
    "defZh": "载金炭完成解吸后，通过酸洗除垢并在低氧再生窑中受控加热去除有机污染物，以恢复贫炭吸附活性的选厂工序。良好的活性炭再生可维持炭浸法（CIL）或炭浆法（CIP）流程的吸金速率，减少尾矿中的可溶金损失。",
    "exEn": "After acid washing cleared scale from the barren carbon, operators fed it through the kiln for thermal carbon regeneration.",
    "exZh": "酸洗清除贫炭结垢后，操作工将其送入再生窑完成高温活性炭再生。"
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
    "defZh": "针对难处理金矿石或浮选金精矿的一种生物预处理工艺，利用嗜酸氧化菌在充气搅拌槽内分解包裹金粒的黄铁矿、毒砂等硫化物矿物。硫化物晶格被氧化破坏后，微细粒金得以充分暴露，从而在后续氰化浸出工序中获得较高回收率。",
    "exEn": "Because fine gold sat locked inside arsenopyrite, the plant fed flotation concentrate through aerated bio-oxidation tanks before cyanidation.",
    "exZh": "由于微细粒金被毒砂包裹，选矿厂先将浮选精矿送入充气生物氧化槽再氰化。"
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
    "defZh": "在高温炉内将金属精矿、沉淀物或电积金泥与熔剂共同熔融，利用密度与化学性质差异使熔融金属与熔渣分离的火法冶金过程。在金矿选厂中，冶炼室通过熔炼浇铸产出合质金锭，再送往精炼厂进一步提纯。",
    "exEn": "Wearing full aluminised heat gear in the gold room, technicians mixed dried cathode sludge with fluxes and charged the furnace for smelting.",
    "exZh": "冶炼室技术员穿戴隔热护具，将烘干金泥与熔剂拌匀后装炉开展熔炼。"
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
    "defZh": "通过高压将矿浆或尾矿浆泵入覆有滤布的滤室，挤出滤液并截留低含水率滤饼的机械固液分离设备。压滤机广泛用于矿山精矿脱水、膏体充填站尾砂过滤以及干排尾矿制备。",
    "exEn": "Operators washed the clogged cloths on the concentrate filter press after moisture checks showed the copper cake coming out too wet.",
    "exZh": "水分检测显示铜精矿滤饼偏湿后，操作工及时清洗了压滤机堵塞的滤布。"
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
    "defZh": "沿尾矿坝坝顶布设多个小口径放矿支管并轮换开启，使尾矿浆均匀排入库内的尾矿排放方式。分散放矿有利于形成宽阔、排水良好的尾矿干滩，并将澄清水池推离坝体，从而提升尾矿坝运行稳定性。",
    "exEn": "The TSF operator closed the eastern valves and opened northern outlets so spigotting would push the pond back towards the centre.",
    "exZh": "尾矿库操作工关闭东侧阀门并开启北侧支管，通过分散放矿将水池推回库区中央。"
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
    "defZh": "修建于尾矿库或蓄水坝周边或坝端的工程泄流通道，用于在极端强降雨工况下安全排泄库内超额洪水。合理设计的溢洪道与安全超高共同保障水体不会漫顶冲刷坝体。",
    "exEn": "During the pre-cyclone audit, civil engineers walked the rock-lined spillway to confirm no debris or bushes blocked the overflow channel.",
    "exZh": "热带气旋来临前排查时，土木工程师巡检块石溢洪道，确认泄流渠内无杂物堵塞。"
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
    "defZh": "铺设并焊接于尾矿库底、堆浸场垫层及工艺水池或蒸发池底部的极低渗透性高分子合成防渗片材，最常见材质为高密度聚乙烯（HDPE）。防渗土工膜可有效阻隔含药剂工艺水或高盐废水向下覆土层和地下水渗漏。",
    "exEn": "Quality technicians spark-tested every welded seam across the new geomembrane liner before placing protective sand over the process pond floor.",
    "exZh": "铺设工艺水池底保护砂层前，质检员对新铺防渗土工膜的每道焊缝做了电火花检测。"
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
    "defZh": "施加高压迫使苦咸水或高盐矿井水透过半透膜，从而截留溶解盐类与杂质并产出淡水（产水）的膜法水处理技术。干旱偏远矿区广泛采用反渗透水处理站制备生活饮用水及低盐工艺用水，同时配套处置浓缩盐水。",
    "exEn": "Operators flushed the scaled membranes at the camp reverse osmosis plant after salt levels crept up in the bore water feed.",
    "exZh": "井水原水盐度升高后，操作工及时冲洗了营地反渗透水处理站结垢的膜组件。"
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
    "defZh": "向酸性矿山排水或选矿矿浆中投加生石灰或熟石灰，以提高水体 pH 值并使溶解重金属生成氢氧化物沉淀的常用矿山水处理与调浆工艺。在金矿氰化浸出中，石灰投加还用于维持矿浆碱性环境，防止产生剧毒氰化氢气体。",
    "exEn": "When seepage pH dipped after heavy rain, the treatment plant stepped up lime neutralisation to precipitate dissolved metals cleanly.",
    "exZh": "暴雨后渗水 pH 值下降，水处理站随即加大石灰中和投药量以沉淀溶解重金属。"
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
    "defZh": "表征水样中能够通过微孔滤膜的全部溶解性无机盐类、矿物质及少量溶解有机物总浓度的水质指标。在高盐地下水矿区，监测总溶解固体对评估设备腐蚀、选矿药剂消耗、反渗透脱盐负荷及环保排放合规十分关键。",
    "exEn": "Environmental technicians checked total dissolved solids in the salty pit water before approving it for haul-road dust suppression.",
    "exZh": "环保技术员先测高盐坑水的总溶解固体，确认符合要求后再批准用于道路抑尘。"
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
    "defZh": "水样经标准滤膜过滤后截留在滤膜上的未溶解固体颗粒（如粉砂、黏土、细岩粉及悬浮有机物）烘干后的质量浓度。矿山常在沉淀池、澄清设施及外排口监测总悬浮固体，以检验沉降处理效果并防止浑浊径流污染下游水体。",
    "exEn": "After storm runoff turned the sediment pond murky, environmental staff held discharge until total suspended solids dropped back down.",
    "exZh": "暴雨径流令沉淀池变浑后，环保人员暂缓外排，直至总悬浮固体重新降下来。"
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
    "defZh": "露天台阶或地下台阶爆破穿孔时，炮孔底部特意超出设计台阶底盘标高向下多钻的附加深度，以确保底部矿岩充分破碎。炮孔超深不足易残留难挖的根底，超深过大则会浪费炸药并损伤下部台阶上部岩体与坡顶。",
    "exEn": "Because the excavator kept hitting hard floor humps along the toe, the blast engineer added slightly more sub-drill on the next shot.",
    "exZh": "挖掘机频频在坡脚遇到难挖根底，爆破工程师在下一轮爆破中略微增加了炮孔超深。"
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
    "defZh": "爆破地震波传播经过监测点时，岩土介质质点振动所达到的最大瞬时速度，是国际和国内通用的爆破振动强度核心评价指标。矿山通过布设测振仪监测质点峰值振速，以保护邻近露天边坡、井下巷道、尾矿坝及周边建构筑物安全。",
    "exEn": "Blast technicians downloaded geophone records from the nearby tailings dam to check peak particle velocity after the large pit firing.",
    "exZh": "大型露天爆破后，爆破技术员下载邻近尾矿坝测振仪数据，核查质点峰值振速。"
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
    "defZh": "沿开挖最终轮廓线布置间距较密、装药量较轻的周边炮孔，并在爆破起爆顺序末尾起爆以使围岩沿设计轮廓平滑剪断的控制爆破技术。光面爆破广泛应用于地下掘进工作面与边坡修整作业，可显著减少超挖与爆破损伤，降低撬毛和支护工作量。",
    "exEn": "Using lightly charged perimeter holes for smooth blasting left a clean arched profile along the decline with far less scaling needed.",
    "exZh": "周边孔采用轻装药光面爆破后，斜坡道拱部轮廓整齐，后续撬毛量明显减少。"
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
    "defZh": "爆破后在露天台阶或地下掘进工作面底板上形成的爆落矿岩堆积体。爆堆的形态、松散程度及前冲抛掷距离直接影响挖掘机或铲运机的铲装效率、满斗率以及矿石贫化控制。",
    "exEn": "After gases cleared, the loader operator watered down the dusty muckpile before tramming in to bog the freshly blasted round.",
    "exZh": "炮烟排尽后，铲运机司机先向多尘爆堆洒水降尘，再进场对新爆落的矿岩出渣。"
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
    "defZh": "矿用卡车或铲运机完成一次完整装运作业循环所需的总时间，涵盖调车对位、装车、重车运行、排队卸载及空车返回等环节。通过改善道路维护、优化调度与合理车铲配比来缩短运输循环时间，可直接提升矿山运能。",
    "exEn": "Dispatch opened a closer waste tip on the west side, trimming five minutes off each truck's average haul cycle time.",
    "exZh": "调度在西侧启用了更近的排土点，使每台卡车的平均运输循环时间缩短了五分钟。"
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
    "defZh": "矿用卡车车厢、铲运机铲斗或提升箕斗在单趟作业中实际装载的矿岩质量。现代矿山普遍借助车载称重系统实时监控有效载荷，既避免欠载造成运能浪费，也防止超载引发轮胎、车架及制动系统过早损毁与安全隐患。",
    "exEn": "Seeing repeated overload alarms on the dispatch screen, the supervisor asked the excavator operator to trim one bucket off each truck's payload.",
    "exZh": "调度屏频报超载后，班长请挖掘机司机每车少装一斗，将卡车有效载荷控回合理区间。"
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
    "defZh": "在计划日历时间或排班时间内，凿岩台车、挖掘机、铲运机或矿用卡车等矿山设备处于机械完好、随时可投入作业状态（未因计划检修或故障停机）的时间占比。现场常将设备可用率与设备利用率结合跟踪，以衡量车队可靠性并编制生产计划。",
    "exEn": "Shifting major pump overhauls into planned maintenance windows raised underground loader equipment availability across the quarter.",
    "exZh": "将大泵大修纳入计划检修窗口后，本季度井下铲运机的设备可用率明显提升。"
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
    "defZh": "以由托辊支承、电动滚筒驱动的环形强化橡胶输送带连续运送破碎矿石或废石的散料输送设备。带式输送机广泛用于破碎与堆场系统、长距离地表运输廊道以及大型地下斜坡道运输，可在高运量工况下显著降低卡车运距与柴油排放。",
    "exEn": "A belt patrol fitter spotted a seized roller along the overland belt conveyor and scheduled an isolated replacement before the rubber tore.",
    "exZh": "巡检机修工在长距离带式输送机上发现卡死托辊，及时安排隔离更换以防撕带。"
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
    "defZh": "布置在已圈定矿体边界之外的勘探钻探工程，用于验证矿化体沿走向、倾向深部或倾伏方向是否继续延伸。与在已知范围内提高置信度的加密钻探不同，外推钻探的核心目标是扩大矿体边界并实现资源量增储。",
    "exEn": "Encouraging gold intercepts at the northern boundary prompted geologists to rig up step-out drilling fifty metres further along strike.",
    "exZh": "北侧边界见矿良好，地质师随即沿走向再向外推进五十米部署外推钻探。"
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
    "defZh": "富矿柱轴线、褶皱枢纽或结构面交线等线状地质要素沿其倾伏方向与水平面之间的向下夹角。在受构造控制的硬岩金矿中，准确掌握富矿体倾伏角对布置深部找矿钻孔与规划地下矿山开拓方向尤为关键。",
    "exEn": "Once oriented core confirmed the high-grade shoot's steep northern plunge, geologists aimed the next deep exploration fan further north.",
    "exZh": "定向岩心确认富矿柱向北陡倾的倾伏角后，地质师将下一排深孔靶区北移。"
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
    "defZh": "赋存于更宽大矿脉、剪切带或含矿构造内部、矿石品位显著富集的柱状或板状高品位矿化段。在硬岩金矿中，富矿柱常受断层转折端、褶皱转折带或构造交汇部位控制，往往直接决定采场布置与矿山经济效益。",
    "exEn": "Underground mapping traced a rich quartz ore shoot plunging down the shear bend, guiding where planners positioned the next sublevels.",
    "exZh": "井下编录追索到沿剪切带转折端向下延伸的石英富矿柱，指导了下一分段布置。"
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
    "defZh": "在造山构造运动过程中，深部变质成矿热液沿区域断层与剪切带运移沉淀形成的一类重要构造控制型硬岩金矿床。造山型金矿是西澳大利亚与维多利亚州等地的主要金矿类型，多以石英—碳酸盐脉及蚀变围岩矿脉形式产出，常沿构造倾伏方向具有较强深部延伸性。",
    "exEn": "Because this orogenic gold deposit followed narrow, steeply dipping shear veins, geologists relied heavily on structural mapping to stay on ore.",
    "exZh": "该造山型金矿赋存于陡倾窄剪切脉内，地质师高度依赖构造编录来紧跟矿脉。"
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
    "defZh": "在矿业三维软件中由相互连接的三角网构建而成的数字曲面或封闭实体，用于表达地质界线、矿体包络面、断层、露天境界或井下开挖空间。封闭矿体三维线框模型用于约束块体模型体积，确保品位估值严格限定在地质解译边界内。",
    "exEn": "Before running block estimation, the resource geologist closed every open triangle along the faulted orebody wireframe in the modelling software.",
    "exZh": "块体估值前，资源地质师在软件中修补完断层矿体三维线框模型上的所有缺口。"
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
    "defZh": "在矿产资源量估算中，依据一致的岩性、构造产状、蚀变特征、风化程度及品位分布规律对矿床划分出的三维地质单元。合理划分地质域可在空间插值过程中防止高品位矿化信息被人为涂抹扩散至无矿围岩中。",
    "exEn": "Because the oxidised shear carried a different grade distribution from fresh basalt, geologists modelled each zone as a separate geological domain.",
    "exZh": "氧化剪切带与新鲜玄武岩品位分布不同，地质师将两者划为独立的地质域分别建模。"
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
    "defZh": "在开展资源量建模之前，将原始钻孔中长短不一的化验样段按样长加权（必要时结合体积密度加权）合并为等长规则样段的数学处理步骤。样品组合可确保各数据点具有一致的样长支撑尺度，避免不均匀采样长度对统计分析、变异函数及克里金估值权重产生偏差。",
    "exEn": "Before building variograms from irregular drill assays, the resource geologist ran one-metre downhole compositing across every mineralised interval.",
    "exZh": "用长短不一的钻孔化验数据拟合变异函数前，资源地质师先对矿化段做了等长样品组合。"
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
    "defZh": "块体模型品位估值中常用的确定性空间插值方法，按周边钻孔组合样到目标块体距离的倒数幂次分配权重，距离越近的样品权重越高。由于原理直观且不依赖拟合变异函数，反距离加权法常用于早期资源估算或作为克里金法估值的独立交叉校核。",
    "exEn": "As an independent sanity check on the kriged block model, the geologist ran inverse distance weighting using the same drillhole composites.",
    "exZh": "为对克里金块体模型做独立交叉校核，地质师用同一批钻孔组合样跑了反距离加权法。"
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
    "defZh": "在给定截止品位、最小开采宽度和几何约束条件下，利用计算机对地质块体模型进行分析以生成经济合理地下采场形态的规划过程，行业内常使用 Mineable Shape Optimizer（MSO）等商业软件完成。优化输出的采场形态仅构成初步经济方案，仍需完成岩土稳定性校核、通道布置与生产排程后才能形成获批的采场设计。",
    "exEn": "After metal prices and mining costs were updated, the planning engineer re-ran stope optimisation before checking geotechnical stability on each shape.",
    "exZh": "更新金属价格与采矿成本后，规划工程师重跑采场优化，再逐一核查各形态稳定性。"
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
    "defZh": "在地下采场主排生产炮孔起爆之前，沿采场全高与全宽先行爆破形成的窄长初始空腔（通常依托切割天井向外扩槽形成），为后续矿石爆破提供首个自由面和碎胀补偿空间。在空场采矿法中，能否顺利拉通采场切割槽至关重要，若补偿空间不足，后续生产排孔将难以有效崩矿。",
    "exEn": "Production drillers fired the raise-side holes first to open a clean stope slot before charging the main production rings.",
    "exZh": "生产班组先爆破切割天井旁炮孔拉通采场切割槽，随后才对主排生产炮孔装药。"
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
    "defZh": "地下斜坡道的倾斜陡缓程度，通常以垂直高差与水平距离之比、百分比或倾角表示，决定了巷道每掘进单位长度所能延深的垂高。较陡的坡度可缩短斜坡道掘进总长度，较缓的坡度则更利于重车爬坡、降低设备发热与损耗，具体设计坡度取决于矿山车型与设计标准。",
    "exEn": "Surveyors checked the laser profile every cut so the heading held its design decline gradient and kept haul trucks climbing smoothly.",
    "exZh": "测量员每循环核对激光断面，确保掘进保持设计斜坡道坡度以利卡车平稳爬坡。"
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
    "defZh": "已由斜坡道、中段通道及沿脉采准巷道等开拓与采准工程揭露并完成前期准备、可供后续生产凿岩与采场回采的地下矿块储备。保持合理的采准矿量缓冲，有助于地下矿山在遇到围岩条件变化、涌水或设备延误导致掘进放缓时维持生产排程弹性。",
    "exEn": "Keeping several months of developed ore ahead of stoping gave planners flexibility when wet fault ground slowed one decline heading.",
    "exZh": "提前备足数月采准矿量，使一条斜坡道遇含水断层放缓时规划团队仍有调度余地。"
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
    "defZh": "新喷射混凝土在施工后初期养护阶段所增长的强度，受配合比、速凝剂掺量、围岩温度及喷层厚度等因素影响。地下矿山通常依据现场认可的检测方法而非仅凭等待时间来核验早期强度，并在达到现场支护规程规定的要求后方允许人员返回新喷掘进工作面。",
    "exEn": "Before clearing crews to re-enter the freshly sprayed heading, the technician tested penetration resistance to verify shotcrete early strength.",
    "exZh": "放行人员重返新喷掘进工作面前，技术员实测贯入阻力以核验喷射混凝土早期强度。"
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
    "defZh": "金刚石钻探取心过程中，完整岩心在钻取卸荷时自然断裂成一叠紧密排列、常呈马鞍状薄饼片的现象。岩土工程师通常将岩心饼化视为原岩应力相对完整岩石强度偏高的定性警示信号，不过钻进操作因素也可能促成该现象。",
    "exEn": "Seeing fresh granite core breaking into thin saddle-shaped wafers, the geologist logged core discing and alerted geotechs to likely high stress.",
    "exZh": "看到新鲜花岗岩岩心碎成薄马鞍片后，地质师记录岩心饼化并提示岩土团队关注高应力。"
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
    "defZh": "区域地应力绕过开挖空间、尖角、钻孔或地质不规则部位发生重分布时，在局部边界区域产生高于原岩应力的应力集聚现象。当局部集中应力接近或超过围岩强度时，可能诱发板裂、剥落甚至岩爆，因此开挖断面形态与布置方位是岩土设计的重要考量。",
    "exEn": "Rounding off the sharp pillar corner during excavation helped ease local stress concentration and curbed fresh spalling along the drive.",
    "exZh": "开挖时将矿柱尖角修圆，有效缓解了局部应力集中并抑制了巷道帮部新剥落。"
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
    "defZh": "岩石力学室内常用标准试验之一，对由钻孔岩心切割而成的薄圆盘试件沿直径方向施加径向压缩荷载，直至试件沿受压直径方向劈裂破坏。由于脆性岩石直接拉伸试验操作困难，工程上广泛采用巴西劈裂试验估算完整岩石的间接抗拉强度。",
    "exEn": "The laboratory technician loaded thin sandstone core discs edge-on in the compression frame to run a Brazilian test for tensile strength.",
    "exZh": "实验员将砂岩岩心薄圆盘立放压机中做巴西劈裂试验，以估算岩石抗拉强度。"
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
    "defZh": "岩石在构造变形或沉积作用过程中天然形成的几何形态与软弱面特征，包括节理、断层、剪切带、褶皱、面理和层理等。在矿山工程中，地质构造的位置、产状与充填物特征既控制矿体形态，也深刻影响露天边坡与地下开挖空间的稳定性。",
    "exEn": "Before setting the new stope strike, geotechs mapped every major geological structure along the sublevel drive to spot potential hangingwall wedges.",
    "exZh": "确定新采场走向前，岩土工程师编录了分段巷道内的主要地质构造以排查上盘楔体。"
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
    "defZh": "岩体沿断层面相对错动研磨并伴随化学蚀变所形成的极细粒、松软富黏土碎裂物质。断层泥通常抗剪强度很低，且可形成低渗透性阻水带，易在岩面后方滞留地下水直至开挖揭露。",
    "exEn": "Soft, wet fault gouge squeezed from the shoulder as the heading advanced, prompting immediate mechanised scaling and shotcreting.",
    "exZh": "掘进推进时帮肩挤出软弱潮湿的断层泥，现场随即安排机械撬毛并立即喷射混凝土。"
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
    "defZh": "在地下掘进工作面完成支护后、喷射混凝土覆盖岩面之前，由矿山地质师或岩土工程师系统观察并绘制（或通过摄影测量记录）暴露岩面的岩性、矿脉、蚀变、断层及节理产状的工作。工作面地质编录为品位控制、地质模型更新及围岩支护评估提供关键一手资料。",
    "exEn": "Working strictly beneath bolted backs before shotcrete went on, the geologist sketched the vein contacts and joints during face mapping.",
    "exZh": "地质师严格站在已支护顶板下、赶在喷浆前完成工作面地质编录，绘出矿脉与节理。"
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
    "defZh": "用 X 射线激发样品并检测其发射的特征次级 X 射线，从而识别元素种类并估算含量的分析技术。室内及便携式 X 射线荧光分析仪广泛用于伴生指示元素快速筛查与岩性编录，但受探测深度较浅和检出限限制，便携式设备不能替代具备资质实验室的规范化验用于金品位报告。",
    "exEn": "In the core shed, the geologist scanned altered drill chips with a portable XRF unit for quick pathfinder checks ahead of lab assays.",
    "exZh": "在岩心库里，地质师先用便携式 X 射线荧光分析仪扫测岩屑筛查指示元素，再等化验结果。"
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
    "defZh": "预期可回收金属销售收入恰好抵消开采、选矿、管理及销售等全部相关成本所需的最低矿石品位。不同矿山和规划阶段纳入的成本项目（如矿山开拓费或维持性资本支出）可能不同，因此引用盈亏平衡截止品位时必须明确其成本口径。",
    "exEn": "When planning the new underground level, engineers evaluated each stope against the break-even cut-off grade to ensure it covered full costs.",
    "exZh": "规划新井下中段时，工程师按盈亏平衡截止品位核验各采场，确保收益覆盖全部成本。"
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
    "defZh": "在矿山开拓或爆破等前期成本已经发生或不可避免时，仅计入后续尚未发生的增量成本（如运输、选矿与销售费用）所算得的较低截止品位。当选矿厂存在富余处理能力时，边际截止品位常用于判断已爆落矿岩或掘进副产矿石的去向，但各矿山对相关术语的叫法可能有所差异。",
    "exEn": "Because the development heading had already been blasted and the mill had spare capacity, trucks hauled ore above marginal cut-off grade for processing.",
    "exZh": "掘进矿岩已爆落且选厂有富余产能，卡车便将高于边际截止品位的矿石拉去选矿。"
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
    "defZh": "在采矿规划中，指为追求短期收益而只挑采矿床中品位最高的部分、并在缺乏合理后续回收方案的情况下遗弃仍具经济价值的低品位矿石的做法，可能导致剩余资源呆滞损失。它区别于基于全矿服务年限统筹制定的截止品位策略；在矿区俗语中，英文 high-grading 有时也指盗窃高品位矿石标本。",
    "exEn": "The planning manager rejected the shortcut schedule because chasing only the richest veins amounted to high-grading and would strand adjacent ore.",
    "exZh": "规划经理否决了只采富脉的短期方案，因为这种采富弃贫的做法会让邻近矿石报废。"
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
    "defZh": "在已支护的地下分段凿岩巷道内，使用深孔凿岩台车沿矿体横断面按扇形或环形布置钻凿一排排放射状生产炮孔的凿岩方式。各排炮孔依次装药并向采场切割槽方向起爆，具体排距、孔底距及倾角均需结合矿山岩体条件与采场几何形态设计。",
    "exEn": "Standing under bolted backs in the upper sublevel, the longhole crew completed ring drilling across fifteen metres of ore strike.",
    "exZh": "凿岩班组在已支护的上部分段内完成扇形中深孔凿岩，覆盖了十五米矿体走向。"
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
    "defZh": "勘探钻孔或生产炮孔在钻进过程中因开孔定位误差、钻具弯曲以及倾斜岩石面理或地质接触面影响，随孔深增加而逐渐偏离设计方位角、倾角与轨迹的现象。在深孔采矿法中，严重的钻孔偏斜会导致爆破块度不均、矿石损失及上下盘贫化，也是制约分段高度设置的重要因素之一。",
    "exEn": "Downhole surveys caught serious drillhole deviation along the steep foliation, so drillers added stabiliser rods to keep production rings on line.",
    "exZh": "钻孔测斜发现陡倾面理引发严重钻孔偏斜，钻工随即加装扶正器保证炮孔精准。"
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
    "defZh": "衡量矿山现场直接生产支出的单位成本指标（常以每盎司或每吨计价金属的 C1 现金成本或总现金成本表示），涵盖采矿、选矿、矿区管理及精炼等日常运营费用，有时会扣减副产品收入（即计入副产品抵扣）。由于现金成本通常不含维持性资本支出、总部管理费及多项非经营性费用，其口径窄于全维持成本（AISC），且各企业具体计入项目可能存在差异。",
    "exEn": "Lower power tariffs and smoother mill throughput trimmed unit cash cost this quarter, even before sustaining capital was tallied.",
    "exZh": "电价下调叠加选厂运行平稳，使本季度单位现金成本在计入维持性支出前便已回落。"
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
    "defZh": "在现金成本与全维持成本（AISC）等矿业单位成本核算中，将铜、银等伴生副产品金属的销售收入从总成本中扣减后再除以主金属产量的会计调整做法。当伴生金属收入较高时，副产品抵扣会显著拉低主金属的账面单位成本，甚至出现负值，但这并不会改变矿山实际的采选生产成本。",
    "exEn": "Strong silver revenue from the copper concentrate provided a sizeable by-product credit that lowered the operation's reported copper unit cost.",
    "exZh": "铜精矿中伴生白银收入可观，经副产品抵扣后明显拉低了账面铜单位成本。"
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
    "defZh": "在采矿作业中未能采出、遗留在矿柱或爆堆内，或因误判而被运往排土场的经济可采矿石。不同于会直接拉低选厂入选品位的矿石贫化，矿石损失往往不会改变入磨品位，若不结合采场测量和生产对账，通常更难被及时察觉。",
    "exEn": "Cavity scans revealed unblasted ore clinging to the footwall corner, explaining the higher ore loss recorded during monthly reconciliation.",
    "exZh": "空区扫描发现下盘拐角残留未崩落矿石，解释了月度对账中偏高的矿石损失。"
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
    "defZh": "利用导爆管延期雷管或电子雷管，使各炮孔或各排炮孔按设计起爆顺序以极短时间间隔依次起爆的爆破技术。与齐发爆破相比，微差爆破能够逐次形成新的自由面、改善爆破块度，并有助于控制爆破振动和减轻对保留岩壁的损伤。",
    "exEn": "Programming staggered milliseconds into the electronic detonators for delay blasting broke the hard granite finer while keeping nearby wall vibration down.",
    "exZh": "用电子雷管编排毫秒间隔实施微差爆破，既把硬花岗岩爆得更碎，又压低了边帮振动。"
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
    "defZh": "澳大利亚等国的偏远矿区广泛采用的用工与通勤模式，员工乘飞机往返居住城市与矿区，在矿区营地集中住宿并连续工作一个班期后，再飞回家休整。具体排班周期因矿山与岗位而异，并需配套疲劳管理及职业健康安全计划共同实施。",
    "exEn": "Working a fly-in fly-out roster, the senior engineer handed over open tasks at camp before boarding the Tuesday charter flight home.",
    "exZh": "执行飞进飞出轮班制的高级工程师在营地交接完工作后，搭乘周二包机飞回家休整。"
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
    "defZh": "通过对比卫星对同一区域多次雷达过境回波的相位差，在大范围内监测毫米级地表位移变化的遥感技术。矿山常将合成孔径雷达干涉测量与地面监测手段配合使用，用于长期跟踪区域地表沉陷、露天采场高帮变形、以及排土场和尾矿坝体变形，但其监测效果受重访周期、植被覆盖及地表剧烈扰动影响。",
    "exEn": "Quarterly InSAR satellite maps picked up gentle settlement across the old tailings embankment well before cracks appeared on the crest.",
    "exZh": "季度合成孔径雷达干涉测量卫星图早在坝顶开裂前，就捕捉到了旧尾矿坝的微弱沉降。"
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
    "defZh": "源于 Fukuzono 蠕变破坏模型的边坡监测分析方法，在边坡进入加速变形阶段时，将实测位移速度的倒数随时间绘制成曲线。随着变形速率加快，反速度曲线趋向时间横轴，可辅助岩土团队结合现场触发行动响应计划（TARP）研判加速趋势，但该方法不能确定性地预测失稳时刻。",
    "exEn": "As west-wall radar velocities climbed, the geotech plotted the inverse velocity method trend alongside the site TARP to guide pit evacuation.",
    "exZh": "西帮雷达位移速率加快时，岩土工程师绘出反速度法曲线，配合触发行动响应计划指导撤离。"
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
    "defZh": "露天台阶爆破过程中，矿岩在炸药能量作用下产生隆起与抛掷并最终形成爆堆时所发生的三维水平及垂向位移。通过实测或模拟爆破位移，矿山地质师可将爆前圈定的矿岩界线校正至爆后实际位置，帮助挖掘机减少矿石损失与贫化。",
    "exEn": "Geologists placed wireless monitors inside the bench blast to measure blast movement and shift the post-blast dig lines accurately.",
    "exZh": "地质师在台阶爆破中埋设无线监测球，实测爆破位移以精准校正爆后矿岩界线。"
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
    "defZh": "开挖在陡峭岩坡、露天采场高帮或运输道路切坡坡脚处的沟槽（常配合低矮碎石挡墙），用于在落石进入作业区或行车道前拦截坠落、弹跳或滚落的岩块。落石拦截沟的宽度、深度及清渣频次取决于边坡高度、台阶几何形态和现场落石风险评估。",
    "exEn": "After overnight rain shook loose pebbles from the batter, an excavator cleaned the roadside catchment ditch so its rockfall capacity stayed full.",
    "exZh": "夜间降雨震落坡面碎石后，挖掘机及时清理路旁落石拦截沟，确保拦石容积充足。"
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
    "defZh": "矿山地质师依据露天台阶或采掘分层上的品位控制钻探与爆破数据圈定的三维矿岩块段，明确标示各块段的类别与去向（如高品位矿石、低品位矿堆或排土场）。采掘块段通常通过现场撒线插旗或导入挖掘机导航系统进行标识，指导铲装作业准确实现矿岩分采。",
    "exEn": "Following the GPS outline on screen, the excavator dug the high-grade dig block cleanly before stepping over to the waste polygon.",
    "exZh": "挖掘机司机紧盯屏幕上的定位边界，先干净挖完高品位采掘块段，再转入废石区。"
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
    "defZh": "在露天矿最终边帮附近实施的控制爆破作业，通常采用较密孔网、较小装药量及合理微差延期起爆，以采出紧邻最终边帮的最后一条矿岩带并减轻爆破后裂损伤。靠帮爆破常与预裂爆破配合使用，有助于保持设计的台阶坡面角与安全平台宽度。",
    "exEn": "Along the final eastern batter, crews ran lightly charged trim blasting so the catch berm stayed full width with minimal backbreak.",
    "exZh": "沿东侧终了坡面，班组实施轻装药靠帮爆破，既减少后裂又保住了安全平台宽度。"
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
    "defZh": "利用无人机、航空平台或手持相机拍摄多角度重叠影像，经解算重建具有真实尺度的三维地表或岩面模型的测量技术。在露天矿和地下矿中，摄影测量广泛用于地形测绘、矿堆方量核查，以及在人员不进入暴露岩面下方的情况下开展采场高帮与工作面结构面产状编录。",
    "exEn": "Rather than standing beneath the steep highwall, the geotech flew a drone for photogrammetry and mapped joint orientations safely from the office.",
    "exZh": "岩土工程师未靠近陡峭采场高帮，而是用无人机做摄影测量，回办公室安全解译节理产状。"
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
    "defZh": "专用于存放特定矿化岩石的地表矿堆，这类岩石品位高于边际经济门槛、但低于当前选矿厂优先入选截止品位，需与废石分开堆存。单独堆存低品位矿石可使选矿厂优先处理高品位矿石，同时保留在矿山服务中后期或经济条件改善时重新装运入选的选择权。",
    "exEn": "Dispatch sent the marginal ore to the low-grade stockpile so the mill could process richer stope feed first and reclaim it later.",
    "exZh": "调度将边际矿石送往低品位矿堆，让选矿厂优先处理富矿，待后期再行回取。"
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
    "defZh": "在尾矿库开始排放尾矿之前先行修筑的工程化土石坝体，为尾矿库（TSF）提供初始库容及基础断面形态。在矿山运营期间，后续各期上游式、下游式或中线式加高子坝均需随尾矿面上升而超前分期筑高。",
    "exEn": "Earthworks contractors compacted engineered rockfill and clay core layers to finish the starter embankment before the mill began discharging tailings.",
    "exZh": "在选矿厂开始排尾前，土方承包商分层压实石料与黏土心墙，建成了尾矿库初期坝。"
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
    "defZh": "依据尾矿库（TSF）或蓄水坝一旦失事可能对人员生命、周边社区、基础设施及生态环境造成的潜在影响严重程度所划分的级别。需要明确的是，后果等级衡量的是潜在破坏后果而非失事概率，并决定该设施在法规或行业框架下须满足的设计、监测与治理标准。",
    "exEn": "Because a highway and river lay downstream, engineers designed the new tailings dam to the strict monitoring rules of its consequence category.",
    "exZh": "因下游临近公路和河流，工程师严格按该尾矿库对应后果等级的监测标准开展设计。"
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
    "defZh": "铺设在尾矿库（TSF）库底或坝基下方的工程化排渗网络，通常由透水碎石料层、反滤土工布与打孔集水管组成，用于安全导排渗水。良好的库底排渗有助于降低尾矿堆积体及坝体内浸润线、促进尾砂固结、提升坝体稳定性，并将收集的渗水回输至工艺水循环系统。",
    "exEn": "Clear seepage flowed steadily from the underdrainage collection pipe, showing the base filter was lowering the phreatic surface inside the tailings dam.",
    "exZh": "库底排渗集水管持续流出清水，表明底部反滤系统正有效降低尾矿坝内浸润线。"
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
    "defZh": "球磨机或半自磨机（SAG）等筒式磨机的理论临界转速，在此转速下最外层磨矿介质和矿石会因离心力紧贴筒壁衬板随筒体整周旋转，不再发生泻落或抛落冲击。生产中磨机均需在低于临界转速的区间运行，使磨矿介质持续提升跌落以有效粉碎矿石，具体工作转速取决于磨机直径与衬板设计。",
    "exEn": "Operators kept the variable-speed SAG drive well below mill critical speed so the charge cascaded properly instead of centrifuging against the liners.",
    "exZh": "操作工将变频半自磨机转速控在磨机临界转速以下，让矿石与钢球正常抛落而非贴壁空转。"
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
    "defZh": "利用光学成像、X 射线透射、激光或电磁等传感器识别破碎矿块的特征差异，并通过高压气流喷嘴或机械分流装置在矿石进磨前将无矿废石（部分工况下为矿石）精准抛出的自动化预选工艺。当矿石与脉石具备可识别的物理特征差异时，采用传感器矿石分选可提高入磨品位，并减少磨矿能耗、用水量与尾矿排量。",
    "exEn": "Installing X-ray sensor-based ore sorting ahead of the ball mill ejected barren host rock early and lifted mill head grade noticeably.",
    "exZh": "在球磨机前增设 X 射线传感器矿石分选，提前抛出无矿围岩并显著提高了入选品位。"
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
    "defZh": "不添加钢球等外部磨矿介质、完全依靠粗大矿块自身在大型旋转筒体内相互冲击和研磨来粉碎矿石的磨矿设备。与半自磨机（SAG）相比，自磨机可省去钢球消耗，但对入选矿石硬度与给矿粒度分布变化的敏感度更高。",
    "exEn": "When softer weathered ore reduced coarse rock media, operators watched throughput closely in the autogenous grinding mill to avoid grinding slowdown.",
    "exZh": "软风化矿石导致粗矿块介质减少时，操作工紧盯自磨机处理量以防磨矿效率下滑。"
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
    "defZh": "对历史上已堆存的老尾矿进行重新采掘或水力回采并再次选冶加工，以回收早期选矿工艺未能充分提取或在当前金属价格下具备经济价值的残留金或其他金属的作业。尾矿再选也有助于将历史遗留尾矿转存至符合现代工程与环保标准的尾矿库（TSF）中。",
    "exEn": "Hydraulic monitors slurried legacy gold tailings from the old paddock and pumped them to the modern plant for tailings retreatment.",
    "exZh": "水枪将老尾矿库中的历史含金尾矿冲成矿浆，泵送至新选矿厂开展尾矿再选。"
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
    "defZh": "选矿厂完成全部回收工序后，随最终尾矿排出的物料中所残留的有用金属含量。选矿工程师将尾矿品位（适用时分别监测固体尾渣与液相组分）与入选品位对照分析，可持续掌握选矿回收率并及时排查浸出、吸附或浮选环节的金属损失。",
    "exEn": "When shift assays showed a sudden rise in soluble tailings grade, the metallurgist checked activated carbon levels across the leach tanks.",
    "exZh": "当班化验显示液相尾矿品位骤升后，选矿工程师立即核查各浸出槽的活性炭浓度。"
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
    "defZh": "湿法冶金中经浸出或活性炭解吸后含有已溶解目标金属、正待送往活性炭吸附、溶剂萃取或电积等回收工序的工艺溶液。经提取目标金属后金属浓度显著降低的回用液体则相应称为贫液。",
    "exEn": "Clear gold-bearing pregnant solution drained from the base of the leach pad into the lined pond before pumping to the carbon columns.",
    "exZh": "澄清含金贵液从堆浸场底部排入防渗池，随后泵送至活性炭吸附柱回收金。"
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
    "defZh": "难处理硫化金矿石或浮选金精矿的一种高温热预处理工艺，通常在沸腾焙烧炉等设备内通入空气或氧气加热，将包裹金粒的硫化物矿物氧化为多孔焙砂并脱除碳质物，以利后续氰化浸出提金。由于焙烧会产生二氧化硫及可能含砷的烟气，现代焙烧设施必须配套专门的烟气净化与环保治理系统。",
    "exEn": "Refractory sulphide concentrate passed through the fluidised-bed furnace for roasting while off-gases routed through scrubbers to capture sulphur dioxide safely.",
    "exZh": "难处理硫化精矿经沸腾炉焙烧脱硫除碳，同时烟气全部进入洗涤塔安全脱除二氧化硫。"
  },
  // =========================================================================
  // 260 New Terms (expansion batches 1-7, Winnie-reviewed 2027-01-02)
  // =========================================================================
  {
    "abbr": "",
    "aliases": [
      "Vent Bag",
      "Vent Duct",
      "Ventilation Tubing",
      "导风筒",
      "通风管道"
    ],
    "category": "underground",
    "defEn": "Flexible or rigid tubing used in auxiliary ventilation to deliver fresh air to, or exhaust contaminated air from, a blind heading. It is suspended along the back or shoulder of an excavation and extended as development advances.",
    "defZh": "用于局部通风的柔性或刚性管道，负责向独头掘进工作面输送新鲜风流或抽出污风。风筒通常悬挂在巷道顶板或肩部，并随掘进推进不断延伸。",
    "exEn": "The jumbo operator stopped tramming and called the ventilation crew to repair a torn ventilation duct near the heading.",
    "exZh": "凿岩台车操作工停止行车，联系通风班修补掘进工作面附近破损的风筒。",
    "en": "Ventilation Duct",
    "id": "ventilation-duct",
    "zh": "风筒"
  },
  {
    "abbr": "",
    "aliases": [
      "Hoist Skip",
      "Ore Skip",
      "提升箕斗"
    ],
    "category": "underground",
    "defEn": "A heavy steel container guided within a mine shaft and raised by a hoist to transport broken ore or waste rock to the surface. Skips are loaded at underground stations and normally discharge automatically at the headframe.",
    "defZh": "在竖井中沿罐道运行、由提升机牵引的重型钢制容器，用于将爆破后的矿石或废石提升至地表。箕斗在井下装载站装矿，通常在井架处自动卸载。",
    "exEn": "Shaft maintenance technicians inspected the skip discharge gate before resuming ore hoisting on the night shift.",
    "exZh": "竖井维修技师在夜班恢复矿石提升前，仔细检查了箕斗的卸载闸门。",
    "en": "Skip",
    "id": "skip",
    "zh": "箕斗"
  },
  {
    "abbr": "",
    "aliases": [
      "Turnout Bay",
      "Pull-out Bay",
      "避车硐室",
      "会车硐室"
    ],
    "category": "underground",
    "defEn": "A widened excavation mined at regular intervals along a single-lane decline or haulage drive to allow opposing vehicles to pass safely. Passing bays improve traffic flow and reduce congestion during underground haulage.",
    "defZh": "沿单车道斜坡道或运输平巷每隔一定距离开挖的加宽硐室，用于供对向行驶的车辆安全会车。错车硐室可提升行车效率，减少井下运输拥堵。",
    "exEn": "The light vehicle driver pulled into the nearest passing bay and dipped the headlights while the loaded haul truck climbed past.",
    "exZh": "矿用轻型车驾驶员驶入最近的错车硐室并调至近光灯，等待满载矿用卡车上坡通过。",
    "en": "Passing Bay",
    "id": "passing-bay",
    "zh": "错车硐室"
  },
  {
    "abbr": "",
    "aliases": [
      "Drawpoint Brow",
      "Stope Brow",
      "出矿口眉线",
      "采场眉线"
    ],
    "category": "underground",
    "defEn": "The rock edge or corner forming the transition between the back of a drawpoint drive and the open stope above. Because it experiences high stress concentration and blast damage, the brow typically requires reinforced ground support.",
    "defZh": "出矿进路顶板与上方采空区交接处的岩体边缘转角部位。由于该处易产生应力集中和爆破损伤，眉线通常需要加强围岩支护。",
    "exEn": "The geotechnical engineer noticed fresh cracking along the drawpoint brow and recommended installing additional cable bolts before bogging resumed.",
    "exZh": "岩土工程师发现出矿口眉线出现新裂缝，建议增打锚索后再恢复出矿。",
    "en": "Brow",
    "id": "brow",
    "zh": "眉线"
  },
  {
    "abbr": "",
    "aliases": [
      "Escapeway Raise",
      "Ladder Compartment",
      "行人梯子间"
    ],
    "category": "underground",
    "defEn": "A dedicated vertical or steeply inclined compartment within a shaft or raise fitted with ladders and rest landings for personnel travel and emergency egress. Ladderways are separated from hoisting or rock-pass compartments to protect users.",
    "defZh": "竖井或天井内专门设置梯子与休息平台的垂直或陡倾隔间，供人员通行及紧急逃生使用。梯子间与提升或溜井隔间相互隔离，以保障人员安全。",
    "exEn": "Emergency response officers inspected the ladderway landings and handrails between levels to confirm unobstructed access to the secondary egress.",
    "exZh": "应急管理人员检查了中段间的梯子间平台和扶手，确认通往第二安全出口畅通无阻。",
    "en": "Ladderway",
    "id": "ladderway",
    "zh": "梯子间"
  },
  {
    "abbr": "",
    "aliases": [
      "Rock Discontinuity",
      "Structural Plane",
      "岩体结构面",
      "不连续面"
    ],
    "category": "rockmass",
    "defEn": "Any mechanical break or plane of weakness within a rock mass, including joints, faults, bedding planes, and foliation, that exhibits low or zero tensile strength. The orientation and spacing of discontinuities strongly control rock mass stability.",
    "defZh": "岩体中抗拉强度极低或为零的各类力学破裂面或软弱面，包括节理、断层、层理和面理等。结构面的产状和间距对岩体稳定性起关键控制作用。",
    "exEn": "During face mapping, the geologist recorded a steeply dipping discontinuity intersecting the heading back that could form a loose wedge.",
    "exZh": "地质师在工作面地质编录时，记录了一条切割掘进工作面顶板的陡倾结构面，可能形成松动楔体。",
    "en": "Discontinuity",
    "id": "discontinuity",
    "zh": "结构面"
  },
  {
    "abbr": "c",
    "aliases": [
      "Rock Cohesion",
      "Apparent Cohesion",
      "粘聚力",
      "内聚力"
    ],
    "category": "rockmass",
    "defEn": "The component of shear strength in a rock mass, soil, or discontinuity that exists independently of normal stress across the failure plane. Together with friction angle, cohesion defines shear resistance in the Mohr-Coulomb criterion.",
    "defZh": "岩体、土体或结构面在破坏面上不依赖于法向应力而独立存在的抗剪强度分量。黏聚力与内摩擦角共同决定了莫尔-库仑准则下的抗剪阻力。",
    "exEn": "Lab testing showed that clay infill sharply reduced the discontinuity cohesion, prompting the engineer to revise the slope stability model.",
    "exZh": "室内试验表明黏土充填物显著降低了结构面黏聚力，促使工程师修正边坡稳定性模型。",
    "en": "Cohesion",
    "id": "cohesion",
    "zh": "黏聚力"
  },
  {
    "abbr": "",
    "aliases": [
      "Angle of Internal Friction",
      "Shear Friction Angle",
      "摩擦角"
    ],
    "category": "rockmass",
    "defEn": "A measure of the frictional resistance to sliding along a rock discontinuity or within a granular material under applied normal stress. Higher surface roughness and interlocking mineral grains generally produce a larger friction angle.",
    "defZh": "表征岩石结构面或散体材料在法向应力作用下抵抗滑动摩擦能力的力学参数。表面越粗糙、矿物颗粒嵌锁越紧密，内摩擦角通常越大。",
    "exEn": "Because the sheared foliation planes were smooth and graphitic, the geotechnical engineer assigned a lower friction angle in the wedge analysis.",
    "exZh": "由于剪切面理光滑且含石墨，岩土工程师在楔体分析中采用了较低的内摩擦角。",
    "en": "Friction Angle",
    "id": "friction-angle",
    "zh": "内摩擦角"
  },
  {
    "abbr": "",
    "aliases": [
      "Cable Bolt Anchor",
      "Barrel and Wedges",
      "夹片锁具",
      "锚具"
    ],
    "category": "rockmass",
    "defEn": "A tapered steel collar and segmented gripping wedges installed on the protruding end of a cable bolt against its bearing plate. As load increases or the strand is tensioned, the wedges tighten inside the barrel to lock the bolt.",
    "defZh": "安装在锚索外露端并紧贴锚杆托盘的锥形钢套与分瓣夹片组合件。当荷载增大或张拉钢绞线时，夹片在套筒内楔紧从而锁固锚索。",
    "exEn": "The bolting crew verified that every barrel and wedge sat flush against the bearing plate after tensioning the intersection cable bolts.",
    "exZh": "支护班在张拉交叉口锚索后，逐一确认锚索锁具均紧贴锚杆托盘。",
    "en": "Barrel and Wedge",
    "id": "barrel-and-wedge",
    "zh": "锚索锁具"
  },
  {
    "abbr": "",
    "aliases": [
      "Accelerator",
      "Setting Accelerator",
      "速凝剂"
    ],
    "category": "rockmass",
    "defEn": "A chemical admixture dosed at the nozzle during spraying to make shotcrete set and gain early strength rapidly. It reduces sloughing from overhead surfaces and helps stabilise freshly exposed ground sooner.",
    "defZh": "在喷射过程中于喷嘴处添加的化学外加剂，用于促使喷射混凝土迅速凝结并获得早期强度。它可减少顶板喷层脱落，加快新揭露围岩的稳定。",
    "exEn": "The sprayer operator adjusted the shotcrete accelerator dosing pump after observing slight sagging on the wet backs.",
    "exZh": "湿喷台车操作工发现潮湿顶板喷层轻微下坠后，随即调整了喷射混凝土速凝剂的加药泵。",
    "en": "Shotcrete Accelerator",
    "id": "shotcrete-accelerator",
    "zh": "喷射混凝土速凝剂"
  },
  {
    "abbr": "",
    "aliases": [
      "De-stress Blasting",
      "Pre-conditioning Blasting",
      "应力释放爆破"
    ],
    "category": "rockmass",
    "defEn": "A controlled blasting technique used in highly stressed, brittle rock masses to fracture the immediate excavation zone and shift peak stresses further into the surrounding rock. It is applied to reduce rockburst risk around headings and pillars.",
    "defZh": "在高应力脆性岩体中采用的控制爆破技术，通过使开挖面附近岩体产生裂隙，将峰值应力向围岩深部转移。该方法常用于降低掘进工作面和矿柱周边的岩爆风险。",
    "exEn": "Following heightened microseismic activity near the shaft pillar, the engineering team implemented destress blasting ahead of the development face.",
    "exZh": "竖井保安矿柱附近微震活动加剧后，工程团队在掘进工作面前方实施了卸压爆破。",
    "en": "Destress Blasting",
    "id": "destress-blasting",
    "zh": "卸压爆破"
  },
  {
    "abbr": "",
    "aliases": [
      "Slake Test",
      "耐崩解性试验",
      "崩解试验"
    ],
    "category": "rockmass",
    "defEn": "A laboratory index test that measures a rock's resistance to weakening and disintegration when subjected to cycles of wetting, drying, and gentle tumbling in water. It is commonly used to assess shales, mudstones, and weathered rock.",
    "defZh": "通过将岩样在水中进行浸湿、烘干和轻度翻滚循环，测定岩石抵抗软化和崩解能力的室内指标试验。该试验常用于评价页岩、泥岩及风化岩石的稳定性。",
    "exEn": "The geotechnical engineer ordered a slake durability test on footwall siltstone samples before selecting surface support for the wet decline.",
    "exZh": "岩土工程师在为潮湿斜坡道选择表面支护前，对下盘粉砂岩样品安排了耐崩解试验。",
    "en": "Slake Durability Test",
    "id": "slake-durability-test",
    "zh": "耐崩解试验"
  },
  {
    "abbr": "",
    "aliases": [
      "Ductile Shear Zone",
      "Brittle-Ductile Shear Zone",
      "构造剪切带"
    ],
    "category": "geology",
    "defEn": "A tabular zone of intensely deformed rock where differential movement has been accommodated across a width rather than a single sharp fracture. Shear zones often host hydrothermal mineralisation and present weak, foliated ground conditions.",
    "defZh": "岩石发生强烈变形的板状构造带，相对错动分布在一定宽度范围内，而非局限于单一清晰破裂面。剪切带常赋存热液矿化，且易形成软弱片理化围岩。",
    "exEn": "Core logging revealed intensely foliated chloritic rock, confirming the drillhole had intersected the main shear zone controlling gold mineralisation.",
    "exZh": "岩心编录发现了强烈片理化的绿泥石岩，证实钻孔已揭露控制金矿化的主剪切带。",
    "en": "Shear Zone",
    "id": "shear-zone",
    "zh": "剪切带"
  },
  {
    "abbr": "",
    "aliases": [
      "Quartz Vein",
      "Mineral Vein",
      "石英脉"
    ],
    "category": "geology",
    "defEn": "A sheet-like body of crystallised minerals precipitated from fluids circulating through open fractures or fissures in host rock. Veins commonly consist of quartz or carbonate and may carry economic concentrations of gold or base metals.",
    "defZh": "由流体沿赋矿围岩裂隙运移并沉淀结晶形成的板状矿物集合体。矿脉常以石英或碳酸盐为主，并可能富集具有经济价值的金或贱金属。",
    "exEn": "The mine geologist traced the laminated quartz vein across the heading face to update the ore boundary for the next blast.",
    "exZh": "矿山地质师在掘进工作面追踪层状石英矿脉的延伸，以更新下一循环爆破的矿岩界线。",
    "en": "Vein",
    "id": "vein",
    "zh": "矿脉"
  },
  {
    "abbr": "",
    "aliases": [
      "岩层褶皱",
      "褶曲"
    ],
    "category": "geology",
    "defEn": "A bend or wave-like curvature in originally planar rock layers caused by ductile deformation under tectonic compression. Recognising fold geometry helps geologists predict where folded orebodies thicken, repeat, or change dip direction.",
    "defZh": "原本平直的岩层在构造挤压下发生塑性变形而形成的弯曲或波状起伏。识别褶皱形态有助于地质师预测褶曲矿体的增厚、重复或倾向变化。",
    "exEn": "Mapping along the drive confirmed that the orebody wrapped around a tight fold hinge, explaining the sudden change in dip.",
    "exZh": "沿平巷地质编录证实矿体绕过紧密褶皱转折端，解释了矿层倾角突然变化的原因。",
    "en": "Fold",
    "id": "fold",
    "zh": "褶皱"
  },
  {
    "abbr": "",
    "aliases": [
      "Dike",
      "Intrusive Dyke",
      "岩墙",
      "侵入岩脉"
    ],
    "category": "geology",
    "defEn": "A tabular body of igneous rock that intruded across pre-existing rock layers or geological structures along fractures. In mining, barren dykes frequently cut across orebodies, causing local dilution and abrupt changes in rock mass quality.",
    "defZh": "岩浆沿裂隙切穿原有岩层或地质构造侵入冷凝形成的板状火成岩体。在采矿中，无矿岩脉常穿切矿体，造成局部贫化和岩体质量突变。",
    "exEn": "Production planners adjusted the stope wireframe after drilling intersected a barren dolerite dyke cutting diagonally across the ore zone.",
    "exZh": "钻探在矿带中揭露一条斜穿而过的无矿辉绿岩岩脉后，生产计划员随即调整了采场线框模型。",
    "en": "Dyke",
    "id": "dyke",
    "zh": "岩脉"
  },
  {
    "abbr": "CRM",
    "aliases": [
      "Standard",
      "Assay Standard",
      "标样",
      "标准样品"
    ],
    "category": "geology",
    "defEn": "A homogenised sample with a well-characterised element concentration and documented uncertainty, inserted routinely into assay batches to verify laboratory accuracy. Monitoring results against expected values forms a core part of geological Quality Assurance and Quality Control (QA/QC).",
    "defZh": "元素含量已知且不确定度经过严格定值的均匀样品，按规定比例插入化验批次以检验实验室分析准确度。对照标准值监控化验结果是地质质量保证与质量控制的核心环节。",
    "exEn": "When a certified reference material returned results outside tolerance, the database geologist placed the entire assay batch on hold for re-analysis.",
    "exZh": "当某件标准物质化验结果超出允许误差后，数据库地质师立即冻结整批样品并安排复测。",
    "en": "Certified Reference Material",
    "id": "certified-reference-material",
    "zh": "标准物质"
  },
  {
    "abbr": "FA",
    "aliases": [
      "Fire Assaying",
      "火法试金",
      "火试金"
    ],
    "category": "geology",
    "defEn": "A classical metallurgical analytical method in which a pulverised sample is fused with flux and lead oxide to collect precious metals into a metallic button for measurement. It is widely regarded as the benchmark technique for determining gold and platinum-group elements.",
    "defZh": "将磨细样品与熔剂及氧化铅一起高温熔融，把贵金属捕集至金属扣中再行测定的经典冶金分析方法。该方法广泛被视为测定金及铂族元素的基准手段。",
    "exEn": "The exploration geologist submitted coarse-gold core samples for fire assay rather than portable X-ray fluorescence to obtain reliable grade estimates.",
    "exZh": "勘探地质师将含粗粒金的岩心样品送做火试金分析而非便携式荧光扫描，以获得可靠品位数据。",
    "en": "Fire Assay",
    "id": "fire-assay",
    "zh": "火试金分析"
  },
  {
    "abbr": "",
    "aliases": [
      "Core Box",
      "Drill Core Tray",
      "岩心盒"
    ],
    "category": "geology",
    "defEn": "A partitioned plastic, metal, or wooden box used to store, transport, and display cylindrical rock core recovered from diamond drilling in depth order. Each tray is labelled with the drillhole identifier and depth interval for logging and archiving.",
    "defZh": "带有分格的塑料、金属或木质箱体，用于按孔深顺序存放、运输和展示金刚石钻探取出的圆柱状岩心。每个岩心箱均标注钻孔编号和孔深区间，便于编录和归档。",
    "exEn": "Field technicians placed depth marker blocks inside every core tray before photographing the core on the logging rack.",
    "exZh": "现场技术员在岩心架上拍照前，将孔深标记块整齐放入每个岩心箱内。",
    "en": "Core Tray",
    "id": "core-tray",
    "zh": "岩心箱"
  },
  {
    "abbr": "",
    "aliases": [
      "Det Cord",
      "爆破导爆索"
    ],
    "category": "production",
    "defEn": "A flexible plastic-sheathed tube filled with a high-velocity explosive core used to initiate explosive charges or link blastholes together. It detonates almost instantaneously along its length and is often used in pre-split blasting or secondary blasting.",
    "defZh": "外包柔性塑料护套、内填高爆速炸药药芯的起爆器材，用于起爆炸药装药或连接各炮孔。导爆索沿全长近乎瞬时传爆，常用于预裂爆破或二次爆破。",
    "exEn": "The shotfirer tied the detonating cord trunkline cleanly along the pre-split row and inspected every knot before clearing the bench.",
    "exZh": "爆破员沿预裂孔排整齐绑扎导爆索主线，并在清场撤离台阶前逐一检查接头。",
    "en": "Detonating Cord",
    "id": "detonating-cord",
    "zh": "导爆索"
  },
  {
    "abbr": "",
    "aliases": [
      "Non-Electric Tube",
      "Signal Tube",
      "非电导爆管"
    ],
    "category": "production",
    "defEn": "A hollow plastic tube internally dusted with a reactive explosive powder that transmits a low-energy shock wave to initiate a non-electric detonator. Because the reaction stays contained inside the tube, it does not disrupt surrounding explosive columns.",
    "defZh": "内壁涂覆少量反应性药粉的空心塑料管，通过传递低能量冲击波来起爆非电雷管。由于反应封闭在管内进行，不会破坏周围炮孔装药柱。",
    "exEn": "After connecting the surface delays, the blast crew verified that no shock tube leads had been kinked or crushed by equipment.",
    "exZh": "连接地表微差延时后，爆破班检查确认所有导爆管均未被设备压坏或弯折。",
    "en": "Shock Tube",
    "id": "shock-tube",
    "zh": "导爆管"
  },
  {
    "abbr": "",
    "aliases": [
      "Blast Primer",
      "Explosive Primer",
      "起爆体"
    ],
    "category": "production",
    "defEn": "An assembly consisting of a detonator inserted into a high-explosive booster or sensitive cartridge used to initiate a main blasting agent such as Ammonium Nitrate Fuel Oil (ANFO) or emulsion. Proper primer placement helps achieve reliable detonation and uniform fragmentation.",
    "defZh": "将雷管装入高能起爆药柱或敏感药卷中构成的组合体，用于起爆铵油炸药或乳化炸药等主装药。合理安放起爆药包有助于确保可靠爆轰和均匀爆破块度。",
    "exEn": "The charge-up operator lowered the primer to the blasthole toe before pumping emulsion explosive up the column.",
    "exZh": "装药工先将起爆药包下放至炮孔底部，再沿孔柱向上泵送乳化炸药。",
    "en": "Primer",
    "id": "primer",
    "zh": "起爆药包"
  },
  {
    "abbr": "",
    "aliases": [
      "Button Bit",
      "Tricone Bit",
      "Diamond Bit",
      "钎头",
      "凿岩钻头"
    ],
    "category": "production",
    "defEn": "The cutting or crushing tool attached to the front of a drill string that breaks rock at the bottom of a borehole. Common mining designs include carbide button bits for percussive drilling, tricone bits for rotary blastholes, and diamond-impregnated bits for coring.",
    "defZh": "安装在钻杆前端用于破碎孔底岩石的切削或冲击工具。矿山常见类型包括冲击凿岩用柱齿钻头、牙轮钻机用三牙轮钻头及取心用金刚石钻头。",
    "exEn": "When penetration rates dropped sharply in fresh basalt, the driller pulled the rods and swapped out a worn drill bit.",
    "exZh": "在新鲜玄武岩中钻进速度骤降后，钻工提出钻杆并更换了磨损严重的钻头。",
    "en": "Drill Bit",
    "id": "drill-bit",
    "zh": "钻头"
  },
  {
    "abbr": "",
    "aliases": [
      "Asset Utilisation",
      "Utilisation Rate",
      "机械利用率"
    ],
    "category": "production",
    "defEn": "The proportion of available time or total calendar time during which a piece of mining equipment is actively performing productive work. Tracking equipment utilisation alongside equipment availability helps identify operational delays such as shift-change losses or queuing.",
    "defZh": "矿山设备在可用时间或总日历时间内实际从事有效生产作业所占的比例。将设备利用率与设备可用率结合分析，有助于识别交接班损失或排队等待等运行延误。",
    "exEn": "The dispatch supervisor reviewed fleet data and noticed truck equipment utilisation fell because excavators waited for blast clearance.",
    "exZh": "调度主管查看车队数据后发现，因挖掘机等待爆破清场，矿用卡车的设备利用率明显下降。",
    "en": "Equipment Utilisation",
    "id": "equipment-utilisation",
    "zh": "设备利用率"
  },
  {
    "abbr": "",
    "aliases": [
      "Pre-Start Check",
      "Walk-Around Inspection",
      "开机前检查",
      "班前检查"
    ],
    "category": "production",
    "defEn": "A structured visual and functional safety check completed by an operator before starting a vehicle or piece of mobile plant at the beginning of a shift. It verifies brakes, steering, fire suppression, fluids, and structural defects so faults are tagged out before operation.",
    "defZh": "操作工在每班启动车辆或移动设备前进行的规范化目视与功能安全检查。班前点检涵盖制动、转向、灭火系统、油液及结构缺陷，确保故障设备先挂牌停用再维修。",
    "exEn": "During the pre-start inspection, the loader operator spotted a leaking hydraulic hose and immediately tagged the machine out for maintenance.",
    "exZh": "装载机操作工在班前点检中发现液压软管渗油，立即对设备挂牌停用并报修。",
    "en": "Pre-Start Inspection",
    "id": "pre-start-inspection",
    "zh": "班前点检"
  },
  {
    "abbr": "",
    "aliases": [
      "Capital Payback",
      "Payback Time",
      "回收期"
    ],
    "category": "production",
    "defEn": "The length of time required for a mining project's cumulative net cash flows to recover its initial capital expenditure. Investors review the payback period alongside Net Present Value (NPV) and Internal Rate of Return (IRR) to judge capital exposure.",
    "defZh": "矿山项目累计净现金流收回初始资本性支出所需的时间长度。投资方通常将投资回收期与净现值和内部收益率结合评估，以衡量资金风险暴露周期。",
    "exEn": "The feasibility study showed that staging the pit expansion shortened the payback period by delaying major plant upgrades.",
    "exZh": "可行性研究表明，通过推迟选厂大型改造并分期扩帮，项目的投资回收期得以缩短。",
    "en": "Payback Period",
    "id": "payback-period",
    "zh": "投资回收期"
  },
  {
    "abbr": "",
    "aliases": [
      "Safety Bund",
      "Road Bund",
      "路缘安全挡墙"
    ],
    "category": "openpit",
    "defEn": "A continuous embankment of loose rock or earth built along the outer edge of haul ramps, active benches, and dump tip heads to prevent mobile equipment from travelling over the drop-off. Windrow height and integrity are routinely inspected as a critical traffic control.",
    "defZh": "沿运输坡道外侧、作业台阶边缘和排土前沿堆筑的连续松散岩土堤坝，用于防止移动设备冲出陡坎。挡车土堤的高度和完整性属于需定期巡检的关键交通安全控制措施。",
    "exEn": "The open-pit supervisor directed a grader and loader to rebuild a slumped windrow along the main ramp before reopening truck traffic.",
    "exZh": "露天采场主管安排平地机和装载机修复主运输坡道塌陷的挡车土堤后，才重新放行卡车。",
    "en": "Windrow",
    "id": "windrow",
    "zh": "挡车土堤"
  },
  {
    "abbr": "UPL",
    "aliases": [
      "Final Pit Limit",
      "最终开采境界",
      "露天矿境界"
    ],
    "category": "openpit",
    "defEn": "The maximum economic spatial boundary of an open-pit mine determined through pit optimisation using geological, geotechnical, metallurgical, and financial inputs. Mining beyond the ultimate pit limit would normally generate incremental costs exceeding ore revenue.",
    "defZh": "综合地质、岩土、选矿及经济参数，通过露天境界优化确定的露天矿最大经济开采空间边界。超出最终露天境界继续开采，增量成本通常会高于矿石收益。",
    "exEn": "After updating slope angles and metal prices, the planning engineer ran a new optimisation that shifted the ultimate pit limit eastward.",
    "exZh": "更新边坡角和金属价格后，采矿计划工程师重新优化，使最终露天境界向东扩展。",
    "en": "Ultimate Pit Limit",
    "id": "ultimate-pit-limit",
    "zh": "最终露天境界"
  },
  {
    "abbr": "LCM",
    "aliases": [
      "Loose Volume",
      "松散体积",
      "松方体积"
    ],
    "category": "openpit",
    "defEn": "The volume occupied by rock or soil after it has been blasted, excavated, or dumped and has expanded due to void spaces between fragments. Haul truck trays and excavator buckets are commonly sized using loose cubic metres derived from bank volume and swell factor.",
    "defZh": "岩土经爆破、开挖或排弃后，因碎块间存在空隙而膨胀所占据的体积。矿用卡车车厢和挖掘机铲斗容积通常按实方体积与松散系数换算后的松方来衡量。",
    "exEn": "Dispatch engineers converted the monthly excavation plan from bank volume into loose cubic metres to verify haul fleet capacity.",
    "exZh": "调度工程师将月度开挖计划从实方换算为松方，以校核运输车队的运力是否充足。",
    "en": "Loose Cubic Metre",
    "id": "loose-cubic-metre",
    "zh": "松方"
  },
  {
    "abbr": "",
    "aliases": [
      "Haul Road Resistance",
      "道路滚动阻力"
    ],
    "category": "openpit",
    "defEn": "The opposing force created by tyre flexing and road surface penetration that a haul truck must overcome to move across a haul road. Soft, rutted, or muddy road surfaces increase rolling resistance, raising fuel consumption and haul cycle times.",
    "defZh": "矿用卡车在运输道路行驶时，因轮胎变形和车轮压入路面而需克服的行驶阻力。松软、车辙严重或泥泞的路面会增大滚动阻力，从而增加油耗并延长运输循环时间。",
    "exEn": "Poor ramp maintenance increased rolling resistance after heavy rain, slowing uphill haul trucks and reducing hourly shift production.",
    "exZh": "暴雨后坡道养护不足导致滚动阻力增大，上坡矿用卡车车速变慢，降低了小时产量。",
    "en": "Rolling Resistance",
    "id": "rolling-resistance",
    "zh": "滚动阻力"
  },
  {
    "abbr": "",
    "aliases": [
      "Water Truck",
      "Dust Suppression Truck",
      "洒水车"
    ],
    "category": "openpit",
    "defEn": "A heavy off-highway tank truck equipped with spray bars and a water cannon used to wet haul roads, dumps, and loading areas for dust suppression. Operators carefully control application rates to suppress dust without making ramps slippery.",
    "defZh": "配备喷淋排管和水炮的重型非公路水罐车，用于对运输道路、排土场和装车区洒水抑尘。操作工需合理控制洒水量，在有效降尘的同时避免坡道湿滑。",
    "exEn": "The shift coordinator dispatched a water cart to the south haul ramp after wind gusts kicked up heavy dust behind trucks.",
    "exZh": "大风卷起卡车尾尘后，值班协调员立即调度矿用洒水车前往南侧运输坡道降尘。",
    "en": "Water Cart",
    "id": "water-cart",
    "zh": "矿用洒水车"
  },
  {
    "abbr": "",
    "aliases": [
      "Wall Depressurisation",
      "Pore Pressure Reduction",
      "边坡降压",
      "边坡疏干减压"
    ],
    "category": "openpit",
    "defEn": "The targeted reduction of pore water pressure within an open-pit wall using horizontal drains, drainage galleries, or pumping bores to increase effective stress and slope stability. Unlike bulk dewatering, depressurisation can stabilise low-permeability slopes even with small water yields.",
    "defZh": "通过施工水平排水孔、排水巷道或抽水井，有针对性地降低露天矿边坡内部孔隙水压力，以提高有效应力和边坡稳定性的工程措施。与大流量疏干排水不同，边坡减压即使出水量较小也可有效稳定低渗透边坡。",
    "exEn": "Piezometer readings confirmed that the new horizontal drains achieved slope depressurisation behind the weathered highwall ahead of the wet season.",
    "exZh": "渗压计读数证实，新施工的水平排水孔在雨季前实现了风化采场高帮后方的边坡减压。",
    "en": "Slope Depressurisation",
    "id": "slope-depressurisation",
    "zh": "边坡减压"
  },
  {
    "abbr": "",
    "aliases": [
      "Dozer Ripper",
      "Rock Ripper",
      "松土器",
      "推土机松土器"
    ],
    "category": "openpit",
    "defEn": "A heavy rear-mounted claw attachment fitted to a bulldozer or grader to fracture weathered rock, compacted ground, or frozen layers mechanically without blasting. Ripping is commonly used for free-digging preparation, floor clean-up, and road rehabilitation.",
    "defZh": "安装在推土机或平地机尾部的重型齿状工作装置，用于无需爆破即以机械方式松动风化岩、压实土层或冻土。裂土器常用于免爆直挖准备、底板清理和道路整修。",
    "exEn": "The bulldozer operator lowered the single-shank ripper to break up cemented laterite so the excavator could load it efficiently.",
    "exZh": "推土机操作工放下单齿裂土器破碎胶结红土层，以便挖掘机高效装车。",
    "en": "Ripper",
    "id": "ripper",
    "zh": "裂土器"
  },
  {
    "abbr": "",
    "aliases": [
      "Primary Jaw Crusher",
      "鄂式破碎机",
      "颚破"
    ],
    "category": "processing",
    "defEn": "A primary compression crusher that breaks coarse run-of-mine rock by squeezing it between a fixed steel jaw plate and a reciprocating movable jaw. Jaw crushers are widely used at the front of processing plants and underground crushing stations to handle hard, abrasive ore.",
    "defZh": "通过固定颚板与往复摆动动颚之间的挤压作用破碎大块原矿的粗碎设备。颚式破碎机广泛用于选矿厂前端和井下破碎站，适合处理坚硬、磨蚀性强的矿石。",
    "exEn": "Plant operators used the rockbreaker to clear an oversized boulder bridging the feed opening of the primary jaw crusher.",
    "exZh": "选厂操作工使用破碎锤清理了卡在粗碎颚式破碎机给料口的大块矿石。",
    "en": "Jaw Crusher",
    "id": "jaw-crusher",
    "zh": "颚式破碎机"
  },
  {
    "abbr": "",
    "aliases": [
      "Secondary Cone Crusher",
      "Pebble Crusher",
      "圆锥破"
    ],
    "category": "processing",
    "defEn": "A compression crusher that reduces rock size by squeezing ore between an eccentrically gyrating steel mantle and a stationary concave bowl liner. Cone crushers typically operate in secondary, tertiary, or pebble-crushing stages to produce a controlled feed size for grinding.",
    "defZh": "通过偏心旋摆的动锥衬板与固定定锥衬板之间的挤压作用实现矿石破碎的设备。圆锥破碎机通常用于中碎、细碎或顽石破碎阶段，为磨矿提供粒度受控的给料。",
    "exEn": "The metallurgist tightened the closed-side setting on the secondary cone crusher to deliver finer feed to the ball mill.",
    "exZh": "选矿工程师调小了中碎圆锥破碎机的闭边排料口，为球磨机提供更细的给料。",
    "en": "Cone Crusher",
    "id": "cone-crusher",
    "zh": "圆锥破碎机"
  },
  {
    "abbr": "",
    "aliases": [
      "Flotation Collector",
      "浮选捕收剂"
    ],
    "category": "processing",
    "defEn": "A chemical reagent added in froth flotation that selectively adsorbs onto target mineral surfaces to make them hydrophobic. Once coated by the collector, valuable mineral particles attach readily to rising air bubbles and report to the concentrate froth.",
    "defZh": "在浮选作业中添加的选矿药剂，可选择性吸附在目的矿物表面使其具有疏水性。经捕收剂作用后，有用矿物颗粒易于附着在上升气泡上并进入精矿泡沫层。",
    "exEn": "When sulphide recovery slipped during the morning shift, the plant operator checked the collector dosing line for blockages.",
    "exZh": "早班硫化矿回收率下滑后，选厂操作工立即检查捕收剂加药管线是否存在堵塞。",
    "en": "Collector",
    "id": "collector",
    "zh": "捕收剂"
  },
  {
    "abbr": "",
    "aliases": [
      "Flotation Frother",
      "浮选起泡剂"
    ],
    "category": "processing",
    "defEn": "A surface-active flotation reagent added to lower water surface tension and promote the formation of small, stable air bubbles. A well-dosed frother maintains a persistent froth layer long enough for mineral-laden bubbles to overflow into the concentrate launder.",
    "defZh": "用于降低水表面张力并促进形成细小稳定气泡的表面活性浮选药剂。合理添加起泡剂可维持足够稳定的泡沫层，使载矿气泡顺利溢流进入精矿槽。",
    "exEn": "The flotation operator reduced the frother addition rate after noticing overly stiff, watery froth carrying gangue into the concentrate.",
    "exZh": "浮选工发现泡沫过于黏稠含水并将脉石带入精矿后，随之下调了起泡剂用量。",
    "en": "Frother",
    "id": "frother",
    "zh": "起泡剂"
  },
  {
    "abbr": "",
    "aliases": [
      "Flotation Depressant",
      "浮选抑制剂"
    ],
    "category": "processing",
    "defEn": "A flotation reagent used to prevent unwanted gangue or secondary sulphide minerals from adsorbing collectors and floating into the concentrate. By rendering target surfaces hydrophilic, depressants improve separation selectivity and concentrate grade.",
    "defZh": "用于阻止脉石或非目的硫化矿物吸附捕收剂而上浮进入精矿的浮选药剂。抑制剂通过使特定矿物表面保持亲水性，从而提高分选选择性和精矿品位。",
    "exEn": "The metallurgist increased the depressant dosage when talc-rich ore entered the circuit to keep magnesium impurities out of the concentrate.",
    "exZh": "含滑石矿石进入流程后，选矿工程师提高抑制剂用量，以防镁杂质混入精矿。",
    "en": "Depressant",
    "id": "depressant",
    "zh": "抑制剂"
  },
  {
    "abbr": "",
    "aliases": [
      "Centrifugal Slurry Pump",
      "砂浆泵",
      "矿浆泵"
    ],
    "category": "processing",
    "defEn": "A heavy-duty centrifugal pump lined with wear-resistant rubber or high-chrome alloy designed to transfer abrasive mixtures of water and ground rock solids. Slurry pumps feed hydrocyclones, transfer leach pulp, and deliver tailings through pipelines.",
    "defZh": "内衬耐磨橡胶或高铬合金的重型离心泵，专门用于输送含磨蚀性固体颗粒的矿浆。渣浆泵广泛用于水力旋流器给料、浸出矿浆倒槽及尾矿管道输送。",
    "exEn": "Maintenance fitters switched to the standby slurry pump after rising vibration indicated impeller wear on the cyclone feed line.",
    "exZh": "旋流器给料管线振动升高显示叶轮磨损后，维修钳工切换至备用渣浆泵运行。",
    "en": "Slurry Pump",
    "id": "slurry-pump",
    "zh": "渣浆泵"
  },
  {
    "abbr": "",
    "aliases": [
      "Lifter Bar",
      "Shell Liner",
      "球磨机衬板",
      "半自磨机衬板"
    ],
    "category": "processing",
    "defEn": "Replaceable wear-resistant steel, rubber, or composite plates bolted inside the shell and heads of a grinding mill to protect the structural drum from impact and abrasion. Their profiled lifter bars also lift the ore and grinding media to optimise breakage.",
    "defZh": "用螺栓安装在磨机筒体和端盖内部的可更换耐磨钢、橡胶或复合板件，用于保护筒体免受冲击与磨损。磨机衬板上的提升条还可带动矿石与磨矿介质抛落以优化破碎效果。",
    "exEn": "During the scheduled plant shutdown, technicians measured mill liner wear profiles with a laser scanner to plan the next reline.",
    "exZh": "计划停机检修期间，技术人员用激光扫描仪测量磨机衬板磨损轮廓，以安排下次更换。",
    "en": "Mill Liner",
    "id": "mill-liner",
    "zh": "磨机衬板"
  },
  {
    "abbr": "",
    "aliases": [
      "Hoist Cage",
      "Man Cage",
      "提升罐笼",
      "人员罐笼"
    ],
    "category": "underground",
    "defEn": "An enclosed steel conveyance guided within a mine shaft and raised or lowered by a hoist to transport personnel, light vehicles, and supplies between surface and underground levels. Cages are fitted with safety gates and arrestor mechanisms to protect passengers.",
    "defZh": "在竖井中沿罐道运行、由提升机升降的封闭式钢制容器，用于在地表与井下各中段之间运送人员、小型车辆及物料。罐笼装有安全门和防坠保护装置以保障乘员安全。",
    "exEn": "The shaftman closed the safety gate and signalled the hoist driver to lower the cage to the main production level.",
    "exZh": "井口信号工关好安全门后，向提升机司机发出信号，将罐笼下放至主生产中段。",
    "en": "Cage",
    "id": "cage",
    "zh": "罐笼"
  },
  {
    "abbr": "",
    "aliases": [
      "Mine Back",
      "Roof",
      "巷道顶板",
      "采场顶板"
    ],
    "category": "underground",
    "defEn": "The overhead rock surface forming the ceiling of an underground heading, drive, or stope. Regular inspection, scaling, and ground support of the back are essential to prevent rockfalls and falls of ground.",
    "defZh": "构成井下掘进工作面、平巷或采场顶部的围岩表面。定期检查、撬毛和支护顶板对于预防落石及冒顶片帮至关重要。",
    "exEn": "After scaling the freshly blasted heading, the operator checked the back for loose slabs before installing mesh and bolts.",
    "exZh": "掘进工作面爆破并撬毛后，操作工先检查顶板有无松动岩片，再安装金属网和锚杆。",
    "en": "Back",
    "id": "back",
    "zh": "顶板"
  },
  {
    "abbr": "",
    "aliases": [
      "Remuck",
      "Muck Bay",
      "临时存渣硐室",
      "倒矿硐室"
    ],
    "category": "underground",
    "defEn": "A short side excavation mined off a decline or development drive to temporarily stockpile broken rock cleared from an active heading. It allows loaders to clean a face rapidly before haul trucks arrive to remove the material.",
    "defZh": "在斜坡道或开拓平巷一侧开挖的短硐室，用于临时堆存从掘进工作面清理出来的爆破矿岩。倒渣硐室可使铲运机在矿用卡车抵达前快速完成清渣作业。",
    "exEn": "The loader operator tipped waste from the heading into the nearest remuck bay until haul trucks arrived on the level.",
    "exZh": "铲运机操作工先将掘进工作面的废石卸入最近的倒渣硐室，等待矿用卡车抵达该中段。",
    "en": "Remuck Bay",
    "id": "remuck-bay",
    "zh": "倒渣硐室"
  },
  {
    "abbr": "",
    "aliases": [
      "Wall Slashing",
      "Side Slashing",
      "巷道刷帮",
      "扩刷"
    ],
    "category": "underground",
    "defEn": "The process of drilling and blasting additional rock off the sidewall or back of an existing underground excavation to widen or heighten the opening. Slashing is used to build bays, widen turnouts, or recover ore along drive margins.",
    "defZh": "对既有井下巷道两帮或顶板进行打孔爆破以拓宽或加高断面的作业过程。刷帮常用于扩挖硐室、加宽弯道或回收平巷边缘矿石。",
    "exEn": "Miners completed wall slashing along the crosscut to create enough clearance for the new ventilation fan installation.",
    "exZh": "采矿工在穿脉一侧完成刷帮作业，为安装新通风机腾出足够空间。",
    "en": "Slashing",
    "id": "slashing",
    "zh": "刷帮"
  },
  {
    "abbr": "",
    "aliases": [
      "最大主应力",
      "最小主应力"
    ],
    "category": "rockmass",
    "defEn": "One of three mutually perpendicular normal stresses acting at a point in a rock mass on planes where shear stress is zero. Understanding the magnitude and orientation of principal stresses helps engineers orient excavations and pillars to reduce instability.",
    "defZh": "岩体中某一点处剪应力为零的三个相互垂直平面上的法向应力。掌握主应力的大小与方向有助于工程师合理布置巷道和矿柱，从而降低围岩失稳风险。",
    "exEn": "Engineers aligned the new decline parallel to the maximum principal stress direction to minimise sidewall spalling and support demand.",
    "exZh": "工程师将新斜坡道沿最大主应力方向布置，以减少帮部片裂并降低支护需求。",
    "en": "Principal Stress",
    "id": "principal-stress",
    "zh": "主应力"
  },
  {
    "abbr": "",
    "aliases": [
      "Discontinuity Set",
      "Fracture Set",
      "结构面组",
      "裂隙组"
    ],
    "category": "rockmass",
    "defEn": "A group of roughly parallel rock joints sharing a similar orientation and geological origin within a rock mass. Intersecting joint sets divide rock into discrete blocks that govern wedge formation and fragmentation behaviour.",
    "defZh": "岩体中产状相近且地质成因相同的一组近似平行节理。多组相交的节理组将岩体切割成离散块体，直接控制楔体形成与爆破块度特征。",
    "exEn": "Structural mapping identified a third steeply dipping joint set that intersected existing fractures to form unstable blocks on the highwall.",
    "exZh": "构造编录识别出第三组陡倾节理组，其与既有裂隙相交在采场高帮上形成不稳定块体。",
    "en": "Joint Set",
    "id": "joint-set",
    "zh": "节理组"
  },
  {
    "abbr": "",
    "aliases": [
      "Seismic Sensor",
      "Vibration Sensor",
      "地震检波器",
      "微震检波器"
    ],
    "category": "rockmass",
    "defEn": "A ground-motion sensor installed in boreholes or on rock surfaces that converts seismic velocity waves into electrical signals. Geophones form the sensing network for underground microseismic monitoring and surface blast vibration monitoring.",
    "defZh": "安装在钻孔内或岩石表面、将地震振动速度波转换为电信号的监测传感器。检波器构成了井下微震监测网络和地表爆破振动监测的核心感知单元。",
    "exEn": "A technician grouted a triaxial geophone into a short borehole on the lower level to expand microseismic coverage around the stope.",
    "exZh": "技术员在下中段短钻孔内灌浆安装了三轴检波器，以扩大采场周边的微震监测覆盖范围。",
    "en": "Geophone",
    "id": "geophone",
    "zh": "检波器"
  },
  {
    "abbr": "",
    "aliases": [
      "Bolt Load Cell",
      "Hydraulic Load Cell",
      "锚杆测力计",
      "荷载传感器"
    ],
    "category": "rockmass",
    "defEn": "A mechanical, hydraulic, or electronic instrument placed between a bearing plate and nut or wedge to measure the axial tension carried by a rock bolt or cable bolt. Load cells help geotechnical engineers verify support performance over time.",
    "defZh": "安装在锚杆托盘与螺母或锁具之间的机械、液压或电子仪表，用于监测锚杆或锚索承受的轴向拉力。测力计有助于岩土工程师长期检验支护体系的受力表现。",
    "exEn": "Rising pressure readings on the cable bolt load cell alerted the geotechnical team to increasing load above the intersection.",
    "exZh": "锚索测力计读数持续上升，提醒岩土团队巷道交叉口上方荷载正在增大。",
    "en": "Load Cell",
    "id": "load-cell",
    "zh": "测力计"
  },
  {
    "abbr": "",
    "aliases": [
      "Borehole Televiewer",
      "Downhole Camera",
      "钻孔电视",
      "孔内窥视仪"
    ],
    "category": "rockmass",
    "defEn": "A slender waterproof optical camera pushed or lowered along a borehole to inspect rock fractures, bedding separation, and water inflows directly. It is widely used underground to check roof integrity above installed ground support.",
    "defZh": "推入或下放至钻孔内的细长防水光学摄像设备，用于直观观测孔壁裂隙、岩层离层及出水情况。钻孔窥视仪在井下广泛用于检查已支护顶板深部的围岩完整性。",
    "exEn": "Geotechnical staff lowered a borehole camera into an observation hole to check whether bedding separation had developed above the roof bolts.",
    "exZh": "岩土人员将钻孔窥视仪伸入观测孔，检查锚杆上方是否出现岩层离层现象。",
    "en": "Borehole Camera",
    "id": "borehole-camera",
    "zh": "钻孔窥视仪"
  },
  {
    "abbr": "GCMP",
    "aliases": [
      "Ground Control Plan",
      "围岩控制管理计划",
      "地压管理计划"
    ],
    "category": "rockmass",
    "defEn": "A formal site-wide technical document defining geotechnical hazards, support standards, monitoring protocols, responsibilities, and Trigger Action Response Plans (TARP) for safe excavation. It serves as the primary governance framework for managing rock mass stability across a mine.",
    "defZh": "系统规定矿山岩土工程风险、支护标准、监测规程、岗位职责及触发行动响应计划的正式技术管理文件。地压控制管理计划是全矿管控岩体稳定性的核心制度框架。",
    "exEn": "Before mining entered the deeper stress zone, the site updated its ground control management plan with revised support patterns and monitoring rules.",
    "exZh": "开采进入深部高应力区前，矿山更新了地压控制管理计划，修订了支护布置和监测要求。",
    "en": "Ground Control Management Plan",
    "id": "ground-control-management-plan",
    "zh": "地压控制管理计划"
  },
  {
    "abbr": "",
    "aliases": [
      "Rebound Hammer",
      "岩石回弹仪",
      "施密特回弹仪"
    ],
    "category": "rockmass",
    "defEn": "A portable spring-loaded impact device that measures surface rebound hardness when pressed against a rock face. Geotechnical engineers use rebound readings as a quick, non-destructive field index to estimate intact rock or joint wall strength.",
    "defZh": "抵压岩面并测定弹簧锤撞击回弹值的便携式测试仪器。岩土工程师常用回弹仪在现场开展快速无损检测，以估算完整岩石或节理面壁岩强度。",
    "exEn": "The engineer took multiple Schmidt hammer rebound readings on clean basalt faces to estimate joint wall strength during pit mapping.",
    "exZh": "工程师在露天编录时用回弹仪在洁净玄武岩面多次测读，以估算节理面壁岩强度。",
    "en": "Schmidt Hammer",
    "id": "schmidt-hammer",
    "zh": "回弹仪"
  },
  {
    "abbr": "",
    "aliases": [
      "构造角砾岩",
      "热液角砾岩"
    ],
    "category": "geology",
    "defEn": "A rock composed of angular, broken rock fragments cemented together by a finer mineral matrix or hydrothermal infill. Breccias form through faulting, fluid overpressure, or collapse and frequently host economic mineralisation or weak ground zones.",
    "defZh": "由棱角状岩石碎屑经细粒基质或热液矿物胶结而成的岩石。角砾岩多由断层错动、流体超压或塌陷作用形成，常赋存工业矿化或构成软弱围岩带。",
    "exEn": "Core logging showed angular quartz clasts cemented by pyrite, indicating the drillhole had intersected a mineralised hydrothermal breccia.",
    "exZh": "岩心编录显示棱角状石英碎屑被黄铁矿胶结，表明钻孔已揭露含矿热液角砾岩。",
    "en": "Breccia",
    "id": "breccia",
    "zh": "角砾岩"
  },
  {
    "abbr": "",
    "aliases": [
      "Sulphide",
      "Sulfide",
      "硫化物",
      "硫化矿"
    ],
    "category": "geology",
    "defEn": "A class of minerals in which sulphur is chemically bonded with metals such as iron, copper, lead, or zinc, including pyrite and chalcopyrite. Sulphide minerals are major hosts of base and precious metals and can generate acid mine drainage when oxidised.",
    "defZh": "硫元素与铁、铜、铅、锌等金属化学结合形成的一类矿物，常见如黄铁矿和黄铜矿。硫化矿物既是贱金属和贵金属的重要载体，氧化后也可能引发酸性矿山排水。",
    "exEn": "Geologists logged abundant pyrite and chalcopyrite, confirming the sample had transitioned from weathered rock into fresh sulphide mineral zones.",
    "exZh": "地质师编录到大量黄铁矿和黄铜矿，证实样品已由风化岩过渡至新鲜硫化矿物带。",
    "en": "Sulphide Mineral",
    "id": "sulphide-mineral",
    "zh": "硫化矿物"
  },
  {
    "abbr": "",
    "aliases": [
      "Oxidised Zone",
      "Oxide Horizon",
      "氧化矿带"
    ],
    "category": "geology",
    "defEn": "The near-surface weathered portion of a mineral deposit where groundwater and atmospheric oxygen have altered primary sulphide minerals into oxides, hydroxides, and clays. Ore from the oxide zone typically behaves differently during blasting, slope stabilisation, and processing compared with fresh ore.",
    "defZh": "矿床近地表受地下水和大气氧气风化改造的层段，原生硫化矿物在此转化为氧化物、氢氧化物和黏土矿物。氧化带矿石在爆破、边坡稳定和选矿工艺上的表现通常与原生新鲜矿石不同。",
    "exEn": "Because near-surface ore sat within the clay-rich oxide zone, the plant adjusted reagent dosing and blending ratios with fresh rock.",
    "exZh": "由于近地表矿石位于富含黏土的氧化带，选矿厂调整了药剂用量并与新鲜矿石配矿。",
    "en": "Oxide Zone",
    "id": "oxide-zone",
    "zh": "氧化带"
  },
  {
    "abbr": "",
    "aliases": [
      "Porphyry Copper Deposit",
      "Porphyry System",
      "斑岩矿床",
      "斑岩铜矿"
    ],
    "category": "geology",
    "defEn": "A large, typically low-grade hydrothermal mineral deposit characterised by disseminated and stockwork-veined copper, gold, or molybdenum mineralisation associated with intrusive igneous rocks. Because of their immense tonnage, porphyry deposits are commonly mined by large-scale open pits or block caving.",
    "defZh": "与中酸性侵入火成岩相关、以浸染状和细网脉状铜、金或钼矿化为特征的大型低品位热液矿床。由于储量规模庞大，斑岩型矿床通常采用大型露天开采或自然崩落法回采。",
    "exEn": "Wide zones of disseminated copper stockwork veining led exploration geologists to model the target as a large porphyry deposit.",
    "exZh": "宽大浸染状网脉铜矿化带促使勘探地质师将该靶区建模为大型斑岩型矿床。",
    "en": "Porphyry Deposit",
    "id": "porphyry-deposit",
    "zh": "斑岩型矿床"
  },
  {
    "abbr": "",
    "aliases": [
      "Assay Blank",
      "Coarse Blank",
      "Pulp Blank",
      "空白样品"
    ],
    "category": "geology",
    "defEn": "Barren rock or pulp material containing negligible levels of the target element, inserted into assay batches to detect sample contamination during preparation or analysis. It works alongside standards and duplicates within a geological Quality Assurance and Quality Control (QA/QC) programme.",
    "defZh": "目标元素含量极低或不含矿的岩石或矿粉样品，按比例插入化验批次以监测制样与分析过程中的交叉污染。空白样与标准物质、重复样共同构成地质质量保证与质量控制体系。",
    "exEn": "Elevated gold assays in a barren blank sample prompted the lab manager to check crusher cleaning procedures for cross-contamination.",
    "exZh": "无矿空白样检出偏高金品位后，实验室主管立即核查破碎机清洁流程是否存在交叉污染。",
    "en": "Blank Sample",
    "id": "blank-sample",
    "zh": "空白样"
  },
  {
    "abbr": "",
    "aliases": [
      "Perched Aquifer",
      "Perched Groundwater",
      "滞水层",
      "局部滞水"
    ],
    "category": "geology",
    "defEn": "A localised body of groundwater trapped above an impermeable layer, such as clay or shale, situated higher than the main regional water table. Unrecognised perched water tables can cause unexpected seepage and pore water pressure on upper pit benches.",
    "defZh": "滞留在黏土或页岩等不透水层上方、位置高于区域主地下水位的局部地下水体。未查明的上层滞水可能在露天矿上部台阶引发意外渗水与孔隙水压力升高。",
    "exEn": "Seepage emerging halfway up the dry highwall traced back to a perched water table trapped above an impermeable clay lens.",
    "exZh": "干燥采场高帮中部出现渗水，经查系不透水黏土透镜体上方赋存的上层滞水所致。",
    "en": "Perched Water Table",
    "id": "perched-water-table",
    "zh": "上层滞水"
  },
  {
    "abbr": "",
    "aliases": [
      "Collar",
      "Borehole Collar",
      "孔口",
      "钻孔开孔点"
    ],
    "category": "geology",
    "defEn": "The surveyed three-dimensional starting point where a drillhole enters the ground surface or underground excavation wall. Accurate drillhole collar coordinates are essential because every downhole assay and geological intercept is positioned relative to it.",
    "defZh": "钻孔从地表或井下巷道壁面开孔时的三维测量起始点。精确测量钻孔孔口坐标至关重要，因为所有孔内化验和地质见矿位置均以此为基准定位。",
    "exEn": "Surveyors picked up each drillhole collar with a differential GPS so the geological database matched the true pit topography.",
    "exZh": "测量员使用差分定位仪实测每个钻孔孔口坐标，确保地质数据库与采场实际地形一致。",
    "en": "Drillhole Collar",
    "id": "drillhole-collar",
    "zh": "钻孔孔口"
  },
  {
    "abbr": "",
    "aliases": [
      "Air Deck",
      "Air-Deck Blasting",
      "空气间隔爆破",
      "空腔装药"
    ],
    "category": "production",
    "defEn": "A blasting technique that leaves an intentional air gap within a blasthole column using a plug or inflatable bag between the explosive charge and stemming. Air decking moderates peak borehole pressure, improves explosive energy distribution, and reduces backbreak near final walls.",
    "defZh": "使用堵孔器或充气袋在炮孔装药与堵塞段之间预留空气段的爆破技术。空气间隔装药可降低孔壁峰值冲击压力、改善爆破能量分布并减轻最终边帮的爆破后裂。",
    "exEn": "Drill-and-blast engineers introduced air decking in the trim rows to soften explosive energy and protect the final highwall crest.",
    "exZh": "钻爆工程师在靠帮孔排采用空气间隔装药，以缓冲爆破能量并保护最终采场高帮坡顶。",
    "en": "Air Decking",
    "id": "air-decking",
    "zh": "空气间隔装药"
  },
  {
    "abbr": "",
    "aliases": [
      "Magazine",
      "Blast Magazine",
      "爆破器材库",
      "井下炸药库"
    ],
    "category": "production",
    "defEn": "A purpose-built, secure surface or underground facility licensed for the safe storage of blasting agents, boosters, and detonators. Explosives magazines enforce strict access controls, inventory reconciliation, and separation between detonators and bulk explosives.",
    "defZh": "经许可专门建造的地表或井下安全储存设施，用于存放工业炸药、起爆药柱及雷管等爆破器材。炸药库实行严格的门禁管理、台账核对以及雷管与炸药分库存放制度。",
    "exEn": "Authorised shotfirers signed the inventory register before withdrawing detonators and boosters from the underground explosives magazine.",
    "exZh": "持证爆破员在领用记录簿签字登记后，方可从井下炸药库领取雷管和起爆药柱。",
    "en": "Explosives Magazine",
    "id": "explosives-magazine",
    "zh": "炸药库"
  },
  {
    "abbr": "",
    "aliases": [
      "Drill Steel",
      "Extension Rod",
      "钎杆",
      "凿岩钻杆"
    ],
    "category": "production",
    "defEn": "A hollow alloy-steel tube coupled together in sections to transmit rotational torque, percussive energy, and flushing air or water from a drill rig to the drill bit. Regular inspection for thread wear and bending prevents broken rods and borehole deviation.",
    "defZh": "逐节连接的空心合金钢管件，用于将钻机的回转扭矩、冲击能量以及冲洗风或水传递至钻头。定期检查钻杆螺纹磨损和弯曲变形有助于防止断杆和钻孔偏斜。",
    "exEn": "The driller inspected the threads on every drill rod and applied fresh grease before coupling the next extension.",
    "exZh": "钻工在接装下一根加长杆前，逐一检查每根钻杆的螺纹并涂抹新润滑脂。",
    "en": "Drill Rod",
    "id": "drill-rod",
    "zh": "钻杆"
  },
  {
    "abbr": "",
    "aliases": [
      "Hot Work Activity",
      "明火作业",
      "焊接动火"
    ],
    "category": "production",
    "defEn": "Any maintenance or construction task involving welding, thermal cutting, grinding, or open flames that generates sparks or intense heat capable of igniting fires or explosions. On mine sites, hot work requires formal permits, gas testing where applicable, combustible clearing, and dedicated fire watches.",
    "defZh": "涉及焊接、气割、打磨或明火等产生火花或高温、可能引发火灾或爆炸的检修与施工作业。矿山动火作业须严格执行许可审批、必要气体检测、易燃物清理及专人看火监护。",
    "exEn": "Boilermakers cleared flammable debris, staged a fire watch, and obtained a signed hot work permit before welding the crusher chute.",
    "exZh": "铆焊工清理易燃物、安排看火员并取得签批的动火作业许可后，才开始焊接破碎机溜槽。",
    "en": "Hot Work",
    "id": "hot-work",
    "zh": "动火作业"
  },
  {
    "abbr": "RCA",
    "aliases": [
      "Incident Investigation",
      "根因分析",
      "事故根因分析"
    ],
    "category": "production",
    "defEn": "A structured investigation method used after safety incidents, near misses, or major equipment failures to identify underlying organisational, procedural, or technical causes beyond immediate human error. Addressing root causes helps prevent recurrence across the operation.",
    "defZh": "在安全事故、未遂事件或重大设备故障后采用的系统调查方法，旨在穿透表面操作失误，查明深层的管理、流程或技术原因。消除根本原因有助于在全矿范围内防止同类事件重复发生。",
    "exEn": "Following the conveyor rollback near miss, supervisors and fitters conducted a root cause analysis to fix the failed brake control.",
    "exZh": "输送机倒转未遂事件发生后，主管与钳工联合开展根本原因分析，整改失效制动控制。",
    "en": "Root Cause Analysis",
    "id": "root-cause-analysis",
    "zh": "根本原因分析"
  },
  {
    "abbr": "",
    "aliases": [
      "Cost of Capital",
      "Hurdle Rate",
      "贴现率"
    ],
    "category": "production",
    "defEn": "The interest rate used in financial modelling to convert a mining project's future cash flows into their present value, reflecting both the time value of money and project risk. Selecting an appropriate discount rate strongly influences Net Present Value (NPV) and investment decisions.",
    "defZh": "在财务模型中用于将矿山项目未来现金流折算为现值的利率，综合反映资金时间价值与项目风险水平。折现率的合理取值对净现值和投资决策具有显著影响。",
    "exEn": "Financial analysts tested a higher discount rate in the cash flow model to see how rising borrowing costs affected project value.",
    "exZh": "财务分析师在现金流模型中提高折现率，以评估融资成本上升对项目净现值的影响。",
    "en": "Discount Rate",
    "id": "discount-rate",
    "zh": "折现率"
  },
  {
    "abbr": "",
    "aliases": [
      "Oversize Rock",
      "大块",
      "超径大块"
    ],
    "category": "production",
    "defEn": "Blasted rock fragments that are too large to pass through a grizzly, load efficiently into haul equipment, or enter the primary crusher feed opening. Oversize is typically separated for reduction by a hydraulic rockbreaker or secondary blasting.",
    "defZh": "爆破后尺寸过大、无法通过格筛、难以高效装载或超出粗碎破碎机进料口尺寸的矿岩块。大块矿岩通常需单独分拣，再用液压破碎锤或二次爆破进行解小。",
    "exEn": "The excavator operator set aside blasted oversize boulders near the bench toe so a rockbreaker could reduce them safely.",
    "exZh": "挖掘机操作工将爆破产生的大块矿岩拨放至台阶坡脚旁，留待破碎锤安全二次破碎。",
    "en": "Oversize",
    "id": "oversize",
    "zh": "大块矿岩"
  },
  {
    "abbr": "",
    "aliases": [
      "Escape Ramp",
      "Arrester Bed",
      "紧急避险车道",
      "缓冲车道"
    ],
    "category": "openpit",
    "defEn": "A dedicated off-ramp filled with loose gravel or climbing steeply uphill alongside a long downhill haul ramp to bring haul trucks with brake failure to a controlled stop. Runaway ramps must remain uncompacted and clear of parked equipment at all times.",
    "defZh": "设置在长下坡运输坡道旁、铺设松散碎石或呈陡上坡的专用分岔车道，用于使制动失效的矿用卡车安全受控减速停下。避险车道必须始终保持松散状态且严禁停放设备。",
    "exEn": "Safety inspectors checked that the gravel bed on the main ramp runaway ramp remained loose and unobstructed before night shift.",
    "exZh": "安全检查员在夜班前确认主坡道避险车道的碎石缓冲床保持松散且无障碍物。",
    "en": "Runaway Ramp",
    "id": "runaway-ramp",
    "zh": "避险车道"
  },
  {
    "abbr": "",
    "aliases": [
      "Bench Stacking",
      "双台阶合并",
      "并段"
    ],
    "category": "openpit",
    "defEn": "An open-pit slope configuration in which two successive mining benches are combined along the final wall to form a single taller bench face separated by wider safety berms. In competent rock masses, double benching can improve the inter-ramp angle and rockfall catchment efficiency.",
    "defZh": "在露天矿最终边帮将两个相邻采掘台阶合并为一个较高台阶坡面、同时保留更宽安全平台的边坡构型。在完整坚硬岩体中，合并台阶有助于提高阶段边坡角并增强落石拦截效果。",
    "exEn": "Geotechnical engineers approved double benching in competent granite so the pit could maintain a steeper inter-ramp angle with wide berms.",
    "exZh": "岩土工程师批准在完整花岗岩区实施合并台阶，以在保留宽安全平台的同时提高阶段边坡角。",
    "en": "Double Benching",
    "id": "double-benching",
    "zh": "合并台阶"
  },
  {
    "abbr": "GET",
    "aliases": [
      "Bucket Teeth",
      "Wear Parts",
      "斗齿与耐磨件",
      "掘削耐磨件"
    ],
    "category": "openpit",
    "defEn": "Replaceable hardened-steel wear components—such as bucket teeth, adapters, shrouds, and cutting edges—fitted to excavators, loaders, bulldozers, and graders where machines contact rock. Prompt reporting of detached ground engaging tools prevents severe tramp-metal damage inside downstream crushers.",
    "defZh": "安装在挖掘机、装载机、推土机和平地机直接接触矿岩部位的可更换硬化钢磨损件，包括斗齿、齿座、护板和刀片等。及时报告脱落的铲斗耐磨件可防止金属异物进入下游破碎机造成严重损坏。",
    "exEn": "The loader operator immediately halted loading and alerted the crusher after spotting a missing tooth on the ground engaging tools.",
    "exZh": "装载机操作工发现铲斗耐磨件缺失一颗斗齿后，立即停止装矿并通知破碎站防范铁件。",
    "en": "Ground Engaging Tools",
    "id": "ground-engaging-tools",
    "zh": "铲斗耐磨件"
  },
  {
    "abbr": "",
    "aliases": [
      "Rehandle",
      "Double Handling",
      "二次搬运",
      "倒运"
    ],
    "category": "openpit",
    "defEn": "The reloading and hauling of ore or waste rock that has previously been dumped onto a stockpile or temporary pad. Because rehandling adds extra loading and haulage costs, mine planners aim to minimise it through direct tipping whenever schedules permit.",
    "defZh": "将此前已卸至矿堆或临时堆场的矿石或废石再次铲装并运往目的地的作业。由于二次倒运会增加额外的装运成本，采矿计划人员通常在排程允许时尽量采用直卸以减少倒运量。",
    "exEn": "Planning engineers scheduled direct tipping into the crusher bin to avoid costly ore rehandling from the run-of-mine pad.",
    "exZh": "计划工程师安排卡车直接向破碎机矿仓卸矿，以避免从原矿堆场进行高成本二次倒运。",
    "en": "Rehandling",
    "id": "rehandling",
    "zh": "二次倒运"
  },
  {
    "abbr": "",
    "aliases": [
      "Superelevation",
      "Road Banking",
      "道路超高",
      "弯道横坡"
    ],
    "category": "openpit",
    "defEn": "The inward cross-slope banking constructed on curved sections of an open-pit haul road to counteract outward centrifugal force on travelling trucks. Properly maintained super-elevation improves tyre life, drainage, and cornering stability.",
    "defZh": "在露天矿运输道路弯道段修筑的向内倾斜横坡，用于抵消卡车转弯时产生的外向离心力。保持合理的弯道超高有助于延长轮胎寿命、改善路面排水并提升转弯稳定性。",
    "exEn": "The grader crew reshaped the outer haul road curve to restore proper super-elevation and keep loaded trucks stable while turning.",
    "exZh": "平地机班组重新修整外侧运矿弯道，恢复合理弯道超高，确保重载卡车转弯平稳。",
    "en": "Super-Elevation",
    "id": "super-elevation",
    "zh": "弯道超高"
  },
  {
    "abbr": "",
    "aliases": [
      "Catch Fence",
      "Drape Mesh",
      "落石拦截网",
      "边坡防护网"
    ],
    "category": "openpit",
    "defEn": "An engineered high-tensile wire mesh fence or draped curtain anchored to a slope or berm to intercept, deflect, or contain falling rock fragments before they reach haul ramps, portals, or work areas. Barriers require periodic inspection and clean-out to retain energy-absorbing capacity.",
    "defZh": "锚固在边坡或安全平台上的工程化高强金属网栅栏或挂网系统，用于在落石滚落至运输坡道、硐口或作业区前加以拦截或引导。落石防护网需定期巡检和清渣，以保持其吸能防护能力。",
    "exEn": "Technicians cleared trapped stones from the rockfall barrier above the portal after winter freeze-thaw cycles loosened rocks on the upper bench.",
    "exZh": "冬季冻融使上部台阶岩石松动后，技术人员清理了硐口上方落石防护网内拦截的碎石。",
    "en": "Rockfall Barrier",
    "id": "rockfall-barrier",
    "zh": "落石防护网"
  },
  {
    "abbr": "",
    "aliases": [
      "Waste Dump Lift",
      "Dump Bench",
      "排土台阶",
      "排土层"
    ],
    "category": "openpit",
    "defEn": "A horizontal layer of waste rock constructed to a planned elevation during the staged build-up of a waste rock dump. Building dumps in controlled lifts improves compaction, slope stability, drainage management, and final rehabilitation shaping.",
    "defZh": "在排土场分阶段堆筑过程中按设计标高形成的水平废石堆层。按受控排土分层逐层堆排，有利于提高压实度、边坡稳定性、排水管理效果以及闭坑复垦整形质量。",
    "exEn": "After completing the lower dump lift to design elevation, the dozer crew constructed a new access ramp for the upper layer.",
    "exZh": "下部排土分层堆筑至设计标高后，推土机班组随即为上一层修筑新的运岩坡道。",
    "en": "Dump Lift",
    "id": "dump-lift",
    "zh": "排土分层"
  },
  {
    "abbr": "UAV",
    "aliases": [
      "Drone",
      "Survey Drone",
      "测绘无人机",
      "航测无人机"
    ],
    "category": "openpit",
    "defEn": "A remotely piloted or autonomous aircraft fitted with cameras or Light Detection and Ranging (LiDAR) sensors used to survey open pits, stockpiles, and tailings facilities safely from the air. Unmanned aerial vehicles deliver rapid spatial models while keeping surveyors clear of steep highwalls and active benches.",
    "defZh": "搭载相机或激光雷达传感器的遥控或自主飞行器，用于从空中安全测绘露天采场、矿堆和尾矿库。无人机可快速生成三维空间模型，同时避免测量员靠近陡峭采场高帮及作业台阶。",
    "exEn": "The mine surveyor flew an unmanned aerial vehicle over the active pit to capture fresh topography for end-of-month volume reconciliation.",
    "exZh": "矿山测量员操作无人机飞越作业露天坑采集最新地形，用于月末采剥量生产对账。",
    "en": "Unmanned Aerial Vehicle",
    "id": "unmanned-aerial-vehicle",
    "zh": "无人机"
  },
  {
    "abbr": "",
    "aliases": [
      "Primary Gyratory Crusher",
      "旋回破"
    ],
    "category": "processing",
    "defEn": "A high-capacity primary compression crusher featuring a long conical crushing head that gyrates eccentrically inside a steep stationary concave shell. Gyratory crushers handle large Run of Mine (ROM) ore tonnages continuously and are standard in large open-pit processing plants.",
    "defZh": "由陡倾固定凹面壳体及内部偏心旋摆的长锥形破碎头组成的大处理量粗碎设备。旋回破碎机可连续处理大吨位原矿，广泛配置于大型露天矿选矿厂前端。",
    "exEn": "Two haul trucks tipped run-of-mine ore from opposite sides into the primary gyratory crusher to sustain high plant throughput.",
    "exZh": "两台矿用卡车从两侧向粗碎旋回破碎机卸入原矿，以维持选矿厂高处理量运行。",
    "en": "Gyratory Crusher",
    "id": "gyratory-crusher",
    "zh": "旋回破碎机"
  },
  {
    "abbr": "",
    "aliases": [
      "Heavy-Duty Apron Feeder",
      "Pan Feeder",
      "重型板式给料机",
      "板喂机"
    ],
    "category": "processing",
    "defEn": "A heavy-duty mechanical feeder built from overlapping cast-steel pans linked to chains that withdraws coarse, abrasive Run of Mine (ROM) ore from bins or stockpiles at a controlled rate. Apron feeders absorb severe dump impact and protect downstream crushers and belt conveyors.",
    "defZh": "由相互搭接的铸钢槽板与链条组成的重型机械给料设备，用于按受控速率从矿仓或矿堆抽出大块强磨蚀原矿。板式给料机可承受剧烈卸矿冲击，有效保护下游破碎机和带式输送机。",
    "exEn": "Control room operators slowed the apron feeder speed when wet, sticky ore began overloading the downstream conveyor belt.",
    "exZh": "潮湿黏性矿石导致下游皮带超负荷时，中控室操作工及时调慢了板式给料机转速。",
    "en": "Apron Feeder",
    "id": "apron-feeder",
    "zh": "板式给料机"
  },
  {
    "abbr": "",
    "aliases": [
      "Grinding Balls",
      "Steel Balls",
      "钢球",
      "磨球"
    ],
    "category": "processing",
    "defEn": "Hardened steel balls, rods, or ceramic charges added inside tumbling mills to break ore particles through impact and attrition as the mill rotates. Because grinding media wears continuously during operation, its consumption represents a major processing operating cost.",
    "defZh": "装入筒式磨机内部、随筒体旋转通过冲击与研磨作用粉碎矿石颗粒的硬化钢球、钢棒或陶瓷球。由于磨矿介质在运行中持续磨损，其消耗构成选矿厂重要的运营成本。",
    "exEn": "Mill operators topped up forged steel grinding media via the charging chute to keep ball mill power draw on target.",
    "exZh": "磨矿操作工经加球溜槽补充锻钢磨矿介质，使球磨机功率维持在目标区间。",
    "en": "Grinding Media",
    "id": "grinding-media",
    "zh": "磨矿介质"
  },
  {
    "abbr": "",
    "aliases": [
      "Flotation Activator",
      "浮选活化剂"
    ],
    "category": "processing",
    "defEn": "A chemical flotation reagent that modifies the surface chemistry of a target mineral so collectors can adsorb onto it more effectively. Activators are commonly used to restore the floatability of previously depressed or naturally sluggish sulphide minerals such as sphalerite.",
    "defZh": "用于改变目的矿物表面化学性质、促进捕收剂有效吸附的浮选药剂。活化剂常用于恢复被抑制或天然可浮性较差的硫化矿物（如闪锌矿）的浮选性能。",
    "exEn": "The metallurgist added copper sulphate as an activator so sphalerite particles would adsorb the collector efficiently during zinc flotation.",
    "exZh": "选矿工程师添加硫酸铜作为活化剂，使闪锌矿在锌浮选阶段能够有效吸附捕收剂。",
    "en": "Activator",
    "id": "activator",
    "zh": "活化剂"
  },
  {
    "abbr": "SX",
    "aliases": [
      "Liquid-Liquid Extraction",
      "液液萃取"
    ],
    "category": "processing",
    "defEn": "A hydrometallurgical purification step in which an immiscible organic extractant selectively transfers dissolved target metal ions from an aqueous pregnant leach solution into a purified, concentrated electrolyte. It is widely paired with electrowinning to produce high-purity cathode copper and other metals.",
    "defZh": "利用互不相溶的有机萃取剂，选择性地将水相贵液中溶解的目标金属离子转移并富集至高纯度电解液中的湿法冶金提纯工艺。溶剂萃取常与电积联用，生产高纯阴极铜及其他金属。",
    "exEn": "Pregnant leach solution passed through mixer-settlers in the solvent extraction circuit to concentrate copper before entering electrowinning.",
    "exZh": "含铜贵液经溶剂萃取流程的混合澄清槽富集提纯后，再送入电积车间产阴极铜。",
    "en": "Solvent Extraction",
    "id": "solvent-extraction",
    "zh": "溶剂萃取"
  },
  {
    "abbr": "",
    "aliases": [
      "Barren Leach Solution",
      "贫浸出液"
    ],
    "category": "processing",
    "defEn": "Process liquor from which almost all dissolved valuable metal has been stripped during adsorption, precipitation, or solvent extraction. Barren solution is typically replenished with reagents and recycled back to leaching circuits or heap pads to conserve water.",
    "defZh": "经吸附、沉淀或溶剂萃取工序提取绝大部分有价金属后余下的工艺溶液。贫液通常在补充选矿药剂后返回浸出流程或堆浸场循环利用，以节约用水。",
    "exEn": "After gold recovery in the adsorption circuit, plant operators dosed fresh cyanide into the barren solution and pumped it back to the heap.",
    "exZh": "吸附提金完成后，操作工向贫液补充氰化物并泵回堆浸场循环喷淋。",
    "en": "Barren Solution",
    "id": "barren-solution",
    "zh": "贫液"
  },
  {
    "abbr": "",
    "aliases": [
      "Phreatic Line",
      "Dam Phreatic Surface",
      "坝体浸润线",
      "饱和浸润面"
    ],
    "category": "processing",
    "defEn": "The upper boundary of saturated seepage water within a tailings dam embankment where pore water pressure equals atmospheric pressure. Keeping the phreatic surface low and well back from the downstream slope through underdrainage and beach management is vital for Tailings Storage Facility (TSF) stability.",
    "defZh": "尾矿坝坝体内部饱和渗流水的上边界，该面上孔隙水压力等于大气压。通过库底排渗和干滩管理使浸润线保持在较低位置并远离下游坝坡，对保障尾矿库稳定性至关重要。",
    "exEn": "Vibrating-wire piezometers indicated a rising phreatic surface near the dam crest, prompting engineers to inspect the underdrainage outlets immediately.",
    "exZh": "振弦式渗压计显示尾矿坝坝顶附近浸润线抬升，工程师立即排查库底排渗出口。",
    "en": "Phreatic Surface",
    "id": "phreatic-surface",
    "zh": "浸润线"
  },
  {
    "abbr": "",
    "aliases": [
      "Mine Hoist",
      "Shaft Winder",
      "矿井提升机"
    ],
    "category": "underground",
    "defEn": "The stationary mechanical drive assembly—typically a drum or friction wheel powered by electric motors—that winds steel ropes over a headframe to raise and lower skips or cages in a mine shaft. Winders incorporate dual braking systems and overspeed controls to protect personnel and hoisting infrastructure.",
    "defZh": "安装于地表或井筒硐室的固定机械驱动装置，通常由电动机驱动卷筒或摩擦轮，通过井架天轮牵引钢丝绳升降竖井内的箕斗或罐笼。提升机配备双重制动和超速保护系统，以保障人员和提升设施安全。",
    "exEn": "Electrical technicians tested the winder emergency brakes and depth indicator before authorising personnel hoisting on day shift.",
    "exZh": "电气技师测试了提升机的紧急制动装置和深度指示器后，才批准白班人员乘罐入井。",
    "en": "Winder",
    "id": "winder",
    "zh": "提升机"
  },
  {
    "abbr": "",
    "aliases": [
      "Miner's Lamp",
      "Headlamp",
      "井下矿灯",
      "头灯"
    ],
    "category": "underground",
    "defEn": "A rugged, rechargeable helmet-mounted light powered by a battery pack that provides primary personal illumination for underground workers. Modern cap lamps often integrate personnel tracking tags or proximity warning beacons for emergency response.",
    "defZh": "安装在安全帽上、由电池组供电的坚固可充电照明灯具，为井下作业人员提供主要个人照明。现代矿灯常集成人员定位标签或接近预警信标，以支持应急救援。",
    "exEn": "Before boarding the cage, every miner checked their cap lamp battery charge and clipped the headlamp firmly to their helmet.",
    "exZh": "每位矿工进入罐笼前均检查矿灯电量，并将灯头牢固卡在安全帽上。",
    "en": "Cap Lamp",
    "id": "cap-lamp",
    "zh": "矿灯"
  },
  {
    "abbr": "",
    "aliases": [
      "Ventilation Airlock",
      "Air Lock",
      "双风门气闸",
      "气闸室"
    ],
    "category": "underground",
    "defEn": "A ventilation chamber formed by two ventilation doors installed in series along a drive separating intake and return airways. By keeping one door closed while the other opens, an airlock allows vehicles and personnel to pass without causing air short-circuiting.",
    "defZh": "在连通进风巷与回风巷道的平巷内串联设置两道风门所构成的通风隔室。风门气闸通过互锁确保开启一道门时另一道保持关闭，使车辆和人员通行时不引发风流短路。",
    "exEn": "The haul truck driver waited inside the airlock until the first ventilation door closed completely before opening the second.",
    "exZh": "矿用卡车驾驶员在风门气闸内停车等待第一道风门完全关闭后，才开启第二道风门。",
    "en": "Airlock",
    "id": "airlock",
    "zh": "风门气闸"
  },
  {
    "abbr": "",
    "aliases": [
      "Shaft Loading Pocket",
      "Loading Station",
      "装载硐室",
      "井下装载站"
    ],
    "category": "underground",
    "defEn": "An underground station built adjacent to a hoisting shaft where crushed ore or waste rock from an ore pass is measured in a flask and discharged into skips. Automated gates and weigh cells prevent skip overloading and spillage down the shaft.",
    "defZh": "建于提升竖井旁的井下硐室设施，用于将溜矿井下放的破碎矿石或废石经定量斗计量后装入箕斗。箕斗装载站配备自动闸门和称重传感器，以防止箕斗超载和井筒撒矿。",
    "exEn": "Maintenance fitters replaced a worn chute liner in the loading pocket to prevent fine ore spilling into the shaft sump.",
    "exZh": "维修钳工更换了箕斗装载站磨损的溜槽衬板，防止细粒矿石撒落至井底集水坑。",
    "en": "Loading Pocket",
    "id": "loading-pocket",
    "zh": "箕斗装载站"
  },
  {
    "abbr": "",
    "aliases": [
      "Man Carrier",
      "Crew Carrier",
      "运人车",
      "井下通勤车"
    ],
    "category": "underground",
    "defEn": "A specialised multi-seat underground utility vehicle fitted with enclosed or roll-over-protected seating, seatbelts, and fire suppression to transport crews safely between surface and active levels via the decline. It reduces light vehicle traffic congestion on underground ramps.",
    "defZh": "配备封闭式或防滚翻座椅、安全带及灭火系统的专用多座井下辅助车辆，用于沿斜坡道在地表与作业中段之间安全运送班组人员。使用井下运人车可减少井下坡道的矿用轻型车交通拥堵。",
    "exEn": "Shift crews buckled their seatbelts inside the personnel carrier for the ride down the decline to the production level.",
    "exZh": "作业班组在井下运人车内系好安全带，沿斜坡道下行前往生产中段。",
    "en": "Personnel Carrier",
    "id": "personnel-carrier",
    "zh": "井下运人车"
  },
  {
    "abbr": "",
    "aliases": [
      "Shear Box Test",
      "直接剪切试验",
      "剪切试验"
    ],
    "category": "rockmass",
    "defEn": "A laboratory geotechnical test in which a rock discontinuity or soil specimen is held inside a split shear box, loaded with constant normal stress, and sheared horizontally until sliding occurs. Results are used to determine cohesion and friction angle along potential failure planes.",
    "defZh": "将岩石结构面或土样置于上下分体剪切盒内，施加恒定法向应力后沿水平方向剪切至滑动的室内岩土试验。直剪试验结果用于测定潜在滑动面的黏聚力和内摩擦角。",
    "exEn": "Geotechnical engineers sent core containing clay-coated bedding planes for a direct shear test to refine pit wall stability parameters.",
    "exZh": "岩土工程师将含黏土涂覆层理面的岩心送做直剪试验，以优化露天边坡稳定性参数。",
    "en": "Direct Shear Test",
    "id": "direct-shear-test",
    "zh": "直剪试验"
  },
  {
    "abbr": "",
    "aliases": [
      "Swelling Rock",
      "膨胀岩",
      "膨胀围岩"
    ],
    "category": "rockmass",
    "defEn": "Rock or fault material containing water-sensitive clay minerals or anhydrite that absorbs moisture after excavation and expands in volume. Uncontrolled swelling generates high pressures against ground support, heaving floors and cracking shotcrete liners.",
    "defZh": "含有亲水黏土矿物或硬石膏的岩石或断层带物质，开挖揭露后吸水发生体积膨胀。膨胀性围岩若未有效控制，会对围岩支护产生巨大膨胀压力，引发底鼓和喷射混凝土开裂。",
    "exEn": "Engineers specified a closed concrete invert and moisture control when the decline intersected swelling ground in a clay-altered fault zone.",
    "exZh": "斜坡道揭露黏土蚀变断层带中的膨胀性围岩后，工程师采用了封闭仰拱和控水措施。",
    "en": "Swelling Ground",
    "id": "swelling-ground",
    "zh": "膨胀性围岩"
  },
  {
    "abbr": "",
    "aliases": [
      "Overcoring Stress Measurement",
      "套孔解除法",
      "应力解除法"
    ],
    "category": "rockmass",
    "defEn": "An in-situ stress measurement technique in which a strain-gauged instrument is cemented inside a small pilot borehole and then isolated from surrounding rock stresses by drilling a larger concentric core barrel over it. Elastic rebound strains measured during overcoring are converted into the local three-dimensional stress tensor.",
    "defZh": "将贴有应变片的测量探头胶结在小直径先导孔内，再用大直径同心岩心管套钻解除周围岩体应力的地应力测量方法。通过换算套孔应力解除法测得的弹性回弹应变，可求得局部三维地应力状态。",
    "exEn": "Consultants completed an overcoring stress campaign from a deep exploration crosscut before finalising the new stope design.",
    "exZh": "顾问团队在深部勘探穿脉完成了套孔应力解除法测试，为最终采场设计提供依据。",
    "en": "Overcoring",
    "id": "overcoring",
    "zh": "套孔应力解除法"
  },
  {
    "abbr": "",
    "aliases": [
      "Creep Deformation",
      "Time-Dependent Deformation",
      "蠕变",
      "岩体蠕变"
    ],
    "category": "rockmass",
    "defEn": "Slow, time-dependent plastic deformation of a rock mass under sustained stress over weeks, months, or years, especially pronounced in evaporites, soft shales, and heavily sheared zones. Persistent rock creep gradually closes excavations and steadily loads passive support elements.",
    "defZh": "岩体在持续应力作用下历经数周、数月乃至数年发生的缓慢时效塑性变形，在蒸发岩、软弱页岩及强烈剪切带中尤为显著。持续的岩石蠕变会逐步缩小巷道断面并不断增加被动支护受力。",
    "exEn": "Extensometer data showed steady rock creep in the footwall shale drive, prompting early installation of yielding support.",
    "exZh": "多点位移计数据显示下盘页岩平巷存在持续岩石蠕变，促使团队提前实施让压支护。",
    "en": "Rock Creep",
    "id": "rock-creep",
    "zh": "岩石蠕变"
  },
  {
    "abbr": "",
    "aliases": [
      "Discontinuity Spacing",
      "Fracture Spacing",
      "结构面间距",
      "裂隙间距"
    ],
    "category": "rockmass",
    "defEn": "The perpendicular distance measured between adjacent parallel joints belonging to the same joint set within a rock mass. Closer joint spacing reduces intact block size, lowers rock mass quality ratings, and increases the need for surface support.",
    "defZh": "岩体中同一节理组内相邻平行节理面之间的垂直距离。节理间距越密，岩体块度越小，岩体质量分级越低，对表面支护的需求也随之增大。",
    "exEn": "Tight joint spacing logged in the hangingwall alerted engineers to tighten the support pattern before advancing the heading.",
    "exZh": "上盘编录显示节理间距极密，提醒工程师在推进掘进工作面前加密支护布置。",
    "en": "Joint Spacing",
    "id": "joint-spacing",
    "zh": "节理间距"
  },
  {
    "abbr": "",
    "aliases": [
      "W/C Ratio",
      "Grout Water-Cement Ratio",
      "浆液水灰比"
    ],
    "category": "rockmass",
    "defEn": "The ratio of the mass of water to the mass of cementitious binder used in mixing cable bolt grout, shotcrete, or cemented backfill. Controlling the water-cement ratio balances pumpability against cured compressive strength and long-term durability.",
    "defZh": "配制锚索注浆液、喷射混凝土或胶结充填料时，拌合水质量与胶凝材料质量之比。合理控制水灰比可在可泵性与养护后抗压强度及长期耐久性之间取得平衡。",
    "exEn": "The bolting supervisor checked the grout water-cement ratio with a mud balance before pumping cement into overhead cable bolt holes.",
    "exZh": "支护主管在向顶板锚索孔注浆前，使用泥浆比重计核查了浆液水灰比。",
    "en": "Water-Cement Ratio",
    "id": "water-cement-ratio",
    "zh": "水灰比"
  },
  {
    "abbr": "",
    "aliases": [
      "Scaling Jumbo",
      "Scaler",
      "机械撬毛车",
      "撬毛机"
    ],
    "category": "rockmass",
    "defEn": "A purpose-built underground mobile machine fitted with an articulated hydraulic boom and impact hammer or scaling pick to pry loose rock safely from backs and sidewalls. Operating from an enclosed protective cab keeps operators clear of falling rock during scaling.",
    "defZh": "配备铰接式液压钻臂及冲击锤或撬毛齿的专用井下移动设备，用于安全清除顶板和两帮松动岩石。操作工在封闭防护驾驶室内操作撬毛台车，可在撬毛时远离落石风险。",
    "exEn": "After blasting the development round, the crew sent in the mechanical scaler to knock down loose rock before bolting began.",
    "exZh": "掘进爆破后，班组先安排撬毛台车清除松动浮石，随后再开展锚杆支护作业。",
    "en": "Mechanical Scaler",
    "id": "mechanical-scaler",
    "zh": "撬毛台车"
  },
  {
    "abbr": "",
    "aliases": [
      "平行样",
      "副样"
    ],
    "category": "geology",
    "defEn": "A second split taken from the same drill interval, coarse crush, or pulverised pulp and analysed independently to measure sampling and analytical precision. Duplicate samples are inserted routinely alongside certified reference materials and blanks within a geological Quality Assurance and Quality Control (QA/QC) programme.",
    "defZh": "从同一钻孔采样区间、粗碎样或磨细矿粉中分取第二份样品并独立化验，用于检验采样与分析精密度。重复样与标准物质、空白样一起按比例纳入地质质量保证与质量控制流程。",
    "exEn": "Wide scatter between original assays and field duplicate samples showed the gold mineralisation had a strong nugget effect.",
    "exZh": "原始化验值与现场重复样结果离散较大，表明该金矿化具有显著的块金效应。",
    "en": "Duplicate Sample",
    "id": "duplicate-sample",
    "zh": "重复样"
  },
  {
    "abbr": "",
    "aliases": [
      "Rock Porosity",
      "岩石孔隙度",
      "孔隙率"
    ],
    "category": "geology",
    "defEn": "The fraction of a rock or soil's total volume occupied by open voids, pores, and micro-fractures capable of storing fluids such as groundwater. While porosity defines storage capacity, interconnected pore networks are required for fluids to flow readily.",
    "defZh": "岩石或土体总体积中由能够储存地下水等流体的孔隙、空洞和微裂隙所占的比例。孔隙度决定了储水能力，而孔隙彼此连通则是流体顺利渗流的前提。",
    "exEn": "Hydrogeologists measured high porosity in the weathered sandstone unit, indicating substantial groundwater storage ahead of pit expansion.",
    "exZh": "水文地质师测得风化砂岩层孔隙度较高，表明扩帮前方赋存较丰富的地下水储量。",
    "en": "Porosity",
    "id": "porosity",
    "zh": "孔隙度"
  },
  {
    "abbr": "K",
    "aliases": [
      "Permeability Coefficient",
      "水力传导系数"
    ],
    "category": "geology",
    "defEn": "A quantitative measure of how easily water moves through a saturated rock mass or porous soil under a given hydraulic gradient. Hydrogeologists estimate hydraulic conductivity from pumping or packer tests to model mine inflow and dewatering bore layouts.",
    "defZh": "定量表征水在单位水力坡度作用下通过饱和岩体或多孔土层难易程度的参数。水文地质师常通过抽水试验或压水试验测定渗透系数，用于模拟矿山涌水和布置疏干井。",
    "exEn": "Packer tests across the fractured dolomite returned elevated hydraulic conductivity, prompting engineers to add extra dewatering bores.",
    "exZh": "裂隙白云岩段压水试验测得渗透系数偏高，促使工程师增设了多口疏干井。",
    "en": "Hydraulic Conductivity",
    "id": "hydraulic-conductivity",
    "zh": "渗透系数"
  },
  {
    "abbr": "",
    "aliases": [
      "Lithological Contact",
      "Rock Contact",
      "岩性接触面",
      "接触带"
    ],
    "category": "geology",
    "defEn": "The boundary surface separating two adjacent rock units of different lithology, age, or alteration style, formed by deposition, igneous intrusion, or faulting. Geological contacts often control orebody geometry and act as planes of geotechnical weakness.",
    "defZh": "分隔两种不同岩性、时代或蚀变特征相邻岩体的界面，可由沉积、岩浆侵入或断层错动形成。地质界线常控制矿体空间形态，并易成为岩土工程软弱面。",
    "exEn": "The mine geologist mapped a sharp geological contact between barren basalt and mineralised porphyry along the freshly exposed bench face.",
    "exZh": "矿山地质师在新揭露的台阶坡面上编录了无矿玄武岩与含矿斑岩之间清晰的地质界线。",
    "en": "Geological Contact",
    "id": "geological-contact",
    "zh": "地质界线"
  },
  {
    "abbr": "VMS",
    "aliases": [
      "VMS Deposit",
      "Massive Sulphide Deposit",
      "块状硫化物矿床"
    ],
    "category": "geology",
    "defEn": "A polymetallic ore deposit formed on or near the ancient seafloor where metal-rich hydrothermal fluids discharged through volcanic vents and precipitated dense lenses of copper, zinc, lead, and precious-metal sulphides. Because of their high sulphide content, these deposits require careful acid mine drainage and spontaneous combustion management.",
    "defZh": "在古海底及其附近由火山热液喷口喷出的含金属流体沉淀形成的多金属矿床，常呈致密透镜状富集铜、锌、铅及贵金属硫化物。火山成因块状硫化物矿床因硫化物含量高，需重点防范酸性矿山排水与自燃发火。",
    "exEn": "Exploration drilling intersected dense chalcopyrite-sphalerite lenses typical of a buried volcanogenic massive sulphide deposit.",
    "exZh": "勘探钻孔揭露致密黄铜矿—闪锌矿透镜体，呈现典型隐伏火山成因块状硫化物矿床特征。",
    "en": "Volcanogenic Massive Sulphide Deposit",
    "id": "vms-deposit",
    "zh": "火山成因块状硫化物矿床"
  },
  {
    "abbr": "",
    "aliases": [
      "Grab Sample",
      "拣块样",
      "手工拣块取样"
    ],
    "category": "geology",
    "defEn": "A rapid, non-systematic sampling method in which a geologist collects hand-picked rock fragments from an outcrop, muckpile, or stockpile for preliminary assaying. Because grab sampling is prone to selection bias, its results are indicative only and are not used directly for mineral resource estimation.",
    "defZh": "地质人员从露头、爆堆或矿堆中手工拣取岩块送检的快速非系统取样方法。由于拣块取样易受主观选样偏差影响，其化验结果仅作指示参考，不得直接用于矿产资源量估算。",
    "exEn": "During early reconnaissance, the geologist used grab sampling on weathered vein outcrops to confirm whether copper mineralisation was present.",
    "exZh": "早期踏勘阶段，地质师对风化矿脉露头开展拣块取样，以初步验证是否存在铜矿化。",
    "en": "Grab Sampling",
    "id": "grab-sampling",
    "zh": "拣块取样"
  },
  {
    "abbr": "",
    "aliases": [
      "Observation Bore",
      "Monitoring Well",
      "地下水监测井",
      "观测井"
    ],
    "category": "geology",
    "defEn": "A dedicated cased borehole constructed to measure groundwater levels, pore water pressures, and water quality over time without extracting bulk water. Monitoring bores surround open pits, waste dumps, and tailings storage facilities to track drawdown and detect potential seepage.",
    "defZh": "专门成井下管、用于长期观测地下水位、孔隙水压力及水质变化而非大流量抽水的钻孔。监测井广泛布设于露天矿、排土场和尾矿库周边，用于跟踪水位降深和排查潜在渗流。",
    "exEn": "Environmental technicians sampled the downstream monitoring bore each month to verify that tailings seepage had not reached the local aquifer.",
    "exZh": "环保技术员每月对下游监测井取样化验，以核查尾矿渗流是否影响当地含水层。",
    "en": "Monitoring Bore",
    "id": "monitoring-bore",
    "zh": "监测井"
  },
  {
    "abbr": "",
    "aliases": [
      "Tie-In Pattern",
      "Initiation Sequence",
      "起爆网路",
      "爆破联线"
    ],
    "category": "production",
    "defEn": "The planned layout and physical connection of surface delays, detonators, and initiation lines that govern the exact firing order of individual blastholes. A well-verified blast tie-in ensures proper free-face relief, controlled vibration, and minimal misfire risk.",
    "defZh": "决定各炮孔精确起爆顺序的地表延时器件、雷管及起爆线路的布置与现场连接作业。经过严格核验的爆破网路连接可确保良好自由面条件、控制振动并降低盲炮风险。",
    "exEn": "Two licensed shotfirers independently walked the bench to audit the blast tie-in before clearing personnel to the exclusion zone boundary.",
    "exZh": "两名持证爆破员在人员撤离至警戒区边界前，分别逐排复核了爆破网路连接。",
    "en": "Blast Tie-In",
    "id": "blast-tie-in",
    "zh": "爆破网路连接"
  },
  {
    "abbr": "",
    "aliases": [
      "Drill Shank",
      "钻机钎尾",
      "凿岩钎尾"
    ],
    "category": "production",
    "defEn": "A hardened alloy-steel coupling installed at the front of a hydraulic rock drill that transfers percussive impact energy, rotation torque, and flushing fluid directly into the drill rod string. Worn shank adapters reduce drilling efficiency and accelerate thread damage across connected rods.",
    "defZh": "安装在液压凿岩机前端的硬化合金钢连接件，负责将冲击能量、回转扭矩和冲洗水气直接传递至钻杆柱。磨损的钎尾会降低凿岩效率并加速所连钻杆的螺纹损坏。",
    "exEn": "The jumbo fitter replaced a cracked shank adapter during the service window before it could damage the new drill rods.",
    "exZh": "台车维修钳工在检修窗口期更换了开裂的钎尾，避免其进一步损坏新钻杆。",
    "en": "Shank Adapter",
    "id": "shank-adapter",
    "zh": "钎尾"
  },
  {
    "abbr": "",
    "aliases": [
      "Belt Idler",
      "Idler Roller",
      "皮带托辊",
      "输送机托辊"
    ],
    "category": "production",
    "defEn": "A cylindrical bearing-mounted roller supported in steel frames along a belt conveyor to carry the loaded belt and guide the return strand smoothly. Seized conveyor idlers create friction heat, accelerate belt wear, and pose a serious conveyor fire hazard.",
    "defZh": "安装在带式输送机钢架上的圆柱形带轴承滚筒，用于支承载料胶带并平稳引导回程皮带运行。卡死的托辊会产生剧烈摩擦发热、加剧皮带磨损，并构成严重的火灾隐患。",
    "exEn": "Plant patrol operators flagged a noisy, overheated conveyor idler using a thermal camera so fitters could isolate and replace it safely.",
    "exZh": "巡检工用热像仪发现异响过热的托辊后立即报修，由钳工能量隔离后安全更换。",
    "en": "Conveyor Idler",
    "id": "conveyor-idler",
    "zh": "托辊"
  },
  {
    "abbr": "",
    "aliases": [
      "Grade Blending",
      "Feed Blending",
      "矿石配矿",
      "均化配矿"
    ],
    "category": "production",
    "defEn": "The controlled mixing of ore from multiple active mining faces or stockpiles to supply the processing plant with consistent head grade, hardness, and mineralogy. Effective ore blending reduces process upsets and helps maximise metallurgical recovery.",
    "defZh": "将来自多个作业采场或矿堆的矿石按比例受控混配，为选矿厂提供品位、硬度和矿物组成稳定的给矿。科学配矿可减少选厂工况波动，有助于提高选矿回收率。",
    "exEn": "Production planners scheduled ore blending between soft oxide stockpiles and hard fresh ore to keep mill throughput steady.",
    "exZh": "生产计划员安排将松软氧化矿堆与坚硬原生矿进行配矿，以维持磨机处理量稳定。",
    "en": "Ore Blending",
    "id": "ore-blending",
    "zh": "配矿"
  },
  {
    "abbr": "PM",
    "aliases": [
      "Preventive Maintenance",
      "Scheduled Maintenance",
      "计划检修",
      "预防性保养"
    ],
    "category": "production",
    "defEn": "Scheduled equipment inspections, lubrication, component testing, and planned part replacements performed at regular operating-hour or calendar intervals before breakdowns occur. Consistent preventative maintenance improves equipment availability, lowers repair costs, and prevents hazardous in-service failures.",
    "defZh": "在设备发生故障前，按固定运行小时或日历周期开展的计划性检查、润滑、部件检测及更换作业。坚持开展预防性维护可提高设备可用率、降低维修成本并预防危险的运行故障。",
    "exEn": "Workshop planners brought the haul truck into the bay on schedule for preventative maintenance, oil sampling, and brake inspection.",
    "exZh": "机修计划员按计划将矿用卡车调入车间开展预防性维护，并完成油液取样和制动检查。",
    "en": "Preventative Maintenance",
    "id": "preventative-maintenance",
    "zh": "预防性维护"
  },
  {
    "abbr": "",
    "aliases": [
      "Pre-Start Meeting",
      "Safety Briefing",
      "班前会",
      "安全交底会"
    ],
    "category": "production",
    "defEn": "A short, focused crew briefing held at the start of a shift or before non-routine work to review task plans, site hazards, weather or ground changes, and critical safety controls. Encouraging active crew participation helps align everyone before work begins.",
    "defZh": "在每班开工前或非常规作业前召开的简短专题班组会议，用于布置作业计划、通报现场风险、天气或围岩变化及关键安全控制措施。班前安全会鼓励全员发言，确保作业前共识一致。",
    "exEn": "During the morning toolbox talk, the supervisor briefed drillers on recent rain and reminded everyone to check pit road conditions.",
    "exZh": "早班班前安全会上，主管向钻工通报了近期降雨情况，并提醒全员注意露天道路状况。",
    "en": "Toolbox Talk",
    "id": "toolbox-talk",
    "zh": "班前安全会"
  },
  {
    "abbr": "",
    "aliases": [
      "Sustaining Capex",
      "维持资本",
      "维持性资本开支"
    ],
    "category": "production",
    "defEn": "Ongoing capital expenditure required during operations to maintain existing production capacity—such as decline extensions, tailings dam raises, and mobile fleet replacements—rather than expanding output. It is a major component of All-In Sustaining Cost (AISC).",
    "defZh": "矿山生产期间为维持现有产能而持续投入的资本性支出，包括斜坡道延深、尾矿坝加高及移动设备更新等，而非扩产投资。维持性资本支出是全维持成本的重要组成部分。",
    "exEn": "Finance teams updated the five-year budget to capture sustaining capital needed for the next tailings embankment raise and truck rebuilds.",
    "exZh": "财务团队更新五年预算，将下一期尾矿坝加高和卡车大修所需的维持性资本支出纳入核算。",
    "en": "Sustaining Capital",
    "id": "sustaining-capital",
    "zh": "维持性资本支出"
  },
  {
    "abbr": "ADT",
    "aliases": [
      "Articulated Truck",
      "铰接卡车",
      "铰接自卸车"
    ],
    "category": "openpit",
    "defEn": "An all-wheel-drive off-highway haul truck with a pivoting articulated joint between its cab and dump body, designed to traverse steep, muddy, or uneven terrain. Articulated dump trucks are commonly used for pioneering, topsoil stripping, waste dump shaping, and small-scale pit haulage.",
    "defZh": "驾驶室与车厢之间通过铰接转向机构连接的全轮驱动非公路自卸车，适合在陡坡、泥泞或崎岖场地行驶。铰接式自卸卡车常用于先导开挖、表土剥离、排土场整形及小型露天矿运输。",
    "exEn": "Because heavy rain left the topsoil stripping area muddy, supervisors deployed an articulated dump truck instead of rigid haul trucks.",
    "exZh": "强降雨导致表土剥离区泥泞湿滑，主管改派铰接式自卸卡车替代刚性矿用卡车作业。",
    "en": "Articulated Dump Truck",
    "id": "articulated-dump-truck",
    "zh": "铰接式自卸卡车"
  },
  {
    "abbr": "",
    "aliases": [
      "Continuous Surface Miner",
      "露天连续采矿机"
    ],
    "category": "openpit",
    "defEn": "A tracked heavy machine equipped with a rotating cutting drum fitted with tungsten-carbide picks that slices, crushes, and loads layered rock continuously without drilling and blasting. Surface miners enable selective mining of thin seams and reduce vibration near sensitive infrastructure.",
    "defZh": "配备镶有硬质合金截齿旋转滚筒的履带式重型采掘设备，可在无需钻孔爆破的条件下连续切削、破碎并装载层状矿岩。露天采矿机适用于薄矿层选择性开采，并可降低敏感设施周边振动。",
    "exEn": "Operations selected a surface miner to excavate thin coal bands cleanly without blasting near the site boundary.",
    "exZh": "矿山选用露天采矿机在矿界附近免爆精准采掘薄煤层，避免爆破振动影响周边。",
    "en": "Surface Miner",
    "id": "surface-miner",
    "zh": "露天采矿机"
  },
  {
    "abbr": "",
    "aliases": [
      "Crest Unloading",
      "坡顶减载",
      "削方减载"
    ],
    "category": "openpit",
    "defEn": "A slope stabilisation method in which rock or soil is excavated from the upper crest of an unstable pit wall or dump slope to reduce driving gravitational weight along a potential slip surface. Slope unloading is frequently combined with slope depressurisation or a toe buttress.",
    "defZh": "通过开挖清除不稳定露天边坡或排土场坡顶上部岩土体，以减小潜在滑动面下滑驱动力的边坡加固措施。削坡减载常与边坡减压或坡脚反压体联合实施。",
    "exEn": "After radar detected accelerating movement near the weathered crest, geotechnical engineers initiated slope unloading on the upper benches.",
    "exZh": "边坡雷达监测到风化坡顶加速位移后，岩土工程师立即在上部台阶组织削坡减载。",
    "en": "Slope Unloading",
    "id": "slope-unloading",
    "zh": "削坡减载"
  },
  {
    "abbr": "",
    "aliases": [
      "Dig Line Mark-Out",
      "Ore Markup",
      "采掘界线标定",
      "现场矿岩划线"
    ],
    "category": "openpit",
    "defEn": "The field process of transferring planned dig-block boundaries onto a blasted muckpile using survey GPS, coloured flagging tape, or spray paint before excavation begins. Clear ore mark-out guides excavator operators to separate ore from waste rock accurately and limit dilution.",
    "defZh": "在开挖前利用测量定位仪、彩色标识带或喷漆将设计的采掘块段边界放样至爆堆表面的现场作业。清晰的矿岩界线标定有助于挖掘机操作工精准分采矿岩并控制贫化。",
    "exEn": "Grade control technicians completed the ore mark-out across the fresh muckpile with coloured tape before the excavator moved onto the bench.",
    "exZh": "挖掘机进驻台阶前，品位控制技术员用彩色标识带在新爆堆表面完成了矿岩界线标定。",
    "en": "Ore Mark-Out",
    "id": "ore-mark-out",
    "zh": "矿岩界线标定"
  },
  {
    "abbr": "",
    "aliases": [
      "Pioneer Work",
      "Pioneer Dozing",
      "先导修路",
      "初期开拓作业"
    ],
    "category": "openpit",
    "defEn": "Initial earthworks and access-cutting performed by bulldozers, excavators, and drills on steep or undisturbed terrain to establish safe working pads and haul ramps before full-scale bench mining starts. Pioneering demands heightened slope, roll-over, and rockfall controls.",
    "defZh": "在正式台阶开采前，由推土机、挖掘机和钻机在陡峭或原始地形上先行开辟安全作业平台和运输坡道的初期土石方作业。先导开挖需重点强化边坡稳定、防倾翻及防落石控制措施。",
    "exEn": "Experienced dozer operators cut the initial access track during hillside pioneering under a strict risk assessment and spotter control.",
    "exZh": "经验丰富的推土机操作工在严格风险评估与专人指挥下，完成了山坡先导开挖便道修筑。",
    "en": "Pioneering",
    "id": "pioneering",
    "zh": "先导开挖"
  },
  {
    "abbr": "",
    "aliases": [
      "Slope Rilling",
      "坡面冲沟",
      "细沟冲刷"
    ],
    "category": "openpit",
    "defEn": "The formation of narrow, shallow channels carved into soil or waste-dump batters by concentrated stormwater runoff. If left unremediated during mine rehabilitation, rill erosion can deepen into severe gullies that undermine cover systems and transport sediment off site.",
    "defZh": "集中降雨径流在表土层或排土场边坡坡面上冲刷形成的窄浅水沟。在矿山复垦期间若未及时治理，细沟侵蚀可能发展为深大冲沟，破坏封场覆盖层并导致泥沙外排。",
    "exEn": "After tropical storms, environmental officers inspected rehabilitated dump batters for rill erosion and repaired damaged diversion drains.",
    "exZh": "热带风暴过后，环保人员巡查已复垦排土场边坡的细沟侵蚀情况，并修复受损截洪沟。",
    "en": "Rill Erosion",
    "id": "rill-erosion",
    "zh": "细沟侵蚀"
  },
  {
    "abbr": "TKPH",
    "aliases": [
      "Tyre Heat Rating",
      "轮胎吨公里值",
      "轮胎热负荷指标"
    ],
    "category": "openpit",
    "defEn": "A thermal operating index expressing the work capacity of an off-highway haul truck tyre as the product of average tyre load and average haul speed. Matching site operating demands to tyre Tonne-Kilometre Per Hour (TKPH) ratings prevents overheating and premature tyre failure.",
    "defZh": "以轮胎平均载荷与平均车速乘积表示的非公路矿用卡车轮胎热负荷工作能力指标。使现场运输工况与轮胎吨公里每小时额定值相匹配，可有效预防轮胎过热和早期损坏。",
    "exEn": "Haulage engineers capped downhill speeds on the long ramp in summer to keep truck tyres within their tonne-kilometre per hour rating.",
    "exZh": "夏季高温期间，运输工程师限制长坡道车速，使矿用卡车轮胎处于吨公里每小时额定范围内。",
    "en": "Tonne-Kilometre Per Hour",
    "id": "tonne-kilometre-per-hour",
    "zh": "吨公里每小时"
  },
  {
    "abbr": "",
    "aliases": [
      "Flotation Tank",
      "Mechanical Flotation Cell",
      "浮选槽"
    ],
    "category": "processing",
    "defEn": "An agitated tank or column vessel in which conditioned ore slurry is mixed with air bubbles so hydrophobic mineral particles attach to rising froth and overflow as concentrate. Processing plants arrange multiple flotation cells in banks to achieve target grade and recovery.",
    "defZh": "通过搅拌或充气使调浆后的矿浆与空气气泡充分混合、令疏水性矿物颗粒附着气泡上浮溢流形成精矿的槽体或柱式设备。选矿厂通常将多台浮选机串联成组以达到目标精矿品位与回收率。",
    "exEn": "The flotation operator adjusted the air valve and pulp level on the first flotation cell to stabilise froth overflow.",
    "exZh": "浮选操作工微调首槽浮选机的充气阀和液位，以稳定泡沫溢流状态。",
    "en": "Flotation Cell",
    "id": "flotation-cell",
    "zh": "浮选机"
  },
  {
    "abbr": "",
    "aliases": [
      "Sizing Screen",
      "Dewatering Screen",
      "筛分机",
      "直线振动筛"
    ],
    "category": "processing",
    "defEn": "A mechanical screening machine that uses eccentric-weight drives to vibrate perforated steel, polyurethane, or wire-mesh decks, separating crushed ore or slurry into size fractions. Vibrating screens also perform ore washing, trash removal, and product dewatering across processing plants.",
    "defZh": "利用偏心块激振器带动冲孔钢板、聚氨酯或金属丝筛网振动，将破碎矿石或矿浆按粒度分级的机械设备。振动筛在选矿厂还广泛用于洗矿、除杂和产品脱水作业。",
    "exEn": "Maintenance crews isolated the crusher discharge vibrating screen to replace a torn polyurethane panel allowing oversized stone through.",
    "exZh": "检修班组对破碎机排料振动筛实施能量隔离，更换破损聚氨酯筛板以防大块漏筛。",
    "en": "Vibrating Screen",
    "id": "vibrating-screen",
    "zh": "振动筛"
  },
  {
    "abbr": "",
    "aliases": [
      "离心重选机",
      "离心选矿设备"
    ],
    "category": "processing",
    "defEn": "A high-G gravity separation unit that spins slurry inside a ribbed rotating bowl so dense fine minerals, particularly free gold, are captured in fluidised riffles while lighter gangue washes away. It is commonly installed in grinding circulating loads to recover coarse precious metals early.",
    "defZh": "利用高速旋转带格条转鼓产生强大离心力场，在流态化格槽中捕集细粒高密度矿物（尤其是游离金）并冲走轻质脉石的重选设备。离心选矿机常配置于磨矿循环负荷中以早收粗粒贵金属。",
    "exEn": "Plant operators washed down the centrifugal concentrator bowl during the batch cycle and sent the rich gravity concentrate to the gold room.",
    "exZh": "选厂操作工在批次循环中冲洗离心选矿机转鼓，并将富集的重选精矿送往冶炼室。",
    "en": "Centrifugal Concentrator",
    "id": "centrifugal-concentrator",
    "zh": "离心选矿机"
  },
  {
    "abbr": "",
    "aliases": [
      "Roughing Stage",
      "Rougher Circuit",
      "浮选粗选",
      "粗选作业"
    ],
    "category": "processing",
    "defEn": "The initial separation stage in a froth flotation circuit designed primarily to recover as much valuable mineral as possible into a low-to-moderate-grade rougher concentrate while rejecting bulk gangue. Rougher concentrate typically advances to cleaner stages for upgrading, while tailings proceed to scavenging.",
    "defZh": "浮选流程中的首要分选作业，主要目标是在抛除大量脉石的同时，尽可能充分回收有用矿物并产出中低品位粗精矿。粗选产出的精矿通常送精选提质，尾矿则进入扫选进一步回收。",
    "exEn": "The metallurgist reviewed assay trends across the rougher flotation bank to ensure copper recovery stayed on target after an ore blend change.",
    "exZh": "配矿变化后，选矿工程师复核粗选作业各槽化验趋势，确保铜回收率保持在目标水平。",
    "en": "Rougher Flotation",
    "id": "rougher-flotation",
    "zh": "粗选"
  },
  {
    "abbr": "",
    "aliases": [
      "Water Coagulant",
      "混凝剂"
    ],
    "category": "processing",
    "defEn": "A chemical reagent—commonly an inorganic metal salt or low-molecular-weight polymer—added to tailings slurry or process water to neutralise electrical surface charges on suspended fine particles. By allowing fine colloids to cluster into micro-flocs, a coagulant prepares slurry for faster settling with flocculants.",
    "defZh": "添加于尾矿矿浆或工艺水中、用于中和悬浮微细颗粒表面电荷的无机金属盐或低分子量聚合物药剂。凝聚剂促使微细胶体聚集成微絮团，为后续絮凝剂加速沉降创造条件。",
    "exEn": "When cloudy overflow appeared in the thickener, operators dosed a small stream of coagulant ahead of the flocculant feedbox.",
    "exZh": "浓密机溢流出现浑浊后，操作工在絮凝剂给药槽前投加少量凝聚剂以改善澄清效果。",
    "en": "Coagulant",
    "id": "coagulant",
    "zh": "凝聚剂"
  },
  {
    "abbr": "",
    "aliases": [
      "Agitated Leach Tank",
      "Cyanidation Tank",
      "搅拌浸出槽",
      "氰化浸出槽"
    ],
    "category": "processing",
    "defEn": "A large vertical cylindrical vessel equipped with mechanical agitators and air or oxygen spargers where ground ore slurry is mixed with chemical lixiviants such as cyanide or acid to dissolve target metals. Leach tanks are connected in series to provide sufficient residence time for metal dissolution.",
    "defZh": "配备机械搅拌器和空气或氧气分布器的大型立式圆筒槽体，用于将磨细矿浆与氰化物或酸等浸出剂充分混合以溶解目标金属。浸出槽通常多槽串联运行，以确保足够的金属浸出停留时间。",
    "exEn": "Plant technicians checked dissolved oxygen probes and lime dosing inside the first leach tank to maintain steady gold dissolution.",
    "exZh": "选厂技术员核查首台浸出槽的溶氧探头和石灰加药情况，以维持金浸出速率稳定。",
    "en": "Leach Tank",
    "id": "leach-tank",
    "zh": "浸出槽"
  },
  {
    "abbr": "",
    "aliases": [
      "Penstock",
      "Decant Structure",
      "尾矿库排水塔",
      "溢水塔"
    ],
    "category": "processing",
    "defEn": "A vertical concrete or steel intake structure built inside a Tailings Storage Facility (TSF) decant pond to draw clarified supernatant water off at controlled elevations and route it back to the processing plant. Raising stop-logs or rings as tailings accumulate keeps discharge water clear and maintains safe freeboard.",
    "defZh": "建于尾矿库澄清水池内的立式混凝土或钢制进水构筑物，用于按受控高程引排上清液并回送选矿厂循环利用。随着尾矿堆高逐步加高排水塔叠梁或套环，可保证回水清澈并维持安全超高。",
    "exEn": "Tailings operators added another concrete ring to the decant tower as the tailings beach rose to keep turbid slurry out of return water.",
    "exZh": "随着尾矿干滩抬升，尾矿工为排水塔加装一节混凝土圈，防止浑浊矿浆进入回水系统。",
    "en": "Decant Tower",
    "id": "decant-tower",
    "zh": "排水塔"
  },
  {
    "abbr": "",
    "aliases": [
      "Mine Adit",
      "Drainage Adit",
      "排水平硐"
    ],
    "category": "underground",
    "defEn": "A horizontal or gently inclined underground passage driven from the side of a hill or mountain directly into an orebody for access, haulage, ventilation, or gravity drainage. Unlike a shaft or steep decline, an adit allows water to drain naturally towards the portal.",
    "defZh": "从山坡或山体侧面水平或微倾掘进、直通矿体的地下巷道，用于人员通行、运输、通风或自流排水。与竖井和陡坡斜坡道不同，平硐可实现井下涌水向硐口自然排出。",
    "exEn": "Engineers drove an adit into the lower hillside so groundwater could drain by gravity without installing heavy shaft pumps.",
    "exZh": "工程师从山坡下部掘进一条平硐，使地下水依靠重力自流排出，免去大型竖井水泵。",
    "en": "Adit",
    "id": "adit",
    "zh": "平硐"
  },
  {
    "abbr": "",
    "aliases": [
      "Head Sheave",
      "Hoist Sheave",
      "井架天轮",
      "导向天轮"
    ],
    "category": "underground",
    "defEn": "A large grooved steel pulley mounted at the top of a shaft headframe to guide the hoist rope from the winder down into the vertical shaft. Proper groove alignment and bearing maintenance prevent premature rope wear and vibration.",
    "defZh": "安装在竖井井架顶部的大型带槽钢轮，用于将提升机卷出的钢丝绳转向并引导垂直下入井筒。保持天轮绳槽对中与轴承润滑可防止钢丝绳异常磨损和振动。",
    "exEn": "Mechanical technicians used ultrasonic testing to inspect the sheave wheel rim and bearings during the scheduled shaft shutdown.",
    "exZh": "计划停井检修期间，机械技师对天轮轮缘和轴承开展了超声波探伤检查。",
    "en": "Sheave Wheel",
    "id": "sheave-wheel",
    "zh": "天轮"
  },
  {
    "abbr": "",
    "aliases": [
      "Winding Rope",
      "Shaft Rope",
      "竖井提升绳"
    ],
    "category": "underground",
    "defEn": "A high-strength multi-strand steel wire rope that suspends and raises or lowers cages, skips, and counterweights in a mine shaft. Hoist ropes undergo routine visual and non-destructive electromagnetic inspections to detect broken wires, corrosion, and diameter loss.",
    "defZh": "用于在竖井中悬吊并牵引罐笼、箕斗及平衡锤升降的高强度多股钢丝绳。提升钢丝绳须定期开展目视检查和无损电磁探伤，以及时发现断丝、锈蚀和绳径缩减。",
    "exEn": "Inspectors performed an electromagnetic scan along the full hoist rope length and confirmed no internal wire breaks had developed.",
    "exZh": "检测人员对提升钢丝绳全长实施电磁探伤，确认内部未出现断丝缺陷。",
    "en": "Hoist Rope",
    "id": "hoist-rope",
    "zh": "提升钢丝绳"
  },
  {
    "abbr": "",
    "aliases": [
      "Shaft Excavation",
      "竖井开凿",
      "凿井"
    ],
    "category": "underground",
    "defEn": "The specialised construction process of excavating a vertical shaft downwards from surface or an internal level while installing permanent concrete or steel lining, ground support, and shaft furnishings. Because crews work beneath suspended stages and hoisting lines, shaft sinking requires strict overhead protection and dewatering controls.",
    "defZh": "自地表或井下中段向下开挖竖井，并同步施工永久混凝土或钢井壁、围岩支护及井筒装备的专门工程。由于作业人员位于悬吊吊盘和提升线路下方，竖井掘砌需严格落实防坠落和排水管控。",
    "exEn": "During shaft sinking through the wet sandstone horizon, crews paused excavation to pre-grout fractures before advancing the next bench.",
    "exZh": "竖井掘砌穿过含水砂岩层时，施工班组暂停掘进并实施超前注浆封堵裂隙。",
    "en": "Shaft Sinking",
    "id": "shaft-sinking",
    "zh": "竖井掘砌"
  },
  {
    "abbr": "",
    "aliases": [
      "Pedestrian Cuddy",
      "Decline Cuddy",
      "避人硐",
      "行人躲避硐"
    ],
    "category": "underground",
    "defEn": "A small recessed alcove excavated into the sidewall of an underground decline or haulage drive to give pedestrians a protected waiting space clear of passing mobile equipment. Safety cuddies are clearly signed and kept free of stored materials at all times.",
    "defZh": "在井下斜坡道或运输平巷帮部开挖的小型凹室，供步行人员在移动设备通过时安全避让。躲避硐须设置醒目标识，并始终保持畅通，严禁堆放物料。",
    "exEn": "The surveyor stepped into a signed safety cuddy and signalled with his cap lamp while the loaded haul truck passed.",
    "exZh": "测量员步入设有标识的躲避硐并用矿灯示意，等待满载矿用卡车安全通过。",
    "en": "Safety Cuddy",
    "id": "safety-cuddy",
    "zh": "躲避硐"
  },
  {
    "abbr": "",
    "aliases": [
      "Floor Buckling",
      "Invert Heave",
      "巷道底鼓",
      "底板隆起"
    ],
    "category": "rockmass",
    "defEn": "The upward buckling or swelling of an underground excavation floor caused by high horizontal stresses, weak bedded strata, or water-induced clay expansion. Uncontrolled floor heave damages haulage surfaces, reduces clearance for mobile equipment, and destabilises sidewall support toes.",
    "defZh": "由高水平应力、软弱层状岩层或黏土吸水膨胀引发的井下巷道底板向上隆起变形。未及时治理的底鼓会破坏运输路面、缩小行车净空并削弱帮部支护脚部稳定。",
    "exEn": "After noticing cracks and rising rock along the haul drive, geotechnical engineers installed a reinforced concrete invert to arrest floor heave.",
    "exZh": "发现运输平巷底板开裂隆起后，岩土工程师施工钢筋混凝土仰拱以遏制底鼓。",
    "en": "Floor Heave",
    "id": "floor-heave",
    "zh": "底鼓"
  },
  {
    "abbr": "",
    "aliases": [
      "Fracture Aperture",
      "Discontinuity Aperture",
      "结构面张开度",
      "裂隙开度"
    ],
    "category": "rockmass",
    "defEn": "The perpendicular distance separating the two opposing rock walls of an open discontinuity, whether empty or filled with air, water, or infill minerals. Wider joint aperture reduces interlock between rock blocks, lowers shear strength, and sharply increases rock mass permeability.",
    "defZh": "张开结构面两侧相对岩壁之间的垂直间距，缝隙中可能为空腔、水或充填矿物。节理张开度越大，岩块间嵌锁作用越弱，抗剪强度越低，同时岩体渗透性显著升高。",
    "exEn": "Core logging showed wide joint aperture with iron staining, indicating active groundwater pathways behind the planned pit wall.",
    "exZh": "岩心编录显示节理张开度较大且见铁质浸染，表明设计边坡后方存在活跃地下水通道。",
    "en": "Joint Aperture",
    "id": "joint-aperture",
    "zh": "节理张开度"
  },
  {
    "abbr": "",
    "aliases": [
      "Hydrofracturing",
      "Hydrofrac",
      "水力压裂",
      "水压致裂法"
    ],
    "category": "rockmass",
    "defEn": "A technique in which pressurised fluid is pumped into an isolated borehole interval to initiate and propagate controlled fractures in the surrounding rock mass. In mining, hydraulic fracturing is used both to measure in-situ stress and to pre-condition strong rock ahead of caving operations.",
    "defZh": "向钻孔封隔段内泵注高压流体，使周围岩体起裂并沿受控方向扩展的技术。在采矿工程中，水压致裂既用于地应力测量，也用于崩落开采前对坚硬岩体进行预裂弱化。",
    "exEn": "Engineers conducted hydraulic fracturing in the strong hangingwall granite to encourage steady cave propagation and manage airblast risk.",
    "exZh": "工程师对坚硬上盘花岗岩实施水压致裂，以促进崩落扩展并控制冲击气浪风险。",
    "en": "Hydraulic Fracturing",
    "id": "hydraulic-fracturing",
    "zh": "水压致裂"
  },
  {
    "abbr": "",
    "aliases": [
      "Keystone Block",
      "关键岩块"
    ],
    "category": "rockmass",
    "defEn": "A removable rock block formed by intersecting discontinuities at an excavation boundary whose movement unlocks adjacent blocks and triggers progressive failure. Identifying and pinning key blocks early with bolts or cables stabilises the wider surrounding rock mass.",
    "defZh": "开挖边界处由相交结构面切割形成的可移动岩块，一旦失稳滑移便会解除相邻块体约束并引发连锁坍塌。尽早识别并用锚杆或锚索锁固关键块体，可有效稳定周边更大范围岩体。",
    "exEn": "Structural mapping pinpointed a steeply bounded key block in the intersection back, so crews installed extra cable bolts immediately.",
    "exZh": "构造编录识别出交叉口顶板存在陡倾边界关键块体，班组立即补打锚索加以锁固。",
    "en": "Key Block",
    "id": "key-block",
    "zh": "关键块体"
  },
  {
    "abbr": "",
    "aliases": [
      "Pinch Bar",
      "Pry Bar",
      "撬棍",
      "检撬棍"
    ],
    "category": "rockmass",
    "defEn": "A long, lightweight steel, aluminium, or fibreglass pry bar with hardened chisel points used by miners to sound rock faces and manually dislodge small loose fragments. Operators stand under supported ground on the uphill or safe side when using a scaling bar.",
    "defZh": "两端配有硬化凿尖的轻质钢、铝或玻璃钢长撬棍，供井下人员敲帮问顶并人工清除小型松动浮石。使用撬毛棍时，操作人员须站在已支护安全区域内侧身作业。",
    "exEn": "Standing under bolted mesh, the miner sounded the shoulder with a scaling bar and pried down two loose rock fragments.",
    "exZh": "矿工站在已挂网支护区域下，用撬毛棍敲击巷帮并撬落两块松动浮石。",
    "en": "Scaling Bar",
    "id": "scaling-bar",
    "zh": "撬毛棍"
  },
  {
    "abbr": "",
    "aliases": [
      "Cement Grout Pump",
      "灌浆泵",
      "压浆泵"
    ],
    "category": "rockmass",
    "defEn": "A positive-displacement piston or progressive-cavity pump designed to mix and inject thick cementitious grout under controlled pressure into cable bolt holes, self-drilling anchors, or fractured rock zones. Consistent pressure and flow help achieve complete hole encapsulation without air voids.",
    "defZh": "用于将稠厚水泥浆液按受控压力注入锚索孔、自钻式锚杆或破碎岩体裂隙的柱塞式或螺杆式容积泵。稳定的注浆泵压力与流量有助于保证钻孔灌浆饱满、不留空腔。",
    "exEn": "The bolter flushed the hoses and calibrated the grout pump before pumping cement paste into the deep hangingwall cable holes.",
    "exZh": "支护工冲洗管路并校准注浆泵后，开始向深部上盘锚索孔泵注水泥浆液。",
    "en": "Grout Pump",
    "id": "grout-pump",
    "zh": "注浆泵"
  },
  {
    "abbr": "",
    "aliases": [
      "Roof Tell-Tale",
      "Dual-Height Tell-Tale",
      "离层指示仪",
      "顶板位移指示器"
    ],
    "category": "rockmass",
    "defEn": "A simple mechanical visual indicator anchored at one or more horizons inside a roof borehole that displays progressive bed separation or sag through colour-coded bands. Tell-tales give underground crews immediate visual warning when roof movement reaches Trigger Action Response Plan (TARP) levels.",
    "defZh": "锚固在顶板钻孔内一个或多个深度层位、通过色带直观显示岩层离层或下沉量的简易机械监测仪表。顶板离层指示仪可在围岩变形触及触发行动响应计划级别时为现场人员提供即时目视预警。",
    "exEn": "The shift supervisor noticed the tell-tale had shifted into the amber band and immediately alerted the geotechnical engineer.",
    "exZh": "值班主管发现顶板离层指示仪色带进入预警区间，立即上报岩土工程师核查。",
    "en": "Tell-Tale",
    "id": "tell-tale",
    "zh": "顶板离层指示仪"
  },
  {
    "abbr": "",
    "aliases": [
      "Igneous Sill",
      "Intrusive Sill",
      "侵入岩床",
      "岩席"
    ],
    "category": "geology",
    "defEn": "A tabular body of igneous rock that intruded parallel to pre-existing bedding planes or metamorphic foliation rather than cutting across them. In stratified orebodies, sills can split economic seams and alter surrounding host-rock strength through baking.",
    "defZh": "顺着原有岩层层理或变质面理平行侵入冷凝而成的板状火成岩体。在层状矿体中，岩床可能将工业矿层分隔，并通过烘烤作用改变周边赋矿围岩强度。",
    "exEn": "Drilling revealed a horizontal dolerite sill splitting the upper and lower ore horizons across the northern limb of the deposit.",
    "exZh": "钻探揭露矿床北翼发育一条水平辉绿岩岩床，将上下两层矿体分隔开来。",
    "en": "Sill",
    "id": "sill",
    "zh": "岩床"
  },
  {
    "abbr": "",
    "aliases": [
      "Geological Unconformity",
      "地层不整合面",
      "不整合接触"
    ],
    "category": "geology",
    "defEn": "A buried erosion or non-deposition surface separating younger overlying strata from significantly older underlying rocks, representing a gap in the geological record. Unconformities can localise major mineral deposits and frequently act as zones of weathering or groundwater flow.",
    "defZh": "分隔上覆较新地层与下伏显著较老岩层的古剥蚀面或沉积间断面，代表地质历史中的沉积缺失。不整合面既可控制大型矿床赋存，也常成为强烈风化带或地下水运移通道。",
    "exEn": "Exploration geologists targeted the basal unconformity because mineralised fluids had pooled along the weathered contact below the sandstone.",
    "exZh": "勘探地质师重点钻探底部不整合面，因为含矿流体曾在砂岩下方的风化接触面富集。",
    "en": "Unconformity",
    "id": "unconformity",
    "zh": "不整合面"
  },
  {
    "abbr": "",
    "aliases": [
      "Diamond Core Saw",
      "切心机",
      "岩心切样机"
    ],
    "category": "geology",
    "defEn": "A water-cooled diamond-blade cutting machine used in a core yard to slice cylindrical diamond drill core lengthwise into equal halves or quarters for assaying while preserving an archive split. Enclosed guards and wet cutting minimise silica dust and operator hand-injury risks.",
    "defZh": "在岩心库内使用水冷金刚石锯片将圆柱状岩心纵向均匀劈分为二分之一或四分之一的切割设备，以便送样化验同时留存副样归档。岩心切割机配备防护罩和湿式切割系统，可降低粉尘及手部伤害风险。",
    "exEn": "The field technician checked the blade guard and water flow before slicing mineralised half-core on the automatic core saw.",
    "exZh": "现场技术员确认防护罩和冷却水流正常后，用自动岩心切割机切分含矿岩心。",
    "en": "Core Saw",
    "id": "core-saw",
    "zh": "岩心切割机"
  },
  {
    "abbr": "",
    "aliases": [
      "Lugeon Test",
      "Water Pressure Test",
      "吕荣试验",
      "钻孔压水试验"
    ],
    "category": "geology",
    "defEn": "An in-situ borehole hydrogeological test in which inflatable rubber packers isolate a selected rock interval while water is injected at measured pressures and flow rates. Engineers use packer test results to estimate local hydraulic conductivity and plan grouting or dewatering designs.",
    "defZh": "利用充气橡胶止水塞封隔钻孔内选定岩段，并按受控压力注水测定流量以评价岩体透水性的原位水文试验。压水试验结果常用于估算局部渗透系数，指导注浆封水或疏干设计。",
    "exEn": "Hydrogeologists ran a staged packer test across the faulted limestone zone to assess whether shaft pre-grouting would be required.",
    "exZh": "水文地质师在断层破碎灰岩段开展分段压水试验，以评估竖井是否需要超前注浆。",
    "en": "Packer Test",
    "id": "packer-test",
    "zh": "压水试验"
  },
  {
    "abbr": "COC",
    "aliases": [
      "Sample Custody",
      "Custody Form",
      "样品交接链",
      "样品保管链"
    ],
    "category": "geology",
    "defEn": "The chronological paper or digital audit trail documenting every person who collects, seals, transports, receives, and analyses a geological or environmental sample. Maintaining an unbroken chain of custody safeguards assay integrity against tampering, mix-ups, and compliance disputes.",
    "defZh": "按时间顺序完整记录地质或环境样品采集、封装、运输、接收及分析各环节经手人的纸质或电子追溯台账。保持完整不中断的样品监管链可防范样品调包、混淆及合规争议。",
    "exEn": "The dispatch officer verified tamper-evident bag seals and signed the chain of custody form before releasing core samples to the courier.",
    "exZh": "发货员核对防拆样袋封条并签署样品监管链单据后，方将岩心样品交由承运方送检。",
    "en": "Chain of Custody",
    "id": "chain-of-custody",
    "zh": "样品监管链"
  },
  {
    "abbr": "",
    "aliases": [
      "Epithermal Gold Deposit",
      "浅成热液矿床"
    ],
    "category": "geology",
    "defEn": "A precious-metal or polymetallic hydrothermal mineral deposit formed at relatively shallow crustal depths and low-to-moderate temperatures from volcanic-related fluids. Epithermal deposits typically exhibit banded quartz veins, clay alteration haloes, and sharp grade variations requiring close grade control.",
    "defZh": "与火山活动热液有关、在较浅地壳深度和中低温条件下形成的贵金属或多金属矿床。浅成低温热液矿床常发育条带状石英脉和黏土蚀变晕，品位变化剧烈，需加强品位控制。",
    "exEn": "Banded chalcedonic quartz veins and pervasive clay alteration confirmed the prospect was a classic low-sulphidation epithermal deposit.",
    "exZh": "条带状玉髓石英脉及广泛黏土蚀变特征证实该靶区属于典型的浅成低温热液矿床。",
    "en": "Epithermal Deposit",
    "id": "epithermal-deposit",
    "zh": "浅成低温热液矿床"
  },
  {
    "abbr": "",
    "aliases": [
      "Aquifer Recharge",
      "含水层补给",
      "地下水入渗补给"
    ],
    "category": "geology",
    "defEn": "The natural or artificial replenishment of an aquifer as rainfall, surface streams, or seepage water infiltrates downward through soil and fractured rock to the water table. Accurate estimates of seasonal groundwater recharge are essential for site water-balance modelling and long-term dewatering planning.",
    "defZh": "降雨、地表溪流或渗漏水向下穿透土层与岩石裂隙进入含水层并补充地下水的自然或人工过程。准确评估季节性地下水补给量对矿山水平衡建模和长期疏干排水规划至关重要。",
    "exEn": "Hydrogeologists revised the dewatering forecast after heavy wet-season storms accelerated groundwater recharge into the alluvial aquifer.",
    "exZh": "雨季强降雨加快冲积含水层的地下水补给后，水文地质师随即修订了疏干排水预测。",
    "en": "Groundwater Recharge",
    "id": "groundwater-recharge",
    "zh": "地下水补给"
  },
  {
    "abbr": "",
    "aliases": [
      "Explosive Booster",
      "Pentolite Booster",
      "传爆药柱",
      "高能起爆药柱"
    ],
    "category": "production",
    "defEn": "A dense, waterproof cylindrical charge of high-detonation-velocity explosive moulded with internal wells to receive a detonator and form a primer. Cast boosters deliver the intense shock pressure needed to initiate insensitive bulk blasting agents reliably.",
    "defZh": "带有雷管插孔、由高爆速耐水猛炸药浇铸成型的圆柱状药块，与雷管组合构成起爆药包。起爆药柱可提供足够高的爆轰冲击压力，确保钝感散装工业炸药可靠起爆。",
    "exEn": "The shotfirer threaded the detonator carefully into the cast booster well before lowering the primer down the wet blasthole.",
    "exZh": "爆破员将雷管准确装入起爆药柱插孔内，随后将其平稳下放至含水炮孔底部。",
    "en": "Cast Booster",
    "id": "cast-booster",
    "zh": "起爆药柱"
  },
  {
    "abbr": "",
    "aliases": [
      "Blasting Machine",
      "Firing Box",
      "发爆器",
      "放炮器"
    ],
    "category": "production",
    "defEn": "A portable, purpose-built firing device that delivers a controlled electrical pulse, digital command, or shock-tube initiation signal to fire a blast from a safe remote location. Exploders require authorised keys or codes so firing cannot occur until the exclusion zone is confirmed clear.",
    "defZh": "在安全警戒距离外向起爆网路输出受控电脉冲、数字指令或导爆管激发信号的便携式专用起爆装置。起爆器须凭授权钥匙或密码解锁，确保警戒区清场确认无误后方可起爆。",
    "exEn": "Once all blast guards confirmed the pit was clear, the lead shotfirer unlocked the exploder and initiated the bench blast.",
    "exZh": "确认各警戒点人员全部撤离后，主爆破员解锁起爆器并起爆了台阶爆区。",
    "en": "Exploder",
    "id": "exploder",
    "zh": "起爆器"
  },
  {
    "abbr": "",
    "aliases": [
      "Blast Overpressure",
      "爆破空气冲击波",
      "爆破空气超压"
    ],
    "category": "production",
    "defEn": "The transient atmospheric pressure wave generated by blasting through escaping borehole gases, unconfined explosives, or rapid rock-face movement, measured in decibels. Controlling stemming quality, delay timing, and weather-aware firing keeps air overpressure within community and environmental compliance limits.",
    "defZh": "爆破过程中由炮孔冲出气体、裸露炸药起爆或岩面剧烈鼓动引发的瞬态大气压力波，通常以分贝计量。控制炮孔堵塞质量、微差延时及气象条件有助于将空气超压控制在环保合规范围内。",
    "exEn": "Environmental engineers reviewed the boundary blast monitor and noted that shallow stemming had caused elevated air overpressure.",
    "exZh": "环保工程师复核矿界爆破监测仪数据时发现，炮孔堵塞过浅导致空气超压偏高。",
    "en": "Air Overpressure",
    "id": "air-overpressure",
    "zh": "空气超压"
  },
  {
    "abbr": "",
    "aliases": [
      "Rock Drill",
      "Percussive Drifter",
      "液压凿岩机头",
      "凿岩机"
    ],
    "category": "production",
    "defEn": "The high-pressure hydraulic percussion and rotation drive unit mounted on the feed beam of a jumbo, bolting rig, or longhole drill rig. It converts hydraulic fluid power into rapid piston impacts and torque transmitted through the shank adapter to break rock.",
    "defZh": "安装在凿岩台车、锚杆台车或深孔钻机推进梁上的高压液压冲击回转驱动总成。液压凿岩机将液压能转化为高频活塞冲击力和回转扭矩，经钎尾传递至钻杆破碎岩石。",
    "exEn": "Fitters swapped out a leaking hydraulic drifter on the development jumbo after accumulator pressure dropped mid-round.",
    "exZh": "掘进台车中途蓄能器失压且机头渗油，钳工迅速更换了故障液压凿岩机。",
    "en": "Hydraulic Drifter",
    "id": "hydraulic-drifter",
    "zh": "液压凿岩机"
  },
  {
    "abbr": "",
    "aliases": [
      "Weightometer",
      "Conveyor Scale",
      "电子皮带秤",
      "输送机称重仪"
    ],
    "category": "production",
    "defEn": "An inline weighing system installed beneath belt conveyor idlers that combines load-cell weight readings with belt speed sensors to measure continuous ore tonnage. Accurate belt scale calibration is critical for daily throughput tracking and mine reconciliation.",
    "defZh": "安装在带式输送机托辊下方、通过称重传感器与测速装置联合计量连续矿石输送吨位的在线称重设备。定期校准皮带秤对日处理量统计和生产对账至关重要。",
    "exEn": "Plant technicians ran a calibration chain test on the mill feed belt scale after monthly tonnage diverged from truck counts.",
    "exZh": "月度给矿吨位与卡车计数出现偏差后，选厂技术员对磨机给料皮带秤开展了链码校准。",
    "en": "Belt Scale",
    "id": "belt-scale",
    "zh": "皮带秤"
  },
  {
    "abbr": "LTI",
    "aliases": [
      "Lost-Time Incident",
      "损工事故",
      "误工伤害"
    ],
    "category": "production",
    "defEn": "A work-related injury or illness severe enough to render an employee unable to perform their regular shift duties on one or more scheduled workdays following the incident. Sites track lost time injuries as a lagging safety metric alongside proactive critical control audits.",
    "defZh": "因工导致的伤病事件，严重程度致使员工在事发后的一个或多个排班工作日内无法正常上岗履职。矿山通常将损工伤害作为滞后安全绩效指标，并与主动关键控制措施审核结合跟踪。",
    "exEn": "After a workshop hand fracture resulted in a lost time injury, management halted similar lifting tasks for a full safety review.",
    "exZh": "机修车间发生手部骨折造成损工伤害后，管理层暂停同类吊装作业并开展全面安全复盘。",
    "en": "Lost Time Injury",
    "id": "lost-time-injury",
    "zh": "损工伤害"
  },
  {
    "abbr": "",
    "aliases": [
      "What-If Analysis",
      "Financial Sensitivity",
      "敏感度分析"
    ],
    "category": "production",
    "defEn": "A financial modelling technique that varies key project assumptions—such as commodity price, head grade, metallurgical recovery, or capital expenditure—one at a time to measure their impact on Net Present Value (NPV) and Internal Rate of Return (IRR). It highlights which technical or market risks carry the greatest economic leverage.",
    "defZh": "在财务模型中逐一变动金属价格、入选品位、选矿回收率或资本性支出等关键假设参数，以评估其对净现值和内部收益率影响程度的分析方法。敏感性分析可直观揭示对项目经济效益最具杠杆效应的技术或市场风险。",
    "exEn": "Sensitivity analysis in the feasibility study showed project value responded far more strongly to gold price swings than to diesel costs.",
    "exZh": "可行性研究中的敏感性分析表明，金价波动对项目净现值的影响远大于柴油成本变化。",
    "en": "Sensitivity Analysis",
    "id": "sensitivity-analysis",
    "zh": "敏感性分析"
  },
  {
    "abbr": "IPCC",
    "aliases": [
      "IPCC System",
      "坑内破碎带式输送"
    ],
    "category": "openpit",
    "defEn": "A continuous open-pit haulage system in which ore or waste rock is crushed inside or near the pit rim by mobile, semi-mobile, or fixed crushers and transported out via belt conveyors instead of long uphill truck hauls. In-Pit Crushing and Conveying (IPCC) can reduce diesel consumption, fleet size, and haulage operating costs in deep, long-life pits.",
    "defZh": "利用布置在露天坑内或坑边的移动式、半移动式或固定式破碎站就地破碎矿岩，再通过带式输送机运出采场的连续运输工艺。坑内破碎与皮带运输有助于深大长寿露天矿降低柴油消耗、缩减卡车规模并节约运输成本。",
    "exEn": "Planning engineers evaluated in-pit crushing and conveying to curb rising haul truck cycle times as the open pit deepened.",
    "exZh": "随着露天坑不断延深，计划工程师评估采用坑内破碎与皮带运输，以遏制卡车运输循环时间上升。",
    "en": "In-Pit Crushing and Conveying",
    "id": "in-pit-crushing-and-conveying",
    "zh": "坑内破碎与皮带运输"
  },
  {
    "abbr": "",
    "aliases": [
      "Parting",
      "Inter-Seam Waste",
      "层间夹矸",
      "夹层废石"
    ],
    "category": "openpit",
    "defEn": "Barren rock or non-economic strata lying between two separate economic ore horizons or coal seams within an open-pit deposit. Selective blasting and excavation of interburden are required to recover lower ore layers without introducing excessive dilution.",
    "defZh": "夹在露天矿床上下两层工业矿体或煤层之间的无矿岩层或非经济岩带。合理开展层间废石的选择性爆破与剥离，是回采下伏矿层并控制贫化的关键。",
    "exEn": "Excavator operators carefully stripped the thin shale interburden before digging the lower iron ore seam to avoid grade dilution.",
    "exZh": "挖掘机操作工先精细剥离薄页岩层间废石，再采掘下伏铁矿层以防品位贫化。",
    "en": "Interburden",
    "id": "interburden",
    "zh": "层间废石"
  },
  {
    "abbr": "",
    "aliases": [
      "Batter Face",
      "Slope Batter",
      "台阶坡面",
      "边帮坡面"
    ],
    "category": "openpit",
    "defEn": "The inclined rock or soil face cut between the crest and toe of an individual open-pit bench, waste dump lift, or civil embankment. Preserving clean, undamaged batters through trim blasting and scaling helps maintain effective berm width below.",
    "defZh": "位于单个露天台阶、排土分层或工程堤坝坡顶与坡脚之间的倾斜岩土斜坡面。通过靠帮爆破和撬毛保持边坡坡面平顺完整，有助于确保下方安全平台的有效宽度。",
    "exEn": "The geotechnical engineer inspected the freshly excavated batter from a safe stand-off distance to check for overhanging rock blocks.",
    "exZh": "岩土工程师在安全距离外检查新开挖的边坡坡面，排查是否存在悬空松动岩块。",
    "en": "Batter",
    "id": "batter",
    "zh": "边坡坡面"
  },
  {
    "abbr": "BMM",
    "aliases": [
      "Movement Monitor",
      "爆破位移监测球",
      "爆破位移传感器"
    ],
    "category": "openpit",
    "defEn": "A rugged electronic transmitter sphere placed inside dedicated monitoring holes before blasting and located afterwards with a surface detector to measure three-dimensional muckpile displacement. Grade control geologists use blast movement monitor vectors to shift dig-block polygons accurately and minimise ore loss and dilution.",
    "defZh": "爆破前放入专用监测孔内、爆破后用地面探测仪定位以实测爆堆三维移动矢量的坚固电子发射球体。品位控制地质师依据爆破位移监测器数据平移采掘块段边界，从而降低矿石损失和贫化。",
    "exEn": "Grade control technicians surveyed each blast movement monitor after the shot and shifted the ore polygons before marking out the muckpile.",
    "exZh": "爆破后，品位控制技术员探测定位每个爆破位移监测器，修正矿体边界后再进行现场放样。",
    "en": "Blast Movement Monitor",
    "id": "blast-movement-monitor",
    "zh": "爆破位移监测器"
  },
  {
    "abbr": "",
    "aliases": [
      "GPS Slope Monitoring",
      "Satellite Slope Monitoring",
      "全球导航卫星系统监测",
      "GPS 边坡监测"
    ],
    "category": "openpit",
    "defEn": "A continuous surface-displacement monitoring technique using Global Navigation Satellite System (GNSS) receivers mounted on fixed concrete or steel monuments across open-pit walls and waste dumps. It provides automated three-dimensional movement tracking across wide areas even during dust storms or poor visibility when optical prisms struggle.",
    "defZh": "通过在露天边坡和排土场固定观测墩上布设全球导航卫星系统接收机，对地表三维位移实施连续自动监测的技术。卫星导航边坡监测覆盖范围广，即使在沙尘或低能见度导致光学棱镜受阻时仍可稳定工作。",
    "exEn": "Geotechnical engineers cross-checked GNSS slope monitoring alerts against radar scans to confirm slow creep along the eastern waste dump.",
    "exZh": "岩土工程师将卫星导航边坡监测预警与雷达扫描数据交叉比对，确认东侧排土场存在缓慢蠕变。",
    "en": "GNSS Slope Monitoring",
    "id": "gnss-slope-monitoring",
    "zh": "卫星导航边坡监测"
  },
  {
    "abbr": "",
    "aliases": [
      "Vertical Advance Rate",
      "Bench Sink Rate",
      "垂直延深速度",
      "采场下降速度"
    ],
    "category": "openpit",
    "defEn": "The vertical mining depth advanced within an open-pit stage or pushback over a given period, typically expressed in vertical benches or metres per year. Mine planners constrain sink rate to ensure sufficient working room, dewatering lead time, and safe slope depressurisation ahead of excavation.",
    "defZh": "露天矿单个分期或扩帮区在规定周期内向下推进的垂直开采深度，通常以每年下降台阶数或米数表示。采矿计划员需合理约束采场延深速度，为作业空间、疏干排水和边坡减压留足提前量。",
    "exEn": "Planners slowed the stage sink rate so horizontal drains and dewatering bores could lower pore water pressure ahead of mining.",
    "exZh": "计划员适当放缓该分期的采场延深速度，以便水平排水孔和疏干井提前降低孔隙水压力。",
    "en": "Sink Rate",
    "id": "sink-rate",
    "zh": "采场延深速度"
  },
  {
    "abbr": "",
    "aliases": [
      "Gabion Basket",
      "Gabion Wall",
      "格宾网箱",
      "石笼挡墙"
    ],
    "category": "openpit",
    "defEn": "A rectangular wire-mesh cage filled with durable angular rock and wired together in tiers to form flexible, free-draining retaining walls, toe protection, or erosion-control linings along diversion drains. Because gabions allow water to pass through freely, they prevent hydrostatic pressure build-up behind embankments.",
    "defZh": "由高强金属丝网编织并填充坚硬块石的矩形网箱，常分层绑扎筑成柔性透水挡土墙、坡脚防护体或截洪沟抗冲刷护砌。石笼网箱透水性好，可有效避免堤岸后方静水压力积聚。",
    "exEn": "Civil crews installed tiered gabion baskets along the spillway bend to prevent stormwater runoff from scouring the bank.",
    "exZh": "土建班组在溢洪道弯道处分层码放石笼网箱，防止暴雨径流冲刷掏空岸坡。",
    "en": "Gabion",
    "id": "gabion",
    "zh": "石笼网箱"
  },
  {
    "abbr": "",
    "aliases": [
      "Cleaning Stage",
      "Cleaner Circuit",
      "浮选精选",
      "精选作业"
    ],
    "category": "processing",
    "defEn": "A secondary or multi-stage froth flotation step that re-floats rougher concentrate under finer operating controls to reject entrained gangue and raise final concentrate grade to smelter specifications. Tailings from cleaner flotation normally recirculate back upstream to avoid losing valuable minerals.",
    "defZh": "对粗选产出的粗精矿在更精细调控条件下进行再次或多次浮选，以抛除夹带脉石、将最终精矿品位提升至冶炼标准的作业阶段。精选尾矿通常返回前序流程再选，以防有用矿物流失。",
    "exEn": "Operators increased wash-water flow on the cleaner flotation column to flush out entrained silica and boost copper concentrate grade.",
    "exZh": "操作工加大精选浮选柱的冲洗水量，冲走夹带硅质脉石并提高了铜精矿品位。",
    "en": "Cleaner Flotation",
    "id": "cleaner-flotation",
    "zh": "精选"
  },
  {
    "abbr": "",
    "aliases": [
      "Scavenging Stage",
      "Scavenger Circuit",
      "浮选扫选",
      "扫选作业"
    ],
    "category": "processing",
    "defEn": "A downstream froth flotation stage that treats rougher tailings under stronger collector dosage or longer residence time to capture slow-floating valuable mineral particles before final disposal. Low-grade scavenger concentrate is typically returned to earlier grinding or rougher circuits for upgrading.",
    "defZh": "对粗选尾矿加大捕收剂用量或延长停留时间以进一步回收慢浮有用矿物的下游浮选阶段。扫选产出的低品位精矿通常返回前段磨矿或粗选流程再行富集。",
    "exEn": "Adding an extra cell to the scavenger flotation bank recovered fine locked sulphides that were previously reporting to final tailings.",
    "exZh": "在扫选作业增设一台浮选槽后，成功回收了此前流失至最终尾矿的细粒连生硫化矿。",
    "en": "Scavenger Flotation",
    "id": "scavenger-flotation",
    "zh": "扫选"
  },
  {
    "abbr": "",
    "aliases": [
      "pH Regulator",
      "Lime Modifier",
      "酸碱度调整剂",
      "介质调整剂"
    ],
    "category": "processing",
    "defEn": "An alkaline or acidic chemical reagent—such as quicklime, soda ash, or sulphuric acid—added to ore slurry to maintain target pulp acidity or alkalinity. Proper control of pH modifiers governs mineral surface charge in flotation and prevents toxic hydrogen cyanide gas formation during cyanide leaching.",
    "defZh": "向矿浆中添加的碱性或酸性选矿药剂（如生石灰、纯碱或硫酸），用于将矿浆酸碱度维持在目标区间。精准控制 pH 调整剂既可调控浮选矿物表面电性，也能防止氰化浸出过程中逸出剧毒氰化氢气体。",
    "exEn": "Plant operators monitored lime dosing closely because the pH modifier kept cyanide leach slurry safely alkaline throughout the circuit.",
    "exZh": "选厂操作工严密监控石灰添加量，确保 pH 调整剂使氰化浸出矿浆全流程维持安全碱性。",
    "en": "pH Modifier",
    "id": "ph-modifier",
    "zh": "pH 调整剂"
  },
  {
    "abbr": "",
    "aliases": [
      "Overband Magnet",
      "Tramp Iron Magnet",
      "悬挂除铁器",
      "电磁除铁器"
    ],
    "category": "processing",
    "defEn": "A heavy-duty permanent or electromagnetic separator suspended above a belt conveyor to pull loose steel fragments—such as broken rock bolts, drill bits, and detached bucket teeth—out of crushed ore streams. Removing tramp iron protects secondary cone crushers, High-Pressure Grinding Rolls (HPGR), and conveyor belts from catastrophic damage.",
    "defZh": "悬挂在带式输送机上方的重型永磁或电磁分选装置，用于从破碎矿石流中吸出断锚杆、钻头及脱落斗齿等杂铁件。除铁器可有效保护中细碎圆锥破碎机、高压辊磨机及输送皮带免遭严重损坏。",
    "exEn": "An alarm sounded when the self-cleaning tramp magnet pulled a broken ground-engaging tooth off the primary crusher discharge belt.",
    "exZh": "自卸式除铁器从粗碎排料皮带上吸出一颗脱落斗齿时，监控系统随即发出报警提示。",
    "en": "Tramp Magnet",
    "id": "tramp-magnet",
    "zh": "除铁器"
  },
  {
    "abbr": "",
    "aliases": [
      "Concentrate Yield",
      "Weight Recovery",
      "产率",
      "重量回收率"
    ],
    "category": "processing",
    "defEn": "The percentage of total dry feed ore mass that reports to concentrate across a flotation, gravity, or magnetic separation stage. Metallurgists balance mass pull carefully because pulling too much mass dilutes concentrate grade, whereas pulling too little lowers metallurgical recovery.",
    "defZh": "经浮选、重选或磁选作业进入精矿的干矿质量占原给矿干矿总质量的百分比。选矿工程师需精细平衡精矿产率：产率过高会稀释精矿品位，过低则会拉低选矿回收率。",
    "exEn": "The metallurgist trimmed froth height to cut excess mass pull after silica dilution reduced final concentrate grade.",
    "exZh": "硅质脉石混入导致最终精矿品位下滑后，选矿工程师调低泡沫层高度以压减过高的精矿产率。",
    "en": "Mass Pull",
    "id": "mass-pull",
    "zh": "精矿产率"
  },
  {
    "abbr": "",
    "aliases": [
      "Retention Time",
      "Tank Residence Time",
      "浸出停留时间",
      "滞留时间"
    ],
    "category": "processing",
    "defEn": "The average duration that ore slurry or process solution remains inside a leach tank, flotation bank, or thickener before discharging downstream. Maintaining adequate residence time ensures chemical reactions, mineral attachment, or particle settling proceed efficiently as throughput varies.",
    "defZh": "矿浆或工艺溶液在浸出槽、浮选槽组或浓密机内自给入至排出期间的平均滞留时长。在给矿处理量波动时维持充足停留时间，是保障化学浸出反应、矿物浮选附着或颗粒沉降充分进行的关键。",
    "exEn": "When one leach tank came offline for agitator repair, operators slightly reduced throughput to protect circuit residence time.",
    "exZh": "一台浸出槽因搅拌器检修停运后，操作工适度降低处理量以保证全流程停留时间。",
    "en": "Residence Time",
    "id": "residence-time",
    "zh": "停留时间"
  },
  {
    "abbr": "",
    "aliases": [
      "Gravity Spiral",
      "Spiral Separator",
      "螺旋选矿机",
      "螺旋分选机"
    ],
    "category": "processing",
    "defEn": "A stationary, helical trough gravity separator in which flowing slurry separates by mineral density under combined centrifugal, gravitational, and drag forces without moving parts. Dense minerals hug the inner trough edge for collection while lighter gangue washes to the outer rim, making spiral concentrators widely used in iron ore, coal, and mineral sands plants.",
    "defZh": "无运动部件的固定螺旋槽式重选设备，矿浆沿螺旋槽向下流动时在离心力、重力和水流阻力共同作用下按密度分选。重矿物向内缘富集收集、轻质脉石被冲向外缘，螺旋溜槽广泛用于铁矿、煤炭及重砂选矿厂。",
    "exEn": "Technicians cleared a blocked distributor hose so slurry distributed evenly across every start of the rougher spiral concentrator bank.",
    "exZh": "技术员疏通堵塞的分矿软管，使矿浆均匀给入粗选螺旋溜槽组的每一条槽道。",
    "en": "Spiral Concentrator",
    "id": "spiral-concentrator",
    "zh": "螺旋溜槽"
  },
  {
    "abbr": "",
    "aliases": [
      "Internal Shaft",
      "Blind Shaft",
      "盲竖井",
      "下掘天井"
    ],
    "category": "underground",
    "defEn": "A vertical or steeply inclined underground opening excavated downwards from one mine level to connect with a lower level, without extending directly to the surface. Winzes are used to access deeper ore zones, establish ventilation airways, or support internal hoisting.",
    "defZh": "从井下某一中段向下开挖以连通更深中段、但不直通地表的垂直或陡倾井筒工程。暗井常用于开拓深部矿体、形成通风通道或承担井下内部提升任务。",
    "exEn": "Development crews installed a temporary hoist collar at the starting level before sinking the winze to access the deeper ore zone.",
    "exZh": "掘进班组在起始中段安装临时提升井口后，开始向下掘进暗井以开拓深部矿带。",
    "en": "Winze",
    "id": "winze",
    "zh": "暗井"
  },
  {
    "abbr": "",
    "aliases": [
      "Level Station",
      "竖井马头门"
    ],
    "category": "underground",
    "defEn": "An enlarged horizontal excavation cut where an underground mine level intersects a vertical shaft to allow personnel, equipment, and supplies to enter or exit cages safely. Because of its wide span and high brow, a shaft station typically requires heavy permanent ground support.",
    "defZh": "井下中段平巷与竖井井筒交接处扩挖形成的水平硐室，供人员、设备和物料安全进出罐笼。由于跨度较大且眉线较高，马头门通常需要施作加强型永久围岩支护。",
    "exEn": "The shift supervisor paused outside the shaft station safety gates while the cage arrived with incoming maintenance crews.",
    "exZh": "值班主管在马头门安全门外等候罐笼停稳，接应入井的检修班组。",
    "en": "Shaft Station",
    "id": "shaft-station",
    "zh": "马头门"
  },
  {
    "abbr": "",
    "aliases": [
      "Ventilation Silencer",
      "Acoustic Attenuator",
      "通风消声器"
    ],
    "category": "underground",
    "defEn": "An acoustic baffle assembly attached to the intake or discharge side of a primary fan, booster fan, or auxiliary fan to dampen aerodynamic noise. Fan silencers help mines protect underground workers from hearing damage and meet surface community noise limits.",
    "defZh": "安装在主通风机、辅助通风机或局扇进风端或出风端的吸声导流装置，用于降低风机气动噪声。风机消声器有助于保护井下人员听力健康，并使地表主扇满足周边噪声环保要求。",
    "exEn": "Maintenance fitters inspected the acoustic lining inside the auxiliary fan silencer after operators reported rising noise near the workshop.",
    "exZh": "作业人员反映车间附近噪声升高后，维修钳工随即检查了局部风机消声器内部的吸声衬层。",
    "en": "Fan Silencer",
    "id": "fan-silencer",
    "zh": "风机消声器"
  },
  {
    "abbr": "",
    "aliases": [
      "Loading Chute",
      "Rock Chute",
      "矿石溜槽"
    ],
    "category": "underground",
    "defEn": "An inclined, wear-lined steel discharge structure fitted with a mechanical or hydraulic gate at the bottom of an ore pass or raise to control gravity loading of broken rock into haul trucks or rail cars. Properly maintained ore chutes allow rapid loading while protecting operators from sudden rock surges.",
    "defZh": "安装在溜矿井或天井底部、内衬耐磨钢板并配备机械或液压闸门的倾斜卸料装置，用于控制矿岩靠重力装入矿用卡车或矿车。状态良好的放矿溜槽既可提高装矿效率，又能防范突发性冲矿风险。",
    "exEn": "Standing at the remote control console, the operator lowered the hydraulic gate on the ore chute as soon as the truck reached target payload.",
    "exZh": "操作工在遥控操作台前看到卡车达到目标载荷后，立即关闭放矿溜槽的液压闸门。",
    "en": "Ore Chute",
    "id": "ore-chute",
    "zh": "放矿溜槽"
  },
  {
    "abbr": "k-ratio",
    "aliases": [
      "Stress Ratio",
      "K-Ratio",
      "侧压力系数",
      "水平与垂直应力比"
    ],
    "category": "rockmass",
    "defEn": "The ratio of average or directional horizontal in-situ stress to vertical overburden stress at a given depth in a rock mass. In many tectonically active or ancient shield mining districts, a high horizontal-to-vertical stress ratio governs roof slabbing and floor heave in underground excavations.",
    "defZh": "岩体在一定埋深处水平原岩应力与垂直上覆岩层自重应力的比值。在许多构造活跃区或古老地盾矿区，较高的侧压系数是诱发井下巷道顶板板裂和底鼓的关键因素。",
    "exEn": "Overcoring tests revealed a high horizontal-to-vertical stress ratio, prompting geotechnical engineers to arch the drift backs more steeply.",
    "exZh": "套孔应力解除法测得该区侧压系数偏高，促使岩土工程师加大沿脉平巷顶板的拱高设计。",
    "en": "Horizontal-to-Vertical Stress Ratio",
    "id": "stress-ratio",
    "zh": "侧压系数"
  },
  {
    "abbr": "",
    "aliases": [
      "Rock Dilation Angle",
      "扩容角"
    ],
    "category": "rockmass",
    "defEn": "A geotechnical parameter describing the rate of volume expansion that occurs in a rock mass or along a rough joint as rock blocks ride over asperities during shear deformation. Including an appropriate dilation angle in numerical modelling helps predict excavation wall bulking and support loading more realistically.",
    "defZh": "表征岩体或粗糙节理面在发生剪切变形时，因岩块相互爬越凸起而产生体积膨胀速率的岩土参数。在数值模拟中合理选取剪胀角，有助于更准确地预测巷道围岩碎胀和支护受力。",
    "exEn": "The geotechnical modeller calibrated the dilation angle against extensometer readings so simulated wall closure matched underground measurements.",
    "exZh": "岩土建模工程师对照多点位移计读数校准剪胀角，使模拟巷道收敛量与井下实测吻合。",
    "en": "Dilation Angle",
    "id": "dilation-angle",
    "zh": "剪胀角"
  },
  {
    "abbr": "",
    "aliases": [
      "Residual Shear Strength",
      "残余抗剪强度"
    ],
    "category": "rockmass",
    "defEn": "The reduced shear or compressive strength retained by a rock mass, discontinuity, or soil after it has yielded and undergone substantial displacement past peak failure. Engineers rely on residual strength parameters when evaluating reactivated landslides, sheared fault zones, and heavily yielded pillars.",
    "defZh": "岩体、结构面或土体在超过峰值破坏强度并经历较大位移后仍保持的较低抗剪或抗压强度。在评价复活滑坡、剪切破碎断层带及已严重屈服矿柱的稳定性时，工程师通常采用残余强度参数。",
    "exEn": "Because previous pit movement had already sheared the clay seam, engineers used residual strength values in the limit-equilibrium re-analysis.",
    "exZh": "由于前期边坡位移已剪断黏土夹层，工程师在极限平衡复核中采用了残余强度参数。",
    "en": "Residual Strength",
    "id": "residual-strength",
    "zh": "残余强度"
  },
  {
    "abbr": "",
    "aliases": [
      "Strength Anisotropy",
      "Structural Anisotropy",
      "各向异性"
    ],
    "category": "rockmass",
    "defEn": "The directional variation in mechanical strength, stiffness, or permeability of a rock mass caused by persistent parallel foliation, bedding, or cleavage planes. Excavations or pit slopes aligned parallel to weak foliation often experience substantially lower stability than those cutting across it.",
    "defZh": "岩体因发育连续平行的面理、层理或劈理而表现出的力学强度、刚度及渗透性随方向变化的特性。平行于软弱面理布置的巷道或露天边坡，其稳定性往往显著低于斜交或正交布置的情况。",
    "exEn": "Stope planners reoriented the hangingwall slot after stability checks showed strong rock mass anisotropy along steeply dipping phyllite foliation.",
    "exZh": "稳定性分析显示陡倾千枚岩面理具有显著岩体各向异性后，采场计划员调整了切割槽布置。",
    "en": "Rock Mass Anisotropy",
    "id": "rock-mass-anisotropy",
    "zh": "岩体各向异性"
  },
  {
    "abbr": "",
    "aliases": [
      "Borehole Stressmeter",
      "应力计"
    ],
    "category": "rockmass",
    "defEn": "A borehole instrument grouted or wedged into solid rock to measure changes in in-situ stress induced by nearby mining; some designs are also used to determine absolute stress in overcoring tests. Tracking stress cell readings helps geotechnical teams detect load transfer onto pillars and abutments before instability develops.",
    "defZh": "灌浆或楔紧安装在完整岩石钻孔内的监测仪表，主要用于长期监测邻近采掘诱发的应力变化，部分型号也可配合套孔应力解除法测量绝对原岩应力。跟踪钻孔应力计读数有助于岩土团队在失稳前及时发现矿柱和支承区的应力转移。",
    "exEn": "Geotechnical engineers installed a vibrating-wire stress cell inside the rib pillar to track abutment stress changes during secondary stope extraction.",
    "exZh": "岩土工程师在间柱内安装了振弦式钻孔应力计，以监测二期采场回采期间的支承应力变化。",
    "en": "Stress Cell",
    "id": "stress-cell",
    "zh": "钻孔应力计"
  },
  {
    "abbr": "",
    "aliases": [
      "Cutoff Curtain",
      "Cement Grout Curtain",
      "防渗帷幕"
    ],
    "category": "rockmass",
    "defEn": "A continuous low-permeability subsurface barrier created by drilling overlapping rows of boreholes and injecting cement or chemical grout into rock fractures. Mines construct grout curtains around shafts, underground headings, and tailings dam foundations to restrict groundwater inflow and seepage.",
    "defZh": "通过施工多排交错钻孔并向岩石裂隙压注水泥或化学浆液所形成的连续低渗透地下防渗屏障。矿山常在竖井周边、井下掘进工作面前方及尾矿坝坝基施作注浆帷幕，以封堵地下水涌水与渗流。",
    "exEn": "Drilling crews completed an overlapping grout curtain around the shaft perimeter before sinking through the heavily fractured aquifer.",
    "exZh": "钻探班组在竖井穿过大裂隙含水层掘进前，沿井筒外圈完成了交错搭接的注浆帷幕施工。",
    "en": "Grout Curtain",
    "id": "grout-curtain",
    "zh": "注浆帷幕"
  },
  {
    "abbr": "",
    "aliases": [
      "Rock Unravelling",
      "Ravelling",
      "松散剥落",
      "渐进掉块"
    ],
    "category": "rockmass",
    "defEn": "The progressive detachment and falling of small rock blocks from a heavily jointed, sheared, or blast-damaged excavation surface once confinement is lost. Installing continuous surface support such as wire mesh or shotcrete promptly after scaling helps arrest unravelling before larger cavities form.",
    "defZh": "强烈节理化、剪切破碎或受爆破损伤的开挖岩面失去围压约束后，小块岩石逐块松脱掉落的渐进破坏现象。在撬毛后及时施工金属网或喷射混凝土等连续表面支护，可有效遏制岩体松散垮落并防止空洞扩大。",
    "exEn": "Noticeable unravelling along the sheared crosscut shoulder prompted crews to apply fibre-reinforced shotcrete before advancing further.",
    "exZh": "穿脉肩部剪切带出现明显岩体松散垮落后，班组先喷射纤维混凝土稳固围岩再继续掘进。",
    "en": "Unravelling",
    "id": "unravelling",
    "zh": "岩体松散垮落"
  },
  {
    "abbr": "",
    "aliases": [
      "Weathered Profile",
      "Residual Soil Mantle",
      "残积风化层",
      "风化剖面"
    ],
    "category": "geology",
    "defEn": "The entire mantle of unconsolidated soil, transported sediment, and chemically weathered rock lying above fresh, unweathered bedrock. Understanding regolith depth and clay content is essential for exploration geochemical sampling, pit slope design, and oxide-ore processing.",
    "defZh": "覆盖在新鲜未风化基岩之上的全部松散土层、搬运沉积物及化学风化岩石总层。查明风化壳厚度与黏土矿物含量，对勘探地球化学取样、露天边坡设计及氧化矿选矿均至关重要。",
    "exEn": "Exploration geologists logged a deep clay-rich regolith profile above fresh greenstone, explaining why surface soil anomalies were muted.",
    "exZh": "勘探地质师在新鲜绿岩上方编录到较厚的富黏土风化壳，解释了地表土壤化探异常偏弱的原因。",
    "en": "Regolith",
    "id": "regolith",
    "zh": "风化壳"
  },
  {
    "abbr": "BIF",
    "aliases": [
      "Banded Ironstone",
      "含铁石英岩"
    ],
    "category": "geology",
    "defEn": "An ancient chemical sedimentary rock characterised by repeating thin layers of iron-oxide minerals, such as haematite or magnetite, alternating with silica-rich chert or jasper bands. Banded Iron Formations (BIF) host the world's largest iron ore deposits and also serve as key host rocks for many orogenic gold mines.",
    "defZh": "由赤铁矿、磁铁矿等铁氧化物薄层与富硅燧石或碧玉条带交替沉积构成的古老化学沉积岩。条带状含铁建造不仅赋存全球最主要的铁矿床，也是众多造山型金矿的重要赋矿围岩。",
    "exEn": "Magnetics surveys traced the folded banded iron formation beneath shallow cover, defining several new iron ore drilling targets.",
    "exZh": "磁法物探在浅覆盖层下圈定了褶皱发育的条带状含铁建造，指明了多处新铁矿钻探靶区。",
    "en": "Banded Iron Formation",
    "id": "banded-iron-formation",
    "zh": "条带状含铁建造"
  },
  {
    "abbr": "",
    "aliases": [
      "Contact Metasomatic Deposit",
      "矽卡岩矿床",
      "接触交代矿床"
    ],
    "category": "geology",
    "defEn": "A mineral deposit formed where hot magmatic fluids intrude and chemically react with carbonate host rocks such as limestone or dolomite, generating coarse calc-silicate minerals alongside copper, iron, tungsten, zinc, or gold mineralisation. Skarn deposits often display irregular geometries and dense, abrasive ore that demands closely spaced infill drilling.",
    "defZh": "高温岩浆热液侵入并与石灰岩、白云岩等碳酸盐赋矿围岩发生交代反应形成的矿床，常伴生粗粒钙硅酸盐矿物及铜、铁、钨、锌或金矿化。矽卡岩型矿床形态常较复杂且矿石致密强磨蚀，需开展较密加密钻探。",
    "exEn": "Core logging of coarse garnet-pyroxene alteration with chalcopyrite veins confirmed the limestone contact hosted a copper skarn deposit.",
    "exZh": "岩心编录在灰岩接触带见粗粒石榴子石—辉石蚀变及黄铜矿脉，证实其为铜矽卡岩型矿床。",
    "en": "Skarn Deposit",
    "id": "skarn-deposit",
    "zh": "矽卡岩型矿床"
  },
  {
    "abbr": "",
    "aliases": [
      "Secondary Enrichment",
      "表生富集"
    ],
    "category": "geology",
    "defEn": "A near-surface weathering process in which descending oxidising groundwater leaches metals from the upper oxide zone and re-precipitates them near the water table as a higher-grade mineral blanket. Recognising supergene enrichment helps geologists domain elevated copper or gold grades separately from deeper primary mineralisation.",
    "defZh": "近地表氧化性地下水向下淋滤氧化带中的金属元素，并在地下水位附近重新沉淀形成高品位矿层的表生作用。识别次生富集有助于地质师将富集铜金带与深部原生矿化分域建模。",
    "exEn": "Resource geologists created a separate geological domain for the chalcocite blanket formed by supergene enrichment below the leached cap.",
    "exZh": "资源地质师对淋滤帽下方因次生富集形成的辉铜矿富集层单独划分了地质域。",
    "en": "Supergene Enrichment",
    "id": "supergene-enrichment",
    "zh": "次生富集"
  },
  {
    "abbr": "",
    "aliases": [
      "Drawdown Cone",
      "地下水位降落漏斗",
      "疏干漏斗"
    ],
    "category": "geology",
    "defEn": "The inverted cone-shaped lowering of the water table or potentiometric surface created around a pumping dewatering bore or an excavated mine pit as groundwater flows towards the extraction point. Monitoring the expanding cone of depression helps hydrogeologists verify dewatering effectiveness and assess potential impacts on neighbouring water users.",
    "defZh": "疏干井抽水或采场开挖疏干导致地下水向抽排中心汇流时，周围地下水位或测压水位形成的倒圆锥状下降曲面。监测降落漏斗扩展范围有助于水文地质师评估疏干效果及对周边水源的潜在影响。",
    "exEn": "Water levels in outer monitoring bores showed the cone of depression had widened steadily after two new dewatering bores commenced pumping.",
    "exZh": "外围监测井水位显示，两口新疏干井投运抽水后，降落漏斗正稳步向外扩展。",
    "en": "Cone of Depression",
    "id": "cone-of-depression",
    "zh": "降落漏斗"
  },
  {
    "abbr": "",
    "aliases": [
      "Wireline Core Barrel",
      "取心筒",
      "双层岩心管"
    ],
    "category": "geology",
    "defEn": "The cylindrical steel tube assembly located directly behind a diamond drill bit that receives, houses, and protects the cut rock core as drilling advances. Modern wireline core barrels allow drillers to retrieve the inner tube through the drill rods without pulling the entire drill string out of the hole.",
    "defZh": "连接在金刚石钻头后方、用于在钻进过程中承接并保护所切取圆柱状岩心的钢制筒状总成。现代绳索取心岩心管可经钻杆内部直接打捞内管，无需频繁提出整套钻杆柱。",
    "exEn": "The driller winched the wireline core barrel to surface and gently slid the unbroken granite core into the core tray.",
    "exZh": "钻工将绳索取心岩心管提至地表，平稳地将完整花岗岩岩心滑入岩心箱中。",
    "en": "Core Barrel",
    "id": "core-barrel",
    "zh": "岩心管"
  },
  {
    "abbr": "",
    "aliases": [
      "Riffle Splitting",
      "样品缩分"
    ],
    "category": "geology",
    "defEn": "The process of dividing a bulk drill-chip, crushed-rock, or pulp sample into smaller, statistically representative sub-samples using mechanical riffle or rotary cone splitters. Proper sample splitting minimises sampling bias and ensures laboratory assays reflect the true grade of the interval.",
    "defZh": "利用机械二分器或旋转锥形缩分器将大量钻屑、粗碎矿样或矿粉按比例分取为具统计代表性小份子样的过程。规范开展缩分取样可降低取样偏差，确保化验结果真实反映采样区间品位。",
    "exEn": "Field technicians cleaned the rig-mounted cone splitter with compressed air between holes to keep reverse-circulation sample splitting unbiased.",
    "exZh": "现场技术员在换孔间隙用压缩空气吹扫钻机缩分器，以保证反循环钻探缩分取样无偏差。",
    "en": "Sample Splitting",
    "id": "sample-splitting",
    "zh": "缩分取样"
  },
  {
    "abbr": "MMU",
    "aliases": [
      "Mobile Mixing Unit",
      "Explosives Truck",
      "混装炸药车",
      "乳化炸药混装车"
    ],
    "category": "production",
    "defEn": "A specialised heavy truck carrying non-explosive precursor ingredients in separate tanks that blends and sensitises bulk blasting agents—such as emulsion or Ammonium Nitrate Fuel Oil (ANFO)—directly as it pumps them into blastholes. Using a Mobile Manufacturing Unit (MMU) improves transport safety and allows explosive density to be tailored to changing rock conditions.",
    "defZh": "将非爆炸性原料分罐装载、在向炮孔泵送装药瞬间才完成混合与敏化的特种重型炸药车，可现场配制乳化炸药或铵油炸药。采用现场混装炸药车可提升运输安全性，并能按岩性变化灵活调节炸药密度。",
    "exEn": "After checking hole depths and water levels, the shotfirer guided the mobile manufacturing unit along the bench to pump emulsion.",
    "exZh": "核对孔深和孔内积水情况后，爆破员引导现场混装炸药车沿台阶逐孔泵注乳化炸药。",
    "en": "Mobile Manufacturing Unit",
    "id": "mobile-manufacturing-unit",
    "zh": "现场混装炸药车"
  },
  {
    "abbr": "",
    "aliases": [
      "Decked Charge",
      "间隔分段装药",
      "柱状分段装药"
    ],
    "category": "production",
    "defEn": "A blasting practice in which the explosive column inside a single blasthole is split into two or more separate charges divided by inert stemming or air decks, often fired on different delays. Deck charging reduces maximum instantaneous charge weight to control blast vibration and avoids wasting explosives in weak waste bands.",
    "defZh": "在同一炮孔内使用惰性堵塞料或空气间隔将装药柱分隔为两段及以上独立药包、并常配合不同微差延时的爆破装药方式。分段装药可降低最大单段起爆药量以控制爆破振动，并避免在软弱夹层浪费炸药。",
    "exEn": "Drill-and-blast engineers specified deck charging in deep holes near the site office to keep peak particle velocity well within limits.",
    "exZh": "钻爆工程师对靠近办公区的深炮孔采用分段装药，确保质点峰值振速稳定控制在限值以内。",
    "en": "Deck Charging",
    "id": "deck-charging",
    "zh": "分段装药"
  },
  {
    "abbr": "",
    "aliases": [
      "皮带机滚筒"
    ],
    "category": "production",
    "defEn": "A heavy-duty cylindrical steel drum mounted at the drive, discharge, tail, or bend points of a belt conveyor to transmit motive power, redirect belt travel, and maintain belt tension. Lagging worn conveyor pulleys with grooved rubber or ceramic tiles prevents belt slippage and premature carcass wear.",
    "defZh": "安装在带式输送机驱动端、卸料端、机尾或改向处的重型钢制圆柱滚筒，用于传递牵引力、改变胶带运行方向并维持皮带张力。在输送机滚筒表面包覆沟槽橡胶或陶瓷衬胶可有效防止皮带打滑和早损。",
    "exEn": "During the planned maintenance shutdown, technicians isolated the overland belt to replace worn ceramic lagging on the drive conveyor pulley.",
    "exZh": "计划停机检修期间，技术员对长距离皮带实施能量隔离，更换了驱动输送机滚筒磨损的陶瓷包胶。",
    "en": "Conveyor Pulley",
    "id": "conveyor-pulley",
    "zh": "输送机滚筒"
  },
  {
    "abbr": "CM",
    "aliases": [
      "Predictive Monitoring",
      "设备状态监测",
      "运行状态监测"
    ],
    "category": "production",
    "defEn": "The ongoing measurement of equipment health indicators—such as vibration spectra, lubricant wear metals, bearing temperatures, and ultrasound—while machines remain in service. Condition monitoring detects developing faults early so maintenance teams can schedule repairs before unplanned breakdowns occur.",
    "defZh": "在设备运行期间持续采集振动频谱、润滑油磨损金属含量、轴承温度及超声波等健康特征参数的监测方法。状态监测能够尽早捕捉潜在故障征兆，便于检修团队在非计划停机前安排针对性维修。",
    "exEn": "Routine oil-sample condition monitoring flagged elevated bronze wear particles, letting fitters rebuild the haul truck transmission before failure.",
    "exZh": "常规油液状态监测检出铜合金磨屑偏高，使钳工得以在矿用卡车变速箱损坏前安排提前大修。",
    "en": "Condition Monitoring",
    "id": "condition-monitoring",
    "zh": "状态监测"
  },
  {
    "abbr": "",
    "aliases": [
      "Cross-Shift Handover",
      "Shift Changeover",
      "班组交接",
      "岗位交接班"
    ],
    "category": "production",
    "defEn": "The structured verbal and written transfer of operational progress, equipment status, active isolations, ground conditions, and safety hazards from an outgoing shift crew to the incoming shift. Thorough shift handovers prevent communication gaps and ensure continuous control of critical site risks.",
    "defZh": "下班班组向接班班组以口头和书面形式规范移交生产进度、设备状态、有效能量隔离、围岩变化及安全隐患的过程。严谨的交接班可消除信息盲区，确保矿山关键风险始终受控。",
    "exEn": "During shift handover, the outgoing jumbo operator logged two remaining perimeter holes and noted minor seepage on the right wall.",
    "exZh": "交接班时，下班台车操作工记录了剩余两个周边孔，并重点交代了右帮轻微渗水情况。",
    "en": "Shift Handover",
    "id": "shift-handover",
    "zh": "交接班"
  },
  {
    "abbr": "TRIFR",
    "aliases": [
      "Recordable Injury Rate",
      "总可记录工伤频率"
    ],
    "category": "production",
    "defEn": "A lagging occupational safety metric expressing the number of work-related fatalities, lost-time injuries, restricted-work injuries, and medical-treatment injuries per standard unit of hours worked. Mining operations review Total Recordable Injury Frequency Rate (TRIFR) trends alongside leading safety indicators to evaluate site safety performance.",
    "defZh": "按标准统计工时折算的因工死亡、损工伤害、受限工作伤害及医疗处理伤害总次数的滞后安全绩效指标。矿山企业通常将总可记录伤害率趋势与主动安全先行指标结合评估现场安全管理水平。",
    "exEn": "At the quarterly safety review, site leaders compared the declining total recordable injury frequency rate against field critical-control audit results.",
    "exZh": "在季度安全评审会上，矿山管理层将持续下降的总可记录伤害率与现场关键控制措施审核结果对照分析。",
    "en": "Total Recordable Injury Frequency Rate",
    "id": "trifr",
    "zh": "总可记录伤害率"
  },
  {
    "abbr": "",
    "aliases": [
      "Operating Working Capital",
      "流动资金"
    ],
    "category": "production",
    "defEn": "The short-term liquid funds required to finance day-to-day mining operations—covering payroll, fuel, reagents, spare parts inventory, and ore stockpiles—before revenue from metal sales is collected. Feasibility studies model working capital carefully to prevent cash shortfalls during mine ramp-up.",
    "defZh": "用于维持矿山日常生产运转的短期流动资金，涵盖薪酬、燃油、选矿药剂、备品备件库存及矿石在制品占用，用以衔接金属销售回款周期。可行性研究需审慎测算营运资金，以防投产爬坡期出现资金缺口。",
    "exEn": "Project accountants included extra working capital in the startup budget to cover reagent stocks and contractor invoices before first concentrate payment.",
    "exZh": "项目会计在投产预算中预留了充足营运资金，用于覆盖首批精矿回款前的药剂备料和承包商结算。",
    "en": "Working Capital",
    "id": "working-capital",
    "zh": "营运资金"
  },
  {
    "abbr": "",
    "aliases": [
      "Low Wall",
      "下帮",
      "低帮边坡"
    ],
    "category": "openpit",
    "defEn": "The lower, opposite pit slope facing the highwall in an inclined-terrain or strip open-pit mine, typically formed along the footwall side or beside advancing in-pit spoil dumps. Although generally lower in elevation than the highwall, a lowwall still requires proper drainage and stability monitoring.",
    "defZh": "倾斜地形露天矿或条带式露天开采中与采场高帮相对的较低一侧边坡，通常位于矿体下盘侧或紧邻推进中的坑内排土场。尽管高度一般低于采场高帮，采场低帮仍需落实排水与稳定性监测。",
    "exEn": "Surveyors installed monitoring prisms along the weathered lowwall after heavy rainfall softened the footwall clay zone.",
    "exZh": "强降雨软化下盘黏土带后，测量员沿风化采场低帮布设了边坡监测棱镜。",
    "en": "Lowwall",
    "id": "lowwall",
    "zh": "采场低帮"
  },
  {
    "abbr": "",
    "aliases": [
      "Haul Road Crown",
      "Crossfall",
      "道路路拱",
      "路面横坡"
    ],
    "category": "openpit",
    "defEn": "The gentle transverse slope graded from the centreline or high edge of a straight haul road towards roadside drainage ditches so rainwater sheds rapidly off the running surface. Maintaining proper road camber prevents ponding, potholes, and increased rolling resistance.",
    "defZh": "在直线段运输道路上自道路中线或高侧向路旁排水沟修筑的平缓横向坡度，用于引导雨水迅速排离路面。保持合理的路拱横坡可防止路面积水、坑槽及滚动阻力增大。",
    "exEn": "Grader operators cut fresh road camber along the main dump haul road so afternoon showers drained cleanly into the side spoon drain.",
    "exZh": "平地机操作工沿主排土干道重新修整路拱横坡，使午后阵雨顺畅排入路侧浅排水沟。",
    "en": "Road Camber",
    "id": "road-camber",
    "zh": "路拱横坡"
  },
  {
    "abbr": "",
    "aliases": [
      "Double-Side Loading",
      "双面装车",
      "两侧装车"
    ],
    "category": "openpit",
    "defEn": "An open-pit loading arrangement in which haul trucks spot alternately on both the left and right sides of a large shovel or hydraulic excavator. Because one truck reverses into position while the opposite truck is being loaded, double-sided loading eliminates excavator waiting time and increases shift productivity.",
    "defZh": "矿用卡车在大型矿用电铲或液压挖掘机左右两侧交替就位装矿的露天采装布置方式。当一侧卡车装车时，另一侧卡车同步倒车对位，双侧装车可显著消除挖机待车时间并提升班产效率。",
    "exEn": "Where bench width permitted, pit supervisors switched the electric rope shovel to double-sided loading to cut truck hang time.",
    "exZh": "在工作平盘宽度满足条件后，采场主管将矿用电铲切换为双侧装车模式，以减少卡车等待时间。",
    "en": "Double-Sided Loading",
    "id": "double-sided-loading",
    "zh": "双侧装车"
  },
  {
    "abbr": "",
    "aliases": [
      "High Toe",
      "Unbroken Toe",
      "根底",
      "台阶根底"
    ],
    "category": "openpit",
    "defEn": "Unbroken ridges or protruding humps of solid rock left above design floor grade at the bottom of a blasted bench, usually caused by insufficient sub-drill, excessive burden, or wet-hole misfires. Hard toes slow down excavation, accelerate bucket wear, and often require secondary drilling or hydraulic breaking to level the bench.",
    "defZh": "台阶爆破后残留在设计底板标高之上的未破碎岩坎或凸起硬岩，常由炮孔超深不足、抵抗线过大或水孔拒爆所致。爆破根底会拖慢装车效率、加剧铲斗磨损，往往需要补孔爆破或破碎锤清除。",
    "exEn": "After the excavator hit a hard toe on the northern bench, drill-and-blast engineers increased sub-drill depth on the next pattern.",
    "exZh": "挖掘机在北侧台阶遭遇爆破根底后，钻爆工程师在下一爆区设计中适当增加了炮孔超深。",
    "en": "Hard Toe",
    "id": "hard-toe",
    "zh": "爆破根底"
  },
  {
    "abbr": "",
    "aliases": [
      "Ready Line",
      "Equipment Parking Line",
      "矿车待命场",
      "换班停车线"
    ],
    "category": "openpit",
    "defEn": "A designated, level, well-lit parking and inspection area near the open-pit rim where haul trucks and support equipment line up cleanly at shift change. Separating heavy-vehicle bays from light-vehicle zones on the go-line allows operators to conduct safe pre-start inspections and orderly shift handovers.",
    "defZh": "设在露天采场周边、场地平整且照明良好的专用重型设备停放与点检区域，供矿用卡车及辅助机械在交接班时整齐停靠。设备待命区通过人车与轻重车分流，保障操作工安全开展班前点检与交接班。",
    "exEn": "Incoming truck drivers parked their light vehicles outside the marked barrier before walking onto the go-line for pre-start inspections.",
    "exZh": "接班卡车司机先将矿用轻型车停在隔离栏外，再步入设备待命区开展班前点检。",
    "en": "Go-Line",
    "id": "go-line",
    "zh": "设备待命区"
  },
  {
    "abbr": "",
    "aliases": [
      "Tire Handler",
      "Mining Tyre Manipulator",
      "矿用轮胎抓举机",
      "轮胎机械手"
    ],
    "category": "openpit",
    "defEn": "A heavy-duty mobile loader or forklift fitted with hydraulic clamping arms capable of gripping, rotating, and positioning massive off-highway haul truck tyres safely during rim servicing. Using a tyre handler removes personnel from hazardous crush zones when changing large mining tyres.",
    "defZh": "配备液压抱夹机械臂的重型装载机或叉车，用于在轮辋检修期间安全夹持、翻转并精准对位大型非公路矿用卡车轮胎。使用轮胎拆装机可使维修人员在更换巨型矿用轮胎时远离挤压危险区。",
    "exEn": "Tyre fitters confirmed the tyre was fully deflated before manoeuvring the tyre handler to lift the worn wheel off the haul truck hub.",
    "exZh": "轮胎维修工确认轮胎已彻底放气后，操作轮胎拆装机将磨损车轮平稳卸离卡车轮毂。",
    "en": "Tyre Handler",
    "id": "tyre-handler",
    "zh": "轮胎拆装机"
  },
  {
    "abbr": "",
    "aliases": [
      "PAF Encapsulation",
      "Cell Encapsulation",
      "产酸废石包封",
      "废石隔离填埋"
    ],
    "category": "openpit",
    "defEn": "An environmental waste-dump construction method in which Potentially Acid Forming (PAF) rock is selectively placed into internal cells surrounded and capped by compacted Non-Acid Forming (NAF) material and low-permeability clay. Waste encapsulation restricts oxygen and rainwater ingress to prevent long-term Acid Mine Drainage (AMD).",
    "defZh": "在排土场堆筑过程中将潜在产酸岩石选择性堆放于内部隔离单元，并在四周及顶部用压实的非产酸岩石与低渗透黏土层覆盖封闭的环保工艺。废石包封可阻隔氧气和雨水渗入，防范长期酸性矿山排水。",
    "exEn": "Environmental engineers audited dump truck tipping logs to confirm sulphide waste remained within the designated waste encapsulation cell.",
    "exZh": "环保工程师核查排土卡车卸料台账，确认含硫废石全部排入设计好的废石包封单元内。",
    "en": "Waste Encapsulation",
    "id": "waste-encapsulation",
    "zh": "废石包封"
  },
  {
    "abbr": "",
    "aliases": [
      "Hydromulching",
      "喷播绿化",
      "液力喷播"
    ],
    "category": "openpit",
    "defEn": "A mine rehabilitation technique in which a tank truck sprays a blended slurry of native grass seeds, organic mulch, tackifier, fertiliser, and water onto contoured waste-dump batters and disturbed slopes. Hydroseeding establishes rapid vegetation cover on steep terrain where conventional mechanical seeding is unsafe or impractical.",
    "defZh": "利用喷播罐车将本土草籽、有机覆盖料、粘合剂、肥料与水混合成浆液，均匀喷洒在已整形排土场边坡及扰动斜坡上的矿山复垦技术。液压喷播植草可在常规机械播种难以作业的陡坡上快速建立植被覆盖。",
    "exEn": "Before the wet season began, rehabilitation crews completed hydroseeding across the newly topsoiled outer dump slope to curb rill erosion.",
    "exZh": "雨季来临前，复垦班组对刚覆完表土的排土场外坡实施液压喷播植草，以防治细沟侵蚀。",
    "en": "Hydroseeding",
    "id": "hydroseeding",
    "zh": "液压喷播植草"
  },
  {
    "abbr": "",
    "aliases": [
      "Tumbling Rod Mill",
      "钢棒磨机"
    ],
    "category": "processing",
    "defEn": "A cylindrical horizontal tumbling mill charged with loose, long hardened-steel rods that tumble roughly parallel to the drum axis to crush coarse ore selectively by line contact. Because steel rods break larger particles preferentially without over-grinding fines, rod mills are commonly used ahead of ball mills or gravity separation circuits.",
    "defZh": "筒体内装有长条硬化钢棒、随筒体旋转以线接触方式选择性磨碎粗粒矿石的卧式筒式磨机。由于钢棒优先破碎粗颗粒而不易造成细粒过磨，棒磨机常配置于球磨机或重选流程之前。",
    "exEn": "Millwrights isolated the rod mill during the shutdown to remove bent steel rods and charge fresh bars through the charging machine.",
    "exZh": "停机检修期间，选厂机修工对棒磨机实施能量隔离，清理弯曲钢棒并用装棒机补充新棒。",
    "en": "Rod Mill",
    "id": "rod-mill",
    "zh": "棒磨机"
  },
  {
    "abbr": "",
    "aliases": [
      "Fine Grinding Mill",
      "细磨搅拌机"
    ],
    "category": "processing",
    "defEn": "A high-efficiency fine or ultra-fine grinding mill in which a rotating internal shaft fitted with discs or helical screws agitates small ceramic or steel grinding media inside a stationary chamber. Stirred mills consume less energy than conventional tumbling ball mills when liberating finely disseminated sulphide or refractory gold minerals.",
    "defZh": "在固定筒体内由带圆盘或螺旋叶片的旋转主轴搅动细小陶瓷或钢质磨矿介质的高效细磨及超细磨设备。在解离微细粒浸染硫化矿或难处理金矿石时，搅拌磨机比传统球磨机更为节能。",
    "exEn": "Metallurgists installed a horizontal stirred mill in the cleaner regrind circuit to improve mineral liberation and lift zinc concentrate grade.",
    "exZh": "选矿工程师在精选再磨回路增设卧式搅拌磨机，以提高矿物单体解离度并提升锌精矿品位。",
    "en": "Stirred Mill",
    "id": "stirred-mill",
    "zh": "搅拌磨机"
  },
  {
    "abbr": "",
    "aliases": [
      "Mill Trommel",
      "Rotary Drum Screen",
      "滚筒筛",
      "磨机圆筒筛"
    ],
    "category": "processing",
    "defEn": "A perforated rotating cylindrical screen—either bolted directly to the discharge trunnion of a Semi-Autogenous Grinding (SAG) or ball mill, or installed standalone—that separates oversize pebbles, worn steel balls, and trash from ground slurry. Trommel screens protect downstream slurry pumps and hydrocyclones from blockages and impact wear.",
    "defZh": "安装在半自磨机或球磨机排料端颈部或独立配置的旋转圆筒状筛分设备，用于从磨矿矿浆中分离顽石、碎钢球和杂物。圆筒筛可有效保护下游渣浆泵和水力旋流器免遭堵塞与冲击磨损。",
    "exEn": "Operators noticed coarse scats entering the pumpbox and scheduled a brief stop to patch a worn panel on the SAG mill trommel screen.",
    "exZh": "操作工发现泵池进入粗粒顽石，随即安排短时停机修补半自磨机圆筒筛磨损的筛板。",
    "en": "Trommel Screen",
    "id": "trommel-screen",
    "zh": "圆筒筛"
  },
  {
    "abbr": "",
    "aliases": [
      "Agitated Conditioner",
      "搅拌调浆槽",
      "药剂调和槽"
    ],
    "category": "processing",
    "defEn": "A mechanically agitated cylindrical tank positioned ahead of froth flotation banks where collectors, depressants, activators, or pH modifiers are thoroughly mixed with ore slurry for a controlled contact time. Proper mixing in a conditioning tank prepares mineral surfaces uniformly before air is introduced in the flotation cells.",
    "defZh": "配置在浮选槽组之前、配备机械搅拌器的圆筒槽体，用于使捕收剂、抑制剂、活化剂或 pH 调整剂与矿浆按受控接触时间充分混合。调浆槽可使矿物表面在进入浮选机充气前得到均匀药剂作用。",
    "exEn": "The flotation operator checked the collector dosing pipe discharging into the conditioning tank after rougher recovery dipped unexpectedly.",
    "exZh": "粗选回收率意外下滑后，浮选操作工立即检查通入调浆槽的捕收剂加药管线。",
    "en": "Conditioning Tank",
    "id": "conditioning-tank",
    "zh": "调浆槽"
  },
  {
    "abbr": "",
    "aliases": [
      "Carbon Retention Screen",
      "隔炭筛",
      "级间筛"
    ],
    "category": "processing",
    "defEn": "A mechanically wiped or air-swept fine wedge-wire screen mounted inside Carbon-in-Leach (CIL) and Carbon-in-Pulp (CIP) tanks that lets gold-bearing slurry flow forward to the next tank while holding back coarser loaded activated carbon. Keeping interstage screens clean and undamaged prevents costly carbon loss to tailings.",
    "defZh": "安装在炭浸法和炭浆法浸出槽内、带机械刮刷或空气反吹装置的精细楔形丝筛网，允许矿浆顺流进入下一槽同时截留较粗的载金活性炭。保持槽间筛畅通完好可防止高价值活性炭随尾矿流失。",
    "exEn": "Rising pulp level in tank three alerted control room operators that the interstage screen required high-pressure washing to clear blinding.",
    "exZh": "三号槽液位异常升高，提醒中控室操作工需对槽间筛进行高压冲洗以消除堵孔。",
    "en": "Interstage Screen",
    "id": "interstage-screen",
    "zh": "槽间筛"
  },
  {
    "abbr": "",
    "aliases": [
      "团聚制粒"
    ],
    "category": "processing",
    "defEn": "A pre-treatment step ahead of heap leaching in which fine, clay-bearing crushed ore is tumbled inside a rotating drum with moisture and a binder such as cement or lime to bind fine particles onto coarser rock fragments. Ore agglomeration creates durable porous pellets that preserve solution permeability and prevent channelling across the heap.",
    "defZh": "在堆浸筑堆前将含细泥黏土的破碎矿石与适量水及水泥、石灰等粘结剂送入旋转滚筒翻滚，使细粒粘附于粗颗粒表面的预处理工艺。矿石制粒可形成多孔稳固团粒，保持矿堆渗透性并防止浸出液偏流。",
    "exEn": "Plant technicians checked cement feed rates into the drum because sticky oxide ore required thorough ore agglomeration before stacking on the leach pad.",
    "exZh": "黏性氧化矿上堆前需充分完成矿石制粒，选厂技术员密切核查制粒滚筒的水泥添加量。",
    "en": "Ore Agglomeration",
    "id": "agglomeration",
    "zh": "矿石制粒"
  },
  {
    "abbr": "",
    "aliases": [
      "Dewatered Cake",
      "压滤滤饼",
      "脱水滤饼"
    ],
    "category": "processing",
    "defEn": "The dense, low-moisture solid layer of concentrate or dry-stack tailings remaining on filter cloths after process water is expelled inside a filter press or vacuum filter. Monitoring filter cake moisture is critical for safe bulk maritime transport of concentrates and stable compaction of dry-stack tailings.",
    "defZh": "矿浆在压滤机或真空过滤机内脱除工艺水后，截留在滤布表面形成的致密低含水精矿或干排尾矿固体层。严格控制滤饼含水率对精矿海运安全及干排尾矿稳定压实均至关重要。",
    "exEn": "Laboratory technicians sampled freshly discharged copper concentrate filter cake to verify moisture stayed below the shipping limit.",
    "exZh": "化验员对刚卸料的铜精矿滤饼取样测水，核实含水率低于海运安全水分限值。",
    "en": "Filter Cake",
    "id": "filter-cake",
    "zh": "滤饼"
  },
  {
    "abbr": "",
    "aliases": [
      "Secondary Fan",
      "Local Fan",
      "局扇"
    ],
    "category": "underground",
    "defEn": "An electric fan installed in an underground drive to push fresh air through, or draw contaminated air along, a ventilation duct servicing a blind heading. Auxiliary fans are sized to match duct diameter, length, and airway resistance so fresh air reaches the active face safely.",
    "defZh": "安装在井下平巷内的电动风机，用于经由风筒向独头掘进工作面压入新鲜风流或抽出污风。局部通风机选型需与风筒直径、长度及风阻相匹配，以确保新风安全送达工作面。",
    "exEn": "The ventilation technician isolated the auxiliary fan and inspected its impeller blades before extending the duct into the new heading.",
    "exZh": "通风技术员对局部通风机实施能量隔离并检查叶轮叶片后，再向新掘进工作面延伸风筒。",
    "en": "Auxiliary Fan",
    "id": "auxiliary-fan",
    "zh": "局部通风机"
  },
  {
    "abbr": "",
    "aliases": [
      "Cage Guide",
      "竖井罐道"
    ],
    "category": "underground",
    "defEn": "Vertical steel sections, timber rails, or tensioned wire ropes installed along the full length of a mine shaft to keep hoisting skips and cages aligned during travel. Smooth, accurately aligned shaft guides prevent conveyance sway, impact wear, and shaft hang-ups at hoisting speeds.",
    "defZh": "沿竖井全深安装的立式型钢、木轨或张紧钢丝绳导向构件，用于确保提升箕斗和罐笼在运行过程中保持对中。平顺且精准对中的罐道可防止提升容器摆动、冲击磨损及卡罐事故。",
    "exEn": "Shaft crews checked alignment bolts along every steel shaft guide so the loaded skip would travel smoothly at full speed.",
    "exZh": "井筒维修班逐段检查钢制罐道的对中螺栓，确保满载箕斗能够全速平稳运行。",
    "en": "Shaft Guide",
    "id": "shaft-guide",
    "zh": "罐道"
  },
  {
    "abbr": "",
    "aliases": [
      "Fresh Air Drive",
      "Intake Drive",
      "进风巷",
      "新风巷道"
    ],
    "category": "underground",
    "defEn": "An underground passage—such as a decline, shaft, or main drive—dedicated to delivering fresh surface air into active working levels and headings. Mines keep major fire sources and dusty transfer points out of primary intake airways whenever practicable to protect downstream workers.",
    "defZh": "专门用于将地表新鲜空气输送至井下作业中段和掘进工作面的斜坡道、竖井或主要平巷。矿山在条件允许时应避免将重大火灾源和产尘转载点设在主进风巷道内，以保障下游人员呼吸安全。",
    "exEn": "Ventilation engineers positioned the underground fuel bay away from the main intake airway to protect downstream crews from fire smoke.",
    "exZh": "通风工程师将井下加油硐室布置在远离主进风巷道的位置，以防烟气危及下游人员。",
    "en": "Intake Airway",
    "id": "intake-airway",
    "zh": "进风巷道"
  },
  {
    "abbr": "",
    "aliases": [
      "干湿温度计"
    ],
    "category": "underground",
    "defEn": "A handheld ventilation instrument containing paired dry-bulb and cloth-wicked wet-bulb thermometers spun through the air to measure underground air temperature and relative humidity. Ventilation officers use psychrometer readings during ventilation surveys to assess heat stress conditions and refrigeration needs.",
    "defZh": "配有干球温度计和湿纱布湿球温度计的手持式通风测定仪器，通过甩动通气测定井下空气温度与相对湿度。通风人员在通风测定中利用干湿球温度计数据评估热应激风险和矿井制冷需求。",
    "exEn": "The ventilation officer swung a sling psychrometer near the deep heading to record wet-bulb and dry-bulb temperatures during the survey.",
    "exZh": "通风员在深部掘进工作面附近摇动干湿球温度计，测录通风测定所需的干湿球温度。",
    "en": "Psychrometer",
    "id": "psychrometer",
    "zh": "干湿球温度计"
  },
  {
    "abbr": "",
    "aliases": [
      "Sublevel Spacing",
      "分段间距",
      "分段垂直间距"
    ],
    "category": "underground",
    "defEn": "The vertical distance between successive sublevel drives developed within an underground stoping or caving orebody. Mine planners select the sublevel interval by balancing development cost against longhole drillhole deviation, hangingwall stability, and dilution control.",
    "defZh": "井下空场法或崩落法矿体中相邻两个分段平巷之间的垂直距离。采矿计划员在确定分段高度时，需综合权衡矿山开拓成本、深孔钻孔偏斜、上盘稳定性及贫化控制。",
    "exEn": "Mine planners narrowed the sublevel interval in the thin orebody to limit drillhole deviation and keep stope dilution under control.",
    "exZh": "采矿计划员在薄矿体段缩小了分段高度，以控制钻孔偏斜并降低采场贫化。",
    "en": "Sublevel Interval",
    "id": "sublevel-interval",
    "zh": "分段高度"
  },
  {
    "abbr": "",
    "aliases": [
      "Rock Mass Modulus",
      "Rock Mass Deformation Modulus",
      "变形模量"
    ],
    "category": "rockmass",
    "defEn": "The ratio of applied stress to total elastic and inelastic strain in a jointed rock mass, typically lower than the Young's modulus of intact rock because of fracture closure and slip. Geotechnical engineers estimate deformation modulus from rock mass classification ratings or in-situ tests for numerical modelling.",
    "defZh": "节理岩体所受应力与总应变（含弹性与非弹性应变）之比，因结构面闭合与滑移作用，其值通常低于完整岩石的弹性模量。岩土工程师常依据岩体质量分级或原位试验估算岩体变形模量以用于数值模拟。",
    "exEn": "Geotechnical engineers derived the deformation modulus from joint mapping and lab results before running the underground numerical model.",
    "exZh": "岩土工程师结合节理编录与室内试验成果估算岩体变形模量，再开展井下数值模拟。",
    "en": "Deformation Modulus",
    "id": "deformation-modulus",
    "zh": "岩体变形模量"
  },
  {
    "abbr": "",
    "aliases": [
      "Induced Stress Redistribution",
      "围岩应力重分布"
    ],
    "category": "rockmass",
    "defEn": "The rerouting of pre-existing in-situ stresses around a newly created underground opening or advancing stope, creating zones of elevated abutment stress alongside relaxed stress shadows. Understanding stress redistribution guides stope sequencing and ground support upgrades as mining progresses.",
    "defZh": "新开挖井下巷道或回采采场打破原岩应力平衡后，应力沿周边岩体重新传递分配的过程，常形成支承应力升高区与应力阴影区。掌握应力重分布规律有助于指导采场回采顺序和围岩支护升级。",
    "exEn": "After extracting the primary stope, microseismic sensors tracked stress redistribution into the adjacent rib pillar and abutment.",
    "exZh": "一期采场回采完成后，微震传感器监测到应力重分布逐步向相邻间柱和支承区转移。",
    "en": "Stress Redistribution",
    "id": "stress-redistribution",
    "zh": "应力重分布"
  },
  {
    "abbr": "",
    "aliases": [
      "Yield Zone",
      "围岩塑性区",
      "屈服区"
    ],
    "category": "rockmass",
    "defEn": "The ring of rock surrounding an underground excavation where induced stresses exceed rock mass strength, causing permanent fracturing, dilation, and inward convergence. Engineers design bolt and cable lengths to anchor beyond the modelled plastic zone into stable, elastic ground.",
    "defZh": "井下开挖空间周边诱发应力超过岩体强度、从而发生不可逆破裂、剪胀及向内收敛变形的围岩环带。工程师通常设计锚杆与锚索长度穿过模拟塑性区，锚固于深部稳固弹性岩体中。",
    "exEn": "Numerical modelling predicted a wider plastic zone around the deep haulage drift, so engineers specified longer cable bolts to anchor beyond it.",
    "exZh": "数值模拟显示深部沿脉平巷周边塑性区扩大，工程师据此选用更长锚索锚固至稳固岩体。",
    "en": "Plastic Zone",
    "id": "plastic-zone",
    "zh": "塑性区"
  },
  {
    "abbr": "",
    "aliases": [
      "Tributary Area Theory",
      "承载面积法"
    ],
    "category": "rockmass",
    "defEn": "A simplified analytical method for estimating average vertical stress on regular pillars in flat-lying room-and-pillar mines by assuming each pillar supports the full overburden weight above its proportional share of the extracted area. While useful for preliminary checks, it is supplemented by numerical modelling where geology or pillar geometry is irregular.",
    "defZh": "在缓倾斜房柱采矿法中假设每个矿柱均匀承担其对应开挖面积上覆全部岩层自重，以快速估算矿柱平均垂直应力的简化解析方法。从属面积法适用于初步校核，地质或矿柱形态复杂时需辅以数值模拟。",
    "exEn": "As a rapid first check, the geotechnical engineer used the tributary area method to estimate average pillar stress across the panel.",
    "exZh": "岩土工程师先用从属面积法快速估算房柱盘区各矿柱的平均应力，用于初步校核。",
    "en": "Tributary Area Method",
    "id": "tributary-area-method",
    "zh": "从属面积法"
  },
  {
    "abbr": "",
    "aliases": [
      "Linear Scanline Survey",
      "Scanline Survey",
      "测线法编录",
      "测线调查"
    ],
    "category": "rockmass",
    "defEn": "A quantitative geotechnical mapping method in which an engineer stretches a measuring tape across an exposed rock face and records every discontinuity intersecting the line, including its orientation, spacing, persistence, roughness, and infill. Scanline mapping provides unbiased structural data for stereonet and kinematic analysis.",
    "defZh": "将测尺拉展在揭露岩面上、逐条记录与测线相交的所有结构面产状、间距、延展性、粗糙度及充填物的定量岩土编录方法。测线编录可为赤平投影图和运动学分析提供客观无偏的构造数据。",
    "exEn": "Two geotechnical engineers stretched a tape along the freshly exposed bench toe and completed scanline mapping of every intersecting joint.",
    "exZh": "两名岩土工程师沿新揭露台阶坡脚拉尺，对所有相交节理完成了测线编录。",
    "en": "Scanline Mapping",
    "id": "scanline-mapping",
    "zh": "测线编录"
  },
  {
    "abbr": "GPR",
    "aliases": [
      "Georadar",
      "地质雷达"
    ],
    "category": "rockmass",
    "defEn": "A non-destructive geophysical imaging method that transmits high-frequency electromagnetic pulses into rock, concrete, or soil and records reflections from internal boundaries. Mines use Ground Penetrating Radar (GPR) to map shallow voids, roof delamination, shotcrete thickness, and buried utilities.",
    "defZh": "向岩体、混凝土或土层发射高频电磁脉冲并接收内部界面反射波的无损地球物理成像技术。矿山常用探地雷达探测浅部空洞、顶板离层、喷射混凝土厚度及地下管线位置。",
    "exEn": "Geophysicists ran ground penetrating radar across the old working floor to detect hidden voids before heavy haul trucks entered the area.",
    "exZh": "物探人员在老采区底板开展探地雷达扫描，以在重型卡车进场前查明隐伏空洞。",
    "en": "Ground Penetrating Radar",
    "id": "ground-penetrating-radar",
    "zh": "探地雷达"
  },
  {
    "abbr": "",
    "aliases": [
      "Ground Support Corrosion",
      "支护锈蚀"
    ],
    "category": "rockmass",
    "defEn": "The electrochemical degradation and cross-sectional loss of steel rock bolts, cable bolts, bearing plates, and wire mesh exposed to saline, acidic, or humid mine environments. Unchecked support corrosion steadily reduces load capacity and can trigger sudden support failure in long-life excavations.",
    "defZh": "钢制锚杆、锚索、锚杆托盘及金属网在高盐、酸性或潮湿矿井环境中发生电化学劣化与截面减薄的现象。若未加防治，支护腐蚀会持续削弱承载力，并在长期服务巷道中引发突发支护失效。",
    "exEn": "Inspectors spotted heavy rust on mesh and plates in the saline return airway, flagging severe support corrosion for urgent rehabilitation.",
    "exZh": "检查员在含盐回风巷道发现金属网和托盘严重锈蚀，立即上报支护腐蚀并安排修复。",
    "en": "Support Corrosion",
    "id": "support-corrosion",
    "zh": "支护腐蚀"
  },
  {
    "abbr": "",
    "aliases": [
      "Iron Cap",
      "Gossan Cap",
      "氧化铁帽"
    ],
    "category": "geology",
    "defEn": "An intensely oxidised, rust-coloured cap of iron oxides, hydroxides, and residual silica left at the surface after weathering leaches soluble sulphide minerals from an underlying orebody. Distinctive boxwork textures and trace metals preserved in a gossan often guide exploration geologists towards buried base-metal or gold deposits.",
    "defZh": "下伏硫化矿体遭受地表风化淋滤、可溶性硫化物溶失后在露头残留的强烈氧化锈色铁氧化物、氢氧化物及残余硅质盖层。铁帽中保留的蜂窝状假象构造与微量元素常为勘探地质师指示深部隐伏贱金属或金矿床。",
    "exEn": "Field geologists sampled the rusty, boxwork-textured gossan along the ridge to test whether buried copper sulphides lay beneath.",
    "exZh": "野外地质师对山脊上呈蜂窝状锈蚀的铁帽取样化验，以判断深部是否赋存隐伏硫化铜矿。",
    "en": "Gossan",
    "id": "gossan",
    "zh": "铁帽"
  },
  {
    "abbr": "",
    "aliases": [
      "Stockwork Vein",
      "Stockwork Zone",
      "细脉网",
      "细网脉带"
    ],
    "category": "geology",
    "defEn": "A dense, three-dimensional network of randomly or systematically intersecting narrow mineralised veinlets cutting through a volume of fractured host rock. Stockwork zones are characteristic of porphyry and many gold deposits, where ore is mined as a bulk volume rather than individual veins.",
    "defZh": "在破碎赋矿围岩中纵横交错、呈三维密集分布的细小含矿脉体网络。网脉带是斑岩型矿床及诸多金矿的典型特征，通常按整体大块体开采而非单条矿脉回采。",
    "exEn": "Core logging revealed dense intersecting quartz-chalcopyrite veinlets, confirming the drillhole had entered the central mineralised stockwork.",
    "exZh": "岩心编录见密集交错的石英—黄铜矿细脉，证实钻孔已进入中心含矿网脉带。",
    "en": "Stockwork",
    "id": "stockwork",
    "zh": "网脉带"
  },
  {
    "abbr": "",
    "aliases": [
      "Stratigraphic Sequence",
      "岩层层序"
    ],
    "category": "geology",
    "defEn": "The ordered vertical arrangement of layered sedimentary or volcanic rock units based on their composition, relative age, and depositional history. Understanding mine-scale stratigraphy helps geologists correlate marker horizons, project folded or faulted ore seams, and predict weak shale beds.",
    "defZh": "依据成分、相对地质时代及沉积演化历史对层状沉积岩或火山岩系进行的划分与垂向排列秩序。掌握矿区地层层序有助于地质师对比标志层、推演褶皱或断层错动的矿层并预判软弱页岩层位。",
    "exEn": "Mine geologists logged marker ash beds to correlate the local stratigraphy across a major fault offsetting the ore horizon.",
    "exZh": "矿山地质师编录标志性凝灰岩层，用于对比被主断层错断的矿区地层层序。",
    "en": "Stratigraphy",
    "id": "stratigraphy",
    "zh": "地层层序"
  },
  {
    "abbr": "",
    "aliases": [
      "喀斯特"
    ],
    "category": "geology",
    "defEn": "Irregular subsurface cavities, sinkholes, and enlarged fracture conduits formed by the chemical dissolution of soluble carbonate or evaporite rocks such as limestone and dolomite. In mining, encountering water-filled karst poses serious inrush, subsidence, and drilling-fluid loss hazards.",
    "defZh": "石灰岩、白云岩等可溶性碳酸盐岩或蒸发岩受地下水化学溶蚀作用形成的不规则地下溶洞、塌陷坑和扩宽裂隙通道。采矿工程揭露充水岩溶易引发严重透水溃泥、地表沉陷及钻探漏失风险。",
    "exEn": "Ahead of the decline face, probe drilling intersected water-filled karst cavities in the limestone, triggering immediate pre-grouting.",
    "exZh": "斜坡道超前探水钻孔在灰岩中揭露充水岩溶溶洞，现场随即启动超前注浆封水。",
    "en": "Karst",
    "id": "karst",
    "zh": "岩溶"
  },
  {
    "abbr": "",
    "aliases": [
      "Drainable Porosity",
      "自由给水度"
    ],
    "category": "geology",
    "defEn": "The ratio of the volume of groundwater that drains freely by gravity from a saturated unconfined aquifer to the total bulk volume of rock or sediment drained. Hydrogeologists use specific yield to estimate how much water must be pumped to achieve a target drawdown around an open pit.",
    "defZh": "饱和潜水含水层在重力作用下自由排出的地下水量与所疏干岩土总体积之比。水文地质师利用给水度估算露天矿周边达到目标水位降深所需抽排的地下水总量。",
    "exEn": "Hydrogeologists updated the unconfined aquifer specific yield from long-term pumping data to refine the open-pit dewatering schedule.",
    "exZh": "水文地质师依据长期抽水数据修正潜水含水层给水度，以优化露天矿疏干排水计划。",
    "en": "Specific Yield",
    "id": "specific-yield",
    "zh": "给水度"
  },
  {
    "abbr": "IP",
    "aliases": [
      "激电法",
      "激发极化勘查"
    ],
    "category": "geology",
    "defEn": "A ground or downhole electrical geophysical survey method that injects controlled electrical current into the earth and measures how slowly the subsurface voltage decays after shut-off. Because disseminated sulphide minerals store electrical charge well, Induced Polarisation (IP) is widely used to detect buried porphyry and gold targets.",
    "defZh": "向地下供入受控电流并在断电后观测岩土电位衰减快慢的地面或井中电法物探技术。由于浸染状硫化矿物具有显著充电极化效应，激发极化法广泛用于寻找隐伏斑岩型矿床及金矿靶区。",
    "exEn": "Exploration crews completed a dipole-dipole induced polarisation survey across the covered valley and identified a strong chargeability anomaly.",
    "exZh": "勘探队在覆盖谷地完成激发极化法物探测量，圈定出一处高极化率异常区。",
    "en": "Induced Polarisation",
    "id": "induced-polarisation",
    "zh": "激发极化法"
  },
  {
    "abbr": "",
    "aliases": [
      "Drilling Mud",
      "Flushing Fluid",
      "钻井泥浆",
      "冲洗液"
    ],
    "category": "geology",
    "defEn": "Water, polymer solutions, foam, or clay-based mud circulated down a drill string during diamond or rotary drilling to cool and lubricate the bit, flush cuttings to surface, and stabilise borehole walls. Tailoring drilling fluid viscosity and chemistry improves core recovery in fractured or swelling rock.",
    "defZh": "在金刚石钻探或回转钻进中沿钻杆柱循环泵送的水、聚合物溶液、泡沫或泥浆，用于冷却润滑钻头、携带岩屑返出孔口并护壁稳孔。合理调配钻探冲洗液黏度与配方可显著提高破碎或膨胀岩层的岩心采取率。",
    "exEn": "The diamond driller thickened the polymer drilling fluid to stabilise broken shear-zone walls and improve core recovery.",
    "exZh": "金刚石钻工调稠聚合物钻探冲洗液，以稳固破碎剪切带孔壁并提高岩心采取率。",
    "en": "Drilling Fluid",
    "id": "drilling-fluid",
    "zh": "钻探冲洗液"
  },
  {
    "abbr": "DTH",
    "aliases": [
      "DTH Hammer",
      "潜孔锤"
    ],
    "category": "production",
    "defEn": "A pneumatic or hydraulic percussive hammer positioned directly behind the drill bit at the bottom of the borehole rather than on the rig mast. Because impact energy acts right at the rock face without travelling down long drill rods, a Down-the-Hole Hammer (DTH) maintains drilling efficiency and straightness in deep, hard-rock holes.",
    "defZh": "直接安装在孔底钻头后方而非钻机滑架上的气动或液压冲击凿岩部件。由于冲击能量直接作用于孔底岩石而无需经长钻杆衰减传递，潜孔冲击器在深孔坚硬岩石钻进中可保持高效率与低偏斜。",
    "exEn": "When hard granite slowed rotary drilling, the operator switched to a down-the-hole hammer to maintain straight blastholes and steady penetration.",
    "exZh": "坚硬花岗岩导致回转钻进变慢后，钻工改用潜孔冲击器以保持炮孔平直和钻速稳定。",
    "en": "Down-the-Hole Hammer",
    "id": "down-the-hole-hammer",
    "zh": "潜孔冲击器"
  },
  {
    "abbr": "",
    "aliases": [
      "Blast Sentry",
      "Firing Guard",
      "放炮警戒员",
      "警戒哨"
    ],
    "category": "production",
    "defEn": "A trained worker stationed at an access road, ramp, or underground drive leading into a blast exclusion zone to prevent unauthorised personnel or vehicles from entering before and during firing. Blast guards remain at their posts in direct radio contact until the shotfirer declares all clear after re-entry checks.",
    "defZh": "驻守在通往爆破警戒区的道路、坡道或井下巷道入口的受训人员，负责在起爆前及起爆期间阻止无关人员与车辆闯入。爆破警戒员须坚守岗位并保持电台联络，直至爆破员完成爆后检查并下达解除警戒指令。",
    "exEn": "Each blast guard radioed the lead shotfirer once their assigned access road was barricaded and cleared of all traffic.",
    "exZh": "每位爆破警戒员在封闭所守路口并确认无车辆人员后，随即向主爆破员电台回报。",
    "en": "Blast Guard",
    "id": "blast-guard",
    "zh": "爆破警戒员"
  },
  {
    "abbr": "",
    "aliases": [
      "Belt Scraper",
      "Conveyor Scraper",
      "输送带清扫器",
      "刮板清扫器"
    ],
    "category": "production",
    "defEn": "A polyurethane, tungsten-carbide, or brush scraper assembly mounted against the return surface of a belt conveyor near the head pulley to remove adhering ore fines. Properly adjusted belt cleaners reduce spillage, dust, idler build-up, and costly manual clean-up beneath conveyors.",
    "defZh": "安装在带式输送机机头滚筒附近回程胶带面的聚氨酯、硬质合金或毛刷刮除装置，用于清除粘附在皮带上的细粒矿粉。合理调校皮带清扫器可有效减少沿线撒料、扬尘、托辊结垢及人工清扫负担。",
    "exEn": "Maintenance fitters tensioned the secondary belt cleaner under the head pulley to stop sticky clay carryback accumulating along the conveyor.",
    "exZh": "维修钳工调紧机头滚筒下方的二级皮带清扫器，防止黏性泥料随皮带回带洒落。",
    "en": "Belt Cleaner",
    "id": "belt-cleaner",
    "zh": "皮带清扫器"
  },
  {
    "abbr": "MTBF",
    "aliases": [
      "平均无故障时间"
    ],
    "category": "production",
    "defEn": "A core equipment reliability indicator representing the average operating duration achieved by a repairable machine or plant asset between consecutive unplanned breakdowns. Maintenance teams track Mean Time Between Failures (MTBF) to measure whether preventative maintenance and component upgrades are improving operational reliability.",
    "defZh": "衡量可修复设备或选厂设施在两次相邻非计划故障之间平均稳定运行时长的核心可靠性指标。设备检修团队通过跟踪平均故障间隔时间，评估预防性维护和部件改进对运行可靠性的提升效果。",
    "exEn": "Reliability engineers analysed pump breakdown logs and found seal upgrades nearly doubled mean time between failures.",
    "exZh": "可靠性工程师分析水泵故障台账发现，升级机械密封后平均故障间隔时间几乎翻倍。",
    "en": "Mean Time Between Failures",
    "id": "mean-time-between-failures",
    "zh": "平均故障间隔时间"
  },
  {
    "abbr": "SOP",
    "aliases": [
      "Work Procedure",
      "Safe Work Procedure",
      "标准操作规程"
    ],
    "category": "production",
    "defEn": "A controlled, step-by-step site document detailing the approved, safe, and repeatable method for completing a specific operational or maintenance task. Standard Operating Procedures (SOPs) embed critical hazard controls, Personal Protective Equipment (PPE) requirements, and isolation steps into routine work.",
    "defZh": "逐步骤规定特定生产或检修任务合规、安全且可重复执行方法的受控现场文件。标准作业程序将关键风险控制措施、个体防护装备要求及能量隔离步骤固化于日常操作之中。",
    "exEn": "Before performing the unfamiliar liner change, the maintenance crew reviewed the standard operating procedure and verified every isolation point.",
    "exZh": "开展不熟悉的衬板更换作业前，检修班组共同复核了标准作业程序并核对各隔离点。",
    "en": "Standard Operating Procedure",
    "id": "standard-operating-procedure",
    "zh": "标准作业程序"
  },
  {
    "abbr": "FFW",
    "aliases": [
      "Fitness for Work",
      "Fitness for Duty"
    ],
    "category": "production",
    "defEn": "The physical, mental, and medical readiness of a worker to perform assigned mine duties safely without impairment from fatigue, alcohol, drugs, illness, or injury. Fit-for-work programmes combine personal reporting obligations, screening checks, and supportive return-to-work management across the workforce.",
    "defZh": "作业人员在身体、心理及健康方面满足安全履职要求，不受疲劳、酒精、药物、疾病或伤情影响的工作状态。适岗状态管理涵盖个人申报义务、入矿筛查检测及规范的复工康复支持。",
    "exEn": "Every worker completed mandatory breath testing and a self-assessment at the gate to confirm they were fit for work before shift start.",
    "exZh": "每位员工入矿前均完成酒精检测与状态自评，确认处于适岗状态后方可上岗。",
    "en": "Fit for Work",
    "id": "fit-for-work",
    "zh": "适岗状态"
  },
  {
    "abbr": "TC/RC",
    "aliases": [
      "Smelting Charges",
      "Treatment Charges",
      "冶炼加工费",
      "粗炼精炼费"
    ],
    "category": "production",
    "defEn": "Fees deducted by a smelter or refinery from the payable metal value of a mineral concentrate to cover the cost of smelting concentrate into crude metal and refining it to market-grade purity. Treatment and Refining Charges (TC/RC) directly reduce a mine's Net Smelter Return (NSR) and fluctuate with global concentrate supply.",
    "defZh": "冶炼厂或精炼厂从矿山精矿可计价金属货款中扣除的费用，用于覆盖精矿粗炼及提纯至商品级金属的加工成本。加工费与精炼费随全球精矿供需波动，并直接影响矿山的净冶炼回报。",
    "exEn": "Commercial analysts updated the smelter contract forecast after annual benchmark treatment and refining charges tightened in the concentrate market.",
    "exZh": "精矿市场年度基准加工费与精炼费下调后，商务分析师随即更新了冶炼合同收益预测。",
    "en": "Treatment and Refining Charges",
    "id": "treatment-and-refining-charges",
    "zh": "加工费与精炼费"
  },
  {
    "abbr": "",
    "aliases": [
      "Fleet Match Factor",
      "Truck-Shovel Match Factor",
      "车铲配比系数",
      "装运匹配系数"
    ],
    "category": "openpit",
    "defEn": "A dimensionless open-pit fleet planning ratio comparing the arrival rate of haul trucks at loading units with the loading rate of the excavators or shovels. A balanced match factor minimises both excavator idle waiting and haul truck queueing across shifting haul distances.",
    "defZh": "衡量露天矿矿用卡车到达装车点速率与挖掘机或电铲装载速率相对关系的无量纲车队配比指标。保持合理的车铲匹配系数可在运距变化时兼顾减少挖机待车与卡车排队等待。",
    "exEn": "Dispatch engineers recalculated the fleet match factor after adding a haul truck to verify excavators would not sit idle.",
    "exZh": "增配一台矿用卡车后，调度工程师重新核算车铲匹配系数，以确认挖掘机不出现待车。",
    "en": "Match Factor",
    "id": "match-factor",
    "zh": "车铲匹配系数"
  },
  {
    "abbr": "",
    "aliases": [
      "Haul Truck Bunching",
      "Fleet Bunching",
      "卡车排队聚集",
      "运矿车扎堆"
    ],
    "category": "openpit",
    "defEn": "The clustering of multiple haul trucks arriving simultaneously at a shovel, crusher, or dump point because of varying travel speeds, ramp gradients, or minor delays. Truck bunching creates intermittent queues followed by excavator idle gaps, lowering shift haulage efficiency.",
    "defZh": "受车速差异、坡道阻滞或局部延误影响，多台矿用卡车同时聚集抵达电铲、破碎站或排土点的现象。卡车扎堆会引发集中排队与挖机间歇空等交替出现，从而拉低班次运输效率。",
    "exEn": "Because slow ramp traffic caused truck bunching at the shovel, the dispatcher reassigned two trucks to a secondary loading face.",
    "exZh": "坡道缓行导致电铲处出现卡车扎堆，调度员随即将两台卡车改派至备用采装面。",
    "en": "Truck Bunching",
    "id": "truck-bunching",
    "zh": "卡车扎堆"
  },
  {
    "abbr": "",
    "aliases": [
      "采场高帮采矿",
      "高帮采矿"
    ],
    "category": "openpit",
    "defEn": "A remotely controlled extraction method that drives parallel, unsupported horizontal entries into an exposed coal or flat-lying ore seam directly from the base of a final open-pit highwall using a continuous miner or auger system. Engineered web pillars left between entries support the overlying slope while recovering ore beyond economic stripping limits.",
    "defZh": "利用连续采煤机或螺旋钻采设备，从露天矿最终采场高帮底部向水平或缓倾矿层远程遥控掘进平行非支护采硐的采矿方法。端帮采矿通过在采硐间留设设计煤柱或矿柱支承上覆边坡，以回收超出经济剥采比的滞留矿产。",
    "exEn": "Once open-pit stripping became uneconomic, engineers evaluated highwall mining to recover remaining coal along the exposed final wall.",
    "exZh": "露天剥离不再经济后，工程师评估采用端帮采矿回收采场高帮下方的剩余煤层。",
    "en": "Highwall Mining",
    "id": "highwall-mining",
    "zh": "端帮采矿"
  },
  {
    "abbr": "",
    "aliases": [
      "Back-Analysis",
      "Failure Back-Analysis",
      "滑坡反演分析"
    ],
    "category": "openpit",
    "defEn": "A geotechnical modelling study performed after an actual pit-wall or dump slope failure in which rock mass or discontinuity strength parameters are adjusted until a stability model reproduces the observed slip geometry at a factor of safety near unity. Slope back-analysis provides reliable, site-specific strength inputs for redesigning subsequent pushbacks.",
    "defZh": "在露天矿边坡或排土场发生实际失稳后开展的岩土建模研究，通过反调岩体或结构面强度参数，使稳定性模型在安全系数接近临界状态下复现实际滑面形态。边坡反演分析可为后续分期扩帮设计提供贴合现场实际的强度参数。",
    "exEn": "After a small multi-bench wedge slipped, geotechnical consultants ran slope back-analysis to calibrate actual discontinuity strength for the next pushback.",
    "exZh": "局部多台阶楔体滑塌后，岩土顾问开展边坡反演分析，为下期扩帮校准结构面强度。",
    "en": "Slope Back-Analysis",
    "id": "slope-back-analysis",
    "zh": "边坡反演分析"
  },
  {
    "abbr": "",
    "aliases": [
      "Wall Step-In",
      "Bench Step-In",
      "台阶内收",
      "边帮退步"
    ],
    "category": "openpit",
    "defEn": "An intentional inward offset of a pit-wall design onto a wider horizontal berm to bypass unstable ground, isolate an upper-wall failure, or flatten the overall slope angle. Although a step-in typically leaves some marginal ore behind, it restores safe catchment width and protects lower working benches.",
    "defZh": "在露天边坡设计中主动向坑内缩进并留设更宽水平安全平台的调整措施，用于避开软弱不稳定岩体、隔离上部滑塌或放缓最终边坡角。尽管边坡内收可能损失少量边缘矿石，但可有效恢复落石拦截宽度并保护下部作业台阶。",
    "exEn": "To bypass a weak faulted zone safely, planners designed a step-in along the eastern pit wall, accepting minor ore loss.",
    "exZh": "为安全避开软弱断层带，计划员在东帮设计边坡内收，接受局部少量矿石损失。",
    "en": "Step-In",
    "id": "step-in",
    "zh": "边坡内收"
  },
  {
    "abbr": "",
    "aliases": [
      "Lighting Plant",
      "Mobile Light Tower",
      "照明灯车",
      "采场灯塔"
    ],
    "category": "openpit",
    "defEn": "A trailer-mounted or skid-mounted telescoping mast fitted with high-output floodlights and an onboard generator or solar battery pack used to illuminate open-pit loading areas, dump tip heads, and go-lines during night shifts. Positioning lighting towers carefully improves hazard visibility while preventing glare for haul truck drivers.",
    "defZh": "装有可升降灯杆、高亮度泛光灯及车载发电机或光伏蓄电系统的拖挂式或撬装照明设备，用于夜班照亮露天采装面、排土前沿和设备待命区。合理摆放移动照明灯塔既可提高现场能见度，又能避免对卡车司机造成眩光。",
    "exEn": "Before dusk, field crews positioned and fuelled a mobile lighting tower beside the active dump tip head without blinding approaching drivers.",
    "exZh": "黄昏前，现场班组在排土前沿旁就位并加满移动照明灯塔燃油，同时避免灯光直射司机。",
    "en": "Lighting Tower",
    "id": "lighting-tower",
    "zh": "移动照明灯塔"
  },
  {
    "abbr": "",
    "aliases": [
      "Riprap",
      "Rock Armouring",
      "抛石护坡",
      "块石护岸"
    ],
    "category": "openpit",
    "defEn": "A protective layer of durable, angular, coarse rock placed over exposed soil slopes, spillway aprons, and stormwater diversion drains to absorb flowing water energy and resist erosion. Properly graded rip-rap over a filter layer stabilises drainage channels across waste dumps and rehabilitated landforms.",
    "defZh": "铺设在裸露土坡、溢洪道消力段及截洪沟表面、用于消减水流冲刷能量并防止水土流失的坚硬棱角块石防护层。在反滤层上合理级配铺筑抛石护砌，可长期稳固排土场及复垦地貌的排水通道。",
    "exEn": "Civil crews lined the steep stormwater diversion channel with durable granite rip-rap to prevent gully scouring during monsoon runoff.",
    "exZh": "土建班组在陡坡截洪沟内铺设坚硬花岗岩抛石护砌，防止季风暴雨径流冲刷成沟。",
    "en": "Rip-Rap",
    "id": "rip-rap",
    "zh": "抛石护砌"
  },
  {
    "abbr": "",
    "aliases": [
      "Borrow Area",
      "取土场",
      "借土场"
    ],
    "category": "openpit",
    "defEn": "A designated surface excavation opened on or near a mine lease to supply bulk civil construction materials—such as low-permeability clay, gravel, or road sheeting rock—for haul roads, tailings embankments, and rehabilitation cover systems. Like main mining areas, borrow pits require environmental approvals, drainage controls, and closure rehabilitation.",
    "defZh": "在矿区范围内或周边专门开辟的露天采掘场地，用于开采低渗透黏土、砾石或路面骨料等土建材料，供应运输道路、尾矿坝及封场覆盖层施工。与主采场一样，取料场须办理环保审批并落实排水管控与闭坑复垦。",
    "exEn": "Geotechnical technicians tested clay plasticity at the site borrow pit before approving haulage for the tailings dam core.",
    "exZh": "岩土技术员先在矿区取料场检测黏土塑性指标，合格后才批准运往尾矿坝防渗心墙。",
    "en": "Borrow Pit",
    "id": "borrow-pit",
    "zh": "取料场"
  },
  {
    "abbr": "DMS",
    "aliases": [
      "Heavy Media Separation",
      "Dense Medium Separation",
      "重介选矿",
      "重介质选矿"
    ],
    "category": "processing",
    "defEn": "A gravity-based pre-concentration or beneficiation process that separates crushed ore particles in a bath or cyclone filled with a finely ground dense suspension—typically ferrosilicon or magnetite in water—whose effective density lies between valuable minerals and gangue. Dense Media Separation (DMS) rejects coarse barren waste early, lowering downstream grinding energy and processing costs.",
    "defZh": "将破碎矿石送入以硅铁粉或磁铁矿粉配制、悬浮液密度介于有用矿物与脉石之间的槽体或旋流器中按密度浮沉分离的选矿工艺。重介质分选可在粗粒阶段提前抛尾，显著降低下游磨矿能耗与选矿成本。",
    "exEn": "The processing plant used dense media separation to reject light quartz gangue early before sending upgraded spodumene ore to milling.",
    "exZh": "选矿厂先通过重介质分选提前抛除轻质石英脉石，再将富集锂辉石送入磨矿作业。",
    "en": "Dense Media Separation",
    "id": "dense-media-separation",
    "zh": "重介质分选"
  },
  {
    "abbr": "",
    "aliases": [
      "Leaching Agent",
      "Leach Reagent",
      "浸取剂",
      "溶浸剂"
    ],
    "category": "processing",
    "defEn": "The aqueous chemical reagent solution—such as dilute sodium cyanide, sulphuric acid, or ferric sulphate—used in hydrometallurgical tank or heap leaching to selectively dissolve target metals from crushed or ground ore. Choosing and controlling the lixiviant governs metal extraction rate, reagent cost, and environmental water treatment needs.",
    "defZh": "在湿法冶金搅拌浸出或堆浸作业中，用于选择性溶解矿石中目标金属的水溶液化学药剂，常见如稀氰化钠溶液、硫酸或硫酸铁溶液。合理选择与调控浸出剂决定了金属浸出速率、药剂成本及环保水处理要求。",
    "exEn": "Metallurgists monitored sulphuric acid lixiviant strength across the copper heap to maintain steady leaching without dissolving excess gangue.",
    "exZh": "选矿工程师监控铜堆浸硫酸浸出剂浓度，在保持稳定浸出的同时避免过度溶出脉石。",
    "en": "Lixiviant",
    "id": "lixiviant",
    "zh": "浸出剂"
  },
  {
    "abbr": "",
    "aliases": [
      "Carbon Acid Wash",
      "炭酸洗",
      "酸洗除钙"
    ],
    "category": "processing",
    "defEn": "A chemical cleaning step in gold processing where loaded or eluted activated carbon is soaked in dilute hydrochloric or nitric acid inside a dedicated column to dissolve inorganic scales such as calcium carbonate and silica. Regular acid washing restores carbon pore activity and improves downstream elution and thermal regeneration efficiency.",
    "defZh": "在黄金选冶工艺中，将载金炭或解吸后活性炭置于专用酸洗柱内用稀盐酸或稀硝酸浸泡，以溶解碳酸钙、硅质等无机结垢的化学清洗工序。定期开展活性炭酸洗可恢复微孔吸附活性，提升后续解吸与再生效率。",
    "exEn": "Gold room operators performed routine acid washing on loaded carbon to strip calcium scale before starting high-temperature elution.",
    "exZh": "冶炼室操作工在高温解吸前对载金炭开展常规活性炭酸洗，以去除表面钙垢。",
    "en": "Acid Washing",
    "id": "acid-washing",
    "zh": "活性炭酸洗"
  },
  {
    "abbr": "",
    "aliases": [
      "Deleterious Element",
      "有害元素",
      "精矿惩罚元素"
    ],
    "category": "processing",
    "defEn": "An undesirable impurity—such as arsenic, bismuth, mercury, fluorine, or excessive silica—present in mineral concentrate above smelter contract thresholds that incurs financial deductions or causes shipment rejection. Geologists and metallurgists manage penalty elements through ore blending, selective flotation depressants, and assay tracking.",
    "defZh": "精矿中含量超过冶炼合同限定标准、会引发价格扣款甚至拒收的有害杂质元素，常见如砷、铋、汞、氟或过量二氧化硅。地质与选矿团队通常通过配矿、添加浮选抑制剂和化验追踪来管控惩罚元素。",
    "exEn": "Because bismuth acted as a penalty element in smelter contracts, geologists blended ore to keep concentrate levels within specification.",
    "exZh": "因铋属于冶炼合同中的惩罚元素，地质师通过配矿将精矿中的铋含量控制在标准内。",
    "en": "Penalty Element",
    "id": "penalty-element",
    "zh": "惩罚元素"
  },
  {
    "abbr": "",
    "aliases": [
      "Metal Accounting",
      "Plant Reconciliation",
      "金属平衡核算",
      "选厂金属平衡"
    ],
    "category": "processing",
    "defEn": "The systematic measurement, sampling, assaying, and mass balancing of ore feed, concentrates, tailings, and in-circuit inventory across a processing plant over a reporting period. Accurate metallurgical accounting verifies metallurgical recovery, detects unaccounted metal losses, and supports corporate financial reporting and mine reconciliation.",
    "defZh": "在规定统计周期内，对选矿厂给矿、精矿、尾矿及流程在制品进行系统计量、取样化验与质量金属平衡核算的工作。精准的选矿金属平衡可核验选矿回收率、及时查明不明金属损失，并支撑财务披露与生产对账。",
    "exEn": "At month end, metallurgists reconciled belt scales, head assays, and bullion pours during metallurgical accounting to verify metal balance.",
    "exZh": "月末，选矿工程师核对皮带秤、入选品位与合质金产出，完成选矿金属平衡核算。",
    "en": "Metallurgical Accounting",
    "id": "metallurgical-accounting",
    "zh": "选矿金属平衡"
  },
  {
    "abbr": "EoR",
    "aliases": [
      "Tailings Engineer of Record",
      "尾矿坝责任工程师"
    ],
    "category": "processing",
    "defEn": "A formally appointed, qualified geotechnical or civil engineer—or authorised engineering firm—responsible for verifying that a Tailings Storage Facility (TSF) is designed, constructed, operated, and monitored in accordance with design intent and safety governance standards. The Engineer of Record (EoR) conducts regular inspections, reviews instrumentation data, and advises site management on emerging dam safety risks.",
    "defZh": "经正式任命、具备相应执业资质的岩土或土木工程师（或授权工程机构），负责核验尾矿库的设计、施工、运行及监测全程符合设计意图与安全治理标准。尾矿库责任工程师须定期巡检、复核监测数据并就潜在坝体安全风险向矿山管理层提出建议。",
    "exEn": "The engineer of record reviewed piezometer trends and construction records before signing off on the next tailings embankment raise.",
    "exZh": "尾矿库责任工程师复核渗压计趋势和施工记录后，才签批下一期尾矿坝加高工程。",
    "en": "Engineer of Record",
    "id": "engineer-of-record",
    "zh": "尾矿库责任工程师"
  },
  {
    "abbr": "",
    "aliases": [
      "leaky feeder cable",
      "leaky feeder radio",
      "漏泄电缆",
      "井下漏泄通信"
    ],
    "category": "underground",
    "defEn": "An underground radio communication backbone consisting of a slotted coaxial cable suspended along declines and drives, paired with inline amplifiers to radiate and receive two-way voice and data signals through rock excavations. Leaky feeder systems maintain reliable communication between surface control rooms, underground crews, and emergency response teams.",
    "defZh": "由沿井下斜坡道和平巷悬挂的开槽同轴电缆及串联放大器组成的井下无线通信骨干网，可在巷道空间内持续辐射和接收双向语音及数据信号。漏泄通信系统用于保障地表调度室、井下班组与应急救援力量之间的可靠联络。",
    "exEn": "After a loader snagged the cable along the decline, electrical technicians repaired the leaky feeder line to restore underground radio coverage.",
    "exZh": "铲运机在斜坡道挂断线缆后，电气技师及时修复漏泄通信系统，恢复了井下无线电覆盖。",
    "en": "Leaky Feeder",
    "id": "leaky-feeder",
    "zh": "漏泄通信系统"
  },
  {
    "abbr": "BEV",
    "aliases": [
      "battery-electric equipment",
      "underground bev",
      "井下纯电动车辆",
      "电池电动设备"
    ],
    "category": "underground",
    "defEn": "Underground mobile mining equipment—such as loaders, haul trucks, jumbos, or utility vehicles—powered by rechargeable onboard lithium-ion battery packs instead of diesel engines. Deploying Battery Electric Vehicles (BEVs) eliminates exhaust Diesel Particulate Matter (DPM) and lowers underground heat generation, helping reduce mine ventilation and refrigeration demands.",
    "defZh": "采用车载可充电锂离子电池组替代柴油发动机驱动的井下移动采矿车辆与设备，包括铲运机、矿用卡车、凿岩台车及辅助车辆等。应用矿用纯电动设备可消除尾气柴油颗粒物并降低井下散热，有助于减轻矿井通风与制冷负荷。",
    "exEn": "Mine planners trialled a battery electric vehicle loader on the deep production level to cut diesel fumes and lower heat load.",
    "exZh": "采矿计划员在深部生产中段试用矿用纯电动铲运机，以减少尾气排放并降低热负荷。",
    "en": "Battery Electric Vehicle",
    "id": "battery-electric-vehicle",
    "zh": "矿用纯电动车辆"
  },
  {
    "abbr": "",
    "aliases": [
      "brittle fracture",
      "脆性断裂",
      "岩体脆性破坏"
    ],
    "category": "rockmass",
    "defEn": "The sudden fracturing and loss of strength in hard, low-porosity rock once induced stresses exceed its tensile or compressive capacity, occurring with minimal prior plastic deformation. In deep underground excavations, brittle failure manifests as spalling, slabbing, or violent rockbursting and typically requires yielding or dynamic support.",
    "defZh": "坚硬低孔隙度岩石在诱发应力超过其抗拉或抗压极限后，几乎未经明显塑性变形即发生的突然破裂与强度丧失。在深部井下工程中，脆性破坏常表现为片帮、板裂乃至剧烈岩爆，通常需配合让压支护或抗动载支护。",
    "exEn": "Sharp slabbing around the deep granite heading signalled stress-driven brittle failure, prompting engineers to upgrade to dynamic support.",
    "exZh": "深部花岗岩掘进工作面出现尖锐板裂，显示高应力脆性破坏，工程师随即升级为抗动载支护。",
    "en": "Brittle Failure",
    "id": "brittle-failure",
    "zh": "脆性破坏"
  },
  {
    "abbr": "",
    "aliases": [
      "needle penetrometer",
      "针入度仪"
    ],
    "category": "rockmass",
    "defEn": "A handheld spring-loaded testing instrument that drives a calibrated steel needle into freshly sprayed shotcrete to measure penetration resistance and estimate early-age compressive strength. Regular penetrometer checks help confirm shotcrete has cured sufficiently before crews re-enter or bolt freshly supported headings.",
    "defZh": "通过弹簧将校准钢针压入新喷射混凝土层中测定贯入阻力，从而估算喷层早期抗压强度的手持测试仪表。定期使用贯入度仪检测有助于确认喷层达到足够强度后，再安排人员返回或开展后续支护作业。",
    "exEn": "Before allowing crews to re-enter the heading, the shotcrete operator pressed a penetrometer into the sprayed layer to check early strength.",
    "exZh": "在准许班组返回掘进工作面前，湿喷操作工用贯入度仪测试喷层以核验早期强度。",
    "en": "Penetrometer",
    "id": "penetrometer",
    "zh": "贯入度仪"
  },
  {
    "abbr": "Mw",
    "aliases": [
      "seismic moment magnitude",
      "地震矩震级"
    ],
    "category": "rockmass",
    "defEn": "A logarithmic scale used in mining microseismic monitoring to quantify the size of a seismic event from its seismic moment, calculated from the rock shear modulus, rupture area, and average displacement. Because it does not saturate for larger events, Moment Magnitude (Mw) is widely used to classify mining-induced seismicity and manage re-entry protocols.",
    "defZh": "矿山微震监测中依据地震矩表征地震事件大小的对数震级标度，地震矩由岩石剪切模量、破裂面积和平均错动位移求得。由于在较大能量事件中不易饱和，矩震级被广泛用于划分采矿诱发地震活动等级及指导爆后和震后返回管理。",
    "exEn": "Following a felt tremor near the abutment, the geotechnical engineer reviewed the event moment magnitude before updating the seismic exclusion zone.",
    "exZh": "支承区附近发生有感震动后，岩土工程师先复核该事件矩震级，再调整微震警戒区。",
    "en": "Moment Magnitude",
    "id": "moment-magnitude",
    "zh": "矩震级"
  },
  {
    "abbr": "",
    "aliases": [
      "granitic pegmatite",
      "花岗伟晶岩"
    ],
    "category": "geology",
    "defEn": "An exceptionally coarse-grained intrusive igneous rock formed during the final fluid-rich crystallisation stage of a magma body, typically occurring as dykes, lenses, or irregular veins. Granitic pegmatites are primary hosts for economic deposits of lithium minerals such as spodumene, as well as tantalum, tin, and rare-earth elements.",
    "defZh": "岩浆演化晚期在富含挥发分流体条件下缓慢结晶形成的特粗粒侵入火成岩，常呈岩脉、透镜体或不规则脉体产出。花岗伟晶岩是锂辉石等锂矿物以及钽、锡和稀土金属矿床的重要赋矿岩石。",
    "exEn": "Exploration geologists mapped coarse spodumene crystals across the white pegmatite outcrop and planned infill drilling along its strike.",
    "exZh": "勘探地质师在白色伟晶岩露头上编录到粗粒锂辉石，随即沿走向布置加密钻探。",
    "en": "Pegmatite",
    "id": "pegmatite",
    "zh": "伟晶岩"
  },
  {
    "abbr": "",
    "aliases": [
      "alluvial deposit",
      "alluvial sediment",
      "冲积物",
      "冲积土层"
    ],
    "category": "geology",
    "defEn": "Unconsolidated clay, silt, sand, and gravel eroded, transported, and deposited by flowing rivers or streams across floodplains and ancient channels. In mining, saturated alluvium often forms high-yield shallow aquifers requiring careful dewatering and flatter pit slopes, and may also host placer mineralisation.",
    "defZh": "由河流或溪流侵蚀搬运并沉积于河漫滩及古河道中的松散黏土、粉砂、砂和砾石层。在矿山工程中，饱水冲积层常构成富水浅层含水层，需加强疏干排水并放缓边坡角，部分冲积层还可赋存砂矿矿化。",
    "exEn": "During pre-stripping across the valley floor, engineers designed gentler batters and extra dewatering bores through the saturated river alluvium.",
    "exZh": "谷底基建剥离期间，工程师针对饱水河床冲积层设计了更缓坡面并增设疏干井。",
    "en": "Alluvium",
    "id": "alluvium",
    "zh": "冲积层"
  },
  {
    "abbr": "",
    "aliases": [
      "三角量水堰",
      "量水堰"
    ],
    "category": "geology",
    "defEn": "A sharp-crested metal or concrete barrier cut with a calibrated triangular opening and placed across an open drainage channel or collection box to measure low-to-moderate water flow rates. Hydrogeologists and environmental teams read water height over a V-notch weir to monitor mine inflow, horizontal-drain discharge, and tailings seepage.",
    "defZh": "在金属或混凝土挡板上开设校准三角形缺口、安设于明渠或集水箱内以计量中小流量的测流构筑物。水文地质与环保人员通过观测三角堰堰上水头，持续监测矿山涌水、水平排水孔出水量及尾矿渗流量。",
    "exEn": "Hydrogeology technicians checked water height across the v-notch weir each morning to track seepage flow leaving the drainage gallery.",
    "exZh": "水文地质技术员每天清晨测读三角堰水位高度，以跟踪排水巷道流出的渗流量变化。",
    "en": "V-Notch Weir",
    "id": "v-notch-weir",
    "zh": "三角堰"
  },
  {
    "abbr": "VOD",
    "aliases": [
      "detonation velocity",
      "炸药爆速"
    ],
    "category": "production",
    "defEn": "The speed at which the chemical detonation shock front travels along an explosive column inside a blasthole, typically expressed in metres per second. Measuring Velocity of Detonation (VOD) in the field confirms that bulk explosives were properly sensitised and are delivering expected shock energy for rock fragmentation.",
    "defZh": "爆轰化学反应冲击波阵面沿炮孔内炸药药柱向前传播的速度，通常以米每秒计量。现场实测爆速可验证散装炸药敏化是否正常，确保爆破输出预期冲击能量以达到理想爆破块度。",
    "exEn": "Drill-and-blast engineers ran a probe down a test blasthole to verify that the emulsion reached expected velocity of detonation.",
    "exZh": "钻爆工程师在试验炮孔内下放测速探头，以核验乳化炸药是否达到预期爆速。",
    "en": "Velocity of Detonation",
    "id": "velocity-of-detonation",
    "zh": "爆速"
  },
  {
    "abbr": "SDS",
    "aliases": [
      "material safety data sheet",
      "msds",
      "安全数据表"
    ],
    "category": "production",
    "defEn": "A standardised technical document supplied by chemical manufacturers detailing a hazardous substance's properties, health and environmental risks, safe storage, required Personal Protective Equipment (PPE), and emergency spill or first-aid procedures. Mine sites maintain current Safety Data Sheets (SDSs) at every storage and use point for reagents, fuels, resins, and explosives.",
    "defZh": "由化学品生产商提供的标准化技术文件，详细载明危险品的理化性质、健康与环境危害、安全储存、所需个体防护装备以及泄漏应急和急救措施。矿山须在药剂、燃油、树脂及爆破器材各存放与使用点配备最新版化学品安全技术说明书。",
    "exEn": "Before decanting the new flocculant, plant operators reviewed its safety data sheet to confirm required gloves, eye protection, and spill controls.",
    "exZh": "分装新絮凝剂前，选厂操作工先查阅化学品安全技术说明书，核对防护用品及泄漏处置要求。",
    "en": "Safety Data Sheet",
    "id": "safety-data-sheet",
    "zh": "化学品安全技术说明书"
  },
  {
    "abbr": "",
    "aliases": [
      "design capacity",
      "nominal capacity",
      "铭牌产能",
      "额定产能"
    ],
    "category": "production",
    "defEn": "The intended maximum sustained production or processing throughput that a mine, shaft, or processing plant is engineered to achieve under standard design operating conditions. Operations track actual throughput against nameplate capacity during commissioning and ramp-up to identify bottlenecks and benchmark performance.",
    "defZh": "矿山、竖井或选矿厂在标准设计工况下预期能够持续达到的最大设计生产或处理能力。投产与爬坡期间，生产管理团队通过对比实际处理量与设计产能，识别流程瓶颈并评估达产表现。",
    "exEn": "Six months after commissioning, the new concentrator operated consistently at nameplate capacity following crusher and cyclone adjustments.",
    "exZh": "投产六个月后，经优化破碎机和水力旋流器工况，新选矿厂稳定达到设计产能。",
    "en": "Nameplate Capacity",
    "id": "nameplate-capacity",
    "zh": "设计产能"
  },
  {
    "abbr": "",
    "aliases": [
      "tractive effort",
      "rim pull",
      "驱动轮牵引力"
    ],
    "category": "openpit",
    "defEn": "The horizontal driving force delivered by a haul truck's engine and drivetrain at the contact point between its tyres and the haul road surface to overcome gradient and rolling resistance. Mine planners consult manufacturer rimpull curves to model haul cycle times and fleet sizing across varying ramp grades.",
    "defZh": "矿用卡车发动机与传动系统在驱动轮胎与路面接触处输出的水平牵引力，用于克服坡道阻力与滚动阻力。采矿计划员依据设备轮缘牵引力曲线，测算不同坡度运输坡道下的运输循环时间与车队配置规模。",
    "exEn": "Haulage engineers checked truck rimpull curves against the steeper ramp grade to forecast uphill speeds and shift fuel consumption.",
    "exZh": "运输工程师对照较陡坡道坡度校核卡车轮缘牵引力曲线，以预测上坡车速和班次油耗。",
    "en": "Rimpull",
    "id": "rimpull",
    "zh": "轮缘牵引力"
  },
  {
    "abbr": "",
    "aliases": [
      "trolley-assist haulage",
      "overhead trolley system",
      "电动架线辅助"
    ],
    "category": "openpit",
    "defEn": "An open-pit haulage system in which diesel-electric haul trucks draw direct electrical power through roof-mounted pantographs from overhead catenary lines installed along long uphill haul ramps. Trolley assist enables higher uphill travel speeds, reduces diesel consumption and greenhouse emissions, and extends diesel engine service life.",
    "defZh": "沿露天矿长距离上坡运输坡道架设高架接触网，使电传动矿用卡车通过车顶受电弓直接取电驱动上坡的运输方式。架线辅助运输可显著提高卡车上坡车速、降低柴油消耗和碳排放，并延长柴油发动机寿命。",
    "exEn": "As the haul truck connected its pantograph to the overhead trolley assist line, uphill ramp speed climbed sharply while diesel use dropped.",
    "exZh": "矿用卡车受电弓接入架线辅助运输接触网后，上坡车速明显提升且柴油消耗大幅下降。",
    "en": "Trolley Assist",
    "id": "trolley-assist",
    "zh": "架线辅助运输"
  },
  {
    "abbr": "",
    "aliases": [
      "free-tipping",
      "crest dumping",
      "端卸排土",
      "坡顶排土"
    ],
    "category": "openpit",
    "defEn": "An open-pit waste-rock disposal method in which haul trucks reverse up to an engineered windrow at a dump tip head and discharge waste rock directly over the embankment crest. End-dumping requires firm foundation conditions, continuous crest inspection for tension cracks, and strict windrow controls to prevent tip-head collapse.",
    "defZh": "矿用卡车倒车至排土前沿挡车土堤处、直接将废石卸向排土场坡顶边缘滑落堆筑的排土方式。边缘排土要求基底稳固、持续巡查坡顶张拉裂缝并严格维护挡车土堤，以防范排土前沿失稳滑塌。",
    "exEn": "Before reversing for end-dumping at the waste dump crest, the haul truck driver inspected the windrow height and looked for tension cracks.",
    "exZh": "在排土场坡顶倒车实施边缘排土前，卡车司机先确认挡车土堤高度并排查张拉裂缝。",
    "en": "End-Dumping",
    "id": "end-dumping",
    "zh": "边缘排土"
  },
  {
    "abbr": "",
    "aliases": [
      "bench crest loss",
      "坡顶后退",
      "坡肩垮塌"
    ],
    "category": "openpit",
    "defEn": "The unintended breakage, spalling, or slumping away of the upper outer edge of an open-pit bench during blasting, excavation, or weathering. Excessive crest loss narrows the horizontal safety berm below and diminishes its capacity to arrest rockfalls above active haul ramps and working benches.",
    "defZh": "露天矿台阶外侧上部坡肩在爆破、开挖或风化过程中发生非预期崩落、剥落或坍塌后退的现象。严重坡顶垮失会缩减下方安全平台有效宽度，削弱其拦截落石、保护下方运输坡道和作业台阶的能力。",
    "exEn": "Survey scans showed minor crest loss along the weathered bench edge, reducing effective berm width above the main haul ramp.",
    "exZh": "测量扫描显示风化台阶边缘出现局部坡顶垮失，缩小了主运输坡道上方安全平台的有效宽度。",
    "en": "Crest Loss",
    "id": "crest-loss",
    "zh": "坡顶垮失"
  },
  {
    "abbr": "",
    "aliases": [
      "dynamic retarder",
      "hydraulic retarder",
      "液力缓速器",
      "电制动缓速器"
    ],
    "category": "openpit",
    "defEn": "An auxiliary hydraulic or electric dynamic braking system fitted to off-highway haul trucks to maintain safe, controlled speeds on long downhill ramps without overheating service brakes. Drivers manage downhill gears and retarder limits continuously to preserve emergency stopping capacity.",
    "defZh": "安装在非公路矿用卡车上的液力或电制动辅助减速系统，用于在长下坡运输坡道上稳定控制车速，避免行车制动器过热失效。司机须合理匹配下坡挡位并在缓速器允许工况内行车，以保留紧急制动余量。",
    "exEn": "Before descending the steep pit ramp with a full load, the haul truck operator selected a lower gear and engaged the retarder.",
    "exZh": "满载卡车驶下陡峭露天坡道前，司机提前切入低速挡并启用缓速器控制车速。",
    "en": "Retarder",
    "id": "retarder",
    "zh": "缓速器"
  },
  {
    "abbr": "",
    "aliases": [
      "ore comminution",
      "破碎与磨矿",
      "粉碎作业"
    ],
    "category": "processing",
    "defEn": "The progressive mechanical size reduction of Run of Mine (ROM) ore through stages of crushing and grinding until valuable minerals are adequately liberated from gangue for downstream separation or leaching. Because comminution consumes the largest share of electrical energy in most processing plants, circuit efficiency is closely optimised.",
    "defZh": "通过多段破碎与磨矿将原矿逐步机械粉碎，使有用矿物与脉石充分单体解离以满足下游分选或浸出要求的选矿前端总称。由于碎磨作业通常占据选矿厂最大比例的电耗，其流程能效一直是选矿优化重点。",
    "exEn": "Metallurgists audited crusher settings and ball mill power draw to cut energy consumption across the plant comminution circuit.",
    "exZh": "选矿工程师核查破碎机排料口与球磨机功率，以降低全厂碎磨作业的综合能耗。",
    "en": "Comminution",
    "id": "comminution",
    "zh": "碎磨作业"
  },
  {
    "abbr": "",
    "aliases": [
      "zinc precipitation",
      "merrill-crowe circuit",
      "美林—克罗法",
      "锌粉沉淀提金"
    ],
    "category": "processing",
    "defEn": "A hydrometallurgical gold and silver recovery method in which clarified, de-aerated pregnant cyanide solution is contacted with fine zinc dust to precipitate precious metals directly as a solid metallic sludge for smelting. Compared with carbon adsorption circuits, the Merrill-Crowe process is commonly favoured for ores containing high silver-to-gold ratios.",
    "defZh": "将澄清并脱氧后的含金银氰化贵液与细锌粉接触，使贵金属直接置换沉淀为金属泥再送熔炼的湿法提金工艺。与活性炭吸附流程相比，锌粉置换法常用于处理银金比较高的矿石。",
    "exEn": "Because the ore carried high silver alongside gold, the plant used the Merrill-Crowe process to precipitate both metals from clarified pregnant solution.",
    "exZh": "因矿石伴生高品位银，选厂采用锌粉置换法从澄清贵液中同步沉淀回收金银。",
    "en": "Merrill-Crowe Process",
    "id": "merrill-crowe-process",
    "zh": "锌粉置换法"
  },
  {
    "abbr": "",
    "aliases": [
      "high-tension separation",
      "静电分选",
      "高压电选"
    ],
    "category": "processing",
    "defEn": "A dry mineral processing technique that separates fine, thoroughly dried mineral grains by exploiting differences in their electrical conductivity or surface-charging behaviour inside a high-voltage electric field. Electrostatic separation is widely used in heavy mineral sands plants to separate conductive titanium minerals from non-conductive zircon and quartz.",
    "defZh": "利用不同矿物颗粒在高压电场中导电性或表面荷电特性差异实现分选的干式选矿工艺，要求入料充分烘干。电选广泛用于海滨重砂选矿厂，以分离导电钛矿物与非导电锆英石及石英。",
    "exEn": "After drying the heavy mineral concentrate, operators fed it into electrostatic separation rolls to split conductive ilmenite from non-conductive zircon.",
    "exZh": "将重砂精矿烘干后，操作工将其送入电选滚筒，实现导电钛铁矿与非导电锆英石分离。",
    "en": "Electrostatic Separation",
    "id": "electrostatic-separation",
    "zh": "电选"
  },
  {
    "abbr": "DBA",
    "aliases": [
      "tailings dam breach analysis",
      "尾矿库溃坝分析",
      "溃坝模拟"
    ],
    "category": "processing",
    "defEn": "A specialised engineering and hydrodynamic modelling study that evaluates credible Tailings Storage Facility (TSF) failure modes, potential tailings and water runout distances, arrival times, and downstream inundation areas. Dam Break Analysis (DBA) underpins consequence-category classification, downstream land-use planning, and site emergency response preparedness.",
    "defZh": "评估尾矿库可能失稳模式、潜在尾矿与水体下泄距离、到达时间及下游淹没范围的专项工程与水动力模拟研究。溃坝分析是确定尾矿库后果等级、下游区域规划和应急救援预案编制的重要依据。",
    "exEn": "Geotechnical consultants updated the dam break analysis before the next embankment raise to verify downstream inundation maps and emergency plans.",
    "exZh": "在下期尾矿坝加高前，岩土顾问更新了溃坝分析，以核验下游淹没范围图和应急预案。",
    "en": "Dam Break Analysis",
    "id": "dam-break-analysis",
    "zh": "溃坝分析"
  }
];
