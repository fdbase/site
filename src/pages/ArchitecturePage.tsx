import { ArrowRight, ArrowUpRight, Shield } from "lucide-react";
import type { MouseEvent } from "react";
import type { Locale } from "../content";
import { ToneButton } from "../tone";

export interface ArchitecturePageProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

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

const PAGE_COPY = {
  zh: {
    eyebrow: "ARCHITECTURE & SECURITY WHITEPAPER · v0.8.0 · APACHE-2.0",
    title: "五层自由度架构与零信任安全白皮书",
    lead: "用单静态 Go 二进制与标准 PostgreSQL 17 + S3，承载完整开放企业数据本体、不可绕过的 AI 安全围栏与零 Fork 行业精装交付。",
    toc: [
      { href: "#layers", label: "五层架构栈" },
      { href: "#ontology", label: "开放数据本体" },
      { href: "#taxonomy", label: "四大物种与三级打包" },
      { href: "#security", label: "零信任与供应链安全" },
      { href: "#repos", label: "七仓开源矩阵" },
    ],
    layers: {
      tag: "01 · FIVE-LAYER STACK",
      title: "五层清洁架构栈（L5 → L1）",
      subtitle:
        "从永不覆盖的客户软装到不可绕过的安全微核，每一层都有严格的信任边界与升版契约。",
      items: [
        {
          layer: "L5",
          label: "租户软装覆写",
          badge: "RFC 7396 · 永不覆盖",
          summary:
            "客户字段扩展、审批阈值、业务流程微调与界面偏好通过 RFC 7396 顶层合并持久化；版本升级或回滚时永不被覆盖、绝不执行 DROP TABLE。",
        },
        {
          layer: "L4",
          label: "签名行业精装（.fdbpkg）",
          badge: "Ed25519 签名 · 零 Fork",
          summary:
            "独立仓库发布的 Ed25519 签名 .fdbpkg 行业精装包、可选 Workspace 办公套件，以及官方 11 款 Gold 插件（7 款 IM 驱动 + 7 合 1 通道包 + 3 款知识库连接器）、3 套零代码模板与 3 套纯 JSON 主题。",
        },
        {
          layer: "L3",
          label: "无特权内置积木",
          badge: "17 块积木 · 零跨模块 SQL",
          summary:
            "ontology · connectors · tables · vfs · collab · workflows · devstudio 等 17 个高内聚内置积木与 FDBase Studio 控制面，严禁跨模块直查表。",
        },
        {
          layer: "L2",
          label: "锁死开放协议",
          badge: "extsdk@v0.8.0 · 向前兼容",
          summary:
            "extsdk@v0.8.0 · fdb:// 统一 URI · ManifestV2 · fdbase.ontology/v1 · fdbase.connector/v1 · Tone IR · Cordis Scope (LIFO) · ext/wire v2 · OpenAPI 3.1 · Streamable HTTP MCP。",
        },
        {
          layer: "L1",
          label: "不可绕过安全微核",
          badge: "PG17 + S3 · 双 UID 隔离",
          summary:
            "标准 PostgreSQL 17（双 DSN，零 pgvector 硬依赖）· 标准 S3（RustFS / 本地）· Auth / Principal.Attrs · 双 UID 10001/10002 · 信封加密 Vault · L1 HITL 审批总闸 · 不可篡改 Audit。",
        },
      ],
    },
    ontology: {
      tag: "02 · OPEN ENTERPRISE ONTOLOGY",
      title: "开放企业数据本体深度解析",
      subtitle:
        "以标准 PostgreSQL 17 落地语义层、动力层与动态安全层——零 Neo4j、零 Spark、零 Kafka、零 Redis 运维包袱。",
      triad: [
        {
          code: "Semantic · 语义层",
          spec: "fdbase.ontology/v1",
          title: "统一声明式对象与关系图谱",
          detail:
            "一份 ontology.yaml 将原生 PG17 多维表（fld_*）、非结构化 VFS 合同 PDF 与外部 ERP 投影统一抽象为强类型 ObjectType、LinkType 与多态 Interface。",
          bullets: [
            "物化投影（Materialized Projections）自动保留 source_pk 与 synced_at 血缘",
            "内置 PG / REST / Mock 驱动，经 ext/wire v2 增量游标对接金蝶、用友、SAP",
            "激活本体即自动注册 Streamable HTTP MCP 语义工具并生成 TS / Python / Go OSDK",
          ],
        },
        {
          code: "Kinetic · 动力层",
          spec: "ActionType + L1 HITL",
          title: "终结 AI 裸写 SQL 的受控写回",
          detail:
            "所有数据变更必须经由声明式 ActionType：前置 expr 规则校验 → 生成暂存 Staging Diff → 条件挂起 L1 HITL 人工审批 → 原子落盘与外部写回 Outbox。",
          bullets: [
            "高风险折扣、付款或合同变更自动进入不可绕过的人工审批总闸",
            "全链路记录调用主体、审批人与前后快照，写入不可篡改审计账本",
            "审批通过后经事务 Outbox 可靠写回外部 ERP，彻底杜绝半成功脏状态",
          ],
        },
        {
          code: "Dynamic · 动态安全层",
          spec: "OSP + PSP",
          title: "参数化行过滤与字段级掩码",
          detail:
            "基于 Principal.Attrs 实时编译对象安全策略（OSP）为参数化 SQL 谓词，并在 REST、OSDK 与 MCP 返回给大模型前由属性策略（PSP）强制剥离敏感字段。",
          bullets: [
            "底价、毛利率、成本价等敏感列在进入 LLM 上下文前已被微核剥离",
            "防 Prompt 注入越权：即使模型被诱导也无法触达越权行或列",
            "支持在临时 PG17 沙箱运行 fdbase eval 自动化验证零越权泄漏",
          ],
        },
      ],
      proofStrip: [
        { metric: "0 外部集群", label: "无需运维 Neo4j / Spark / Kafka / Redis" },
        { metric: "512 MB", label: "单二进制最小启动内存基线" },
        { metric: "source_pk", label: "外部连接器强制增量血缘与同步时间戳" },
        { metric: "fdbase eval", label: "临时 PG17 沙箱自动化 AI 检索与越权回归评测" },
      ],
    },
    taxonomy: {
      tag: "03 · ADR-0005 TAXONOMY & PACKAGING",
      title: "ADR-0005 四大正交物种与三级 .fdbpkg 打包规范",
      subtitle:
        "按信任边界与执行模型彻底解耦代码插件、零代码模板、纯 JSON 主题与无头客户端，消除供应链灰区。",
      species: [
        {
          index: "01 · Plugins",
          kind: "可执行代码 · 仅管理员",
          title: "代码插件",
          detail:
            "强制 Ed25519 签名、双 UID 10002 或 OCI 沙箱、声明式 egressDomains 出网白名单，与 Cordis LIFO 零残留卸载。",
        },
        {
          index: "02 · Templates",
          kind: "零代码声明 · 自由克隆",
          title: "业务模板",
          detail:
            "纯声明式 fld_* 表结构、本体、自动化流程、SKILL.md 与 L1 Tone IR 视图；经 requiresPlugins 声明前置插件。",
        },
        {
          index: "03 · Themes",
          kind: "纯 JSON 令牌 · 零 JS",
          title: "主题与免费白标",
          detail:
            "纯 JSON 声明 Tone UI v1.3 --tone-* OKLCH 色彩与品牌资产，分企业默认与个人偏好双层作用域，服务端直注零闪烁。",
        },
        {
          index: "04 · Headless",
          kind: "独立消费端 · 零耦合",
          title: "无头客户端",
          detail:
            "严格消费 L2 OpenAPI 3.1、SSE 与 Streamable HTTP MCP；桌面端与纯原生移动端独立发版，与服务端核心彻底解耦。",
        },
      ],
      packagingTitle: "三级 .fdbpkg 签名打包规范",
      tableHeaders: {
        tier: "分级",
        ceiling: "体积 / 载体",
        contents: "承载内容",
        isolation: "运行与验签机制",
      },
      packagingRows: [
        {
          tier: "Tier 1",
          ceiling: "≤ 16 MiB · 跨平台",
          contents: "零代码业务模板、OKLCH 主题、本体定义与评测套件",
          isolation: "无架构差异 · 零出网权限 · 本地 Ed25519 公钥离线验签安装",
        },
        {
          tier: "Tier 2",
          ceiling: "≤ 50 MiB · 静态二进制",
          contents: "Go / Rust 云端连接器与 IM 通道插件（linux-amd64 / arm64 / darwin-arm64）",
          isolation: "主控降权 UID 10002 直接托管 · cap_drop: [ALL] · 无需 Docker",
        },
        {
          tier: "Tier 3",
          ceiling: "契约 + OCI @sha256",
          contents: "重型运行时契约（如 ONLYOFFICE / Collabora WOPI、离线 OCR 引擎）",
          isolation: "轻量化 .fdbpkg 契约绑定不可变 @sha256 摘要 ghcr.io/fdbase 镜像",
        },
      ],
    },
    security: {
      tag: "04 · ZERO-TRUST & SUPPLY CHAIN",
      title: "零信任隔离与供应链安全矩阵",
      subtitle:
        "面向 CISO 与内网安全审计的核心防线：所有约束均在 L1 微核与操作系统进程边界强制执行，而非依赖大模型提示词自觉。",
      controls: [
        {
          code: "SEC-01",
          title: "双 UID 进程隔离（10001 / 10002）与 cap_drop: [ALL]",
          detail:
            "控制面以 UID 10001 运行并独占信封加密主密钥与特权 DSN；AI 代理沙箱与 Tier 2 插件一律降权至 UID 10002，叠加 cap_drop: [ALL] 与 no-new-privileges，物理杜绝凭证横向窃取。",
        },
        {
          code: "SEC-02",
          title: "双层供应链签名（离线 Ed25519 + Cosign / SLSA）",
          detail:
            "每个 .fdbpkg 扩展包、manifest.json.sig 与 registry/index.json.sig 均由离线 Ed25519 私钥签发；OCI 镜像与发布压缩包同时附带 Cosign 签名与 SLSA 构建溯源证明。",
        },
        {
          code: "SEC-03",
          title: "声明式出网白名单（egressDomains）",
          detail:
            "Tier 2 / Tier 3 插件必须在 ManifestV2 中显式申报外部域名（如 open.feishu.cn、api.notion.com），注册表详情页自动生成安全营养标签；Tier 1 模板与主题强制零出网。",
        },
        {
          code: "SEC-04",
          title: "气隙内网离线升级与无损回滚",
          detail:
            "支持导入签名离线包与私有 Registry 镜像，断网环境完整验签安装；升级与回滚全过程受 RFC 7396 约束，绝不覆盖 L5 租户软装且严禁破坏性 DROP TABLE。",
        },
        {
          code: "SEC-05",
          title: "公开 #channel 最小交集 RAG 护栏",
          detail:
            "当 AI 员工在多人 IM 群聊或公开频道被 @ 提问时，检索微核自动计算频道内所有成员的 ACL 与 OSP/PSP 最小交集，确保私人文档或敏感底价绝不因群内 Prompt 注入而泄漏。",
        },
      ],
    },
    repos: {
      tag: "05 · SEVEN-REPO OPEN ECOSYSTEM",
      title: "七仓开源生态矩阵",
      subtitle: "全部以 Apache-2.0 公开托管于 github.com/fdbase，共享 L2 开放协议与统一签名供应链。",
      items: [
        {
          name: "fdbase/fdbase",
          badge: "extsdk@v0.8.0",
          href: "https://github.com/fdbase/fdbase",
          summary:
            "核心服务端、L1/L2 协议、内置 L3 积木、Web Studio、零依赖 Go / TS / Python SDK 与 fdbase-conformance 认证器。",
        },
        {
          name: "fdbase/desktop",
          badge: "< 3,000 LOC",
          href: "https://github.com/fdbase/desktop",
          summary:
            "跨平台防 RCE 轻量 Electron 安全壳 + 原生 Rust edge/ 守护进程（~9.1 MiB），双轨录音与 VFS 目录同步。",
        },
        {
          name: "fdbase/mobile",
          badge: "Kotlin 2 · Swift 6",
          href: "https://github.com/fdbase/mobile",
          summary:
            "纯原生 Android（Jetpack Compose）与 iOS（SwiftUI），原生渲染 14+9 L1 Tone IR，零 WebView。",
        },
        {
          name: "fdbase/plugins",
          badge: "v0.8.0 · 11 Gold",
          href: "https://github.com/fdbase/plugins",
          summary:
            "11 款 Gold 插件：7 款全渠道 IM 驱动 + 7 合 1 通道合集包 + 3 款企业知识库连接器（飞书云文档、Notion、Confluence）。",
        },
        {
          name: "fdbase/templates",
          badge: "v0.8.0 · 3 + 3",
          href: "https://github.com/fdbase/templates",
          summary:
            "3 套 Gold 零代码业务模板（外贸本体、外贸报价、销售 CRM）与 3 套纯 JSON OKLCH 主题。",
        },
        {
          name: "fdbase/registry",
          badge: "17/17 Signed",
          href: "https://github.com/fdbase/registry",
          summary:
            "Ed25519 签名生态目录真源（fdbase.com/registry/index.json 与 .sig），支持私有镜像与气隙部署。",
        },
        {
          name: "fdbase/site",
          badge: "fdbase.com · R2 Gateway",
          href: "https://github.com/fdbase/site",
          summary:
            "官方网站（fdbase.com）与 Cloudflare R2 零遥测边缘分发网关，托管 /releases/* 与 /registry/*。",
        },
      ],
      ctaTitle: "准备好部署或挑选扩展了吗？",
      ctaSubtitle: "在 60 秒内生成你的专属部署脚本，或浏览全部 17 款带安全营养标签的签名扩展。",
      primaryCta: "前往客户端与部署中心",
      secondaryCta: "探索 17 款签名扩展",
    },
  },
  en: {
    eyebrow: "ARCHITECTURE & SECURITY WHITEPAPER · v0.8.0 · APACHE-2.0",
    title: "Five-Layer Architecture & Zero-Trust Security",
    lead: "A complete Open Enterprise Ontology, unbypassable AI security guardrails, and zero-fork .fdbpkg vertical delivery running on a single Go binary plus standard PostgreSQL 17 and S3.",
    toc: [
      { href: "#layers", label: "5-Layer Stack" },
      { href: "#ontology", label: "Enterprise Ontology" },
      { href: "#taxonomy", label: "4 Species & 3 Tiers" },
      { href: "#security", label: "Zero-Trust Security" },
      { href: "#repos", label: "7-Repo Matrix" },
    ],
    layers: {
      tag: "01 · FIVE-LAYER STACK",
      title: "Five-Layer Clean Stack Ledger (L5 → L1)",
      subtitle:
        "From sacred tenant overlays to an unbypassable security microkernel, each layer enforces explicit trust and upgrade contracts.",
      items: [
        {
          layer: "L5",
          label: "Tenant Overlay",
          badge: "RFC 7396 · Never Overwritten",
          summary:
            "Customer field extensions, approval thresholds, workflow overrides, and UI preferences persist via RFC 7396 top-layer merge — preserved across upgrades and rollbacks with zero DROP TABLE.",
        },
        {
          layer: "L4",
          label: "Turnkey Fit-Out (.fdbpkg)",
          badge: "Ed25519 Signed · Zero Fork",
          summary:
            "Independent Ed25519-signed .fdbpkg vertical packs, optional Workspace office suite, and 11 Gold plugins (7 IM drivers + 7-in-1 bundle + 3 KB connectors) + 3 zero-code starters + 3 pure-JSON OKLCH themes.",
        },
        {
          layer: "L3",
          label: "Unprivileged Bricks",
          badge: "17 Bricks · Zero Cross-Module SQL",
          summary:
            "17 cohesive built-in bricks (ontology, connectors, tables, vfs, collab, workflows, devstudio) and FDBase Studio control plane — strictly isolated with zero cross-module table queries.",
        },
        {
          layer: "L2",
          label: "Locked Open Protocols",
          badge: "extsdk@v0.8.0 · Forward-Safe",
          summary:
            "extsdk@v0.8.0 · fdb:// URI · ManifestV2 · fdbase.ontology/v1 · fdbase.connector/v1 · Tone IR · Cordis Scope (LIFO) · ext/wire v2 · OpenAPI 3.1 · Streamable HTTP MCP.",
        },
        {
          layer: "L1",
          label: "Immutable Security Microkernel",
          badge: "PG17 + S3 · Dual-UID",
          summary:
            "Standard PostgreSQL 17 (Dual DSN, zero hard pgvector) · Standard S3 (RustFS / local) · Auth / Principal.Attrs · Dual-UID 10001/10002 · Envelope Vault · L1 HITL Gate · Immutable Audit.",
        },
      ],
    },
    ontology: {
      tag: "02 · OPEN ENTERPRISE ONTOLOGY",
      title: "Open Enterprise Ontology Deep Dive",
      subtitle:
        "Semantic modeling, governed kinetic writebacks, and row/field dynamic policies directly on PostgreSQL 17 — zero Neo4j, Spark, Kafka, or Redis.",
      triad: [
        {
          code: "Semantic Layer",
          spec: "fdbase.ontology/v1",
          title: "Declarative Objects, Links & Projections",
          detail:
            "One ontology.yaml unifies native PG17 tables (fld_*), unstructured VFS contract PDFs, and external ERP materialized projections into strongly typed ObjectTypes, LinkTypes, and Interfaces.",
          bullets: [
            "Materialized projections enforce mandatory source_pk and synced_at lineage columns",
            "Built-in PG / REST / Mock drivers + ext/wire v2 incremental cursors for Kingdee, Yonyou & SAP",
            "Auto-registers Streamable HTTP MCP tools (LIFO cleanup) and generates zero-dep TS / Python / Go OSDKs",
          ],
        },
        {
          code: "Kinetic Layer",
          spec: "ActionType + L1 HITL",
          title: "Governed Writebacks Without Raw AI SQL",
          detail:
            "Every mutation routes through declarative ActionTypes: expr precondition checks → Staging Diff → conditional L1 HITL human approval pause → atomic commit and writeback outbox.",
          bullets: [
            "High-risk discounts, payouts, and contract edits pause at the unbypassable L1 HITL gate",
            "Every proposal, approver decision, and diff lands in an append-only immutable audit log",
            "Transactional outbox guarantees reliable external ERP writebacks with zero split-brain state",
          ],
        },
        {
          code: "Dynamic Security",
          spec: "OSP + PSP",
          title: "Row Predicates & Field Masking",
          detail:
            "Object Security Policies (OSP) compile Principal.Attrs into parameterized row-level SQL predicates, while Property Security Policies (PSP) strip restricted columns before REST or MCP responses.",
          bullets: [
            "Floor prices, margins, and PII are stripped inside L1 before entering any LLM context window",
            "Neutralizes prompt-injection escalation: models cannot query unauthorized rows or fields",
            "Automated fdbase eval runs in ephemeral PG17 sandboxes to verify zero policy leakage",
          ],
        },
      ],
      proofStrip: [
        { metric: "0 Middleware", label: "No Neo4j, Spark, Kafka, or Redis to operate" },
        { metric: "512 MB", label: "Single static Go binary minimum RAM floor" },
        { metric: "source_pk", label: "Mandatory external lineage & cursor sync tracking" },
        { metric: "fdbase eval", label: "Ephemeral PG17 sandbox regression & leakage gate" },
      ],
    },
    taxonomy: {
      tag: "03 · ADR-0005 TAXONOMY & PACKAGING",
      title: "ADR-0005 Four-Species Taxonomy & 3-Tier .fdbpkg",
      subtitle:
        "Strict orthogonal boundaries between executable plugins, declarative templates, pure-JSON themes, and headless clients.",
      species: [
        {
          index: "01 · Plugins",
          kind: "Executable Code · Admin Only",
          title: "Code Plugins",
          detail:
            "Mandatory Ed25519 signatures, Dual-UID 10002 or OCI sandboxing, explicit egressDomains allowlists, and Cordis LIFO teardown.",
        },
        {
          index: "02 · Templates",
          kind: "Zero-Code · Cloneable",
          title: "Business Templates",
          detail:
            "Pure declarative fld_* tables, ontologies, workflows, SKILL.md, and L1 Tone IR views with explicit requiresPlugins checks.",
        },
        {
          index: "03 · Themes",
          kind: "Pure JSON · Zero JS",
          title: "Themes & White-Label",
          detail:
            "Pure-JSON Tone UI v1.3 --tone-* OKLCH palettes with enterprise default and personal scopes — server-injected with zero FOUC.",
        },
        {
          index: "04 · Headless",
          kind: "External Clients · Decoupled",
          title: "Headless Consumers",
          detail:
            "Consume locked L2 OpenAPI 3.1, SSE, and Streamable HTTP MCP; desktop and pure-native mobile evolve independently of the core server.",
        },
      ],
      packagingTitle: "Three-tier .fdbpkg packaging matrix",
      tableHeaders: {
        tier: "Tier",
        ceiling: "Ceiling / Format",
        contents: "Payload",
        isolation: "Execution & Verification",
      },
      packagingRows: [
        {
          tier: "Tier 1",
          ceiling: "≤ 16 MiB · Cross-Platform",
          contents: "Zero-code templates, OKLCH themes, ontologies & eval packs",
          isolation: "Arch-independent · Zero network egress · Offline Ed25519 verified",
        },
        {
          tier: "Tier 2",
          ceiling: "≤ 50 MiB · Static Binary",
          contents: "Go / Rust KB connectors & IM channels (linux-amd64 / arm64 / darwin-arm64)",
          isolation: "Supervised by host under lowered UID 10002 · cap_drop: [ALL] · Zero Docker",
        },
        {
          tier: "Tier 3",
          ceiling: "Contract + OCI @sha256",
          contents: "Heavy runtimes such as ONLYOFFICE / Collabora WOPI or offline OCR engines",
          isolation: "Lightweight .fdbpkg contract pinned to immutable @sha256 ghcr.io/fdbase image",
        },
      ],
    },
    security: {
      tag: "04 · ZERO-TRUST & SUPPLY CHAIN",
      title: "Zero-Trust & Supply-Chain Security Matrix",
      subtitle:
        "Controls enforced at OS process boundaries and the L1 microkernel — never relying on LLM prompt compliance.",
      controls: [
        {
          code: "SEC-01",
          title: "Dual-UID Isolation (10001 / 10002) & cap_drop: [ALL]",
          detail:
            "Control plane runs as UID 10001 holding envelope master keys and privileged DSN; AI workers and Tier 2 plugins execute lowered as UID 10002 with cap_drop: [ALL] and no-new-privileges.",
        },
        {
          code: "SEC-02",
          title: "Dual-Layer Signing (Offline Ed25519 + Cosign / SLSA)",
          detail:
            "Every .fdbpkg archive, manifest.json.sig, and registry/index.json.sig is verified against offline Ed25519 keys; OCI images and tarballs carry Cosign signatures and SLSA provenance.",
        },
        {
          code: "SEC-03",
          title: "Strict Outbound Egress Allowlists (egressDomains)",
          detail:
            "Tier 2 and Tier 3 plugins declare exact external hosts in ManifestV2 (e.g., open.feishu.cn, api.notion.com) surfaced in the Registry Security Nutrition Label; Tier 1 packs enforce zero egress.",
        },
        {
          code: "SEC-04",
          title: "Air-Gapped Offline Upgrade & Rollback Flow",
          detail:
            "Verify and install offline .fdbpkg bundles or private registry mirrors with zero outbound internet; RFC 7396 guarantees L5 Tenant Overlays survive upgrades and rollbacks untouched.",
        },
        {
          code: "SEC-05",
          title: "Public #channel Minimal-Intersection RAG Guard",
          detail:
            "When agents answer in shared IM channels or group threads, retrieval intersects every participant's ACL and OSP/PSP scopes so private files or floor prices never leak via prompt injection.",
        },
      ],
    },
    repos: {
      tag: "05 · SEVEN-REPO OPEN ECOSYSTEM",
      title: "Seven-Repository Open-Source Matrix",
      subtitle:
        "All seven Apache-2.0 repositories live under github.com/fdbase, sharing L2 open protocols and Ed25519 signing.",
      items: [
        {
          name: "fdbase/fdbase",
          badge: "extsdk@v0.8.0",
          href: "https://github.com/fdbase/fdbase",
          summary:
            "Core server, L1/L2 protocols, built-in L3 bricks, Web Studio, zero-dep Go / TS / Python SDKs & fdbase-conformance.",
        },
        {
          name: "fdbase/desktop",
          badge: "< 3,000 LOC",
          href: "https://github.com/fdbase/desktop",
          summary:
            "Hardened thin Electron shell + native Rust edge/ daemon (~9.1 MiB) with CoreAudio dual-track & Watch Folder VFS sync.",
        },
        {
          name: "fdbase/mobile",
          badge: "Kotlin 2 · Swift 6",
          href: "https://github.com/fdbase/mobile",
          summary:
            "Pure-native Android (Jetpack Compose) and iOS (SwiftUI) with native 14+9 L1 Tone IR — zero WebView.",
        },
        {
          name: "fdbase/plugins",
          badge: "v0.8.0 · 11 Gold",
          href: "https://github.com/fdbase/plugins",
          summary:
            "11 Gold plugins: 7 omnichannel IM drivers + 7-in-1 IM bundle + 3 enterprise KB connectors (Feishu Docs, Notion, Confluence).",
        },
        {
          name: "fdbase/templates",
          badge: "v0.8.0 · 3 + 3",
          href: "https://github.com/fdbase/templates",
          summary:
            "3 Gold zero-code business starters (ontology-trade, trade-quote, sales-crm) + 3 pure-JSON OKLCH themes.",
        },
        {
          name: "fdbase/registry",
          badge: "17/17 Signed",
          href: "https://github.com/fdbase/registry",
          summary:
            "Ed25519-signed ecosystem catalog (fdbase.com/registry/index.json & .sig) with private mirror & air-gap support.",
        },
        {
          name: "fdbase/site",
          badge: "fdbase.com · R2 Gateway",
          href: "https://github.com/fdbase/site",
          summary:
            "Official website (fdbase.com) and Cloudflare R2 zero-telemetry edge gateway serving /releases/* and /registry/*.",
        },
      ],
      ctaTitle: "Ready to deploy or inspect signed extensions?",
      ctaSubtitle:
        "Generate an exact setup command in 60 seconds or audit all 17 signed plugins, templates, and themes.",
      primaryCta: "Open Clients & Deployment Center",
      secondaryCta: "Explore 17 Signed Extensions",
    },
  },
} as const;

