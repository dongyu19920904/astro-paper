/**
 * 导航卡片配置文件
 * ================
 * 在这里维护首页和 /projects 页面的导航卡片数据
 *
 * 如何添加新项目：
 * 1. 在 PROJECTS 数组中添加一个新对象
 * 2. 填写 title(标题)、desc(描述)、url(链接)、tag(标签)
 * 3. icon 可选，留空则使用默认图标
 *
 * 示例：
 * {
 *   title: "我的新项目",
 *   desc: "这是项目描述",
 *   url: "https://example.com",
 *   tag: "工具",
 *   icon: "🚀", // 可选
 * }
 */

export interface NavProject {
  title: string;
  desc: string;
  url: string;
  tag: string;
  icon?: string;
  status?: string;
  technologies?: string[];
  updatedAt?: string;
}

/** 首页导航区块 - 主要入口（显示在首页顶部） */
export const NAV_LINKS: NavProject[] = [
  {
    title: "AI 账号小店",
    desc: "Cursor / Claude / ChatGPT，低价秒发",
    url: "https://aivora.cn",
    tag: "搞钱",
    icon: "🛒",
  },
  {
    title: "AI 日报",
    desc: "每天 5 分钟，追上 AI 圈最新瓜",
    url: "https://news.aivora.cn",
    tag: "资讯",
    icon: "📰",
  },
  {
    title: "BioAI 日报",
    desc: "AI × 生命科学，追踪长寿赛道",
    url: "https://news.aibioo.cn",
    tag: "生命科学",
    icon: "🧬",
  },
  {
    title: "脑健康成分地图",
    desc: "麦角硫因 × 脑健康互动工具",
    url: "https://dongyu19920904.github.io/Brain-Nutrient-Map-Web/",
    tag: "延续学实验",
    icon: "🧠",
  },
  {
    title: "AI 生命延续学主题库",
    desc: "研究来源、项目实验和阶段性认识",
    url: "/topics/ai-longevity/",
    tag: "主题库",
    icon: "📚",
  },
  {
    title: "BioAI 导航",
    desc: "生命科学 AI 工具一站式入口",
    url: "https://nav.aibioo.cn",
    tag: "导航",
    icon: "🧭",
  },
  {
    title: "博客",
    desc: "我的学习笔记和碎碎念",
    url: "/posts",
    tag: "博客",
    icon: "📝",
  },
];

export const RESET_RADAR = {
  title: "爱窝啦额度重置雷达",
  desc: "查看 Codex 额度重置记录和日历，区分已公布的重置与预测信号。",
  url: "https://resets.aivora.cn/",
  tag: "额度追踪",
  icon: "📅",
};

export const SUPPLY_RADAR = {
  title: "爱窝啦货源雷达",
  desc: "按商品比较公开报价，核对库存变化，查看商家经营日报。",
  url: "https://supply.aivora.cn/",
  tag: "卖家工具",
  icon: "📦",
  status: "持续更新",
  technologies: ["Cloudflare Workers", "Next.js", "Supabase"],
  updatedAt: "2026-09-01",
};

/** 所有项目使用同一个卡片列表，顺序即展示顺序。 */
export const PROJECTS: NavProject[] = [
  {
    title: "多维衰老时钟地图",
    desc: "从 AI 延续学日报核验真实开源项目，对比衰老时钟、脑龄模型、古 DNA 与数字生物标志物的输入、算法、许可证和改造方向",
    url: "/projects/aging-clock-atlas/",
    tag: "延续学实验",
    icon: "🗺️",
    status: "实验性 MVP",
    technologies: ["Astro", "TypeScript", "Cloudflare Worker"],
    updatedAt: "2026-07-11",
  },
  {
    title: "AI 账号小店",
    desc: "Cursor / Claude / ChatGPT 等 AI 工具账号，低价秒发，售后无忧",
    url: "https://aivora.cn",
    tag: "搞钱",
    icon: "🛒",
  },
  {
    title: "AI 日报",
    desc: "每日精选 AI 领域最新动态，5 分钟追上 AI 圈",
    url: "https://news.aivora.cn",
    tag: "资讯",
    icon: "📰",
  },
  {
    title: "BioAI 日报",
    desc: "AI × 生命科学每日资讯，追踪长寿赛道前沿进展",
    url: "https://news.aibioo.cn",
    tag: "生命科学",
    icon: "🧬",
  },
  {
    title: "脑健康成分地图",
    desc: "从 AI 延续学商机日报落地的互动科普工具：围绕麦角硫因、饮食来源和脑健康行动，生成可分享卡片，为后续资料包和报告转化做验证",
    url: "https://dongyu19920904.github.io/Brain-Nutrient-Map-Web/",
    tag: "延续学实验",
    icon: "🧠",
  },
  {
    title: "AI 生命延续学主题库",
    desc: "汇总 AI 与衰老研究、脑健康、数字生物标志物和生命科学工具的来源、项目实验与阶段性认识",
    url: "/topics/ai-longevity/",
    tag: "主题库",
    icon: "📚",
  },
  {
    title: "BioAI 导航",
    desc: "生命科学 AI 工具、论文、教程一站式导航",
    url: "https://nav.aibioo.cn",
    tag: "导航",
    icon: "🧭",
  },
  RESET_RADAR,
  SUPPLY_RADAR,
];

function featuredProject(
  url: string,
  preview: {
    src: string;
    alt: string;
    capturedAt: string;
    width: number;
    height: number;
  },
  description?: string
) {
  const project = PROJECTS.find(item => item.url === url);
  if (!project) throw new Error(`Missing project: ${url}`);
  return { ...project, preview, desc: description ?? project.desc };
}

export const HOME_PROJECTS = [
  featuredProject(
    "/projects/aging-clock-atlas/",
    {
      src: "/images/projects/aging-clock-atlas-20261002.webp",
      alt: "多维衰老时钟地图的公开研究工具界面",
      capturedAt: "2026-10-02",
      width: 1265,
      height: 712,
    },
    "对比开源衰老时钟与数字生物标志物，核验输入、算法和许可证。"
  ),
  featuredProject(
    "https://dongyu19920904.github.io/Brain-Nutrient-Map-Web/",
    {
      src: "/images/projects/brain-nutrient-map-20261002.webp",
      alt: "脑健康成分地图的公开信息观察卡与工具界面",
      capturedAt: "2026-10-02",
      width: 1265,
      height: 712,
    },
    "整理食物来源与研究线索，生成可分享的脑健康信息观察卡。"
  ),
  featuredProject(RESET_RADAR.url, {
    src: "/images/projects/resets-radar-20261230.webp",
    alt: "爱窝啦额度重置雷达的 Codex 公开记录与预测信号快照",
    capturedAt: "2026-12-30",
    width: 1280,
    height: 720,
  }),
  featuredProject(SUPPLY_RADAR.url, {
    src: "/images/projects/supply-radar-20261002.webp",
    alt: "爱窝啦货源雷达的公开卖家找货与经营入口界面",
    capturedAt: "2026-10-02",
    width: 1271,
    height: 715,
  }),
];
