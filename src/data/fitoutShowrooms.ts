export interface BilingualCopy {
  zh: string;
  en: string;
}

export interface FitoutScreenshotSlide {
  id: string;
  src: string;
  shortLabel: BilingualCopy;
  roleLabel: BilingualCopy;
  title: BilingualCopy;
  caption: BilingualCopy;
  plugins: readonly string[];
}

export interface FitoutRoleRow {
  persona: BilingualCopy;
  attrs: string;
  visible: BilingualCopy;
  blocked: BilingualCopy;
}

export interface FitoutOverlayVariant {
  industry: BilingualCopy;
  fields: BilingualCopy;
  rules: BilingualCopy;
  leadTime: BilingualCopy;
}

export type CommercialShowroomSlug =
  | "trade"
  | "law-firm"
  | "interior-renovation"
  | "oem-manufacturing";

export interface CommercialFitoutShowroom {
  slug: CommercialShowroomSlug;
  badge: BilingualCopy;
  heroCoverSrc: string;
  demoCompany: BilingualCopy;
  positioningLead: BilingualCopy;
  notList: readonly BilingualCopy[];
  painTags: readonly BilingualCopy[];
  screenshots: readonly FitoutScreenshotSlide[];
  roles: readonly FitoutRoleRow[];
  overlaySummary: BilingualCopy;
  overlayVariants: readonly FitoutOverlayVariant[];
  deliveryCycle: BilingualCopy;
  hardwareSpec: BilingualCopy;
  demoMailSubject: BilingualCopy;
  quoteMailSubject: BilingualCopy;
}