export function ArchitecturePage({ locale, onNavigate }: ArchitecturePageProps) {
  const t = PAGE_COPY[locale];

  return (
    <div className="pb-20 sm:pb-24">
      {/* Whitepaper Header */}
      <section className={`${CONTAINER} pt-10 pb-10 sm:pt-14 sm:pb-14`}>
        <div className="max-w-[780px]">
          <p className="tone-tabular mb-3 font-mono text-[12.5px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
            {t.eyebrow}
          </p>

          <h1
            className={
              locale === "zh"
                ? "text-[clamp(1.9rem,3.8vw,2.85rem)] leading-[1.18] font-semibold text-[var(--tone-ink)]"
                : "text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] font-semibold text-[var(--tone-ink)]"
            }
          >
            {t.title}
          </h1>

          <p className="mt-3.5 max-w-[680px] text-[15.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
            {t.lead}
          </p>

          {/* In-Page Section Jump Bar */}
          <nav
            aria-label={locale === "zh" ? "白皮书目录" : "Whitepaper sections"}
            className="mt-6 flex flex-wrap gap-2"
          >
            {t.toc.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="tone-focus tone-color-transition tone-touch-target inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-strong)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 01. 5-Layer Clean Stack Ledger */}
      <section id="layers" className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[740px]">
            <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {t.layers.tag}
            </p>
            <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
              {t.layers.title}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.layers.subtitle}
            </p>
          </div>

          <dl className="mt-8 divide-y divide-[var(--tone-border-subtle)] border-t border-b border-[var(--tone-border-subtle)]">
            {t.layers.items.map((tier) => (
              <div
                key={tier.layer}
                className="grid gap-2 py-5 md:grid-cols-[240px_1fr] md:items-baseline md:gap-8"
              >
                <dt className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="tone-tabular inline-flex rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] font-semibold text-[var(--tone-ink)]">
                      {tier.layer}
                    </span>
                    <span className="text-[15px] font-semibold text-[var(--tone-ink)]">
                      {tier.label}
                    </span>
                  </div>
                  <div className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    {tier.badge}
                  </div>
                </dt>
                <dd className="tone-tabular text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                  {tier.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 02. Open Enterprise Ontology Deep Dive */}
      <section id="ontology" className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[740px]">
            <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {t.ontology.tag}
            </p>
            <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
              {t.ontology.title}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.ontology.subtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {t.ontology.triad.map((pillar) => (
              <article key={pillar.code} className="tone-card flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-semibold text-[var(--tone-ink)]">
                      {pillar.code}
                    </span>
                    <code className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      {pillar.spec}
                    </code>
                  </div>

                  <h3 className="mt-3 text-[16px] font-semibold text-[var(--tone-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {pillar.detail}
                  </p>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[var(--tone-border-subtle)] pt-4 text-[13px] leading-relaxed text-[var(--tone-ink-muted)]">
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--tone-ink-muted)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Zero-Middleware Proof Strip */}
          <div className="mt-8 grid gap-x-8 gap-y-5 border-t border-b border-[var(--tone-border-subtle)] py-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.ontology.proofStrip.map((item) => (
              <div key={item.metric} className="space-y-1">
                <div className="tone-tabular font-mono text-[14px] font-semibold text-[var(--tone-ink)]">
                  {item.metric}
                </div>
                <p className="text-[13px] leading-relaxed text-[var(--tone-ink-muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. ADR-0005 Four-Species Taxonomy & 3-Tier .fdbpkg */}
      <section id="taxonomy" className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[740px]">
            <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {t.taxonomy.tag}
            </p>
            <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
              {t.taxonomy.title}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.taxonomy.subtitle}
            </p>
          </div>

          {/* Four Species Grid */}
          <div className="mt-8 grid gap-x-8 gap-y-7 border-t border-b border-[var(--tone-border-subtle)] py-7 sm:grid-cols-2 lg:grid-cols-4">
            {t.taxonomy.species.map((item) => (
              <div key={item.index} className="space-y-1.5">
                <div className="tone-tabular font-mono text-[12px] font-semibold text-[var(--tone-ink)]">
                  {item.index}
                </div>
                <div className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                  {item.kind}
                </div>
                <h3 className="pt-0.5 text-[15px] font-semibold text-[var(--tone-ink)]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Tier .fdbpkg Table */}
          <div className="mt-10">
            <h3 className="text-[17px] font-semibold text-[var(--tone-ink)]">
              {t.taxonomy.packagingTitle}
            </h3>

            <div className="mt-4 overflow-x-auto border-t border-b border-[var(--tone-border-subtle)]">
              <table className="w-full min-w-[660px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--tone-border-subtle)] text-[12px] font-medium text-[var(--tone-ink-muted)]">
                    <th className="py-3 pr-4 font-mono">{t.taxonomy.tableHeaders.tier}</th>
                    <th className="py-3 pr-4 font-mono">{t.taxonomy.tableHeaders.ceiling}</th>
                    <th className="py-3 pr-4 font-mono">{t.taxonomy.tableHeaders.contents}</th>
                    <th className="py-3 font-mono">{t.taxonomy.tableHeaders.isolation}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[13.5px]">
                  {t.taxonomy.packagingRows.map((row) => (
                    <tr key={row.tier} className="align-top">
                      <td className="tone-tabular py-4 pr-4 font-mono font-semibold text-[var(--tone-ink)]">
                        {row.tier}
                      </td>
                      <td className="tone-tabular py-4 pr-4 font-mono text-[12.5px] text-[var(--tone-ink-secondary)]">
                        {row.ceiling}
                      </td>
                      <td className="py-4 pr-4 text-[var(--tone-ink-secondary)]">{row.contents}</td>
                      <td className="py-4 leading-relaxed text-[var(--tone-ink-muted)]">
                        {row.isolation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Zero-Trust & Supply-Chain Security Matrix */}
      <section id="security" className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[740px]">
            <p className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              <Shield className="h-3.5 w-3.5" strokeWidth={1.7} />
              <span>{t.security.tag}</span>
            </p>
            <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
              {t.security.title}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.security.subtitle}
            </p>
          </div>

          <dl className="mt-8 divide-y divide-[var(--tone-border-subtle)] border-t border-b border-[var(--tone-border-subtle)]">
            {t.security.controls.map((control) => (
              <div
                key={control.code}
                className="grid gap-2 py-5 md:grid-cols-[260px_1fr] md:items-baseline md:gap-8"
              >
                <dt className="space-y-1">
                  <span className="tone-tabular block font-mono text-[12px] font-medium text-[var(--tone-ink-muted)]">
                    {control.code}
                  </span>
                  <span className="block text-[15px] font-semibold text-[var(--tone-ink)]">
                    {control.title}
                  </span>
                </dt>
                <dd className="tone-tabular text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                  {control.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 05. 7-Repo Open-Source Matrix + Next Steps */}
      <section id="repos" className={`${CONTAINER} scroll-mt-16`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[740px]">
            <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {t.repos.tag}
            </p>
            <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
              {t.repos.title}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.repos.subtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.repos.items.map((repo, idx) => (
              <a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className={`tone-card tone-focus tone-pressable tone-press-card tone-touch-target group flex flex-col justify-between gap-3 px-5 py-4 hover:border-[var(--tone-border-strong)] ${
                  idx === t.repos.items.length - 1 && t.repos.items.length % 3 === 1
                    ? "sm:col-span-2 lg:col-span-3"
                    : ""
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[14px] font-semibold text-[var(--tone-ink)]">
                      {repo.name}
                    </span>
                    <ArrowUpRight
                      className="tone-link-transition h-4 w-4 shrink-0 text-[var(--tone-ink-muted)] group-hover:text-[var(--tone-ink)]"
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {repo.summary}
                  </p>
                </div>

                <div className="pt-1">
                  <span className="tone-tabular inline-block rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    {repo.badge}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Closing Action Band */}
          <div className="mt-12 flex flex-col gap-5 border-t border-[var(--tone-border-subtle)] pt-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[560px]">
              <h3 className="text-[18px] font-semibold text-[var(--tone-ink)]">
                {t.repos.ctaTitle}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {t.repos.ctaSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <ToneButton
                variant="primary"
                size="md"
                className="h-10"
                render={
                  <a
                    href="/download"
                    onClick={(e) => handleInternalLinkClick(e, "/download", onNavigate)}
                  />
                }
              >
                <span>{t.repos.primaryCta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </ToneButton>

              <a
                href="/extensions"
                onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
                className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center gap-1 rounded-[var(--tone-radius-sm)] px-1 text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              >
                <span>{t.repos.secondaryCta}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
