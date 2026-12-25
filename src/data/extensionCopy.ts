import type { Locale } from "../content";
import type { RegistryEntry } from "./registry";

interface PlainCopy {
  zh: { name: string; summary: string };
  en: { name: string; summary: string };
}

const PLAIN_EXTENSION_COPY: Record<string, PlainCopy> = {
  "channel-bundle": {
    zh: {
      name: "消息通道合集（七合一）",
      summary: "一次接入钉钉、微信、Slack、Telegram、Discord、Teams 与 WhatsApp，在聊天工具里直接查数和审批。",
    },
    en: {
      name: "All-in-One Messaging Bundle",
      summary: "Connect Slack, Teams, DingTalk, WeChat, Telegram, Discord, and WhatsApp in one install.",
    },
  },
  "channel-dingtalk": {
    zh: {
      name: "钉钉",
      summary: "在钉钉群里直接找 AI 查业务数据，并在消息卡片里一键完成审批。",
    },
    en: {
      name: "DingTalk",
      summary: "Ask AI questions in DingTalk chats and approve actions directly from interactive cards.",
    },
  },
  "channel-discord": {
    zh: {
      name: "Discord",
      summary: "在 Discord 频道中接入企业 AI 助手，随时提问与确认审批。",
    },
    en: {
      name: "Discord",
      summary: "Use your AI assistant and approve requests directly inside Discord channels.",
    },
  },
  "channel-slack": {
    zh: {
      name: "Slack",
      summary: "在 Slack 频道和私信里调用 AI 助手、查询业务记录并处理审批。",
    },
    en: {
      name: "Slack",
      summary: "Query business data, run workflows, and approve requests without leaving Slack.",
    },
  },
  "channel-teams": {
    zh: {
      name: "Microsoft Teams",
      summary: "把 AI 助手和业务审批流接入 Microsoft Teams，开会沟通时顺手办业务。",
    },
    en: {
      name: "Microsoft Teams",
      summary: "Bring your AI assistant and approval workflows directly into Microsoft Teams.",
    },
  },
  "channel-telegram": {
    zh: {
      name: "Telegram",
      summary: "通过 Telegram 机器人随时查数据、收提醒、批流程。",
    },
    en: {
      name: "Telegram",
      summary: "Check business data, get alerts, and handle approvals through Telegram.",
    },
  },
  "channel-wechat-clawbot": {
    zh: {
      name: "微信",
      summary: "合规接入微信单聊，随时在微信里向 AI 查数并处理待办审批。",
    },
    en: {
      name: "WeChat",
      summary: "Connect compliant 1-on-1 WeChat messaging for instant AI lookups and approvals.",
    },
  },
  "channel-whatsapp-cloud": {
    zh: {
      name: "WhatsApp",
      summary: "接入 WhatsApp 官方消息通道，在手机上及时接收提醒并处理客户业务。",
    },
    en: {
      name: "WhatsApp",
      summary: "Receive alerts and handle customer approvals via the official WhatsApp channel.",
    },
  },
  "ext-conn-confluence": {
    zh: {
      name: "Confluence 知识库",
      summary: "自动同步 Confluence 文档，让团队和 AI 随时检索最新制度与项目资料。",
    },
    en: {
      name: "Confluence",
      summary: "Sync Confluence spaces and pages so your team and AI always search up-to-date docs.",
    },
  },
  "ext-conn-feishu-docs": {
    zh: {
      name: "飞书云文档与知识库",
      summary: "自动同步飞书文档与知识库并保持原有权限，AI 问答直接引用原文。",
    },
    en: {
      name: "Feishu Docs & Wiki",
      summary: "Sync Feishu documents and wikis with existing permissions for grounded AI answers.",
    },
  },
  "ext-conn-notion": {
    zh: {
      name: "Notion 知识库",
      summary: "自动同步 Notion 页面与数据库，把团队沉淀的资料接进业务和 AI。",
    },
    en: {
      name: "Notion",
      summary: "Sync Notion pages and databases so team knowledge stays searchable and actionable.",
    },
  },
  "ontology-trade-starter": {
    zh: {
      name: "外贸业务数据模板",
      summary: "预置客户、商品、订单与合同关系，帮助外贸团队快速搭起统一数据视图。",
    },
    en: {
      name: "Foreign Trade Starter",
      summary: "Prebuilt customers, products, orders, and contracts model for export teams.",
    },
  },
  "sales-crm-starter": {
    zh: {
      name: "销售线索与商机管理",
      summary: "开箱即用的客户线索、商机推进看板与成交统计，适合中小销售团队。",
    },
    en: {
      name: "Sales & Leads CRM",
      summary: "Ready-to-use lead tracking, deal pipeline boards, and revenue summaries for SMB teams.",
    },
  },
  "trade-quote-starter": {
    zh: {
      name: "外贸报价与单证",
      summary: "内置报价单生成、利润核算与外贸单证流转，告别易错的手工 Excel。",
    },
    en: {
      name: "Trade Quotes & Export Docs",
      summary: "Built-in quoting, margin checks, and export paperwork templates without messy spreadsheets.",
    },
  },
  "enterprise-slate": {
    zh: {
      name: "企业冷灰主题",
      summary: "沉稳克制的商务灰配色，换上自己的名称和 Logo 即可直接交付客户。",
    },
    en: {
      name: "Enterprise Slate",
      summary: "Calm, neutral enterprise palette designed as a clean base for white-labeling.",
    },
  },
  "tone-dark": {
    zh: {
      name: "深色主题",
      summary: "柔和低眩光的深色界面，长时间看表格、审流程更护眼。",
    },
    en: {
      name: "Dark Theme",
      summary: "Low-glare dark interface crafted for long working sessions.",
    },
  },
  "tone-light": {
    zh: {
      name: "浅色默认主题",
      summary: "干净通透的纯白界面，高对比度排版，清晰不累眼。",
    },
    en: {
      name: "Light Theme",
      summary: "Clean, high-contrast light interface tuned for everyday readability.",
    },
  },
};

export function getExtensionTitle(entry: RegistryEntry, locale: Locale): string {
  const custom = PLAIN_EXTENSION_COPY[entry.slug]?.[locale]?.name;
  if (custom) return custom;
  return locale === "zh" ? entry.name["zh-CN"] || entry.name.en : entry.name.en;
}

export function getExtensionSummary(entry: RegistryEntry, locale: Locale): string {
  const custom = PLAIN_EXTENSION_COPY[entry.slug]?.[locale]?.summary;
  if (custom) return custom;
  return locale === "zh"
    ? entry.description["zh-CN"] || entry.description.en
    : entry.description.en;
}
