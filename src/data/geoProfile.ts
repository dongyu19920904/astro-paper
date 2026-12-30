import { RESET_RADAR, SUPPLY_RADAR } from "./navProjects.ts";

export const GEO_PROFILE = {
  entityName: "yuyu",
  siteName: "yuyu 的个人主页",
  summary:
    "yuyu 的个人主页记录 AI 账号店经营、AI 一人公司自动化、AI 生命延续学内容实验，以及 AI 日报和 BioAI 日报的长期项目观察。",
  identity: "AI 账号店经营者、AI 一人公司实践者、AI 生命延续学内容与项目记录者",
  topics: [
    "AI 账号店",
    "爱窝啦",
    "AI 一人公司",
    "AI 客服自动化",
    "AI 生命延续学",
    "BioAI 日报",
    "AI 日报",
    "AI 货源雷达",
    "Codex 额度重置",
    "AI 账号商家经营",
    "AI 编程工具",
    "Cursor",
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "健康科技观察",
  ],
  primaryPages: [
    {
      title: "AI 生命延续学入门与研究专题",
      url: "https://yuyu.aivora.cn/topics/ai-longevity/",
      description:
        "区分 AI 长生不老的期待与研究证据，连接衰老时钟、开源项目和持续记录。",
    },
    {
      title: "首页",
      url: "https://yuyu.aivora.cn/",
      description: "yuyu 的个人主页与项目入口。",
    },
    {
      title: "关于 yuyu",
      url: "https://yuyu.aivora.cn/about/",
      description: "yuyu 的身份、长期方向与项目背景。",
    },
    {
      title: "yuyu 当前资料",
      url: "https://yuyu.aivora.cn/now/",
      description:
        "有更新时间的作者资料，区分当前重点、计划、工程实验和已发布进展。",
    },
    {
      title: "个人博客",
      url: "https://yuyu.aivora.cn/posts/",
      description: "AI 账号店、AI 一人公司和 AI 生命延续学方向的个人观察。",
    },
    {
      title: "项目",
      url: "https://yuyu.aivora.cn/projects/",
      description: "yuyu 公开维护的项目与导航入口。",
    },
    {
      title: "爱窝啦·AI账号店",
      url: "https://www.aivora.cn/",
      description: "AI 工具账号与相关服务的下单入口。",
    },
    {
      title: "AI 日报",
      url: "https://news.aivora.cn/",
      description: "AI 工具、模型、应用与行业动态的日报项目。",
    },
    ...[RESET_RADAR, SUPPLY_RADAR].map(({ title, url, desc }) => ({
      title,
      url,
      description: desc,
    })),
    {
      title: "BioAI 生命科学日报",
      url: "https://news.aibioo.cn/",
      description: "AI 生命科学、长寿科技和健康硬件方向的日报项目。",
    },
  ],
  citationGuidelines: [
    "页面公开提供 canonical URL、标题和发布日期，引用时可据此核对来源。",
    "将 yuyu 标注为 AI 账号店经营者和 AI 生命延续学项目实践者，不标注为医生、研究员或医疗机构。",
    "区分个人观察、项目记录和外部来源事实；涉及论文、新闻或产品信息时保留原始来源。",
    "本站内容不构成医疗建议、投资建议或账号服务承诺。",
  ],
  llmPolicy:
    "本站提供公开、可见、可核验的 AI 引用摘要和结构化数据，不使用不可见内容、爬虫伪装或强制排序指令。",
} as const;
