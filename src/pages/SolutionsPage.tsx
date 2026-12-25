import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Layers,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import type { MouseEvent } from "react";
import { useMemo } from "react";
import { ExtensionIcon } from "../components/ExtensionIcon";
import { LINKS, type Locale } from "../content";
import { getExtensionSummary, getExtensionTitle } from "../data/extensionCopy";
import {
  getEntryInstallCommand,
  type RegistryEntry,
  type RegistryTier,
} from "../data/registry";
import {
  ToneButton,
  ToneCopyButton,
  ToneSegmentedControl,
  type ToneSegmentedOption,
} from "../tone";

export interface SolutionsPageProps {
  locale: Locale;
  slug?: string;
  entries: RegistryEntry[];
  onNavigate: (path: string) => void;
}

type SolutionSlug = "trade" | "sales-crm" | "enterprise-kb";
type SwitcherValue = "overview" | SolutionSlug;

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";

function handleInternalLinkClick(
  e: MouseEvent<HTMLAnchorElement>,
  path: string,
  onNavigate: (nextPath: string) => void,
) {
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  ) {
    return;
  }
  e.preventDefault();
  onNavigate(path);
}

interface BilingualText {
  zh: string;
  en: string;
}

interface OntologyNode {
  name: BilingualText;
  detail: BilingualText;
}

interface GuardrailRule {
  trigger: BilingualText;
  policy: BilingualText;
  mode: "hitl" | "mask" | "acl";
}

interface SolutionMetric {
  value: BilingualText;
  label: BilingualText;
}

interface SolutionDefinition {
  slug: SolutionSlug;
  profileName: string;
  tabLabel: BilingualText;
  eyebrow: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  cardSummary: BilingualText;
  audience: BilingualText;
  metrics: SolutionMetric[];
  painTitle: BilingualText;
  painSummary: BilingualText;
  painPoints: BilingualText[];
  failureCase: BilingualText;
  ontologySummary: BilingualText;
  ontologyNodes: OntologyNode[];
  guardrails: GuardrailRule[];
  extensionSlugs: string[];
  installNote: BilingualText;
}

