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

export interface CommercialFitoutShowroom {
  slug: "trade" | "law-firm";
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

export const COMMERCIAL_SHOWROOMS: Readonly<Record<"trade" | "law-firm", CommercialFitoutShowroom>> = {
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
};
