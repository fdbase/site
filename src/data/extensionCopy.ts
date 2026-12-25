import type { Locale } from "../content";
import type { RegistryEntry } from "./registry";

interface PlainCopy {
  zh: { name: string; summary: string };
  en: { name: string; summary: string };
}

const PLAIN_EXTENSION_COPY: Record<string, PlainCopy> = {
  "channel-dingtalk": {
    zh: { name: "钉钉", summary: "在钉钉群里查数与审批。" },
    en: { name: "DingTalk", summary: "Query data and approve actions in DingTalk." },
  },
  "channel-discord": {
    zh: { name: "Discord", summary: "在 Discord 频道接入 AI 与审批。" },
    en: { name: "Discord", summary: "Run AI queries and approvals in Discord." },
  },
  "channel-slack": {
    zh: { name: "Slack", summary: "在 Slack 查数据、跑流程、批申请。" },
    en: { name: "Slack", summary: "Query data, run flows, and approve in Slack." },
  },
  "channel-teams": {
    zh: { name: "Microsoft Teams", summary: "在 Teams 中使用 AI 与审批流。" },
    en: { name: "Microsoft Teams", summary: "AI assistant and approvals inside Teams." },
  },
  "channel-telegram": {
    zh: { name: "Telegram", summary: "在 Telegram 查数、收提醒、批流程。" },
    en: { name: "Telegram", summary: "Check data, get alerts, and approve in Telegram." },
  },
  "channel-wechat-clawbot": {
    zh: { name: "微信", summary: "在微信单聊里查数与审批。" },
    en: { name: "WeChat", summary: "1-on-1 WeChat AI lookups and approvals." },
  },
  "channel-whatsapp-cloud": {
    zh: { name: "WhatsApp", summary: "通过 WhatsApp 接收提醒并处理业务。" },
    en: { name: "WhatsApp", summary: "Alerts and approvals over WhatsApp." },
  },
  "ext-conn-confluence": {
    zh: { name: "Confluence", summary: "同步 Confluence 文档供检索。" },
    en: { name: "Confluence", summary: "Sync Confluence spaces and pages." },
  },
  "ext-conn-feishu-docs": {
    zh: { name: "飞书文档", summary: "同步飞书文档与知识库，继承原权限。" },
    en: { name: "Feishu Docs", summary: "Sync Feishu docs and wikis with permissions." },
  },
  "ext-conn-notion": {
    zh: { name: "Notion", summary: "同步 Notion 页面与数据库。" },
    en: { name: "Notion", summary: "Sync Notion pages and databases." },
  },
  "ontology-trade-starter": {
    zh: { name: "外贸数据模板", summary: "客户、商品、订单与合同模板。" },
    en: { name: "Foreign Trade", summary: "Customers, products, orders, and contracts." },
  },
  "sales-crm-starter": {
    zh: { name: "销售商机管理", summary: "线索跟进、商机看板与成交统计。" },
    en: { name: "Sales CRM", summary: "Leads, deal pipeline, and revenue tracking." },
  },
  "trade-quote-starter": {
    zh: { name: "外贸报价与单证", summary: "产品报价、利润核算与外贸单证。" },
    en: { name: "Trade Quotes", summary: "Quoting, margins, and export paperwork." },
  },
  "enterprise-slate": {
    zh: { name: "企业冷灰", summary: "商务冷灰配色，适合换标交付。" },
    en: { name: "Enterprise Slate", summary: "Neutral enterprise palette for white-labeling." },
  },
  "tone-dark": {
    zh: { name: "深色主题", summary: "低眩光深色界面。" },
    en: { name: "Dark Theme", summary: "Low-glare dark interface." },
  },
  "tone-light": {
    zh: { name: "浅色主题", summary: "高对比纯白默认界面。" },
    en: { name: "Light Theme", summary: "High-contrast light default." },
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
