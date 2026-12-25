export type Locale = "zh" | "en";

export interface ScreenshotAsset {
  id: string;
  lightSrc: string;
  darkSrc?: string;
  title: string;
  caption?: string;
  aspect?: "desktop" | "mobile";
}

export interface StageTab {
  id: string;
  label: string;
  screenshotId: string;
}

export interface ValueCard {
  id: "unify" | "guard" | "own";
  title: string;
  detail: string;
}

export interface DeployTab {
  id: "docker" | "systemd" | "helm" | "source";
  label: string;
  command: string;
}

export interface SolutionBridgeCard {
  slug: "trade" | "sales-crm" | "enterprise-kb";
  href: string;
  tag: string;
  title: string;
  detail: string;
  cta: string;
}

export interface SiteCopy {
  metaTitle: string;
  routeTitles: {
    home: string;
    extensions: string;
    solutions: string;
    solutionSlugs: Record<"trade" | "sales-crm" | "enterprise-kb", string>;
    playground: string;
    compare: string;
    compareSlugs: Record<"foundry" | "workflow" | "im", string>;
    download: string;
    architecture: string;
    security: string;
    changelog: string;
    fde: string;
    docs: string;
  };
  nav: {
    extensions: string;
    solutions: string;
    playground: string;
    compare: string;
    download: string;
    docs: string;
    architecture: string;
    security: string;
    changelog: string;
    fde: string;
    courses: string;
    mobileCoreGroup: string;
    mobileDeepDiveGroup: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    title: string;
    primaryCta: string;
    downloadCta: string;
    secondaryCtaPrefix: string;
    secondaryCtaSuffix: string;
    secondaryCta: string;
    inspectLabel: string;
    stageTabs: StageTab[];
  };
  valueCards: ValueCard[];
  solutionsStrip: {
    heading: string;
    viewAll: string;
    cards: SolutionBridgeCard[];
    playgroundBadge: string;
    playgroundTitle: string;
    playgroundDetail: string;
    playgroundCta: string;
    fdeBadge: string;
    fdeTitle: string;
    fdeDetail: string;
    fdeCta: string;
    academyCta: string;
  };
  surfacesSection: {
    execTitle: string;
    mobileTitle: string;
  };
  closingSection: {
    title: string;
    primaryCta: string;
    secondaryCta: string;
    securityCta: string;
  };
  deploySection: {
    copyLabel: string;
    copiedLabel: string;
    copyFailedLabel: string;
    tabs: DeployTab[];
  };
  footer: {
    taglinePrefix: string;
    taglineSuffix: string;
    license: string;
    columns: {
      product: string;
      engineering: string;
      ecosystem: string;
    };
    links: {
      extensions: string;
      solutions: string;
      playground: string;
      download: string;
      changelog: string;
      docs: string;
      architecture: string;
      security: string;
      compare: string;
      fde: string;
      courses: string;
      github: string;
      registryFeed: string;
    };
  };
  lightbox: {
    close: string;
    prev: string;
    next: string;
    lightView: string;
    darkView: string;
  };
  screenshots: Record<string, ScreenshotAsset>;
}

export const LINKS = {
  githubOrg: "https://github.com/fdbase",
  github: "https://github.com/fdbase/fdbase",
  desktop: "https://github.com/fdbase/desktop",
  desktopReleases: "https://github.com/fdbase/desktop/releases",
  ios: "https://github.com/fdbase/ios",
  android: "https://github.com/fdbase/android",
  registry: "https://github.com/fdbase/registry",
  registryFeed: "https://fdbase.com/registry/index.json",
  courses: "https://learn.fdbase.com",
  author: "https://chendahuang.com",
} as const;

export const GALLERY_ORDER: readonly string[] = [
  "hub-ai",
  "tables-grid",
  "approvals-workbench",
  "workflows-canvas",
  "meetings-sync",
  "dashboard-exec",
  "mobile-showcase",
];