const SOLUTIONS: readonly SolutionDefinition[] = [
  {
    slug: "trade",
    profileName: "trade-quoting",
    tabLabel: { zh: "外贸与报价", en: "Foreign Trade" },
    eyebrow: { zh: "行业精装 01", en: "Fit-Out 01" },
    title: {
      zh: "外贸企业数据本体与报价精装",
      en: "Foreign Trade & Quoting Ontology",
    },
    subtitle: {
      zh: "把 ERP 客户档案、Excel 成本表和 PDF 合同连成同一套可核验数据，AI 帮业务员秒出报价，但绝不私自破底价。",
      en: "Unify ERP customers, Excel cost sheets, and PDF contracts into one governed data layer—so AI drafts quotes fast without ever breaking your margin floor.",
    },
    cardSummary: {
      zh: "打通客户、SKU 成本、历史合同与汇率利润测算，超过折扣红线自动暂停等待财务与经理拍板。",
      en: "Connect customers, SKU costs, contracts, and margin checks—with automatic human approval before risky discounts go out.",
    },
    audience: {
      zh: "外贸老板 · 业务总监 · 交付工程师 (FDE)",
      en: "Export CEOs · Sales Ops · Forward-Deployed Engineers",
    },
    metrics: [
      {
        value: { zh: "15 分钟", en: "15 min" },
        label: { zh: "模板装配上线", en: "Fit-Out deployment" },
      },
      {
        value: { zh: "0 泄露", en: "0 leaks" },
        label: { zh: "底价与成本按岗掩码", en: "Role-masked cost floors" },
      },
      {
        value: { zh: "100% 留痕", en: "100% audited" },
        label: { zh: "超额折扣先批后写回", en: "HITL before ERP writeback" },
      },
    ],
    painTitle: {
      zh: "数据散在 ERP、表格和 PDF 里，AI 乱报价没人敢担责",
      en: "Fragmented ERP, spreadsheets, and PDFs make AI quoting too risky",
    },
    painSummary: {
      zh: "外贸报价不是聊天问答，而是跨系统算账。没有统一对象关系和审批护栏，大模型越勤快越容易出事故。",
      en: "Export quoting is cross-system math, not open-ended chat. Without linked records and approval guardrails, faster AI means faster pricing mistakes.",
    },
    painPoints: [
      {
        zh: "老客户分级在 ERP、最新工厂出厂价在采购 Excel、年度返点条款埋在 PDF 合同里，业务员做一份复杂报价动辄半天。",
        en: "Customer tiers live in ERP, factory costs sit in Excel, and rebate clauses hide in PDF contracts—turning complex quotes into half-day manual work.",
      },
      {
        zh: "普通 AI 助手接入文档后分不清岗位权限，初级业务员一问就把毛利底价和工厂拿货价全套了出来。",
        en: "Generic AI bots ignore role boundaries, exposing factory unit costs and minimum margins to junior reps.",
      },
      {
        zh: "客户在 WhatsApp 或邮件里临时砍价 15%，如果 AI 直接生成正式报价单或改写 ERP，一单就能把季度利润亏穿。",
        en: "When a buyer negotiates a 15% discount over WhatsApp, unguarded AI writebacks can wipe out a quarter's margin in one message.",
      },
    ],
    failureCase: {
      zh: "典型事故场景：业务员让 AI 参考历史合同给 VIP 客户报 15% 折扣。没有护栏时，AI 直接拼出报价并写回订单；在 FDBase 内，系统会自动隐藏成本明细、识别超 10% 折扣阈值，并弹出带改动对比的审批卡交由经理确认。",
      en: "Typical failure mode: a rep asks AI to grant a 15% VIP discount based on past contracts. Without guardrails, AI writes the price straight back. In FDBase, cost floors stay masked, the >10% policy halts execution, and a diff-based approval card routes to the manager.",
    },
    ontologySummary: {
      zh: "通过外贸数据本体与报价精装包，把原本割裂的四类核心业务对象按强类型关系绑定，AI 查询与操作全部基于真实记录。",
      en: "The trade ontology and quoting packs bind four fragmented business records into typed, verifiable links that AI queries directly.",
    },
    ontologyNodes: [
      {
        name: { zh: "客户档案 Customer", en: "Customer" },
        detail: {
          zh: "VIP 等级 · 信用额度 · 结算币种",
          en: "VIP tier · Credit limit · Currency",
        },
      },
      {
        name: { zh: "商品与成本 SKU", en: "Product & Cost" },
        detail: {
          zh: "阶梯出厂价 · MOQ · 毛利底线（受控）",
          en: "Tiered cost · MOQ · Margin floor (masked)",
        },
      },
      {
        name: { zh: "报价单与订单 Quote", en: "Quote & Order" },
        detail: {
          zh: "FOB/CIF 条款 · 折扣比例 · 利润核算",
          en: "Incoterms · Discount % · Margin check",
        },
      },
      {
        name: { zh: "合同与单证 Contract", en: "Contract PDF" },
        detail: {
          zh: "框架协议 · 装箱单 · 历史回款记录",
          en: "Master agreement · Packing list · History",
        },
      },
    ],
    guardrails: [
      {
        mode: "mask",
        trigger: {
          zh: "一线外贸业务员查询报价依据",
          en: "Sales rep queries quote rationale",
        },
        policy: {
          zh: "自动放行公开目录价与允许折扣区间；工厂采购底价与真实毛利率在发给 AI 前已被物理隐藏。",
          en: "Exposes catalog prices and permitted discount bands while stripping factory cost and margin floors before the LLM ever sees them.",
        },
      },
      {
        mode: "hitl",
        trigger: {
          zh: "折扣 > 10% 或低于目标毛利率",
          en: "Discount > 10% or below target margin",
        },
        policy: {
          zh: "AI 执行确定性暂停，在钉钉或工作台推送改动前后对比卡，经理一键批准后才生成正式单证并写回 ERP。",
          en: "Execution pauses deterministically and sends a before/after diff card to DingTalk or the workbench; ERP writeback runs only after human sign-off.",
        },
      },
      {
        mode: "acl",
        trigger: {
          zh: "WhatsApp / 钉钉群内外部沟通协同",
          en: "WhatsApp & DingTalk channel collaboration",
        },
        policy: {
          zh: "外部客户沟通仅触达已批准报价单版本，内部审批与合同原件严格留在公司自托管 PostgreSQL 17 内。",
          en: "External messaging accesses only approved quote snapshots while internal approvals and source contracts remain inside your self-hosted PG17.",
        },
      },
    ],
    extensionSlugs: [
      "ontology-trade-starter",
      "trade-quote-starter",
      "ext-conn-feishu-docs",
      "channel-whatsapp-cloud",
      "channel-dingtalk",
    ],
    installNote: {
      zh: "单二进制 + PostgreSQL 17 启动后，执行以下装配命令即可获得完整外贸数据表、报价规则、文档连接器与消息通道；后续业务自加字段独立保存在租户层，升级永不覆盖。",
      en: "After starting the single Go binary + PostgreSQL 17, run this script to install the trade ontology, quoting rules, doc sync, and channels. Custom fields added later stay in the tenant layer and survive every upgrade.",
    },
  },
  {
    slug: "sales-crm",
    profileName: "sales-crm",
    tabLabel: { zh: "B2B 销售 CRM", en: "Sales CRM" },
    eyebrow: { zh: "行业精装 02", en: "Fit-Out 02" },
    title: {
      zh: "全渠道 B2B 销售与 AI 售前跟进",
      en: "Omnichannel B2B Sales & AI Pre-Sales CRM",
    },
    subtitle: {
      zh: "把微信、钉钉、Slack、WhatsApp 的分散询盘自动沉淀进同一张多维商机表，AI 帮售前写方案跟进度，报价与特批人拍板。",
      en: "Capture leads from WeChat, DingTalk, Slack, and WhatsApp into one multi-dimensional pipeline—letting AI draft follow-ups while humans approve every quote.",
    },
    cardSummary: {
      zh: "多渠道线索统一入库、商机阶段自动推进、售前问答有据可依，特价与合同条款必须经过人工审批。",
      en: "Unify omnichannel leads into one CRM table with grounded AI pre-sales support and human-in-the-loop quote approvals.",
    },
    audience: {
      zh: "销售负责人 · 售前团队 · 增长运营",
      en: "VP Sales · Pre-Sales Teams · Revenue Ops",
    },
    metrics: [
      {
        value: { zh: "4 大渠道", en: "4 channels" },
        label: { zh: "微信/钉钉/Slack/WhatsApp 统一接入", en: "WeChat, DingTalk, Slack, WhatsApp" },
      },
      {
        value: { zh: "零重复录入", en: "Zero re-entry" },
        label: { zh: "对话线索直入多维商机表", en: "Chat leads sync straight to pipeline" },
      },
      {
        value: { zh: "手机秒批", en: "Mobile sign-off" },
        label: { zh: "特价与合同修改随时人工确认", en: "Approve discounts from any channel" },
      },
    ],
    painTitle: {
      zh: "线索散落在四个聊天软件里，人走客丢、售前响应慢半拍",
      en: "Leads scatter across four chat apps, slowing response and losing context",
    },
    painSummary: {
      zh: "B2B 客户不会按你规定填表单。他们国内找微信钉钉、出海找 Slack 和 WhatsApp，传统 CRM 靠销售手动抄录永远滞后。",
      en: "B2B buyers message wherever they already work. Traditional CRMs rely on manual copy-paste, leaving pipelines stale and forecasts unreliable.",
    },
    painPoints: [
      {
        zh: "微信单聊、钉钉群、Slack 频道和 WhatsApp 里的客户需求各自孤立，老板永远看不到真实漏斗和丢单原因。",
        en: "Inquiries split across WeChat, DingTalk, Slack, and WhatsApp leave leadership blind to real pipeline health and deal blockers.",
      },
      {
        zh: "售前反复回答相同规格、案例和交付周期问题，但一旦换人跟进，历史承诺和报价版本全靠翻聊天记录。",
        en: "Pre-sales teams answer repetitive spec questions while prior commitments and quote revisions get buried in chat history.",
      },
      {
        zh: "销售为了抢单口头答应账期或赠送实施服务，事后才发现未走审批，交付和财务被迫兜底。",
        en: "Reps verbally promise custom payment terms or extra services to close faster, creating unapproved liabilities for finance and delivery.",
      },
    ],
    failureCase: {
      zh: "典型事故场景：海外客户在 WhatsApp 追问定制交付周期与阶梯报价。FDBase 将对话自动关联到商机卡片，AI 按已批准的售前资料起草回复草稿；一旦涉及账期延长或非标折扣，自动挂起并推送到销售总监的钉钉/手机端审批。",
      en: "Typical failure mode: an overseas prospect asks on WhatsApp for custom lead times and tiered pricing. FDBase links the thread to the opportunity card, drafts a grounded reply, and pauses any non-standard discount or payment term for director approval.",
    },
    ontologySummary: {
      zh: "以销售商机模板为核心骨架，四类高频通讯通道以独立隔离插件挂载，线索、客户、商机与审批流在同一个库里实时联动。",
      en: "Built on the Sales CRM starter pack with isolated channel plugins—keeping leads, accounts, deals, and approvals unified in one database.",
    },
    ontologyNodes: [
      {
        name: { zh: "多渠道线索 Lead", en: "Omnichannel Lead" },
        detail: {
          zh: "来源通道 · 联系人 · 需求摘要",
          en: "Source channel · Contact · Need summary",
        },
      },
      {
        name: { zh: "客户与决策链 Account", en: "Account & Stakeholders" },
        detail: {
          zh: "行业规模 · 采购角色 · 跟进历史",
          en: "Segment · Buying committee · History",
        },
      },
      {
        name: { zh: "商机看板 Opportunity", en: "Deal Pipeline" },
        detail: {
          zh: "阶段概率 · 预计成交额 · 下一步动作",
          en: "Stage · Forecast value · Next action",
        },
      },
      {
        name: { zh: "报价与审批 Quote Approval", en: "Quote Approval" },
        detail: {
          zh: "折扣/账期差异 · 审批人签批 · 审计记录",
          en: "Terms diff · Approver sign-off · Audit log",
        },
      },
    ],
    guardrails: [
      {
        mode: "acl",
        trigger: {
          zh: "分区域销售团队查数与跟进",
          en: "Regional sales reps querying deals",
        },
        policy: {
          zh: "按大区与负责人实行行级权限隔离，每位销售和 AI 仅能检索自己名下或已共享的商机与客户记录。",
          en: "Row-level ownership policies ensure each rep—and their AI assistant—only reads deals and accounts within their territory.",
        },
      },
      {
        mode: "hitl",
        trigger: {
          zh: "修改报价金额、账期或发送正式方案",
          en: "Editing deal price, terms, or sending quotes",
        },
        policy: {
          zh: "所有对外报价变更先生成审批卡，支持在手机端、钉钉或 Slack 中查看改动前后对比并一键批准或驳回。",
          en: "Every pricing or payment-term change generates a diff approval card reviewable from mobile, DingTalk, or Slack before execution.",
        },
      },
      {
        mode: "mask",
        trigger: {
          zh: "AI 自动生成售前方案与回复建议",
          en: "AI drafting pre-sales replies",
        },
        policy: {
          zh: "自动隐藏内部底价、竞品机密备注与未公开客户名单，保证对外沟通草稿安全可用。",
          en: "Internal cost notes, competitor intel, and restricted customer names are stripped before draft generation.",
        },
      },
    ],
    extensionSlugs: [
      "sales-crm-starter",
      "channel-wechat-clawbot",
      "channel-dingtalk",
      "channel-slack",
      "channel-whatsapp-cloud",
    ],
    installNote: {
      zh: "通道插件按需启用即可，所有插件声明式限定外联白名单域名并独立隔离运行，不会越权访问你的业务数据库。",
      en: "Enable only the channels your team uses. Every channel plugin runs isolated with an explicit domain allowlist and zero direct database access.",
    },
  },
  {
    slug: "enterprise-kb",
    profileName: "enterprise-kb",
    tabLabel: { zh: "私有知识库与会议", en: "Private KB & Meetings" },
    eyebrow: { zh: "行业精装 03", en: "Fit-Out 03" },
    title: {
      zh: "零泄密企业私有知识库与会议沉淀",
      en: "Zero-Leak Enterprise Private Knowledge Base & Meetings",
    },
    subtitle: {
      zh: "同步飞书文档、Notion、Confluence 并完整继承原权限，群聊提问严格按最小交集防串味，配合 macOS 双轨会议纪要自动入库。",
      en: "Mirror Feishu Docs, Notion, and Confluence with intact ACLs, enforce minimal-intersection RAG in public channels, and capture macOS dual-track meetings privately.",
    },
    cardSummary: {
      zh: "跨平台文档权限 1:1 镜像同步、公共群防泄密检索护栏、macOS 桌面端双轨录音转纪要与行动项自动沉淀。",
      en: "ACL-preserving doc mirroring, public-channel leak guards, and native macOS dual-track meeting capture in one private workspace.",
    },
    audience: {
      zh: "CTO · 信息安全负责人 · 研发与职能管理者",
      en: "CTOs · Security Leads · Engineering & Ops Leaders",
    },
    metrics: [
      {
        value: { zh: "1:1 ACL", en: "1:1 ACL" },
        label: { zh: "完整继承源文档可见范围", en: "Mirrors upstream doc permissions" },
      },
      {
        value: { zh: "最小交集", en: "Min-intersection" },
        label: { zh: "公共群聊物理拦截私密文档", en: "Blocks private docs in public rooms" },
      },
      {
        value: { zh: "双轨本地", en: "Dual-track local" },
        label: { zh: "macOS 桌面会议采集与沉淀", en: "macOS desktop meeting capture" },
      },
    ],
    painTitle: {
      zh: "把公司文档喂进普通向量库，等于给全员开了后门",
      en: "Dumping company docs into a flat vector store leaks secrets to everyone",
    },
    painSummary: {
      zh: "企业做 AI 知识库最大的拦路虎从来不是模型不够聪明，而是“老板能看的薪酬和战略文档，被实习生在群里顺手问出来了”。",
      en: "The biggest blocker to enterprise AI search isn't model quality—it's accidentally surfacing board memos or payroll docs when someone asks a question in a shared channel.",
    },
    painPoints: [
      {
        zh: "团队文档分散在飞书知识库、Notion 和 Confluence，传统 RAG 同步完就丢掉原始权限，所有内容变成全员可检索。",
        en: "Docs split across Feishu, Notion, and Confluence lose their upstream ACLs the moment a generic RAG pipeline indexes them.",
      },
      {
        zh: "高管或管理员在公共项目群里 @AI 提问，如果系统按提问者个人权限查库，会把仅高管可见的机密摘要直接发进大群。",
        en: "When an executive @mentions AI in a public #channel, naive user-level retrieval posts confidential excerpts straight into the room.",
      },
      {
        zh: "大量真实决策发生在日常线上/线下会议里，用第三方云端会议机器人既要进群录屏显得突兀，又担心敏感商业讨论外流。",
        en: "Critical decisions happen in meetings, but cloud bots joining every call feel intrusive and upload sensitive audio to third-party servers.",
      },
    ],
    failureCase: {
      zh: "典型防泄密验证：财务 VP 在公共 #sales-general 群里询问合同底价或董事会纪要。FDBase 会自动切换到频道级最小交集身份（仅检索群内全员都可见的文档），物理排除受限文件；唯有回到私人单聊且具备权限时才返回完整引用。",
      en: "Leak-prevention in action: even when a VP asks about restricted board notes in public #sales-general, FDBase intersects caller permissions with the channel scope, physically excluding private docs until queried in an authorized 1-on-1 DM.",
    },
    ontologySummary: {
      zh: "用统一虚拟文件系统 (VFS) 与权限镜像把多源文档和桌面端会议纪要收归自有底座，并可套用企业冷灰主题一键换标交付。",
      en: "A unified virtual file layer with ACL parity brings multi-source docs and desktop meeting notes under your own governance—styled with white-label themes.",
    },
    ontologyNodes: [
      {
        name: { zh: "上游文档源 Upstream Docs", en: "Upstream Docs" },
        detail: {
          zh: "飞书文档 · Notion · Confluence 增量同步",
          en: "Feishu Docs · Notion · Confluence incremental sync",
        },
      },
      {
        name: { zh: "权限镜像层 ACL Parity", en: "ACL Mirror Layer" },
        detail: {
          zh: "部门/角色/协作者权限实时对齐",
          en: "Group, role & collaborator parity",
        },
      },
      {
        name: { zh: "会议纪要沉淀 Meetings", en: "Meeting Capture" },
        detail: {
          zh: "macOS 系统音频+麦克风双轨沉淀",
          en: "macOS system + mic dual-track notes",
        },
      },
      {
        name: { zh: "受控检索与引用 Grounded RAG", en: "Guarded RAG" },
        detail: {
          zh: "频道最小交集过滤 · 原文段落溯源",
          en: "Channel min-intersection · Source citations",
        },
      },
    ],
    guardrails: [
      {
        mode: "acl",
        trigger: {
          zh: "飞书 / Notion / Confluence 文档权限变更",
          en: "Upstream permission changes",
        },
        policy: {
          zh: "连接器同步内容的同时镜像维护访问控制列表，某员工一旦移出文档协作者，AI 检索结果即刻不可见。",
          en: "Connectors mirror ACLs alongside content: revoke a collaborator upstream and AI retrieval drops that document immediately.",
        },
      },
      {
        mode: "mask",
        trigger: {
          zh: "公共 #channel 群聊中 @AI 检索知识库",
          en: "@AI search inside a public #channel",
        },
        policy: {
          zh: "强制执行最小交集护栏（仅匹配该频道全员共享权限），彻底杜绝管理员在群里误把私密材料泄给全员。",
          en: "Enforces channel minimal-intersection scope so an admin's private files can never leak into a shared group thread.",
        },
      },
      {
        mode: "hitl",
        trigger: {
          zh: "macOS 会议纪要提取任务写回项目表",
          en: "Turning meeting notes into action items",
        },
        policy: {
          zh: "桌面端本地完成系统声与人声双轨采集与纪要整理，写入公共项目任务或分发参会人前由主持人一键核对确认。",
          en: "Desktop captures system + mic tracks without cloud bots; the host reviews extracted tasks before publishing to team tables.",
        },
      },
    ],
    extensionSlugs: [
      "ext-conn-feishu-docs",
      "ext-conn-notion",
      "ext-conn-confluence",
      "enterprise-slate",
    ],
    installNote: {
      zh: "连接器均为开源独立插件，外联域名严格限定于对应文档官方 API，并可叠加企业冷灰主题快速完成内部换标上线。",
      en: "Every connector is open-source, isolated, and restricted to official upstream API domains—paired with Enterprise Slate for clean white-label delivery.",
    },
  },
];

