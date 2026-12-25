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

export interface ValuePillar {
  title: string;
  detail: string;
}

export interface DeployTab {
  id: "docker" | "systemd" | "helm" | "source";
  label: string;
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
    title: string;
    primaryCta: string;
    secondaryCta: string;
    inspectLabel: string;
    stageTabs: StageTab[];
  };
  valueSection: {
    title: string;
    moreLink: string;
    pillars: ValuePillar[];
  };
  quickStartSection: {
    title: string;
    command: string;
    copyLabel: string;
    copiedLabel: string;
    copyFailedLabel: string;
    downloadCta: string;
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
      extensions: "扩展商店 — FDBase",
      download: "下载与部署 — FDBase",
      architecture: "安全与原理 — FDBase",
    },
    nav: {
      extensions: "扩展商店",
      download: "下载与部署",
      architecture: "安全与原理",
      liveDemo: "在线体验",
      courses: "实战营",
      menuOpen: "打开菜单",
      menuClose: "关闭菜单",
    },
    hero: {
      title: "让 AI 安全接入企业真实业务",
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
      title: "核心能力",
      moreLink: "安全与原理",
      pillars: [
        {
          title: "接通真实数据",
          detail: "统一接入业务表、ERP 与合同文档，AI 基于实时数据干活。",
        },
        {
          title: "权限与审批兜底",
          detail: "按角色隐藏敏感字段，关键修改必须先经人工确认。",
        },
        {
          title: "私有部署，免费白标",
          detail: "跑在自己的服务器，自由替换品牌名称、Logo 与配色。",
        },
      ],
    },
    quickStartSection: {
      title: "部署到自己的服务器",
      command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env && make docker-up`,
      copyLabel: "复制",
      copiedLabel: "已复制",
      copyFailedLabel: "失败",
      downloadCta: "桌面端与更多部署方式",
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
      license: "Apache-2.0",
      links: {
        extensions: "扩展商店",
        download: "下载与部署",
        architecture: "安全与原理",
        live: "在线体验",
        courses: "实战营",
        github: "GitHub",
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
        title: "业务数据",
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
    },
  },

  en: {
    metaTitle: "FDBase — Connect AI safely to your real business",
    routeTitles: {
      home: "FDBase — Connect AI safely to your real business",
      extensions: "Store — FDBase",
      download: "Download — FDBase",
      architecture: "Security — FDBase",
    },
    nav: {
      extensions: "Store",
      download: "Download",
      architecture: "Security",
      liveDemo: "Live Demo",
      courses: "Courses",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      title: "Connect AI safely to your real business",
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
      title: "Core capabilities",
      moreLink: "Security",
      pillars: [
        {
          title: "Grounded in live data",
          detail: "Unify tables, ERPs, and documents so AI works from live records.",
        },
        {
          title: "Permissions & approvals",
          detail: "Hide sensitive fields by role and pause key edits for human sign-off.",
        },
        {
          title: "Self-hosted & white-label",
          detail: "Run on your own server with your own brand, logo, and colors.",
        },
      ],
    },
    quickStartSection: {
      title: "Run on your own server",
      command: `git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env && make docker-up`,
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copyFailedLabel: "Failed",
      downloadCta: "Desktop apps & more options",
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
      license: "Apache-2.0",
      links: {
        extensions: "Store",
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
        aspect: "desktop",
      },
      "tables-grid": {
        id: "tables-grid",
        lightSrc: "/screenshots/tables-grid-light.webp",
        title: "Business Data",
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
    },
  },
};