export const COPY: Record<Locale, SiteCopy> = {
  zh: {
    metaTitle: "FDBase — 让 AI 真正帮公司干活",
    routeTitles: {
      home: "FDBase — 让 AI 真正帮公司干活",
      extensions: "生态目录 — FDBase",
      solutions: "行业精装样板 — FDBase",
      solutionSlugs: {
        trade: "外贸数据本体与报价精装 — FDBase 行业样板",
        "sales-crm": "全渠道 B2B 销售与 AI 售前 CRM — FDBase 行业样板",
        "enterprise-kb": "零泄密企业私有知识库与会议沉淀 — FDBase 行业样板",
      },
      playground: "30 秒免登录交互演练 — FDBase",
      compare: "架构与产品选型对比 — FDBase",
      compareSlugs: {
        foundry: "FDBase vs Palantir Foundry — 选型对比",
        workflow: "FDBase vs Dify / n8n / Coze — 选型对比",
        im: "FDBase vs 飞书 / 钉钉 / Slack — 选型对比",
      },
      download: "客户端与私有化部署 — FDBase",
      architecture: "五层底座架构 — FDBase",
      security: "企业安全审计包 — FDBase",
      changelog: "工程发布日志 — FDBase",
      fde: "FDE 驻场交付与生态实战营 — FDBase",
      docs: "快速上手文档 — FDBase",
    },
    nav: {
      extensions: "生态目录",
      solutions: "行业样板",
      playground: "交互演练",
      compare: "选型对比",
      download: "客户端",
      docs: "文档",
      architecture: "五层架构",
      security: "安全审计包",
      changelog: "更新日志",
      fde: "FDE 交付生态",
      courses: "FDE 实战营",
      mobileCoreGroup: "核心导航",
      mobileDeepDiveGroup: "深度探索",
      menuOpen: "打开菜单",
      menuClose: "关闭菜单",
    },
    hero: {
      title: "让 AI 真正帮公司干活",
      primaryCta: "30 秒交互演练",
      downloadCta: "下载客户端",
      secondaryCtaPrefix: "探索 ",
      secondaryCtaSuffix: " 款生态扩展",
      secondaryCta: "探索生态目录",
      inspectLabel: "全屏查看",
      stageTabs: [
        { id: "hub-ai", label: "AI 助手", screenshotId: "hub-ai" },
        { id: "tables-grid", label: "业务表", screenshotId: "tables-grid" },
        { id: "approvals-workbench", label: "人工审批", screenshotId: "approvals-workbench" },
        { id: "workflows-canvas", label: "自动化", screenshotId: "workflows-canvas" },
        { id: "meetings-sync", label: "AI 会议", screenshotId: "meetings-sync" },
      ],
    },
    valueCards: [
      {
        id: "unify",
        title: "公司资料全接通",
        detail: "连接飞书、表格、合同与 ERP，AI 查数和写方案有据可查。",
      },
      {
        id: "guard",
        title: "谁能看、谁能改，你说了算",
        detail: "成本价按岗位自动隐藏，改价、付款先经人工同意再执行。",
      },
      {
        id: "own",
        title: "留在自己家，换成自己牌",
        detail: "数据完全归你掌控，免费替换成你自己的品牌、Logo 和配色。",
      },
    ],
    solutionsStrip: {
      heading: "行业精装样板，按需组合即装即跑",
      viewAll: "全部行业样板",
      cards: [
        {
          slug: "trade",
          href: "/solutions/trade",
          tag: "外贸 · 本体与报价",
          title: "外贸企业数据本体与报价精装",
          detail: "打通 ERP、Excel 与合同 PDF，超限折扣强制人工审批，利润底价按岗位隔离。",
          cta: "查看精装蓝图",
        },
        {
          slug: "sales-crm",
          href: "/solutions/sales-crm",
          tag: "销售 · 全渠道 CRM",
          title: "全渠道 B2B 销售与 AI 售前跟进",
          detail: "聚合微信、钉钉、Slack 与 WhatsApp 线索进入多维业务表，AI 拟稿、人工批价。",
          cta: "查看精装蓝图",
        },
        {
          slug: "enterprise-kb",
          href: "/solutions/enterprise-kb",
          tag: "知识 · 零泄密 RAG",
          title: "零泄密企业私有知识库与会议沉淀",
          detail: "同步飞书文档、Notion 与 Confluence 权限，公共群防越权检索，会议双轨本地转写。",
          cta: "查看精装蓝图",
        },
      ],
      playgroundBadge: "免登录 · 30 秒体验",
      playgroundTitle: "交互演练：亲手试一遍本体权限、HITL 审批与 L5 升级保真",
      playgroundDetail: "在浏览器直接触发公共群防越权、15% 折扣人工审批闭环，以及 L4 精装包升级零覆盖 L5 租户定制。",
      playgroundCta: "启动 30 秒交互演练",
      fdeBadge: "FDE 交付与生态",
      fdeTitle: "FDE 驻场交付与实战营",
      fdeDetail: "一次打磨可复用的行业 .fdbpkg 精装包，跨客户零分叉升级；或连接认证 FDE 落地企业私有部署。",
      fdeCta: "了解 FDE 交付生态",
      academyCta: "FDE 实战营",
    },
    surfacesSection: {
      execTitle: "全局进度与 AI 花费，一目了然",
      mobileTitle: "出门在外，手机也能批单",
    },
    closingSection: {
      title: "几分钟，给团队用上专属 AI 工作台",
      primaryCta: "下载客户端",
      secondaryCta: "30 秒交互演练",
      securityCta: "查看安全审计包",
    },
    deploySection: {
      copyLabel: "复制",
      copiedLabel: "已复制",
      copyFailedLabel: "失败",
      tabs: [
        {
          id: "docker",
          label: "Docker",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env
make docker-up`,
        },
        {
          id: "systemd",
          label: "Linux",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
sudo bash deploy/systemd/install.sh --dry-run
sudo bash deploy/systemd/install.sh`,
        },
        {
          id: "helm",
          label: "Kubernetes",
          command: `helm upgrade --install fdbase oci://ghcr.io/fdbase/charts/fdbase \\
  --namespace fdbase --create-namespace \\
  --set ha.enabled=true --set replicaCount=2`,
        },
        {
          id: "source",
          label: "源码",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
make env-up
make dev-server`,
        },
      ],
    },
    footer: {
      taglinePrefix: "开源企业级 AI 业务底座 · 7 仓矩阵 · ",
      taglineSuffix: " 项签名生态",
      license: "FDBase 开源协议",
      columns: {
        product: "产品",
        engineering: "工程与信任",
        ecosystem: "生态与社区",
      },
      links: {
        extensions: "生态目录",
        solutions: "行业样板",
        playground: "30 秒交互演练",
        download: "客户端下载",
        changelog: "工程更新日志",
        docs: "快速上手文档",
        architecture: "五层底座架构",
        security: "安全审计包",
        compare: "架构选型对比",
        fde: "FDE 交付生态",
        courses: "FDE 实战营（learn.fdbase.com）",
        github: "GitHub（fdbase/fdbase）",
        registryFeed: "签名扩展源（index.json）",
      },
    },
    lightbox: {
      close: "关闭",
      prev: "上一张",
      next: "下一张",
      lightView: "浅色",
      darkView: "深色",
    },
    screenshots: {
      "hub-ai": {
        id: "hub-ai",
        lightSrc: "/screenshots/hub-ai-light.webp",
        darkSrc: "/screenshots/hub-ai-dark.webp",
        title: "AI 助手",
        aspect: "desktop",
      },
      "tables-grid": {
        id: "tables-grid",
        lightSrc: "/screenshots/tables-grid-light.webp",
        title: "业务表",
        aspect: "desktop",
      },
      "approvals-workbench": {
        id: "approvals-workbench",
        lightSrc: "/screenshots/approvals-workbench-light.webp",
        title: "人工审批",
        aspect: "desktop",
      },
      "workflows-canvas": {
        id: "workflows-canvas",
        lightSrc: "/screenshots/workflows-canvas-light.webp",
        title: "自动化",
        aspect: "desktop",
      },
      "meetings-sync": {
        id: "meetings-sync",
        lightSrc: "/screenshots/meetings-sync-light.webp",
        darkSrc: "/screenshots/meetings-sync-dark.webp",
        title: "AI 会议",
        aspect: "desktop",
      },
      "dashboard-exec": {
        id: "dashboard-exec",
        lightSrc: "/screenshots/dashboard-exec-light.webp",
        title: "经营看板",
        aspect: "desktop",
      },
      "mobile-showcase": {
        id: "mobile-showcase",
        lightSrc: "/screenshots/mobile-showcase-390.webp",
        title: "手机端",
        aspect: "mobile",
      },
    },
  },

  en: {
    metaTitle: "FDBase — Put AI to work on your real business",
    routeTitles: {
      home: "FDBase — Put AI to work on your real business",
      extensions: "Extensions Directory — FDBase",
      solutions: "Industry Solutions — FDBase",
      solutionSlugs: {
        trade: "Foreign Trade & Quoting Ontology — FDBase Solutions",
        "sales-crm": "Omnichannel B2B Sales & AI Pre-Sales CRM — FDBase Solutions",
        "enterprise-kb": "Zero-Leak Enterprise Knowledge Base & Meetings — FDBase Solutions",
      },
      playground: "30-Second Interactive Playground — FDBase",
      compare: "Honest Comparisons — FDBase",
      compareSlugs: {
        foundry: "FDBase vs Palantir Foundry — Honest Comparison",
        workflow: "FDBase vs Dify / n8n / Coze — Honest Comparison",
        im: "FDBase vs Feishu / DingTalk / Slack — Honest Comparison",
      },
      download: "Download Clients & Self-Host — FDBase",
      architecture: "5-Layer Architecture — FDBase",
      security: "Enterprise Security Review Packet — FDBase",
      changelog: "Engineering Changelog — FDBase",
      fde: "FDE Delivery & Academy — FDBase",
      docs: "Quickstart Docs — FDBase",
    },
    nav: {
      extensions: "Extensions",
      solutions: "Solutions",
      playground: "Playground",
      compare: "Compare",
      download: "Download",
      docs: "Docs",
      architecture: "Architecture",
      security: "Security Packet",
      changelog: "Changelog",
      fde: "FDE & Academy",
      courses: "FDE Academy",
      mobileCoreGroup: "Core",
      mobileDeepDiveGroup: "Deep Dive",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      title: "Put AI to work on your real business",
      primaryCta: "Try 30s Playground",
      downloadCta: "Download Clients",
      secondaryCtaPrefix: "Explore ",
      secondaryCtaSuffix: " Extensions",
      secondaryCta: "Explore Extensions",
      inspectLabel: "View full screen",
      stageTabs: [
        { id: "hub-ai", label: "AI Assistant", screenshotId: "hub-ai" },
        { id: "tables-grid", label: "Tables", screenshotId: "tables-grid" },
        { id: "approvals-workbench", label: "Approvals", screenshotId: "approvals-workbench" },
        { id: "workflows-canvas", label: "Automation", screenshotId: "workflows-canvas" },
        { id: "meetings-sync", label: "AI Meetings", screenshotId: "meetings-sync" },
      ],
    },
    valueCards: [
      {
        id: "unify",
        title: "All your business data, connected",
        detail: "Link docs, spreadsheets, contracts, and ERPs so AI answers from real records.",
      },
      {
        id: "guard",
        title: "Clear permissions, human approval",
        detail: "Hide cost prices by role and require human sign-off before key changes run.",
      },
      {
        id: "own",
        title: "Owned by you, under your brand",
        detail: "Keep data on your own server and swap in your own name, logo, and colors.",
      },
    ],
    solutionsStrip: {
      heading: "Turnkey industry fit-outs, ready to run",
      viewAll: "All solutions",
      cards: [
        {
          slug: "trade",
          href: "/solutions/trade",
          tag: "Trade · Ontology",
          title: "Foreign Trade Ontology",
          detail: "Unify ERP, Excel, and contract PDFs with HITL discount gates and role-masked margins.",
          cta: "Inspect blueprint",
        },
        {
          slug: "sales-crm",
          href: "/solutions/sales-crm",
          tag: "Sales · Omnichannel",
          title: "Omnichannel B2B CRM",
          detail: "Route WeChat, DingTalk, Slack, and WhatsApp leads into live tables with human-approved quotes.",
          cta: "Inspect blueprint",
        },
        {
          slug: "enterprise-kb",
          href: "/solutions/enterprise-kb",
          tag: "Knowledge · Zero-Leak",
          title: "Zero-Leak Enterprise KB",
          detail: "Mirror Feishu, Notion, and Confluence ACLs with public-channel RAG guards and meeting capture.",
          cta: "Inspect blueprint",
        },
      ],
      playgroundBadge: "Zero-Login · 30s",
      playgroundTitle: "30-Second Interactive Ontology & HITL Playground",
      playgroundDetail: "Trigger public-channel RAG guards, 15% VIP discount HITL approvals, and non-destructive L4 upgrades over L5 overlays.",
      playgroundCta: "Launch 30s Playground",
      fdeBadge: "FDE Delivery & Academy",
      fdeTitle: "FDE Delivery & Academy",
      fdeDetail: "Author reusable vertical .fdbpkg fit-outs with zero core forks, or work with certified FDEs on private deployments.",
      fdeCta: "Explore FDE Hub",
      academyCta: "FDE Academy",
    },
    surfacesSection: {
      execTitle: "Track progress and AI spend at a glance",
      mobileTitle: "Approve requests from your phone anywhere",
    },
    closingSection: {
      title: "Give your team a private AI workspace in minutes",
      primaryCta: "Download Clients",
      secondaryCta: "30s Playground",
      securityCta: "Security Review Packet",
    },
    deploySection: {
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copyFailedLabel: "Failed",
      tabs: [
        {
          id: "docker",
          label: "Docker",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env
make docker-up`,
        },
        {
          id: "systemd",
          label: "Linux",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
sudo bash deploy/systemd/install.sh --dry-run
sudo bash deploy/systemd/install.sh`,
        },
        {
          id: "helm",
          label: "Kubernetes",
          command: `helm upgrade --install fdbase oci://ghcr.io/fdbase/charts/fdbase \\
  --namespace fdbase --create-namespace \\
  --set ha.enabled=true --set replicaCount=2`,
        },
        {
          id: "source",
          label: "Source",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
make env-up
make dev-server`,
        },
      ],
    },
    footer: {
      taglinePrefix: "Open-source enterprise AI operating base · 7-repo matrix · ",
      taglineSuffix: " signed entries",
      license: "FDBase Open Source License",
      columns: {
        product: "Product",
        engineering: "Engineering & Trust",
        ecosystem: "Ecosystem",
      },
      links: {
        extensions: "Extensions",
        solutions: "Industry Solutions",
        playground: "30s Playground",
        download: "Download Clients",
        changelog: "Changelog",
        docs: "Quickstart Docs",
        architecture: "5-Layer Architecture",
        security: "Security Review Packet",
        compare: "Honest Comparisons",
        fde: "FDE Partner Hub",
        courses: "FDE Academy (learn.fdbase.com)",
        github: "GitHub (fdbase/fdbase)",
        registryFeed: "Signed Registry Feed",
      },
    },
    lightbox: {
      close: "Close",
      prev: "Previous",
      next: "Next",
      lightView: "Light",
      darkView: "Dark",
    },
    screenshots: {
      "hub-ai": {
        id: "hub-ai",
        lightSrc: "/screenshots/hub-ai-light.webp",
        darkSrc: "/screenshots/hub-ai-dark.webp",
        title: "AI Assistant",
        aspect: "desktop",
      },
      "tables-grid": {
        id: "tables-grid",
        lightSrc: "/screenshots/tables-grid-light.webp",
        title: "Tables",
        aspect: "desktop",
      },
      "approvals-workbench": {
        id: "approvals-workbench",
        lightSrc: "/screenshots/approvals-workbench-light.webp",
        title: "Approvals",
        aspect: "desktop",
      },
      "workflows-canvas": {
        id: "workflows-canvas",
        lightSrc: "/screenshots/workflows-canvas-light.webp",
        title: "Automation",
        aspect: "desktop",
      },
      "meetings-sync": {
        id: "meetings-sync",
        lightSrc: "/screenshots/meetings-sync-light.webp",
        darkSrc: "/screenshots/meetings-sync-dark.webp",
        title: "AI Meetings",
        aspect: "desktop",
      },
      "dashboard-exec": {
        id: "dashboard-exec",
        lightSrc: "/screenshots/dashboard-exec-light.webp",
        title: "Overview",
        aspect: "desktop",
      },
      "mobile-showcase": {
        id: "mobile-showcase",
        lightSrc: "/screenshots/mobile-showcase-390.webp",
        title: "Mobile",
        aspect: "mobile",
      },
    },
  },
};