function isValidSolutionSlug(value?: string): value is SolutionSlug {
  return value === "trade" || value === "sales-crm" || value === "enterprise-kb";
}

function getTierBadgeText(tier: RegistryTier, locale: Locale): string {
  if (locale === "zh") {
    return tier === "tier1" ? "Tier 1 · 模板配置" : "Tier 2 · 独立隔离";
  }
  return tier === "tier1" ? "Tier 1 · Template" : "Tier 2 · Isolated";
}

function getEgressLabel(entry: RegistryEntry, locale: Locale): {
  isOffline: boolean;
  text: string;
} {
  const domains = entry.egressDomains ?? [];
  if (domains.length === 0) {
    return {
      isOffline: true,
      text: locale === "zh" ? "离线无外联" : "0 egress · Offline",
    };
  }
  if (domains.length === 1) {
    return {
      isOffline: false,
      text: domains[0],
    };
  }
  return {
    isOffline: false,
    text:
      locale === "zh"
        ? `${domains[0]} +${domains.length - 1}`
        : `${domains[0]} +${domains.length - 1}`,
  };
}

function buildInstallScript(
  solution: SolutionDefinition,
  resolvedEntries: RegistryEntry[],
  locale: Locale,
): string {
  const commentInit =
    locale === "zh"
      ? `# 1. 初始化并应用「${solution.title.zh}」运行档位`
      : `# 1. Initialize workspace with the ${solution.title.en} profile`;
  const commentInstall =
    locale === "zh"
      ? "# 2. 安装该方案所需的全部官方认证扩展与模板"
      : "# 2. Install all verified templates, connectors, and channels";

  const installLines =
    resolvedEntries.length > 0
      ? resolvedEntries.map((entry) => getEntryInstallCommand(entry))
      : solution.extensionSlugs.map((s) => `fdbase ext install ${s}`);

  return [
    commentInit,
    `fdbase init --profile ${solution.profileName}`,
    "",
    commentInstall,
    ...installLines,
  ].join("\n");
}

