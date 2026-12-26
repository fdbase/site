import type { Locale } from "../content";
import type { RegistryPreset } from "./registry";

const BUILTIN_MODULE_LABELS: Record<string, { zh: string; en: string }> = {
  kb: { zh: "AI 知识馆", en: "Knowledge Base" },
  tables: { zh: "多维业务表", en: "Tables" },
  workflows: { zh: "自动化工作流", en: "Workflows" },
  "dev-studio": { zh: "MCP 与技能工坊", en: "MCP & Skills" },
  "git-kb": { zh: "Git 知识库", en: "Git KB" },
  collab: { zh: "团队协同", en: "Collaboration" },
  channels: { zh: "IM 消息通道", en: "IM Channels" },
  ontology: { zh: "企业数据本体", en: "Ontology" },
  connectors: { zh: "外部连接器", en: "Connectors" },
  "kb-connectors": { zh: "文档源同步", en: "Doc Sync" },
  "ext-refinery": { zh: "文档精炼", en: "Refinery" },
  "rag-pgvector": { zh: "向量检索", en: "Vector Search" },
};

const PRESET_SHORT_LABELS: Record<string, { zh: string; en: string }> = {
  "personal-ai-starter": { zh: "个人 AI 知识中枢", en: "Personal AI Starter" },
  "personal-workspace": { zh: "个人全能工作台", en: "Personal Workspace" },
  "enterprise-collab-suite": { zh: "团队协作工作台", en: "Team Collab Suite" },
  "enterprise-ontology-fde": { zh: "企业本体与 FDE 底座", en: "Enterprise Ontology" },
};

const PRESET_POSITIONING: Record<string, { zh: string; en: string }> = {
  "personal-ai-starter": {
    zh: "零企业噪音的单人安静空间：本地部署个人知识馆、多维表与 AI 技能，1 分钟即可开用。",
    en: "Quiet solo workspace with zero team clutter: private Knowledge Base, Tables, and MCP / Skills ready in one minute.",
  },
  "personal-workspace": {
    zh: "面向创作者与独立开发者的全能工作台：在知识馆与多维表之上叠加工作流、Git 知识库与办公文档工具。",
    en: "All-in-one solo AI workbench adding Workflows, Git KB, Developer Studio, and Office Tools on top of the same chassis.",
  },
  "enterprise-collab-suite": {
    zh: "开箱即用的团队协同工作台：内置协同与通道，联动频道编排室、日历、会议、项目与审批流外置插件。",
    en: "Team-ready workspace pairing built-in collaboration and IM channels with Workspace Suite plugins, Approval Flow, and PM.",
  },
  "enterprise-ontology-fde": {
    zh: "面向业务系统集成与 FDE 现场交付的专业底座：本体引擎、连接器、ERP 同步与行业精装蓝图，屏蔽办公噪音。",
    en: "Dedicated data foundation for Forward-Deployed Engineering with Ontology, Connectors, ERP Sync, and vertical Fit-Out packs.",
  },
};

export function getBuiltinModuleLabel(slug: string, locale: Locale): string {
  const match = BUILTIN_MODULE_LABELS[slug];
  if (!match) return slug;
  return locale === "zh" ? match.zh : match.en;
}

export function getPresetShortLabel(preset: RegistryPreset, locale: Locale): string {
  const match = PRESET_SHORT_LABELS[preset.id];
  if (match) return locale === "zh" ? match.zh : match.en;
  return locale === "zh" ? preset.name["zh-CN"] : preset.name.en;
}

export function getPresetPositioning(preset: RegistryPreset, locale: Locale): string {
  const match = PRESET_POSITIONING[preset.id];
  if (match) return locale === "zh" ? match.zh : match.en;
  return locale === "zh" ? preset.description["zh-CN"] : preset.description.en;
}

export function getPresetModeLabel(mode: RegistryPreset["mode"], locale: Locale): string {
  if (mode === "opc") {
    return locale === "zh" ? "个人使用" : "Personal";
  }
  return locale === "zh" ? "团队与企业" : "Enterprise";
}

export function getPresetCommandHint(preset: RegistryPreset, locale: Locale): string {
  if (preset.mode === "opc") {
    return locale === "zh"
      ? `启动后在开箱向导或扩展中心选择「${getPresetShortLabel(preset, "zh")}」`
      : `Then pick "${getPresetShortLabel(preset, "en")}" in the onboarding wizard or Store`;
  }
  return locale === "zh"
    ? `部署后在扩展中心一键装配「${getPresetShortLabel(preset, "zh")}」`
    : `Then apply "${getPresetShortLabel(preset, "en")}" from the Extension Center`;
}

export function getPresetChassisSpec(mode: RegistryPreset["mode"], locale: Locale): string {
  if (mode === "opc") {
    return locale === "zh"
      ? "单二进制 Go + PG17 + 本地存储（~512 MB，免 S3）"
      : "Single Go binary + PG17 + Local storage (~512 MB)";
  }
  return locale === "zh"
    ? "单二进制 Go + PG17 + S3 + 独立插件沙盒"
    : "Single Go binary + PG17 + S3 + Isolated plugin sandbox";
}

export function getPresetGovernanceSpec(mode: RegistryPreset["mode"], locale: Locale): string {
  if (mode === "opc") {
    return locale === "zh"
      ? "单人安静壳 · 高危动作二次确认自批"
      : "Quiet solo shell · Single-owner confirmation";
  }
  return locale === "zh"
    ? "多角色权限 · 字段脱敏 · 关键动作双人审批"
    : "Role ACL · Field masking · Dual-person HITL";
}