export const COMMERCIAL_SHOWROOMS: Readonly<Record<CommercialShowroomSlug, CommercialFitoutShowroom>> = {
  trade: {
    slug: "trade",
    badge: {
      zh: "商业精装样板房 01 · 签名 .fdbpkg",
      en: "Commercial Fit-Out 01 · Signed .fdbpkg",
    },
    heroCoverSrc: "/screenshots/fitouts/foreign-trade/06-trade-ceo-cockpit.webp",
    demoCompany: {
      zh: "实机示范环境：宁波海帆机电进出口有限公司（虚构 35 人长三角工贸一体企业）",
      en: "Live showcase dataset: Ningbo Seafan Electromechanical Co., Ltd. (fictional 35-person B2B exporter)",
    },
    positioningLead: {
      zh: "专注 B2B 外贸中后端经营与防飞单——与前端独立站、阿里国际站、WhatsApp、AI 售前通过统一 Intake 解耦，把询盘录单、锁汇报价、底价物理剥敏、超红线审批、单证核验、免登录对账、离职交接与老板真实净利全部锁死在企业自有服务器。",
      en: "Built strictly for B2B export mid/back-office governance and anti-poaching—decoupled from storefront, Alibaba, WhatsApp, and AI SDR frontends via unified intake, locking down quoting, factory cost masking, HITL approvals, document auditing, buyer reconciliation, atomic handover, and true net profit on your own server.",
    },
    notList: [
      { zh: "不做群发开发信与获客营销，不绑死前端获客渠道", en: "Not a cold-email lead tool—keeps your existing acquisition stack" },
      { zh: "不做半年才能上线的臃肿大 ERP，按需轻量对接老 ERP", en: "Not a 6-month heavy ERP—optional lightweight writeback to legacy ERP" },
    ],
    painTags: [
      { zh: "工厂底价剥敏", en: "Factory cost masking" },
      { zh: "超 10% 折扣审批", en: ">10% discount HITL" },
      { zh: "三单一致性审单", en: "3-doc matrix audit" },
      { zh: "买家免登录对账", en: "Passwordless portal" },
      { zh: "离职一键交接", en: "Atomic handover" },
    ],
    screenshots: [
      {
        id: "trade-tables-quotes",
        src: "/screenshots/fitouts/foreign-trade/01-trade-tables-quotes.webp",
        shortLabel: { zh: "多维报价总表", en: "FX Quotes Grid" },
        roleLabel: { zh: "老板全量视角 · wangzong", en: "CEO Full View · wangzong" },
        title: {
          zh: "询盘与锁汇报价多维工作台（24 笔跨 EU / ME / SEA 报价）",
          en: "Inquiries & FX-Locked Quotes Workbench (EU / ME / SEA)",
        },
        caption: {
          zh: "统一承接邮件、独立站表单、WhatsApp 与广交会语音询盘，7 视图同源联动，自动锁定报价汇率并核算退税后毛利。",
          en: "Unifies email, web form, WhatsApp, and trade-show inquiries in a 7-view multi-dimensional table with locked FX rates and post-rebate margin checks.",
        },
        plugins: ["plugin-tables-pro", "ext-ambient-capture"],
      },
      {
        id: "trade-osp-psp",
        src: "/screenshots/fitouts/foreign-trade/02-trade-osp-psp-isolation.webp",
        shortLabel: { zh: "底价剥敏防飞单", en: "OSP/PSP Isolation" },
        roleLabel: { zh: "EU 业务员视角 · chenming", en: "EU Sales Rep · chenming" },
        title: {
          zh: "大区行级隔离（OSP）+ 工厂底价与净利物理剥敏（PSP）",
          en: "Regional Row Isolation (OSP) + Physical Factory Cost Masking (PSP)",
        },
        caption: {
          zh: "同一张报价表切换至欧美组业务员陈明后实时收敛至 8 条 EU 报价，中东/东南亚订单及工厂含税底价、真实净利在界面与 AI 对话中彻底不可见。",
          en: "Switching to EU rep Chen Ming dynamically narrows the exact same table to 8 EU quotes—ME/SEA orders, factory costs, and net profits are physically stripped from UI and AI chat.",
        },
        plugins: ["plugin-tables-pro"],
      },
      {
        id: "trade-hitl-approval",
        src: "/screenshots/fitouts/foreign-trade/03-trade-hitl-approval.webp",
        shortLabel: { zh: "超红线 HITL 拍板", en: "HITL Sign-Off" },
        roleLabel: { zh: "老板审批台 · wangzong", en: "Executive Queue · wangzong" },
        title: {
          zh: "超 10% 特批折扣、90 天 OA 账期与离职交接 L1 审批总闸",
          en: "L1 HITL Approval Gate for >10% Discounts, 90-Day OA & Handovers",
        },
        caption: {
          zh: "德国买家申请 14% 折扣 + 90 天账期时确定性挂起，右侧完整呈现锁汇汇率、含退税真实净利 16.2% 测算与不可篡改审计留痕。",
          en: "A 14% discount + 90-day OA request deterministically pauses for boss approval, displaying locked FX math, 16.2% true net margin, and immutable audit context.",
        },
        plugins: ["ext-atomic-handover", "channel-wechat-clawbot"],
      },
      {
        id: "trade-kb-docs",
        src: "/screenshots/fitouts/foreign-trade/04-trade-kb-docs.webp",
        shortLabel: { zh: "活知识馆与单证", en: "Living KB & Docs" },
        roleLabel: { zh: "单证与知识中枢", en: "Docs & Living KB" },
        title: {
          zh: "3 本白盒外贸活手册 + 8 份合同/PI/箱单/提单原件与矩阵审单",
          en: "3 Living Trade Handbooks + 8 Source Contracts / PI / PL / B/L Docs",
        },
        caption: {
          zh: "工厂脏 Excel 一键「入库即洗」，合同、PI、装箱单、提单草稿并发核验标红净重差异与 HS Code 错位，点击直跳 PDF 原页。",
          en: "Cleans messy factory spreadsheets on ingest and audits Contract, PI, Packing List, and B/L drafts in parallel—flagging weight and HS Code mismatches with page jumps.",
        },
        plugins: ["ext-matrix-extractor", "ext-office-tools"],
      },
      {
        id: "trade-external-portal",
        src: "/screenshots/fitouts/foreign-trade/05-trade-external-portal.webp",
        shortLabel: { zh: "买家免登录对账", en: "Buyer Portal" },
        roleLabel: { zh: "无痕免登录 · Hans GmbH", en: "Passwordless · Hans GmbH" },
        title: {
          zh: "7 天限时免登录对账与电子签认页（带 SHA-256 防篡改指纹）",
          en: "7-Day Passwordless Buyer Reconciliation & E-Sign Portal",
        },
        caption: {
          zh: "德国买家零注册打开链接即可核对 SO-2026-088 船名提单、4 行货品与 $60,480 尾款并在线签认，白名单字段严格剥离内部底价与同事备注。",
          en: "Overseas buyers verify B/L details, line items, and outstanding balance without an account while allowlist redaction strips all internal costs and staff notes.",
        },
        plugins: ["ext-external-portal"],
      },
      {
        id: "trade-ceo-cockpit",
        src: "/screenshots/fitouts/foreign-trade/06-trade-ceo-cockpit.webp",
        shortLabel: { zh: "老板真实毛利驾驶舱", en: "CEO Margin Cockpit" },
        roleLabel: { zh: "老板晨报 · wangzong", en: "Executive Brief · wangzong" },
        title: {
          zh: "60 秒穿透真实净毛利、汇兑损益与逾期 L/C 催收优先级",
          en: "60-Second True Net Margin, FX Gain/Loss & Overdue Aging Cockpit",
        },
        caption: {
          zh: "精确到分的净收入、43.08% 真实净毛利、逾期应收红灯与按大区/客户/产品线穿透柱状图，终结老板月底盲算。",
          en: "Integer-cent net revenue, 43.08% true net margin, overdue receivable red flags, and regional/SKU drill-downs eliminate month-end blind spots.",
        },
        plugins: ["ext-ceo-cockpit"],
      },
    ],
    roles: [
      {
        persona: { zh: "一线业务员 · 陈明（欧美组）", en: "Sales Rep · Chen Ming (EU)" },
        attrs: "role: member · regions: [EU]",
        visible: {
          zh: "仅 EU 区客户/报价/订单、对外指导卖价、公开活手册与本区单证",
          en: "EU customers, quotes, orders, catalog guide prices, and public handbooks only",
        },
        blocked: {
          zh: "工厂含税底价、真实净利、客户授信底线、工厂返点、ME/SEA 全部订单",
          en: "Factory base costs, true net profit, credit limits, supplier rebates, all ME/SEA orders",
        },
      },
      {
        persona: { zh: "外贸主管 · 林静（业务经理）", en: "Sales Manager · Lin Jing" },
        attrs: "role: sales_manager · regions: [EU, ME, SEA]",
        visible: {
          zh: "全三大区客户与订单、预估锁汇毛利率、≤15% 特批折扣审批、矩阵审单",
          en: "All 3 regions, estimated FX margins, <=15% discount approvals, matrix doc audits",
        },
        blocked: {
          zh: "全厂真实净利总表、老板财务驾驶舱、业务员离职原子交接终审权",
          en: "Firm-wide true net profit ledger, CEO cockpit, final atomic handover sign-off",
        },
      },
      {
        persona: { zh: "老板 / 管理员 · 王总", en: "CEO / Admin · Boss Wang" },
        attrs: "role: admin · regions: [*]",
        visible: {
          zh: "全量 7 表与全部敏感底价/净利、HITL 终审、老板驾驶舱、离职一键交接",
          en: "Full 7 tables, unmasked cost & profit ledgers, final HITL sign-off, CEO cockpit, handovers",
        },
        blocked: {
          zh: "无数据限制；全部高危审批与交接动作强制写入不可篡改审计账本",
          en: "Unrestricted; every privileged action writes to the immutable audit ledger",
        },
      },
      {
        persona: { zh: "海外买家 · Hans（免登录）", en: "Overseas Buyer · Hans" },
        attrs: "HMAC-SHA256 7-Day Portal Token",
        visible: {
          zh: "仅己方单票订单的船名提单、装箱明细、应付尾款与在线签认存证",
          en: "Own order shipment details, line items, outstanding balance, and e-sign receipt",
        },
        blocked: {
          zh: "彻底隔离所有内部表、工厂底价、其他客户信息与内部同事备注（whisper）",
          en: "Zero access to internal tables, factory costs, other buyers, or internal notes",
        },
      },
    ],
    overlaySummary: {
      zh: "80% 为 B2B 外贸行业通用骨架（7 表 + 9 对象本体 + 4 受控动作 + OSP/PSP），剩下 20% 细分品类字段与毛利红线通过 L5 Tenant Overlay 在 1–2 天内完成换皮，后续商业版本升级永不覆盖。",
      en: "80% is a universal B2B export backbone (7 tables, 9 ontology types, 4 governed actions, OSP/PSP). The remaining 20% vertical schema and margin rules live in L5 Tenant Overlay—tailored in 1–2 days and preserved across every upgrade.",
    },
    overlayVariants: [
      {
        industry: { zh: "汽配出口", en: "Auto Parts" },
        fields: { zh: "OE 码 · 适配车型年份 · PPAP 等级 · 质保月数", en: "OE number · Vehicle fitment · PPAP level · Warranty" },
        rules: { zh: "标准件毛利 ≥16%，开模件 ≥25%；锁汇 21 天；核验 CO / E-Mark", en: "Margin >=16% (tooling >=25%), 21-day FX lock, CO/E-Mark check" },
        leadTime: { zh: "1–1.5 人天", en: "1–1.5 days" },
      },
      {
        industry: { zh: "服装纺织", en: "Apparel & Textile" },
        fields: { zh: "款号 · 色号尺码矩阵 · 面料克重 · 洗水标", en: "Style no. · Color/size matrix · Fabric GSM · Wash care" },
        rules: { zh: "大货毛利 ≥14%，打样负毛利必审；核验成分与税则一致", en: "Bulk margin >=14%, sample exception HITL, fiber-to-HS audit" },
        leadTime: { zh: "1–1.5 人天", en: "1–1.5 days" },
      },
      {
        industry: { zh: "机械设备", en: "Heavy Machinery" },
        fields: { zh: "机型 · 电压频率 · 非标选配 BOM · 安装天数", en: "Model · Voltage/Hz · Custom BOM · Commissioning days" },
        rules: { zh: "整机毛利 ≥22%，30/50/20 分期收款；核验 IPPC 熏蒸与 CE/UL", en: "Margin >=22%, 30/50/20 milestones, IPPC/CE/UL verification" },
        leadTime: { zh: "1.5–2 人天", en: "1.5–2 days" },
      },
    ],
    deliveryCycle: {
      zh: "1–2 周原厂 FDE 私有化交付（含历史脏表入库即洗、4 角色压测与试运行验收）",
      en: "1–2 week FDE on-premise rollout (dirty-sheet migration, 4-role red-team eval, and go-live sign-off)",
    },
    hardwareSpec: {
      zh: "2 vCPU / 4 GiB RAM 起步即可流畅运行，零 GPU 强依赖，支持纯内网气隙 U 盘验签导入",
      en: "Starts on 2 vCPU / 4 GiB RAM with zero GPU requirement; supports air-gapped USB signature import",
    },
    demoMailSubject: {
      zh: "预约 1 对 1 演示：FDBase 1 号外贸商业精装样板房",
      en: "Book 1-on-1 Demo: FDBase Foreign Trade Commercial Fit-Out",
    },
    quoteMailSubject: {
      zh: "咨询商业授权与报价：FDBase 1 号外贸精装包 (.fdbpkg)",
      en: "Commercial Licensing Inquiry: FDBase Foreign Trade Fit-Out (.fdbpkg)",
    },
  },

  "law-firm": {
    slug: "law-firm",
    badge: {
      zh: "商业精装样板房 02 · 签名 .fdbpkg",
      en: "Commercial Fit-Out 02 · Signed .fdbpkg",
    },
    heroCoverSrc: "/screenshots/fitouts/law-firm/06-law-ceo-cockpit.webp",
    demoCompany: {
      zh: "实机示范环境：浙江东海明诚律师事务所（虚构 45 人商事综合所 · LIT / CORP / IP_INTL 三组隔离）",
      en: "Live showcase dataset: Zhejiang Donghai Mingcheng Law Firm (fictional 45-lawyer firm · LIT / CORP / IP_INTL walls)",
    },
    positioningLead: {
      zh: "不是案源营销工具，更不是把客户绝密卷宗传上公有云的通用聊天机器人——部署在律所自己机房里的零信任智能办案样板房，死守案件组物理防串权、利益冲突拦截、批量合同逐页溯源、法定审限防漏与律师离职零漏庭交接。",
      en: "Not a legal lead-gen tool or a public-cloud chatbot uploading confidential dossiers—an on-premise zero-trust legal operations Fit-Out enforcing Chinese-wall group isolation, conflict-of-interest gates, page-cited batch contract auditing, P0 statutory deadline alerts, and zero-miss departure handovers.",
    },
    notList: [
      { zh: "绝不将客户绝密卷宗上传第三方公有云，数据 100% 留所内机房", en: "Zero confidential dossiers leave your server—100% on-premise" },
      { zh: "不做案源短视频投放，聚焦执业风控、尽调效率与管委会经营", en: "Focused strictly on legal risk control, DD speed, and partner economics" },
    ],
    painTags: [
      { zh: "案件组物理防串权", en: "Chinese-wall OSP" },
      { zh: "直接利冲硬拦截", en: "Conflict HITL block" },
      { zh: "4 PDF 尽调页码溯源", en: "Page-cited DD matrix" },
      { zh: "P0 审限续封红灯", en: "P0 deadline calendar" },
      { zh: "离职零漏庭交接", en: "Zero-miss handover" },
    ],
    screenshots: [
      {
        id: "law-matters-deadlines",
        src: "/screenshots/fitouts/law-firm/01-law-matters-deadlines.webp",
        shortLabel: { zh: "在办案件与 6 表", en: "Matters & 6 Tables" },
        roleLabel: { zh: "管委会主任视角 · luzhuren", en: "Managing Partner · luzhuren" },
        title: {
          zh: "全所在办案件与非诉项目台账（跨 LIT / CORP / IP_INTL 三大隔离组）",
          en: "Firm-Wide Active Matters & Non-Litigation Ledger (LIT / CORP / IP_INTL)",
        },
        caption: {
          zh: "顶部贯通客户、案件、审限、尽调审查、工时回款与利冲 6 张强类型表，多视图联动追踪 18 宗在办案件全生命周期。",
          en: "Links 6 strongly-typed tables—clients, matters, statutory deadlines, DD reviews, time/billing, and conflict checks—across 18 active matters.",
        },
        plugins: ["plugin-tables-pro", "ext-ambient-capture"],
      },
      {
        id: "law-osp-isolation",
        src: "/screenshots/fitouts/law-firm/02-law-osp-isolation.webp",
        shortLabel: { zh: "案件组物理防串权", en: "Chinese-Wall OSP" },
        roleLabel: { zh: "诉讼主办律师 · zhouyi (LIT)", en: "Litigation Counsel · zhouyi" },
        title: {
          zh: "案件组物理零串权（OSP）+ 合伙人分成与小时费率剥敏（PSP）",
          en: "Physical Chinese-Wall Isolation (OSP) + Partner Split Masking (PSP)",
        },
        caption: {
          zh: "切换至诉讼部律师周毅后，仅见 LIT 隔离组 6 宗诉讼案；并购绝密案 CORP-2026-019、涉外知产案、合伙人分成及客户敏感电话彻底不可见。",
          en: "Litigation counsel Zhou Yi sees only 6 LIT cases; confidential M&A deal CORP-2026-019, IP matters, partner splits, and restricted phone numbers are physically hidden.",
        },
        plugins: ["plugin-tables-pro"],
      },
      {
        id: "law-conflict-hitl",
        src: "/screenshots/fitouts/law-firm/03-law-conflict-hitl.webp",
        shortLabel: { zh: "利冲拦截与 HITL", en: "Conflict HITL Gate" },
        roleLabel: { zh: "主任风控审批台 · luzhuren", en: "Risk Approval · luzhuren" },
        title: {
          zh: "直接利益冲突硬拦截、风险代理超 15% 折扣与离职交接 L1 审批",
          en: "Direct Conflict Hard Block, Contingency Fee & Departure Handover HITL",
        },
        caption: {
          zh: "新案相对方命中常法客户全资子公司（标的 ¥420 万）自动红标挂起；无书面豁免函硬拒绝，风险代理与律师离职交接必经主任拍板。",
          en: "Flags an incoming matter opposing an active retainer client's subsidiary (CNY 4.2M), blocking intake without a signed waiver while gating contingency fees and handovers.",
        },
        plugins: ["ext-atomic-handover", "channel-wechat-clawbot"],
      },
      {
        id: "law-kb-dossiers",
        src: "/screenshots/fitouts/law-firm/04-law-kb-dossiers.webp",
        shortLabel: { zh: "律所活知识馆与卷宗", en: "Living KB & Dossiers" },
        roleLabel: { zh: "卷宗与尽调中枢", en: "Dossiers & DD Hub" },
        title: {
          zh: "3 本执业白盒活手册 + 8 份合同/并购尽调原件与逐页溯源审查",
          en: "3 Legal Playbooks + 8 Source Contracts / M&A DD PDFs with Page Anchors",
        },
        caption: {
          zh: "批量审查商事合同与并购尽调三件套，10 秒标红无限连带回购、控制权变更 15 日解约、专利 45 天到期与 30% 违约金并锚定 PDF 原页。",
          en: "Audits commercial contracts and M&A DD packages in parallel, flagging unlimited buyback, 15-day change-of-control lease termination, and 45-day IP expiry with page anchors.",
        },
        plugins: ["ext-matrix-extractor", "ext-office-tools"],
      },
      {
        id: "law-client-portal",
        src: "/screenshots/fitouts/law-firm/05-law-client-portal.webp",
        shortLabel: { zh: "委托人免登录门户", en: "Client Intake Portal" },
        roleLabel: { zh: "无痕免登录 · 委托人张总", en: "Passwordless · Client GC" },
        title: {
          zh: "委托人限时免登录证据清单上传与律师函电子签认页",
          en: "Passwordless Client Evidence Checklist & Demand-Letter E-Sign Portal",
        },
        caption: {
          zh: "委托人零注册查看 CORP-2026-012 标的与 18 天诉讼时效红线、按清单上传证据并签认律师函（带 SHA-256 指纹），彻底屏蔽所内讨论与工时成本。",
          en: "Clients submit checklist evidence and e-sign legal notices without registration (with SHA-256 integrity hash), physically isolating internal strategy notes and hourly billing.",
        },
        plugins: ["ext-external-portal"],
      },
      {
        id: "law-ceo-cockpit",
        src: "/screenshots/fitouts/law-firm/06-law-ceo-cockpit.webp",
        shortLabel: { zh: "管委会创收与审限", en: "Partner Cockpit" },
        roleLabel: { zh: "管委会晨报 · luzhuren", en: "Committee Brief · luzhuren" },
        title: {
          zh: "60 秒掌握全所真实创收、逾期律师费账龄与 7 天内 P0 审限红灯",
          en: "60-Second Firm Revenue, Overdue Legal Fees & 7-Day P0 Deadline Cockpit",
        },
        caption: {
          zh: "净收入 ¥318.5 万、真实净毛利 49.26%、逾期律师费 ¥52 万与开庭/保全续封 P0 督办同屏呈现，管委会决策有据可查。",
          en: "Surfaces CNY 3.185M revenue, 49.26% true net margin, CNY 520K overdue legal fees, and imminent P0 court/preservation deadlines in one executive cockpit.",
        },
        plugins: ["ext-ceo-cockpit"],
      },
    ],
    roles: [
      {
        persona: { zh: "诉讼主办律师 · 周毅", en: "Litigation Counsel · Zhou Yi" },
        attrs: "role: member · matter_groups: [LIT]",
        visible: {
          zh: "仅 LIT 组在办诉讼案、本组审限日历、本组卷宗原件与所内公开活手册",
          en: "LIT litigation matters, deadlines, dossiers, and public firm playbooks only",
        },
        blocked: {
          zh: "CORP 绝密并购案（CORP-2026-019）与卷宗、IP_INTL 案、合伙人分成、小时费率与客户敏感电话",
          en: "Confidential M&A deal CORP-2026-019 & dossiers, IP_INTL matters, partner splits, hourly rates, client phones",
        },
      },
      {
        persona: { zh: "并购部合伙人 · 沈岚", en: "M&A Partner · Shen Lan" },
        attrs: "role: partner · matter_groups: [CORP, IP_INTL]",
        visible: {
          zh: "CORP / IP_INTL 全量案卷、团队工时费率、≤15% 费用审批、潜在利冲初审",
          en: "CORP & IP_INTL dossiers, team hourly rates, <=15% discounts, initial conflict review",
        },
        blocked: {
          zh: "LIT 隔离诉讼案、全所真实净创收总表、律师离职原子交接终审权",
          en: "Isolated LIT cases, firm-wide true margin ledger, final departure handover approval",
        },
      },
      {
        persona: { zh: "管委会主任 · 陆主任", en: "Managing Partner · Director Lu" },
        attrs: "role: admin · matter_groups: [LIT, CORP, IP_INTL]",
        visible: {
          zh: "全所 6 表与全部敏感创收/分成、风险代理与离职终审、管委会驾驶舱",
          en: "All 6 tables, unmasked splits & margins, contingency/handover approvals, partner cockpit",
        },
        blocked: {
          zh: "无数据限制；全部利冲放行、折扣与交接动作写入不可篡改审计账本",
          en: "Unrestricted; every conflict clearance, discount, and handover is immutably audited",
        },
      },
      {
        persona: { zh: "委托人法务总监 · 张总（免登录）", en: "Client GC · Mr. Zhang" },
        attrs: "HMAC-SHA256 7-Day Portal Token",
        visible: {
          zh: "仅己方案件的证据/尽调材料上传清单、律师函草稿确认与电子签认",
          en: "Own matter evidence checklist, draft demand letter review, and e-sign receipt",
        },
        blocked: {
          zh: "彻底隔离律所内部表、其他客户案件、内部办案讨论（whisper）与工时/分成",
          en: "Zero access to internal tables, other clients, strategy whispers, or billing splits",
        },
      },
    ],
    overlaySummary: {
      zh: "80% 为综合/商事律所通用骨架（6 表 + 2 VFS 卷宗 + 4 风控动作 + 三组防串权），破产管理人、涉外仲裁、刑事辩护等 20% 专项字段通过 L5 Tenant Overlay 1–2 天定制，升级永不覆盖。",
      en: "80% covers commercial & full-service firm operations (6 tables, 2 VFS dossier types, 4 governed actions, 3-group Chinese walls). Specialty workflows are tailored in 1–2 days via L5 Tenant Overlay and survive every upgrade.",
    },
    overlayVariants: [
      {
        industry: { zh: "破产管理人", en: "Bankruptcy Admin" },
        fields: { zh: "接管资产估值 · 债权人户数 · 债权审核状态 · 破字号", en: "Estate value · Creditor count · Claim status · Case no." },
        rules: { zh: "债权申报、一债会与重整计划 6 个月红线 30/15/7 天升级", en: "30/15/7-day escalations for filing, meetings & 6-month plan" },
        leadTime: { zh: "1.5–2 人天", en: "1.5–2 days" },
      },
      {
        industry: { zh: "涉外仲裁", en: "Cross-Border Arb." },
        fields: { zh: "仲裁地（HK/SG）· 准据法 · HKIAC/SIAC 规则 · 工作语言", en: "Seat (HK/SG) · Governing law · HKIAC/SIAC rules · Lang" },
        rules: { zh: "组庭、答辩与裁决承认执行多时区双语审限预警", en: "Multi-timezone bilingual deadlines for pleadings & awards" },
        leadTime: { zh: "1.5–2 人天", en: "1.5–2 days" },
      },
      {
        industry: { zh: "刑事辩护会见", en: "Criminal Defense" },
        fields: { zh: "看守所 · 办案阶段 · 羁押到期日 · 取保状态", en: "Detention site · Stage · Custody expiry · Bail status" },
        rules: { zh: "37 天黄金救援期、审查起诉与 10 日上诉期强 P0 红灯", en: "37-day detention window & 10-day appeal P0 alerts" },
        leadTime: { zh: "1–1.5 人天", en: "1–1.5 days" },
      },
    ],
    deliveryCycle: {
      zh: "1–2 周原厂 FDE 律所机房私有化交付（含常法客户与相对方入库、防串权红队评测与全所培训）",
      en: "1–2 week FDE on-premise firm rollout (retainer/opposing import, Chinese-wall red-team eval, and training)",
    },
    hardwareSpec: {
      zh: "2 vCPU / 4 GiB RAM 起步即可部署在律所自有服务器，支持高保密专网断网验签安装",
      en: "Starts on 2 vCPU / 4 GiB RAM on your own firm server; supports air-gapped offline signature install",
    },
    demoMailSubject: {
      zh: "预约 1 对 1 演示：FDBase 2 号律所零信任商业精装样板房",
      en: "Book 1-on-1 Demo: FDBase Law Firm Zero-Trust Commercial Fit-Out",
    },
    quoteMailSubject: {
      zh: "咨询商业授权与报价：FDBase 2 号律所精装包 (.fdbpkg)",
      en: "Commercial Licensing Inquiry: FDBase Law Firm Fit-Out (.fdbpkg)",
    },
  },

  "interior-renovation": {
    slug: "interior-renovation",
    badge: {
      zh: "商业精装样板房 03 · 签名 .fdbpkg",
      en: "Commercial Fit-Out 03 · Signed .fdbpkg",
    },
    heroCoverSrc: "/screenshots/fitouts/interior-renovation/06-reno-ceo-cockpit.webp",
    demoCompany: {
      zh: "实机示范环境：杭州筑境空间装饰工程有限公司（虚构 65 人全案整装 & 工装 · WEST_RES / BINJIANG_RES / COMM 三片区隔离）",
      en: "Live showcase dataset: Hangzhou Zhujing Space Interior Design & Build Co., Ltd. (fictional 65-staff firm · 3 regional walls)",
    },
    positioningLead: {
      zh: "不是获客投流软件，也不是 3D 渲染工具——面向 20–300 人全案家装与商业工装企业的多工地管控商业精装样板房，把现场增项核价与业主免登录签认（未签不动工）、图纸 vs 预算查漏与主材底价剥敏、多工地施工甘特、单工地动态真实毛利与设计师离职交接全闭环锁死在自有服务器。",
      en: "Not a lead-gen ad tool or 3D renderer—an on-premise multi-site operations Fit-Out for 20–300 staff residential turnkey and commercial fit-out contractors, enforcing signed change orders before work starts, blueprint-vs-BOQ omission checks, factory cost masking, multi-site Gantt scheduling, per-site true net profit, and atomic designer handovers.",
    },
    notList: [
      { zh: "不做短视频投流或 3D 渲染，专攻多工地交付、主材毛利与防扯皮", en: "Focused strictly on multi-site execution, material margin, and dispute prevention" },
      { zh: "不把主材工厂底价与客户资料传上公有云，100% 装企自有服务器私有化", en: "Factory supplier floor costs & owner records stay 100% on your own server" },
    ],
    painTags: [
      { zh: "现场增项免登录签认", en: "Signed change orders" },
      { zh: "主材工厂底价剥敏", en: "Supplier cost masking" },
      { zh: "多工地施工甘特防窝工", en: "Multi-site Gantt" },
      { zh: "图纸 vs 预算防漏项", en: "BOQ omission audit" },
      { zh: "单工地真实毛利穿透", en: "Per-site net margin" },
    ],
    screenshots: [
      {
        id: "reno-projects-gantt",
        src: "/screenshots/fitouts/interior-renovation/01-reno-projects-gantt.webp",
        shortLabel: { zh: "多工地甘特排期", en: "Multi-Site Gantt" },
        roleLabel: { zh: "老板全量视角 · zhouzong", en: "CEO Full View · zhouzong" },
        title: {
          zh: "多工地施工节点与甘特排期（18 个在施工地 · 延期与缺料红灯预警）",
          en: "Multi-Site Construction Milestones & Gantt Schedule (18 Active Sites)",
        },
        caption: {
          zh: "ext-pm 与多维表同源联动城西/滨江/商业工装三大片区水电、泥木、油漆、安装全工序，延期 ≥ 3 天或主材未齐套自动标红升级防窝工。",
          en: "Synchronizes ext-pm Gantt schedules with material readiness across West, Binjiang, and Commercial sites—auto-escalating 3+ day delays in red.",
        },
        plugins: ["ext-pm", "ext-ambient-capture"],
      },
      {
        id: "reno-osp-psp",
        src: "/screenshots/fitouts/interior-renovation/02-reno-osp-psp-isolation.webp",
        shortLabel: { zh: "片区隔离与底价剥敏", en: "OSP/PSP Isolation" },
        roleLabel: { zh: "城西设计师视角 · zhaokai", en: "West Designer · zhaokai" },
        title: {
          zh: "片区工地物理隔离（OSP）+ 主材工厂底价与工地真实净利剥敏（PSP）",
          en: "Regional Site Isolation (OSP) + Supplier Cost & Margin Masking (PSP)",
        },
        caption: {
          zh: "切换至城西家装设计师赵凯后，台账实时收敛至 WEST_RES 6 个本片区工地；滨江/商业工装项目、工厂主材底价及单工地真实成本毛利彻底不可见。",
          en: "Switching to West Residential designer Zhao Kai narrows views strictly to 6 WEST_RES sites while physically stripping factory base costs and net site margins.",
        },
        plugins: ["ext-pm"],
      },
      {
        id: "reno-change-order-hitl",
        src: "/screenshots/fitouts/interior-renovation/03-reno-change-order-hitl.webp",
        shortLabel: { zh: "增项与采购 HITL", en: "Change-Order HITL" },
        roleLabel: { zh: "老板审批台 · zhouzong", en: "Executive Queue · zhouzong" },
        title: {
          zh: "≥¥20,000 现场增项核价、超预算主材采购与离职交接 L1 审批工作台",
          en: "L1 HITL Approval Gate for >=CNY 20K Change Orders, Procurement & Handovers",
        },
        caption: {
          zh: "城西翡翠城 ¥26,800 增项单 CO-2026-018、爱格高定柜 ¥57,120 超预算采购与赵凯离职原子交接全部确定性挂起，周总先核毛利底线再批复放行。",
          en: "Change order CO-2026-018 (CNY 26,800), over-budget Egger cabinetry PO (CNY 57,120), and designer departure handover pause for executive margin & risk sign-off.",
        },
        plugins: ["ext-atomic-handover", "channel-wechat-clawbot"],
      },
      {
        id: "reno-kb-blueprints",
        src: "/screenshots/fitouts/interior-renovation/04-reno-kb-blueprints.webp",
        shortLabel: { zh: "装企活知识馆与图纸", en: "Craft KB & Blueprints" },
        roleLabel: { zh: "图纸与工艺中枢", en: "Blueprints & Craft KB" },
        title: {
          zh: "3 本白盒施工工艺/防漏项活手册 + 8 份图纸/报价/消防规范原件",
          en: "3 Living Craft & BOQ Handbooks + 8 Seeded Drawings, Budgets & Fire Specs",
        },
        caption: {
          zh: "主材商合并单元格脏报价 Excel 一键入库即洗；图纸清单 vs 对客预算并发核对 10 秒揪出漏算 26 个强弱电点位与 8.5 ㎡ 定制柜，防施工倒贴钱。",
          en: "Cleans messy supplier spreadsheets on ingest and audits drawings vs quotes in parallel—catching 26 missing electrical points and 8.5 sqm millwork omissions in seconds.",
        },
        plugins: ["ext-matrix-extractor", "ext-office-tools"],
      },
      {
        id: "reno-owner-portal",
        src: "/screenshots/fitouts/interior-renovation/05-reno-owner-portal.webp",
        shortLabel: { zh: "业主免登录签认", en: "Owner E-Sign Portal" },
        roleLabel: { zh: "无痕免登录 · 业主陈女士", en: "Passwordless · Homeowner" },
        title: {
          zh: "业主手机 7 天限时免登录增项与水电阶段验收电子签认页",
          en: "7-Day Passwordless Homeowner Change-Order & Inspection E-Sign Portal",
        },
        caption: {
          zh: "业主零注册核对 CO-2026-018 拆飘窗与无主灯 3 行明细及 ¥26,800 总价并电子签认（带 SHA-256 防篡改指纹），白名单彻底屏蔽主材底价与内部备注。",
          en: "Homeowners verify itemized scope and CNY 26,800 total with SHA-256 tamper-evident proof without registering—factory base costs and internal notes never appear.",
        },
        plugins: ["ext-external-portal"],
      },
      {
        id: "reno-ceo-cockpit",
        src: "/screenshots/fitouts/interior-renovation/06-reno-ceo-cockpit.webp",
        shortLabel: { zh: "单工地真实毛利驾驶舱", en: "Per-Site CEO Cockpit" },
        roleLabel: { zh: "老板晨报 · zhouzong", en: "Executive Brief · zhouzong" },
        title: {
          zh: "60 秒穿透 18 个在施工地动态真实净毛利与 30/30/30/10 工程款逾期",
          en: "60-Second Per-Site True Net Margin & 30/30/30/10 Receivables Cockpit",
        },
        caption: {
          zh: "18 工地净收入 ¥1,712.14 万、真实净毛利 ¥494.09 万（28.86%）、逾期应收 ¥127.8 万与 3 项延期告警同屏穿透，终结竣工才算账的盲区。",
          en: "Surfaces CNY 17.12M revenue, CNY 4.94M true net profit (28.86%), CNY 1.278M overdue milestones, and 3 delayed sites in real time.",
        },
        plugins: ["ext-ceo-cockpit"],
      },
    ],
    roles: [
      {
        persona: { zh: "城西家装设计师 · 赵凯", en: "West Designer · Zhao Kai" },
        attrs: "role: member · regions: [WEST_RES]",
        visible: {
          zh: "仅 WEST_RES 本片区工地与对客报价、自有客户电话、施工甘特与白盒工艺手册",
          en: "WEST_RES sites, client quotes, own client phone, schedules, and craft handbooks only",
        },
        blocked: {
          zh: "主材工厂底价、单工地真实成本与净毛利、增项内部成本、同事客户电话与滨江/工装全部工地",
          en: "Factory supplier base costs, site true costs/margins, colleague client phones, and all BINJIANG_RES/COMM sites",
        },
      },
      {
        persona: { zh: "工程总监 · 吴工", en: "Engineering Director · Wu Gong" },
        attrs: "role: engineering_director · regions: [WEST_RES, BINJIANG_RES, COMM]",
        visible: {
          zh: "全三大片区施工甘特、延期红灯升级、增项内部核价与采购变更初审",
          en: "Firm-wide 3-region Gantt schedules, delay escalations, change-order & PO review",
        },
        blocked: {
          zh: "单工地真实总成本与公司净毛利总账、主材工厂采购底价、设计师离职原子交接终审权",
          en: "Firm-wide site net profit ledger, factory floor purchase prices, and final handover approval",
        },
      },
      {
        persona: { zh: "总经理 / 老板 · 周总", en: "CEO / Owner · Boss Zhou" },
        attrs: "role: owner / admin · regions: [WEST_RES, BINJIANG_RES, COMM]",
        visible: {
          zh: "全量 6 表与全部主材底价/单工地真实净毛利、L1 审批终审、单工地驾驶舱与离职一键交接",
          en: "All 6 tables, unmasked supplier costs & per-site margins, executive cockpit, and final HITL approvals",
        },
        blocked: {
          zh: "无数据限制；全部高危增项、超预算采购与离职交接强制写入不可篡改审计账本",
          en: "Unrestricted; every privileged change order, PO exception, and handover is immutably audited",
        },
      },
      {
        persona: { zh: "业主 · 陈女士（免登录）", en: "Homeowner · Ms. Chen" },
        attrs: "HMAC-SHA256 7-Day Portal Token",
        visible: {
          zh: "仅己方工地 CO-2026-018 增项明细、水电/泥木阶段验收单与电子签认存证",
          en: "Own site change-order line items, stage acceptance checklist, and SHA-256 e-sign receipt",
        },
        blocked: {
          zh: "彻底隔离所有内部表、主材商采购底价、工长结算价与其他业主工地信息",
          en: "Zero access to internal tables, factory supplier costs, foreman payouts, or other sites",
        },
      },
    ],
    overlaySummary: {
      zh: "80% 为全案家装与商业工装通用骨架（6 表 + ext-pm 多工地甘特 + 4 受控动作 + OSP/PSP），餐饮连锁门店、医疗洁净室、办公精装等 20% 专有验收字段与合规红线经 L5 Tenant Overlay 1–2 天换皮，后续商业版本升级永不覆盖。",
      en: "80% is a universal residential & commercial fit-out backbone (6 tables, ext-pm multi-site Gantt, 4 governed actions, OSP/PSP). The remaining 20% vertical compliance rules live in L5 Tenant Overlay—tailored in 1–2 days and preserved across every upgrade.",
    },
    overlayVariants: [
      {
        industry: { zh: "餐饮连锁门店", en: "Restaurant Chains" },
        fields: { zh: "门店编码 · 隔油池/排烟规格 · 燃气验收状态 · 强制开业红线日", en: "Store code · Grease trap/exhaust · Gas permit · Opening date" },
        rules: { zh: "排烟环保不达标阻断竣工；单店超预算 ≥8% 强触发总部审批", en: "Exhaust/gas compliance gate; >=8% store budget variance HITL" },
        leadTime: { zh: "1–1.5 人天", en: "1–1.5 days" },
      },
      {
        industry: { zh: "医疗洁净室 / 诊所", en: "Medical Cleanrooms" },
        fields: { zh: "百级/万级洁净度 · 空调正负压差 · 铅防护验收 · 第三方检测 URI", en: "ISO cleanroom class · HVAC pressure · Shielding · Lab cert URI" },
        rules: { zh: "洁净度/防辐射第三方报告缺失禁止进竣工结算；质保延长至 8 年", en: "Blocks closeout without lab report; extends hidden-works warranty to 8 yrs" },
        leadTime: { zh: "1.5–2 人天", en: "1.5–2 days" },
      },
      {
        industry: { zh: "写字楼办公精装", en: "Commercial Offices" },
        fields: { zh: "写字楼物业 · 消防备案号 · 夜间静音施工窗 · LEED 环保等级", en: "Property mgmt · Fire permit no. · Quiet hours · LEED grade" },
        rules: { zh: "强制 A 级不燃吊顶 + 22:00 夜间停噪；消防未备案禁止通电交付", en: "Class-A ceiling + 22:00 quiet cutoff; fire permit required before handover" },
        leadTime: { zh: "1–1.5 人天", en: "1–1.5 days" },
      },
    ],
    deliveryCycle: {
      zh: "1–2 周原厂 FDE 装企私有化交付（含脏报价底价表入库即洗、在施工地甘特迁移与 4 角色红队评测）",
      en: "1–2 week FDE on-premise contractor rollout (dirty supplier-quote ingest, active Gantt migration, and 4-role red-team eval)",
    },
    hardwareSpec: {
      zh: "2 vCPU / 4 GiB RAM 起步即可稳定支撑 20–300 人装企并发，支持纯内网气隙验签部署",
      en: "Starts on 2 vCPU / 4 GiB RAM for 20–300 staff contractors; supports air-gapped signed deployment",
    },
    demoMailSubject: {
      zh: "预约 1 对 1 演示：FDBase 3 号全案装修与工装商业精装样板房",
      en: "Book 1-on-1 Demo: FDBase Interior Design & Build Commercial Fit-Out",
    },
    quoteMailSubject: {
      zh: "咨询商业授权与报价：FDBase 3 号装企精装包 (.fdbpkg)",
      en: "Commercial Licensing Inquiry: FDBase Interior Renovation Fit-Out (.fdbpkg)",
    },
  },

  "oem-manufacturing": {
    slug: "oem-manufacturing",
    badge: {
      zh: "商业精装样板房 04 · 签名 .fdbpkg",
      en: "Commercial Fit-Out 04 · Signed .fdbpkg",
    },
    heroCoverSrc: "/screenshots/fitouts/oem-manufacturing/06-mfg-ceo-cockpit.webp",
    demoCompany: {
      zh: "实机示范工厂：宁波精工智造机电有限公司（虚构 120 人精密 OEM 工厂 · DIE_CAST / CNC_MACH / ASSEMBLY 三事业部隔离）",
      en: "Live showcase plant: Ningbo Precision Craft Electromechanical Mfg. Co., Ltd. (fictional 120-staff OEM · 3 unit walls)",
    },
    positioningLead: {
      zh: "不是动辄百万级、实施两年的重型 MES/ERP，也不是要把绝密图纸和 BOM 配方传上公有云的 SaaS——512MB 内存起步即可部署在工厂纯内网的离散制造与定制 OEM 精装样板房，死守图纸 BOM 不出厂、10 秒揪出旧版漏算工序、5 家供应商免登录防回扣比价、多产线排产防断料与老师傅排障活手册。",
      en: "Not a two-year heavy MES/ERP or a public-cloud SaaS uploading CAD drawings off-site—a plant-intranet Fit-Out starting at 512 MB RAM for 50–500 staff OEM/ODM factories, enforcing BOM revision auditing, raw-material cost masking, passwordless anti-kickback supplier bidding, multi-line Gantt kitting alerts, and veteran craft living playbooks.",
    },
    notList: [
      { zh: "不碰底层 PLC/SCADA 毫秒数采与重型财务总账，按需连接金蝶/用友/SAP", en: "No heavy PLC/SCADA or GL lock-in—syncs cleanly with Kingdee, Yonyou, or SAP" },
      { zh: "工程图纸、BOM 配方与原料采购底价 100% 留厂内服务器，零公有云上传", en: "CAD drawings, BOM recipes & raw-material floor costs stay 100% on your plant intranet" },
    ],
    painTags: [
      { zh: "BOM 版本防漏算", en: "BOM revision audit" },
      { zh: "原料与目标底价剥敏", en: "Material cost masking" },
      { zh: "供应商免登录防回扣", en: "Supplier RFQ portal" },
      { zh: "多产线甘特齐套预警", en: "Multi-line Gantt" },
      { zh: "单产线毛利与呆滞料", en: "Line margin & stock" },
    ],
    screenshots: [
      {
        id: "mfg-workorders-gantt",
        src: "/screenshots/fitouts/oem-manufacturing/01-mfg-workorders-gantt.webp",
        shortLabel: { zh: "多产线排产甘特", en: "Multi-Line Gantt" },
        roleLabel: { zh: "厂长全量视角 · chenchangzhang", en: "Plant CEO · chenchangzhang" },
        title: {
          zh: "多产线生产工单甘特排产与物料齐套率红灯预警（18 个在制批次）",
          en: "Multi-Line Production Work Orders, Gantt Schedule & Kit-Readiness Alerts",
        },
        caption: {
          zh: "ext-pm 与多维表同源联动压铸、CNC 机加工与总装三大事业部 18 批工单排期，齐套率不足、延期 ≥2 天或 IQC 抽检超差自动标红升级防停线。",
          en: "Links ext-pm Gantt schedules with kitting rates across Die-Casting, CNC, and Assembly lines—auto-escalating >=2-day delays and IQC line stops in red.",
        },
        plugins: ["ext-pm", "ext-ambient-capture"],
      },
      {
        id: "mfg-osp-psp",
        src: "/screenshots/fitouts/oem-manufacturing/02-mfg-osp-psp-isolation.webp",
        shortLabel: { zh: "事业部隔离与底价剥敏", en: "OSP/PSP Isolation" },
        roleLabel: { zh: "压铸部工艺员 · sungong", en: "Die-Cast Eng · sungong" },
        title: {
          zh: "事业部物理行级隔离（OSP）+ 原料采购底价与产线真实毛利剥敏（PSP）",
          en: "Plant-Unit Row Isolation (OSP) + Raw-Material & Line-Margin Masking (PSP)",
        },
        caption: {
          zh: "切换至压铸部孙工后，界面实时收敛至 DIE_CAST 6 条本事业部工单；CNC/总装工单、原料采购底价、内部目标底价及批次真实成本彻底不可见。",
          en: "Switching to die-casting engineer Sun Gong narrows tables strictly to 6 DIE_CAST orders while physically hiding CNC/Assembly records, raw-material costs, and net margins.",
        },
        plugins: ["ext-pm"],
      },
      {
        id: "mfg-procurement-hitl",
        src: "/screenshots/fitouts/oem-manufacturing/03-mfg-procurement-hitl.webp",
        shortLabel: { zh: "超目标价定点 HITL", en: "Procurement HITL" },
        roleLabel: { zh: "厂长审批台 · chenchangzhang", en: "Executive Queue · chenchangzhang" },
        title: {
          zh: "超目标价 12.6% 铝锭定点、新能源 OEM 年框与工艺师离职 L1 审批台",
          en: "L1 HITL Gate for Over-Target Supplier POs, OEM Annual Quotes & Handovers",
        },
        caption: {
          zh: "宏达铝业 SRFQ-2026-042 超内部目标价 12.6%（¥449,000）、星源新能源 OEM 年框毛利审批与孙工离职原子交接全部确定性挂起，厂长核验后放行。",
          en: "Hongda Aluminum quote SRFQ-2026-042 (+12.6% over target, CNY 449,000), EV OEM annual quote, and engineer handover deterministically pause for Plant Director sign-off.",
        },
        plugins: ["ext-atomic-handover", "channel-wechat-clawbot"],
      },
      {
        id: "mfg-kb-workshop",
        src: "/screenshots/fitouts/oem-manufacturing/04-mfg-kb-workshop.webp",
        shortLabel: { zh: "车间活知识馆与图纸", en: "Workshop KB & CAD" },
        roleLabel: { zh: "图纸与工艺活手册", en: "Drawings & Craft KB" },
        title: {
          zh: "3 本白盒车间排障/核价/IQC 活手册 + 8 份工程图纸 BOM 与质检原件",
          en: "3 Living Workshop Playbooks + 8 Indexed CAD BOM, Costing & IQC Source Docs",
        },
        caption: {
          zh: "15 年老师傅口述压铸模具拉伤排障经验与 5 家杂乱报价 Excel 一键入库即洗；图纸 Rev.C vs 核价单 10 秒揪出旧材质 ADC12-F、漏 2 道工序与铝锭低估 14.5%。",
          en: "Turns veteran die-casting voice notes and dirty 5-supplier Excel quotes into structured playbooks while flagging Rev.B/Rev.C spec drift and 2 omitted finishing ops in seconds.",
        },
        plugins: ["ext-matrix-extractor", "ext-office-tools"],
      },
      {
        id: "mfg-supplier-portal",
        src: "/screenshots/fitouts/oem-manufacturing/05-mfg-supplier-portal.webp",
        shortLabel: { zh: "供应商免登录比价", en: "Supplier RFQ Portal" },
        roleLabel: { zh: "无痕免登录 · 宏达铝业", en: "Passwordless · Hongda Aluminum" },
        title: {
          zh: "外协供应商 7 天限时免登录询比价与交期电子签认门户（防回扣）",
          en: "7-Day Passwordless Supplier Bidding & Delivery Sign-Off Portal",
        },
        caption: {
          zh: "宏达铝业零注册核对 SRFQ-2026-042 3 行物料阶梯报价与交期并电子签认（附 SHA-256 指纹），白名单物理屏蔽内部目标底价与其他 4 家竞品报价。",
          en: "Suppliers submit and e-sign tiered quotes with SHA-256 tamper-evident proof without registration—internal target floor prices and competing bids never leak.",
        },
        plugins: ["ext-external-portal"],
      },
      {
        id: "mfg-ceo-cockpit",
        src: "/screenshots/fitouts/oem-manufacturing/06-mfg-ceo-cockpit.webp",
        shortLabel: { zh: "单产线毛利与呆滞料", en: "Plant CEO Cockpit" },
        roleLabel: { zh: "厂长晨报 · chenchangzhang", en: "Plant Brief · chenchangzhang" },
        title: {
          zh: "60 秒穿透 18 批工单真实毛利、90 天呆滞料资金占用与逾期货款",
          en: "60-Second Per-Line True Net Margin, Stagnant Inventory & AR Cockpit",
        },
        caption: {
          zh: "净收入 ¥776.29 万、真实净毛利 ¥178.47 万（22.99%）、逾期应收 ¥132.53 万、90 天呆滞料占款 ¥16.51 万高危与 3 单延期告警一屏穿透。",
          en: "Surfaces CNY 7.76M net revenue, CNY 1.78M true net profit (22.99%), CNY 1.33M overdue OEM receivables, CNY 165K stagnant stock risk, and 3 delayed batches in real time.",
        },
        plugins: ["ext-ceo-cockpit"],
      },
    ],
    roles: [
      {
        persona: { zh: "压铸部工艺/核价员 · 孙工", en: "Die-Cast Engineer · Sun Gong" },
        attrs: "role: member · plant_units: [DIE_CAST]",
        visible: {
          zh: "仅 DIE_CAST 事业部工单、工艺定额、本部门图纸 BOM 与公开车间白盒活手册",
          en: "DIE_CAST work orders, BOM specs, unit drawings, and public workshop playbooks only",
        },
        blocked: {
          zh: "原料采购底价、内部目标底价、OEM 预估毛利、批次真实成本/净利与 CNC/总装全部工单图纸",
          en: "Raw-material floor costs, target costs, OEM/line net margins, and all CNC_MACH/ASSEMBLY records",
        },
      },
      {
        persona: { zh: "生产与供应链总监 · 马总监", en: "Ops & Supply-Chain Director · Ma" },
        attrs: "role: ops_director · plant_units: [DIE_CAST, CNC_MACH, ASSEMBLY]",
        visible: {
          zh: "全厂三大事业部排产甘特、齐套率与 IQC 异常、采购目标价核对与定点初审",
          en: "All 3 plant units, Gantt schedules, kitting & IQC alerts, target-cost checks, and PO reviews",
        },
        blocked: {
          zh: "原料采购底价总表、单产线真实总成本与公司净毛利总账、离职原子交接终审权",
          en: "Firm-wide BOM base-cost ledger, true line net profit ledger, and final handover approval",
        },
      },
      {
        persona: { zh: "总经理 / 厂长 · 陈厂长", en: "Plant Director / CEO · Boss Chen" },
        attrs: "role: owner / admin · plant_units: [DIE_CAST, CNC_MACH, ASSEMBLY]",
        visible: {
          zh: "全厂 6 表与全部原料底价/产线真实净利、L1 审批终审、呆滞料驾驶舱与离职一键交接",
          en: "All 6 tables, unmasked costs & per-line margins, executive cockpit, and final HITL authority",
        },
        blocked: {
          zh: "无数据限制；全部年框核价、超目标价定点与离职交接强制写入不可篡改审计账本",
          en: "Unrestricted; every OEM quote, over-target PO award, and handover is immutably audited",
        },
      },
      {
        persona: { zh: "外协代表 · 宏达铝业（免登录）", en: "Supplier Rep · Hongda Aluminum" },
        attrs: "HMAC-SHA256 7-Day Portal Token",
        visible: {
          zh: "仅己方 SRFQ-2026-042 询价物料明细、阶梯报价填报与交期电子签认存证",
          en: "Own SRFQ-2026-042 line items, tiered quote submission, and SHA-256 delivery receipt",
        },
        blocked: {
          zh: "彻底隔离所有厂内表、内部目标底价、其他 4 家竞品报价与内部同事备注",
          en: "Zero access to internal tables, target floor prices, competing bids, or staff notes",
        },
      },
    ],
    overlaySummary: {
      zh: "80% 为离散制造与 OEM/ODM 工厂通用骨架（6 表 + ext-pm 多产线甘特 + 3 事业部隔离 + 4 受控动作），注塑模具、医疗器械 UDI、食品批号追溯等 20% 专有工艺与合规字段经 L5 Tenant Overlay 1–2 天换皮，升级永不覆盖。",
      en: "80% is a universal discrete OEM/ODM factory backbone (6 tables, ext-pm multi-line Gantt, 3-unit walls, 4 governed actions). The remaining 20% vertical compliance rules live in L5 Tenant Overlay—tailored in 1–2 days and preserved across every upgrade.",
    },
    overlayVariants: [
      {
        industry: { zh: "注塑模具与精密塑料", en: "Injection Molding" },
        fields: { zh: "模具号 · 模穴数 · 成型周期（秒）· 模次寿命", en: "Mold ID · Cavity count · Cycle time (s) · Shot life" },
        rules: { zh: "模次寿命超 90% 自动触发保养工单；试模废品率 >5% 强触发总监审批", en: "Auto-maintenance alert at 90% shot life; >5% trial scrap HITL" },
        leadTime: { zh: "1–1.5 人天", en: "1–1.5 days" },
      },
      {
        industry: { zh: "医疗器械 OEM（UDI）", en: "Medical Device UDI" },
        fields: { zh: "器械 UDI 编码 · DHF 版本 · 灭菌批次 · 洁净室等级", en: "UDI DI · DHF rev · Sterile lot · Cleanroom class" },
        rules: { zh: "缺失 DHF 或灭菌报告阻断 OQC 放行；IQC 8D 闭环时限收紧至 24 小时", en: "Blocks OQC release without DHF/sterile cert; 24h IQC 8D SLA" },
        leadTime: { zh: "1.5–2 人天", en: "1.5–2 days" },
      },
      {
        industry: { zh: "食品 / 日化批号追溯", en: "Food & CPG Lots" },
        fields: { zh: "保质到期日 · 原料 COA 检验单 · 过敏原标签 · 冷链温控", en: "Expiry date · Raw COA URI · Allergen tags · Cold-chain temp" },
        rules: { zh: "原料 COA 缺失阻断投料；临期 ≤60 天原料自动转入呆滞与优先消耗红灯", en: "Blocks kitting without COA; <=60d expiry auto-flags priority use" },
        leadTime: { zh: "1–1.5 人天", en: "1–1.5 days" },
      },
    ],
    deliveryCycle: {
      zh: "1–2 周原厂 FDE 工厂内网私有化交付（含历史 BOM 脏表入库即洗、在制工单甘特迁移与 4 角色红队评测）",
      en: "1–2 week FDE plant-intranet rollout (dirty BOM/supplier Excel ingest, active Gantt migration, and 4-role red-team eval)",
    },
    hardwareSpec: {
      zh: "核心底座 512 MB RAM 即可拉起，推荐 2 vCPU / 4 GiB RAM 内网服务器，支持纯断网气隙 U 盘验签安装",
      en: "Core starts at 512 MB RAM (recommended 2 vCPU / 4 GiB RAM on plant intranet); supports air-gapped USB signed install",
    },
    demoMailSubject: {
      zh: "预约 1 对 1 演示：FDBase 4 号离散制造与定制 OEM 工厂商业精装样板房",
      en: "Book 1-on-1 Demo: FDBase Discrete Manufacturing & OEM Factory Fit-Out",
    },
    quoteMailSubject: {
      zh: "咨询商业授权与报价：FDBase 4 号离散制造精装包 (.fdbpkg)",
      en: "Commercial Licensing Inquiry: FDBase OEM Manufacturing Fit-Out (.fdbpkg)",
    },
  },
};