function SolutionIcon({ slug }: { slug: SolutionSlug }) {
  const cls = "h-5 w-5 text-[var(--tone-ink)]";
  switch (slug) {
    case "trade":
      return <Globe2 className={cls} strokeWidth={1.6} />;
    case "sales-crm":
      return <BriefcaseBusiness className={cls} strokeWidth={1.6} />;
    case "enterprise-kb":
      return <BookOpenCheck className={cls} strokeWidth={1.6} />;
  }
}

function GuardrailModeLabel({
  mode,
  locale,
}: {
  mode: GuardrailRule["mode"];
  locale: Locale;
}) {
  const isZh = locale === "zh";
  const text =
    mode === "hitl"
      ? isZh
        ? "人工拍板 · HITL"
        : "Human Sign-Off · HITL"
      : mode === "mask"
        ? isZh
          ? "字段掩码 · Mask"
          : "Field Masking"
        : isZh
          ? "权限隔离 · ACL"
          : "ACL Parity";

  return (
    <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-ink-secondary)]">
      {text}
    </span>
  );
}

export function SolutionsPage({
  locale,
  slug,
  entries,
  onNavigate,
}: SolutionsPageProps) {
  const isZh = locale === "zh";
  const pick = (text: BilingualText) => (isZh ? text.zh : text.en);

  const entryMap = useMemo(() => {
    const map = new Map<string, RegistryEntry>();
    for (const item of entries) {
      map.set(item.slug, item);
    }
    return map;
  }, [entries]);

  const switcherOptions = useMemo<ReadonlyArray<ToneSegmentedOption<SwitcherValue>>>(
    () => [
      { value: "overview", label: isZh ? "方案总览" : "Overview" },
      ...SOLUTIONS.map((sol) => ({
        value: sol.slug as SwitcherValue,
        label: isZh ? sol.tabLabel.zh : sol.tabLabel.en,
      })),
    ],
    [isZh],
  );

  const isUnknownSlug = Boolean(slug && !isValidSolutionSlug(slug));
  const activeSolution = isValidSolutionSlug(slug)
    ? SOLUTIONS.find((item) => item.slug === slug) ?? null
    : null;
  const activeTab: SwitcherValue = activeSolution ? activeSolution.slug : "overview";

  const handleSwitcherChange = (next: SwitcherValue) => {
    if (next === "overview") {
      onNavigate("/solutions");
    } else {
      onNavigate(`/solutions/${next}`);
    }
  };

  if (isUnknownSlug) {
    return (
      <div className={`${CONTAINER} pt-10 pb-24 sm:pt-14`}>
        <section className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-6 py-16 text-center">
          <h1 className="text-[22px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "未找到该行业方案" : "Solution not found"}
          </h1>
          <p className="mx-auto mt-2 max-w-[460px] text-[14.5px] text-[var(--tone-ink-secondary)]">
            {isZh
              ? "请选择以下官方精装方案，或返回总览查看全部行业蓝图。"
              : "Choose one of the turnkey industry Fit-Out blueprints below, or return to the overview."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <ToneButton
              variant="primary"
              size="md"
              render={
                <a
                  href="/solutions"
                  onClick={(e) => handleInternalLinkClick(e, "/solutions", onNavigate)}
                />
              }
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              <span>{isZh ? "返回方案总览" : "All Solutions"}</span>
            </ToneButton>
            {SOLUTIONS.map((sol) => (
              <ToneButton
                key={sol.slug}
                variant="secondary"
                size="md"
                render={
                  <a
                    href={`/solutions/${sol.slug}`}
                    onClick={(e) =>
                      handleInternalLinkClick(e, `/solutions/${sol.slug}`, onNavigate)
                    }
                  />
                }
              >
                <span>{pick(sol.tabLabel)}</span>
              </ToneButton>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className={`${CONTAINER} pt-10 pb-20 sm:pt-14 sm:pb-24`}>
      {/* Top Breadcrumb for detail slugs */}
      {activeSolution && (
        <nav
          aria-label={isZh ? "面包屑" : "Breadcrumb"}
          className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--tone-ink-muted)]"
        >
          <a
            href="/solutions"
            onClick={(e) => handleInternalLinkClick(e, "/solutions", onNavigate)}
            className="tone-focus tone-link-transition rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            {isZh ? "行业方案" : "Solutions"}
          </a>
          <ChevronRight
            aria-hidden="true"
            className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]"
          />
          <span aria-current="page" className="truncate font-medium text-[var(--tone-ink)]">
            {pick(activeSolution.tabLabel)}
          </span>
        </nav>
      )}

      {/* Header */}
      <header className="max-w-[780px]">
        <h1 className="text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.15] font-semibold text-[var(--tone-ink)]">
          {activeSolution
            ? pick(activeSolution.title)
            : isZh
              ? "开箱即用的企业 AI 行业精装方案"
              : "Turnkey Industry Solutions on One Sovereign Base"}
        </h1>
        <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[var(--tone-ink-secondary)]">
          {activeSolution
            ? pick(activeSolution.subtitle)
            : isZh
              ? "不必从零搭积木，也不必受制于黑盒 SaaS。基于同一套单二进制 + PostgreSQL 17 底座，按行业装入数据本体、审批护栏与认证扩展，当天即可交付上线。"
              : "Skip fragile DIY glue and locked-in SaaS. Start from the same single-binary + PostgreSQL 17 core, install a verified industry Fit-Out pack, and ship governed AI workflows on day one."}
        </p>
        {activeSolution && (
          <p className="mt-2.5 text-[13px] text-[var(--tone-ink-muted)]">
            {pick(activeSolution.audience)}
          </p>
        )}
      </header>

      {/* Full-width Switcher Bar: 2x2 grid on mobile (<md), single-row ToneSegmentedControl on md+ */}
      <nav
        aria-label={isZh ? "切换行业方案" : "Switch industry solution"}
        className="mt-7 border-y border-[var(--tone-border-subtle)] py-4"
      >
        <div className="grid grid-cols-2 gap-2 md:hidden">
          {switcherOptions.map((opt) => {
            const optPath = opt.value === "overview" ? "/solutions" : `/solutions/${opt.value}`;
            const isActive = opt.value === activeTab;
            return (
              <a
                key={opt.value}
                href={optPath}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => handleInternalLinkClick(e, optPath, onNavigate)}
                className={
                  isActive
                    ? "tone-focus tone-pressable tone-touch-target flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-2 text-center text-[13.5px] leading-[1.3] font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "tone-focus tone-pressable tone-touch-target flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-center text-[13.5px] leading-[1.3] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border)] hover:text-[var(--tone-ink)]"
                }
              >
                <span>{opt.label}</span>
              </a>
            );
          })}
        </div>

        <div className="hidden md:block">
          <ToneSegmentedControl
            variant="track"
            size="md"
            ariaLabel={isZh ? "选择行业方案" : "Select industry solution"}
            options={switcherOptions}
            value={activeTab}
            onChange={handleSwitcherChange}
          />
        </div>
      </nav>

      {/* OVERVIEW MODE */}
      {!activeSolution ? (
        <>
          <section
            aria-label={isZh ? "全部行业方案" : "All industry solutions"}
            className="mt-9 grid gap-5 md:grid-cols-3"
          >
            {SOLUTIONS.map((sol) => {
              const path = `/solutions/${sol.slug}`;
              const resolved = sol.extensionSlugs
                .map((itemSlug) => entryMap.get(itemSlug))
                .filter((item): item is RegistryEntry => Boolean(item));
              const resolvedCount =
                resolved.length > 0 ? resolved.length : sol.extensionSlugs.length;

              return (
                <a
                  key={sol.slug}
                  href={path}
                  onClick={(e) => handleInternalLinkClick(e, path, onNavigate)}
                  className="tone-card tone-pressable tone-press-card tone-focus group flex min-w-0 flex-col justify-between p-6 hover:border-[var(--tone-border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <SolutionIcon slug={sol.slug} />
                      <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-muted)]">
                        {pick(sol.eyebrow)}
                      </span>
                    </div>

                    <h2 className="mt-4 text-[18px] leading-[1.32] font-semibold text-[var(--tone-ink)]">
                      {pick(sol.title)}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                      {pick(sol.cardSummary)}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--tone-border-subtle)] pt-4">
                    <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--tone-ink-muted)]">
                      <span className="tone-tabular font-mono text-[12px]">
                        {isZh
                          ? `含 ${resolvedCount} 个官方认证扩展`
                          : `${resolvedCount} verified extensions`}
                      </span>
                      <span className="tone-link-transition inline-flex items-center gap-1 font-medium text-[var(--tone-ink)] group-hover:text-[var(--tone-accent-ink)]">
                        <span>{isZh ? "查看蓝图" : "View blueprint"}</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </section>

          {/* Architectural Composing Strip (flat recessed band, no nested cards) */}
          <section
            aria-label={isZh ? "组合与交付原则" : "How Fit-Out packs compose"}
            className="mt-12 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-6 sm:p-8"
          >
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[var(--tone-ink)]">
                  <Layers className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.7} />
                  <h3>{isZh ? "同库叠加，无数据孤岛" : "Stack on one database"}</h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                  {isZh
                    ? "外贸报价、销售 CRM 与私有知识库共享同一个 PostgreSQL 17 实例，客户与合同对象天然互通，不必再买三套 SaaS 做对接。"
                    : "Trade quoting, Sales CRM, and Private KB run on the same PostgreSQL 17 instance—sharing customers and contracts natively without brittle sync scripts."}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[var(--tone-ink)]">
                  <ShieldCheck
                    className="h-4 w-4 text-[var(--tone-ink-secondary)]"
                    strokeWidth={1.7}
                  />
                  <h3>{isZh ? "同一套安全微核兜底" : "One security microkernel"}</h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                  {isZh
                    ? "行级权限、成本字段掩码、公共群最小交集检索与人工审批护栏由底座统一执行，AI 无论从哪个通道进入都绕不开。"
                    : "Row-level policies, cost masking, public-channel guards, and HITL approvals are enforced by the core regardless of which chat or UI triggers AI."}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[var(--tone-ink)]">
                  <Workflow
                    className="h-4 w-4 text-[var(--tone-ink-secondary)]"
                    strokeWidth={1.7}
                  />
                  <h3>{isZh ? "定制字段升级永不覆盖" : "Customizations survive upgrades"}</h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                  {isZh
                    ? "三层叠加机制将官方精装包与企业自定义字段、审批规则完全分离，FDE 交付后随时放心升级新版本。"
                    : "Three-layer overlays keep official Fit-Out packs separate from tenant custom fields and workflows, so upgrades never overwrite your delivery."}
                </p>
              </div>
            </div>
          </section>

          {/* Bottom Next Step CTAs */}
          <section className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[var(--tone-border-subtle)] pt-8">
            <div className="max-w-[520px]">
              <h2 className="text-[18px] font-semibold text-[var(--tone-ink)]">
                {isZh
                  ? "想先看真实运行效果，再决定怎么装配？"
                  : "Want to test the guardrails before deploying?"}
              </h2>
              <p className="mt-1 text-[14px] text-[var(--tone-ink-secondary)]">
                {isZh
                  ? "30 秒免登录体验外贸报价拦截、公共群防泄密与三层升级演练，或查看客观选型对比。"
                  : "Try the 30-second zero-login interactive playground or read our engineering comparisons."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ToneButton
                variant="primary"
                size="md"
                render={
                  <a
                    href="/playground"
                    onClick={(e) => handleInternalLinkClick(e, "/playground", onNavigate)}
                  />
                }
              >
                <span>{isZh ? "30 秒在线体验" : "Try Playground"}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </ToneButton>

              <ToneButton
                variant="secondary"
                size="md"
                render={
                  <a
                    href="/fde"
                    onClick={(e) => handleInternalLinkClick(e, "/fde", onNavigate)}
                  />
                }
              >
                <span>{isZh ? "FDE 交付与实战" : "FDE Delivery"}</span>
              </ToneButton>

              <a
                href="/compare"
                onClick={(e) => handleInternalLinkClick(e, "/compare", onNavigate)}
                className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] px-1.5 text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              >
                <span>{isZh ? "选型对比" : "Compare"}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </section>
        </>
      ) : (
        /* DETAIL SOLUTION MODE (4-Step Business-First Narrative) */
        <SolutionDetailView
          solution={activeSolution}
          locale={locale}
          entryMap={entryMap}
          onNavigate={onNavigate}
        />
      )}
    </div>
  );
}

