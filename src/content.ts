export type Locale = "zh" | "en";

export interface ScreenshotAsset {
  id: string;
  lightSrc: string;
  darkSrc?: string;
  title: string;
  caption: string;
  aspect?: "desktop" | "mobile";
}

export interface StageTab {
  id: string;
  label: string;
  screenshotId: string;
}

export interface ValuePillar {
  title: string;
  detail: string;
}

export interface DeployTab {
  id: "docker" | "systemd" | "helm" | "source";
  label: string;
  meta: string;
  command: string;
}

export interface SiteCopy {
  metaTitle: string;
  routeTitles: {
    home: string;
    extensions: string;
    download: string;
    architecture: string;
  };
  nav: {
    extensions: string;
    download: string;
    architecture: string;
    liveDemo: string;
    courses: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    inspectLabel: string;
    stageTabs: StageTab[];
  };
  valueSection: {
    title: string;
    subtitle: string;
    moreLink: string;
    pillars: ValuePillar[];
  };
  quickStartSection: {
    title: string;
    subtitle: string;
    commandLabel: string;
    command: string;
    copyLabel: string;
    copiedLabel: string;
    copyFailedLabel: string;
    downloadCta: string;
    liveCta: string;
  };
  deploySection: {
    copyLabel: string;
    copiedLabel: string;
    copyFailedLabel: string;
    tabs: DeployTab[];
  };
  footer: {
    license: string;
    links: {
      extensions: string;
      download: string;
      architecture: string;
      live: string;
      courses: string;
      github: string;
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
  mobile: "https://github.com/fdbase/mobile",
  registry: "https://github.com/fdbase/registry",
  liveDemo: "https://box.fdbase.com",
  courses: "https://learn.fdbase.com",
  author: "https://chendahuang.com",
} as const;

export const GALLERY_ORDER: readonly string[] = [
  "hub-ai",
  "tables-grid",
  "approvals-workbench",
  "workflows-canvas",
  "meetings-sync",
];

export const COPY: Record<Locale, SiteCopy> = {
  zh: {
    metaTitle: "FDBase — 让 AI 安全接入企业真实业务",
    routeTitles: {
      home: "FDBase — 让 AI 安全接入企业真实业务",
      extensions: "扩展与模板 — FDBase",
      download: "下载与部署 — FDBase",
      architecture: "安全与原理 — FDBase",
    },
    nav: {
      extensions: "扩展与模板",
      download: "下载与部署",
      architecture: "安全与原理",
      liveDemo: "在线体验",
      courses: "实战营",
      menuOpen: "打开菜单",
      menuClose: "关闭菜单",
    },
    hero: {
      eyebrow: "开源 · 私有部署 · 免费白标",
      title: "让 AI 安全接入企业真实业务",
      lead: "打通业务表、ERP 与合同文档，在严密权限与人工审批下，让 AI 真正帮你查数、干活、跑流程。",
      primaryCta: "在线体验",
      secondaryCta: "下载与部署",
      inspectLabel: "全屏查看",
      stageTabs: [
        { id: "hub-ai", label: "AI 助手", screenshotId: "hub-ai" },
        { id: "tables-grid", label: "业务数据", screenshotId: "tables-grid" },
        { id: "approvals-workbench", label: "人工审批", screenshotId: "approvals-workbench" },
        { id: "workflows-canvas", label: "自动化", screenshotId: "workflows-canvas" },
        { id: "meetings-sync", label: "AI 会议", screenshotId: "meetings-sync" },
      ],
    },
    valueSection: {
      title: "不是又一个聊天框，而是能进生产环境的业务底座",
      subtitle: "让数据接得进来、AI 管得住、方案交付后还能放心升级。",
      moreLink: "了解工作原理与安全保障",
      pillars: [
        {
          title: "接通真实业务数据",
          detail:
            "把散落在表格、ERP 和合同文件里的资料统一接进来，AI 查数、总结、填表都基于实时数据，不再靠猜。",
        },
        {
          title: "能看能改，人说了算",
          detail:
            "按角色自动隐藏成本价等敏感字段，越权数据查不到；涉及改价、付款或写回系统的操作，必须先经人工确认。",
        },
        {
          title: "私有部署，换上你的品牌",
          detail:
            "数据留在你自己的服务器，开源免费且支持一键替换成自己的名称、Logo 和配色，直接交付给客户。",
        },
      ],
    },
    quickStartSection: {
      title: "几分钟跑在自己的服务器上",
      subtitle: "支持私有服务器部署，也提供桌面客户端与手机端，数据完全归你自己掌控。",
      commandLabel: "Docker 快速启动",
      command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env && make docker-up`,
      copyLabel: "复制",
      copiedLabel: "已复制",
      copyFailedLabel: "复制失败",
      downloadCta: "下载桌面端与更多部署方式",
      liveCta: "先在线体验",
    },
    deploySection: {
      copyLabel: "复制",
      copiedLabel: "已复制",
      copyFailedLabel: "复制失败",
      tabs: [
        {
          id: "docker",
          label: "Docker（推荐）",
          meta: "最省心的方式，单台小内存服务器几分钟即可启动，浏览器打开 localhost:8080/setup 完成初始化。",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env
make docker-up`,
        },
        {
          id: "systemd",
          label: "Linux 服务器",
          meta: "不想装 Docker 时，可以直接在 Linux 服务器上安装为系统服务。",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
sudo bash deploy/systemd/install.sh --dry-run
sudo bash deploy/systemd/install.sh`,
        },
        {
          id: "helm",
          label: "Kubernetes",
          meta: "适合已有 K8s 集群、需要多副本高可用的团队。",
          command: `helm upgrade --install fdbase oci://ghcr.io/fdbase/charts/fdbase \\
  --namespace fdbase --create-namespace \\
  --set ha.enabled=true --set replicaCount=2`,
        },
        {
          id: "source",
          label: "源码运行",
          meta: "适合开发者本地调试或基于开源代码进行扩展。",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
make env-up
make dev-server`,
        },
      ],
    },
    footer: {
      license: "Apache-2.0 开源",
      links: {
        extensions: "扩展与模板",
        download: "下载与部署",
        architecture: "安全与原理",
        live: "在线体验",
        courses: "实战营",
        github: "GitHub",
      },
    },
    lightbox: {
      close: "关闭预览",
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
        caption: "基于公司真实业务表与文档回答问题，自动附带数据来源和图表。",
        aspect: "desktop",
      },
      "tables-grid": {
        id: "tables-grid",
        lightSrc: "/screenshots/tables-grid-light.webp",
        title: "业务数据",
        caption: "像电子表格一样管理客户、订单与报价，改动自动留痕。",
        aspect: "desktop",
      },
      "approvals-workbench": {
        id: "approvals-workbench",
        lightSrc: "/screenshots/approvals-workbench-light.webp",
        title: "人工审批",
        caption: "涉及改价、付款等高风险动作自动挂起，清楚对比改动前后再拍板。",
        aspect: "desktop",
      },
      "workflows-canvas": {
        id: "workflows-canvas",
        lightSrc: "/screenshots/workflows-canvas-light.webp",
        title: "自动化",
        caption: "把数据变动、消息通知和人工审批串成流程，减少重复手工操作。",
        aspect: "desktop",
      },
      "meetings-sync": {
        id: "meetings-sync",
        lightSrc: "/screenshots/meetings-sync-light.webp",
        darkSrc: "/screenshots/meetings-sync-dark.webp",
        title: "AI 会议",
        caption: "录音自动转写、音字同步回听，会后一键生成结构化纪要。",
        aspect: "desktop",
      },
    },
  },

  en: {
    metaTitle: "FDBase — Connect AI safely to your real business",
    routeTitles: {
      home: "FDBase — Connect AI safely to your real business",
      extensions: "Extensions & Templates — FDBase",
      download: "Download & Deploy — FDBase",
      architecture: "Security & How It Works — FDBase",
    },
    nav: {
      extensions: "Extensions",
      download: "Download",
      architecture: "Security",
      liveDemo: "Live Demo",
      courses: "Courses",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      eyebrow: "Open Source · Self-Hosted · Free White-Label",
      title: "Connect AI safely to your real business",
      lead: "Unify tables, ERPs, and documents so AI can query, act, and automate under strict permissions and human approval.",
      primaryCta: "Try Live Demo",
      secondaryCta: "Download & Deploy",
      inspectLabel: "View full screen",
      stageTabs: [
        { id: "hub-ai", label: "AI Assistant", screenshotId: "hub-ai" },
        { id: "tables-grid", label: "Business Data", screenshotId: "tables-grid" },
        { id: "approvals-workbench", label: "Approvals", screenshotId: "approvals-workbench" },
        { id: "workflows-canvas", label: "Automation", screenshotId: "workflows-canvas" },
        { id: "meetings-sync", label: "AI Meetings", screenshotId: "meetings-sync" },
      ],
    },
    valueSection: {
      title: "Not another chat box — a business foundation built for real work",
      subtitle: "Connect live data, keep humans in control, and deliver cleanly under your own brand.",
      moreLink: "See how it works and stays secure",
      pillars: [
        {
          title: "Grounded in live data",
          detail:
            "Bring tables, ERPs, and contract files together so AI answers and updates rely on real records instead of guesswork.",
        },
        {
          title: "Humans stay in control",
          detail:
            "Sensitive fields like cost prices stay hidden by role, and important changes wait for explicit human approval before running.",
        },
        {
          title: "Self-hosted, your brand",
          detail:
            "Run on your own server with full data ownership. Free and open source, ready to rebrand with your name, logo, and colors.",
        },
      ],
    },
    quickStartSection: {
      title: "Up and running on your server in minutes",
      subtitle: "Self-host with one command, plus native desktop and mobile apps. Your data stays yours.",
      commandLabel: "Quick start with Docker",
      command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env && make docker-up`,
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copyFailedLabel: "Failed",
      downloadCta: "Desktop apps & more deploy options",
      liveCta: "Try live demo first",
    },
    deploySection: {
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copyFailedLabel: "Failed",
      tabs: [
        {
          id: "docker",
          label: "Docker (Recommended)",
          meta: "Fastest way to start on a single server. Open localhost:8080/setup once running.",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env
make docker-up`,
        },
        {
          id: "systemd",
          label: "Linux Server",
          meta: "Install directly as a Linux system service without Docker.",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
sudo bash deploy/systemd/install.sh --dry-run
sudo bash deploy/systemd/install.sh`,
        },
        {
          id: "helm",
          label: "Kubernetes",
          meta: "Deploy high-availability replicas into an existing Kubernetes cluster.",
          command: `helm upgrade --install fdbase oci://ghcr.io/fdbase/charts/fdbase \\
  --namespace fdbase --create-namespace \\
  --set ha.enabled=true --set replicaCount=2`,
        },
        {
          id: "source",
          label: "From Source",
          meta: "Run locally for development or custom extensions.",
          command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
make env-up
make dev-server`,
        },
      ],
    },
    footer: {
      license: "Apache-2.0 Open Source",
      links: {
        extensions: "Extensions",
        download: "Download",
        architecture: "Security",
        live: "Live Demo",
        courses: "Courses",
        github: "GitHub",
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
        caption: "Answers questions from live tables and documents with clear source citations.",
        aspect: "desktop",
      },
      "tables-grid": {
        id: "tables-grid",
        lightSrc: "/screenshots/tables-grid-light.webp",
        title: "Business Data",
        caption: "Manage customers, orders, and quotes in familiar tables with full change history.",
        aspect: "desktop",
      },
      "approvals-workbench": {
        id: "approvals-workbench",
        lightSrc: "/screenshots/approvals-workbench-light.webp",
        title: "Human Approvals",
        caption: "Pause high-impact changes for review with a clear before-and-after diff.",
        aspect: "desktop",
      },
      "workflows-canvas": {
        id: "workflows-canvas",
        lightSrc: "/screenshots/workflows-canvas-light.webp",
        title: "Automation",
        caption: "Connect data updates, notifications, and approvals to cut repetitive work.",
        aspect: "desktop",
      },
      "meetings-sync": {
        id: "meetings-sync",
        lightSrc: "/screenshots/meetings-sync-light.webp",
        darkSrc: "/screenshots/meetings-sync-dark.webp",
        title: "AI Meetings",
        caption: "Audio-synced transcripts and structured meeting notes generated automatically.",
        aspect: "desktop",
      },
    },
  },
};
