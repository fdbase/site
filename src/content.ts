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
  valueCards: ValueCard[];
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
  "dashboard-exec",
  "mobile-showcase",
];

export const COPY: Record<Locale, SiteCopy> = {
  zh: {
    metaTitle: "FDBase — 让 AI 真正帮公司干活",
    routeTitles: {
      home: "FDBase — 让 AI 真正帮公司干活",
      extensions: "应用商店 — FDBase",
      download: "下载 — FDBase",
      architecture: "安全 — FDBase",
    },
    nav: {
      extensions: "应用商店",
      download: "下载",
      architecture: "安全",
      liveDemo: "在线体验",
      courses: "实战营",
      menuOpen: "打开菜单",
      menuClose: "关闭菜单",
    },
    hero: {
      title: "让 AI 真正帮公司干活",
      primaryCta: "免费在线体验",
      secondaryCta: "下载客户端",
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
    surfacesSection: {
      execTitle: "全局进度与 AI 花费，一目了然",
      mobileTitle: "出门在外，手机也能批单",
    },
    closingSection: {
      title: "几分钟，给团队用上专属 AI 工作台",
      primaryCta: "免费在线体验",
      secondaryCta: "下载客户端",
      securityCta: "了解安全保障",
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
        extensions: "应用商店",
        download: "下载",
        architecture: "安全",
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
      title: "Put AI to work on your real business",
      primaryCta: "Try Live Demo",
      secondaryCta: "Download App",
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
    surfacesSection: {
      execTitle: "Track progress and AI spend at a glance",
      mobileTitle: "Approve requests from your phone anywhere",
    },
    closingSection: {
      title: "Give your team a private AI workspace in minutes",
      primaryCta: "Try Live Demo",
      secondaryCta: "Download App",
      securityCta: "Security & Trust",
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