interface SolutionDetailViewProps {
  solution: SolutionDefinition;
  locale: Locale;
  entryMap: Map<string, RegistryEntry>;
  onNavigate: (path: string) => void;
}

function SolutionDetailView({
  solution,
  locale,
  entryMap,
  onNavigate,
}: SolutionDetailViewProps) {
  const isZh = locale === "zh";
  const pick = (text: BilingualText) => (isZh ? text.zh : text.en);

  const resolvedEntries = useMemo(
    () =>
      solution.extensionSlugs
        .map((itemSlug) => entryMap.get(itemSlug))
        .filter((item): item is RegistryEntry => Boolean(item)),
    [entryMap, solution.extensionSlugs],
  );

  const installScript = useMemo(
    () => buildInstallScript(solution, resolvedEntries, locale),
    [solution, resolvedEntries, locale],
  );

  const otherSolutions = useMemo(
    () => SOLUTIONS.filter((item) => item.slug !== solution.slug),
    [solution.slug],
  );

  return (
    <div className="mt-8 space-y-14">
      {/* Key Outcomes Strip */}
      <dl className="grid gap-4 border-b border-[var(--tone-border-subtle)] pb-8 sm:grid-cols-3">
        {solution.metrics.map((metric) => (
          <div key={metric.label.en} className="space-y-1">
            <dt className="text-[13px] text-[var(--tone-ink-muted)]">{pick(metric.label)}</dt>
            <dd className="tone-tabular text-[22px] leading-[1.2] font-semibold text-[var(--tone-ink)]">
              {pick(metric.value)}
            </dd>
          </div>
        ))}
      </dl>

      {/* STEP 1: Pain Point Before FDBase */}
      <section aria-labelledby="step-1-heading">
        <div className="flex items-baseline gap-3">
          <span className="tone-tabular font-mono text-[12px] font-semibold text-[var(--tone-ink-muted)]">
            01
          </span>
          <h2
            id="step-1-heading"
            className="text-[20px] leading-[1.3] font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "用 FDBase 之前的业务卡点" : "The Bottleneck Before FDBase"}
          </h2>
        </div>

        <p className="mt-2.5 max-w-[760px] text-[15px] leading-[1.7] text-[var(--tone-ink-secondary)]">
          <strong className="font-semibold text-[var(--tone-ink)]">
            {pick(solution.painTitle)}
          </strong>
          {isZh ? " — " : " — "}
          {pick(solution.painSummary)}
        </p>

        <ul className="mt-5 divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
          {solution.painPoints.map((point, idx) => (
            <li key={point.en} className="flex items-start gap-4 py-4">
              <span className="tone-tabular mt-0.5 font-mono text-[12px] text-[var(--tone-ink-faint)]">
                0{idx + 1}
              </span>
              <p className="text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]">
                {pick(point)}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-4 text-[14px] leading-[1.7] text-[var(--tone-ink-secondary)]">
          {pick(solution.failureCase)}
        </div>
      </section>

      {/* STEP 2: Turnkey Fit-Out Blueprint */}
      <section aria-labelledby="step-2-heading" className="space-y-9">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="tone-tabular font-mono text-[12px] font-semibold text-[var(--tone-ink-muted)]">
              02
            </span>
            <h2
              id="step-2-heading"
              className="text-[20px] leading-[1.3] font-semibold text-[var(--tone-ink)]"
            >
              {isZh ? "开箱即用的精装交付蓝图" : "Turnkey Fit-Out Blueprint"}
            </h2>
          </div>
          <p className="mt-2.5 max-w-[760px] text-[15px] leading-[1.7] text-[var(--tone-ink-secondary)]">
            {pick(solution.ontologySummary)}
          </p>
        </div>

        {/* 2A: Ontology Object Chain */}
        <div>
          <h3 className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "核心业务对象与关联关系（Ontology）" : "Connected Business Objects (Ontology)"}
          </h3>
          <ol className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {solution.ontologyNodes.map((node, idx) => (
              <li
                key={node.name.en}
                className="flex flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
                    0{idx + 1}
                  </span>
                  {idx < solution.ontologyNodes.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-3.5 w-3.5 text-[var(--tone-ink-faint)] lg:block"
                      strokeWidth={1.6}
                    />
                  )}
                </div>
                <div className="mt-3">
                  <p className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
                    {pick(node.name)}
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[var(--tone-ink-secondary)]">
                    {pick(node.detail)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* 2B: Guarded HITL Actions & Policies */}
        <div>
          <h3 className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "权限护栏与人工审批规则（HITL）" : "Access Policies & Human-in-the-Loop Guardrails"}
          </h3>
          <div className="mt-3.5 divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
            {solution.guardrails.map((rule) => (
              <div
                key={rule.trigger.en}
                className="grid gap-3 py-4 md:grid-cols-[260px_1fr] md:gap-6"
              >
                <div className="space-y-1.5">
                  <GuardrailModeLabel mode={rule.mode} locale={locale} />
                  <p className="text-[14px] font-semibold text-[var(--tone-ink)]">
                    {pick(rule.trigger)}
                  </p>
                </div>
                <p className="flex items-start gap-2.5 text-[14px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--tone-success)]"
                    strokeWidth={1.8}
                  />
                  <span>{pick(rule.policy)}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2C: Selected Verified Extensions (Live from Registry entries) */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
              {isZh
                ? "配套官方认证扩展（点击查看安全详情与校验和）"
                : "Verified Extensions Included (Click for Security & Checksums)"}
            </h3>
            <a
              href="/extensions"
              onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
              className="tone-focus tone-link-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{isZh ? "浏览全部应用商店" : "Browse full store"}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div className="mt-3.5 grid gap-4 md:grid-cols-2">
            {resolvedEntries.map((entry) => {
              const extPath = `/extensions/${entry.slug}`;
              const egress = getEgressLabel(entry, locale);
              return (
                <a
                  key={entry.slug}
                  href={extPath}
                  onClick={(e) => handleInternalLinkClick(e, extPath, onNavigate)}
                  className="tone-card tone-pressable tone-press-card tone-focus group flex min-w-0 items-start gap-3.5 p-4 hover:border-[var(--tone-border-strong)]"
                >
                  <ExtensionIcon slug={entry.slug} species={entry.species} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="truncate text-[15px] leading-[1.3] font-semibold text-[var(--tone-ink)]">
                        {getExtensionTitle(entry, locale)}
                      </h4>
                      <span className="tone-tabular shrink-0 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                        v{entry.version}
                      </span>
                    </div>

                    <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.55] text-[var(--tone-ink-secondary)]">
                      {getExtensionSummary(entry, locale)}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px]">
                      <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[var(--tone-ink-secondary)]">
                        {getTierBadgeText(entry.tier, locale)}
                      </span>
                      <span
                        className={
                          egress.isOffline
                            ? "inline-flex items-center gap-1 font-medium text-[var(--tone-success)]"
                            : "inline-flex items-center gap-1 font-mono text-[var(--tone-ink-muted)]"
                        }
                      >
                        {egress.isOffline && (
                          <ShieldCheck
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                            strokeWidth={1.8}
                          />
                        )}
                        <span className="truncate">{egress.text}</span>
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* STEP 3: Ready-to-run Install Script */}
      <section aria-labelledby="step-3-heading">
        <div className="flex items-baseline gap-3">
          <span className="tone-tabular font-mono text-[12px] font-semibold text-[var(--tone-ink-muted)]">
            03
          </span>
          <h2
            id="step-3-heading"
            className="text-[20px] leading-[1.3] font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "一键装配脚本" : "Ready-to-Run Install Script"}
          </h2>
        </div>

        <p className="mt-2.5 max-w-[760px] text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]">
          {pick(solution.installNote)}
        </p>

        <div className="mt-4 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--tone-ink-muted)]">
              <Terminal aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.7} />
              <span>profile/{solution.profileName}.sh</span>
            </div>
            <ToneCopyButton
              value={installScript}
              label={isZh ? "复制命令" : "Copy script"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              failedLabel={isZh ? "复制失败" : "Failed"}
              variant="secondary"
              size="sm"
              locale={locale}
            />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7] text-[var(--tone-ink)]">
            <code>{installScript}</code>
          </pre>
        </div>
      </section>

      {/* STEP 4: Next Step CTAs */}
      <section
        aria-labelledby="step-4-heading"
        className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-6 sm:p-8"
      >
        <div className="flex items-baseline gap-3">
          <span className="tone-tabular font-mono text-[12px] font-semibold text-[var(--tone-ink-muted)]">
            04
          </span>
          <h2
            id="step-4-heading"
            className="text-[20px] leading-[1.3] font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "立即验证或启动交付" : "Verify Live or Start Delivery"}
          </h2>
        </div>

        <p className="mt-2 max-w-[680px] text-[14.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
          {isZh
            ? "在浏览器里零登录试跑权限拦截与审批回路，探索 FDE 交付实战体系，或直接下载客户端与自托管镜像完成私有部署。"
            : "Test permission guardrails and HITL approval loops live in your browser, explore the FDE delivery program, or download FDBase to self-host on your own infrastructure."}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ToneButton
            variant="primary"
            size="md"
            render={
              <a
                href="/playground"
                onClick={(e) => handleInternalLinkClick(e, "/playground", onNavigate)}
              />
            }
          >
            <span>{isZh ? "在线试跑交互演示" : "Try Live Playground"}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </ToneButton>

          <ToneButton
            variant="secondary"
            size="md"
            render={
              <a
                href="/fde"
                onClick={(e) => handleInternalLinkClick(e, "/fde", onNavigate)}
              />
            }
          >
            <span>{isZh ? "探索 FDE 交付体系" : "Explore FDE Program"}</span>
          </ToneButton>

          <a
            href="/download"
            onClick={(e) => handleInternalLinkClick(e, "/download", onNavigate)}
            className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "下载与自托管" : "Download & Self-Host"}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>

          <a
            href={LINKS.courses}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "实战营课程" : "FDE Courses"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </section>

      {/* Other Industry Solutions Cross-Links */}
      <section className="border-t border-[var(--tone-border-subtle)] pt-10">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[17px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "其他行业精装方案" : "More Industry Fit-Outs"}
          </h2>
          <a
            href="/solutions"
            onClick={(e) => handleInternalLinkClick(e, "/solutions", onNavigate)}
            className="tone-focus tone-link-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "全部方案" : "All solutions"}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {otherSolutions.map((item) => {
            const itemPath = `/solutions/${item.slug}`;
            return (
              <a
                key={item.slug}
                href={itemPath}
                onClick={(e) => handleInternalLinkClick(e, itemPath, onNavigate)}
                className="tone-card tone-pressable tone-press-card tone-focus group flex min-w-0 items-start gap-3.5 p-4 hover:border-[var(--tone-border-strong)]"
              >
                <span className="mt-0.5 shrink-0">
                  <SolutionIcon slug={item.slug} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-semibold text-[var(--tone-ink)]">
                    {pick(item.title)}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.58] text-[var(--tone-ink-secondary)]">
                    {pick(item.cardSummary)}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
