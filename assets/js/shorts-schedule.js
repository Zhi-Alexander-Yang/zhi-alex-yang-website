/**
 * Mining Terms in a Minute — 267-Episode Release Schedule Data.
 *
 * Structure:
 *   - meta: High-level counts and launch date (2027-01-07).
 *   - launchBatch: Day 01–14 (14 daily episodes starting 7 Jan 2027).
 *       Fields: day, date, titleEn, titleZh, status ("upcoming" | "published"), links.
 *   - reserveBatches: Overview of Day 15–267 (253 reserve shorts) grouped by batch.
 *
 * Link activation logic (handled automatically in assets/js/main.js):
 *   - Leave all link strings empty ("") before release:
 *       * launchBatch items display non-clickable "Launching 7 Jan 2027" / "2027 年 1 月 7 日上线".
 *       * reserveBatches items display non-clickable "Coming soon" / "即将上线".
 *   - Fill in any real https:// URL inside `links` (or a single `url` string):
 *       * The item automatically switches to clickable external link(s) with zero dead links.
 */
window.SHORTS_SCHEDULE = {
  meta: {
    totalShorts: 267,
    launchDate: "2027-01-07",
    launchBatchCount: 14,
    reserveCount: 253
  },

  launchBatch: [
    {
      day: 1,
      date: "2027-01-07",
      titleEn: "The bag of gold no film thief could run with",
      titleZh: "电影里的一袋金条，现实中跑不动",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 2,
      date: "2027-01-08",
      titleEn: "The mine alarm you smell",
      titleZh: "矿井里有一种警报，是用鼻子闻的",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 3,
      date: "2027-01-09",
      titleEn: "The bucket of gravel that stays put upside down",
      titleZh: "倒过来也不掉的一桶碎石",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 4,
      date: "2027-01-10",
      titleEn: "Who owns the gold under your backyard?",
      titleZh: "你家后院挖出金子，归谁？",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 5,
      date: "2027-01-11",
      titleEn: "The mine water that was sealed for at least about 1.5 billion years",
      titleZh: "矿井里流出的水，封存了至少约15亿年",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 6,
      date: "2027-01-12",
      titleEn: "Same area. Why is the long wall more stable?",
      titleZh: "面积一样，为什么长的那面更稳？",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 7,
      date: "2027-01-13",
      titleEn: "The 70-kilogram nugget found 3 cm down",
      titleZh: "70公斤的金块，只埋了3厘米",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 8,
      date: "2027-01-14",
      titleEn: "Why you should not look a miner in the eye",
      titleZh: "在井下，为什么别直视别人的脸",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 9,
      date: "2027-01-15",
      titleEn: "The blast holes we leave empty",
      titleZh: "故意不装药的炮孔",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 10,
      date: "2027-01-16",
      titleEn: "More than 99% of Earth's gold is in the core",
      titleZh: "地球99%以上的黄金，都在地核里",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 11,
      date: "2027-01-17",
      titleEn: "What does a geotechnical engineer do all day?",
      titleZh: "岩土工程师一整天都在干什么？",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 12,
      date: "2027-01-18",
      titleEn: "Twice the air. How many times the power?",
      titleZh: "风量翻一倍，用电变几倍？",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 13,
      date: "2027-01-19",
      titleEn: "Why mines leave gold behind",
      titleZh: "明明有金子，为什么不挖？",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      day: 14,
      date: "2027-01-20",
      titleEn: "Why your birthday falls on site year after year",
      titleZh: "为什么你连着几年都在矿上过生日",
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    }
  ],

  reserveBatches: [
    {
      id: "batch-02",
      codeEn: "Day 15–28",
      codeZh: "Day 15–28",
      batchLabelEn: "Batch 02",
      batchLabelZh: "第 02 批",
      count: 14,
      cadenceEn: "Daily / every other day",
      cadenceZh: "每日或隔日一条",
      topicEn: "High-frequency underground & open-pit terminology, common site abbreviations, and ground support essentials.",
      topicZh: "地下与露天矿山高频核心术语、一线常见缩写及支护基础概念。",
      tagsEn: ["Core Terminology", "Ground Support"],
      tagsZh: ["核心术语", "支护基础"],
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      id: "batch-03",
      codeEn: "Day 29–57",
      codeZh: "Day 29–57",
      batchLabelEn: "Batch 03",
      batchLabelZh: "第 03 批",
      count: 29,
      cadenceEn: "Daily / every other day",
      cadenceZh: "每日或隔日一条",
      topicEn: "Rock mass quality, stope geometry & backfill mechanics, paired with underground work and WA FIFO life snapshots.",
      topicZh: "岩体质量、采场几何与充填原理，穿插地下作业实景与西澳 FIFO 矿区生活。",
      tagsEn: ["Rock Mass & Backfill", "Underground & FIFO"],
      tagsZh: ["岩体与充填", "地下与 FIFO"],
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    },
    {
      id: "batch-04",
      codeEn: "Day 58–267",
      codeZh: "Day 58–267",
      batchLabelEn: "Subsequent Batches",
      batchLabelZh: "后续批次",
      count: 210,
      cadenceEn: "Daily / every other day",
      cadenceZh: "每日或隔日一条",
      topicEn: "Extended bilingual mining glossary topics, drill-blast & processing fundamentals, field observations, and myth-busting facts.",
      topicZh: "延伸双语矿业术语、钻爆与选矿尾矿基础、一线观察与反常识矿业冷知识。",
      tagsEn: ["Drill, Blast & Processing", "Field Facts"],
      tagsZh: ["钻爆与选矿", "反常识冷知识"],
      status: "upcoming",
      links: { enYoutube: "", zhYoutube: "", zhXiaohongshu: "", zhBilibili: "" }
    }
  ]
};
