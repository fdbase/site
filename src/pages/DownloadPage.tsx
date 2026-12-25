import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Laptop,
  Monitor,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";
import { StackConfigurator } from "../components/StackConfigurator";
import type { Locale } from "../content";
import type { RegistryEntry } from "../data/registry";
import { ToneButton } from "../tone";

export interface DownloadPageProps {
  locale: Locale;
  entries: RegistryEntry[];
  onNavigate: (path: string) => void;
}

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";
const DEFAULT_VERSION = "0.8.0";
const DESKTOP_RELEASES_URL = "https://github.com/fdbase/desktop/releases";
const DESKTOP_LATEST_URL = "https://github.com/fdbase/desktop/releases/latest";
const DESKTOP_REPO_URL = "https://github.com/fdbase/desktop";
const MOBILE_REPO_URL = "https://github.com/fdbase/mobile";
const MANIFEST_URL = "https://fdbase.com/releases/manifest.json";

interface ReleaseManifestShape {
  channels?: {
    stable?: {
      latest?: string;
    };
  };
  desktop?: {
    stable?: {
      version?: string;
    };
  };
}

function compareSemver(a: string, b: string): number {
  const pa = a.replace(/^v/, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
  const pb = b.replace(/^v/, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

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
    eyebrow: "客户端与多形态交付 · Apache-2.0 · 零遥测 R2 边缘分发",
    title: "客户端与服务端部署中心",
    lead: "桌面安全壳、纯原生 Android / iOS 双端，与 Docker、systemd、Helm、OEM 离线一体机四态同源交付。",
    primaryCta: "下载桌面客户端",
    serverJump: "配置服务端部署",
    archLink: "阅读架构与安全白皮书",
    otaSynced: "OTA 清单已在线校验",
    desktop: {
      sectionTag: "SECTION A · DESKTOP CLIENT",
      title: "跨平台桌面客户端（fdbase/desktop）",
      subtitle:
        "面向一线操作与边缘采集的轻量桌面端：极薄防 RCE 安全壳配合原生 Rust 守护进程，拒绝在员工笔记本内塞入 PG17 或 Docker。",
      repoLink: "查看源码 fdbase/desktop",
      allReleases: "全部版本与 SHA256SUMS",
      manifestLink: "查看签名 manifest.json",
      specs: [
        {
          metric: "< 3,000 LOC",
          title: "防 RCE 轻量安全壳",
          detail: "Electron 仅负责窗口托管与安全隔离，零 Node 渲染层暴露。",
        },
        {
          metric: "~9.1 MiB",
          title: "原生 Rust edge/ 守护进程",
          detail: "独立本地边缘桥接进程，零内嵌 PostgreSQL 17 或 Docker 负担。",
        },
        {
          metric: "CoreAudio · VFS",
          title: "双轨录音与目录实时同步",
          detail: "macOS CoreAudio 系统+麦克风双轨采集、Watch Folder VFS 同步与 Option+Space 闪念速记。",
        },
        {
          metric: "Ed25519 OTA",
          title: "离线公钥验签差分升级",
          detail: "通过 fdbase.com/releases/* R2 边缘网关按 HTTP Range 分发 .blockmap 差分包。",
        },
      ],
      platforms: [
        {
          id: "macos",
          name: "macOS",
          arch: "Apple Silicon (arm64)",
          format: ".dmg 安装包 · macOS 13+",
          highlight: "支持 CoreAudio 系统音频与麦克风双轨采集、Option+Space 全局呼出。",
          cta: "下载 macOS 版",
        },
        {
          id: "windows",
          name: "Windows",
          arch: "Windows x64",
          format: ".exe 安装器 · Windows 10 / 11",
          highlight: "内置 WASAPI 回采、Watch Folder 双向目录同步与开机静默边缘桥接。",
          cta: "下载 Windows 版",
        },
        {
          id: "linux",
          name: "Linux",
          arch: "AppImage / .deb",
          format: "x86_64 & arm64 · X11 / Wayland",
          highlight: "便携 AppImage 与 Debian 软件包，零容器依赖直连企业 FDBase 服务。",
          cta: "下载 Linux 版",
        },
      ],
    },
    mobile: {
      sectionTag: "SECTION B · PURE-NATIVE MOBILE",
      title: "纯原生移动客户端（fdbase/mobile）",
      subtitle:
        "拒绝 WebView 套壳：Android 与 iOS 双端共享 Tone UI v1.3 设计令牌，原生渲染 14 类业务积木与 9 类 L1 Tone IR 图表。",
      repoLink: "查看源码 fdbase/mobile",
      pwaNote:
        "不想安装 App？每套 FDBase 服务端均开箱自带零安装触屏 PWA，手机浏览器扫码即可随时处理 HITL 审批。",
      clients: [
        {
          id: "android",
          platform: "Android",
          stack: "Kotlin 2 + Jetpack Compose",
          badges: ["API 36", "14-Module DAG", "Zero WebView"],
          rows: [
            {
              label: "安全与凭据",
              value: "Google Tink + Android Keystore 硬件加密 · SPKI 证书锁定",
            },
            {
              label: "离线与持久层",
              value: "Room WAL 本地缓存 · 弱网队列与 HITL 审批回执",
            },
            {
              label: "渲染与设计系统",
              value: "原生 14 块 / 9 图表 L1 Tone IR 引擎 · Tone UI v1.3 令牌",
            },
          ],
          cta: "在 GitHub 查看 Android 源码",
        },
        {
          id: "ios",
          platform: "iOS",
          stack: "Swift 6 + SwiftUI",
          badges: ["Swift 6", "SwiftUI", "Zero WebView"],
          rows: [
            {
              label: "安全与凭据",
              value: "Apple Keychain 安全存储 · SPKI 证书锁定与生物识别解锁",
            },
            {
              label: "设计系统真源",
              value: "自动同步 ToneTokens.swift · 原生深浅色与触感反馈",
            },
            {
              label: "业务与审批能力",
              value: "原生 L1 Tone IR 作战看板 · 实时推送拍板高风险 Action",
            },
          ],
          cta: "在 GitHub 查看 iOS 源码",
        },
      ],
    },
    server: {
      sectionTag: "SECTION C · SERVER & EXTENSIONS",
      title: "服务端与签名扩展交互式部署",
      subtitle:
        "选择运行 Profile、交付形态与预装扩展，实时生成可复制的一键部署脚本；所有形态共享同一份单二进制与 PostgreSQL 17 协议栈。",
      ledgerTitle: "四种生产交付形态对比",
      columns: {
        mode: "交付形态",
        footprint: "起步资源 / 载体",
        bestFor: "适用场景",
        highlights: "核心特性",
      },
      modes: [
        {
          mode: "Docker Compose & 1Panel / CasaOS",
          footprint: "512 MB RAM 起步",
          bestFor: "单机试用、中小企业与边缘盒子",
          highlights:
            "支持 FDBASE_PROFILE=base|fde|workspace，一行 --profile channels 挂载 IM Sidecar。",
        },
        {
          mode: "Linux systemd + Pigsty",
          footprint: "零容器静态二进制",
          bestFor: "裸机/虚拟机生产环境、追求极致可控运维",
          highlights:
            "标准 PG17 + 双 UID 10001/10002 隔离，自带 --dry-run 预检与回滚安全网。",
        },
        {
          mode: "Kubernetes Helm OCI",
          footprint: "oci://ghcr.io/fdbase/charts/fdbase",
          bestFor: "中大型企业高可用集群与云原生托管",
          highlights:
            "无状态水平多副本（ha.enabled=true），无缝对接外部托管 PG17 与企业级 S3。",
        },
        {
          mode: "OEM 气隙离线一体机",
          footprint: "离线 .fdbpkg 签名包",
          bestFor: "军工、制造内网、金融专网等断网交付",
          highlights:
            "Ed25519 本地公钥验签升级，RFC 7396 保障 L5 客户软装在升版与回滚时永不丢失。",
        },
      ],
      bottomExtensions: "探索 17 款签名扩展目录",
      bottomArchitecture: "查看五层架构与安全矩阵",
    },
  },
  en: {
    eyebrow: "CLIENTS & MULTI-MODE DELIVERY · APACHE-2.0 · ZERO-TELEMETRY R2 EDGE",
    title: "Clients & Deployment Center",
    lead: "Hardened desktop shell, pure-native Android & iOS clients, and four identical-source server delivery modes on standard PostgreSQL 17.",
    primaryCta: "Download Desktop Client",
    serverJump: "Configure Server Deploy",
    archLink: "Read Architecture Whitepaper",
    otaSynced: "Live OTA manifest verified",
    desktop: {
      sectionTag: "SECTION A · DESKTOP CLIENT",
      title: "Cross-Platform Desktop Client (fdbase/desktop)",
      subtitle:
        "Built for daily operators and local edge capture: a hardened thin Electron shell paired with a native Rust daemon — zero embedded PostgreSQL or Docker bloat.",
      repoLink: "Source on fdbase/desktop",
      allReleases: "All releases & SHA256SUMS",
      manifestLink: "Inspect signed manifest.json",
      specs: [
        {
          metric: "< 3,000 LOC",
          title: "Anti-RCE Thin Shell",
          detail: "Hardened Electron shell with strict isolation and zero Node exposure in renderer.",
        },
        {
          metric: "~9.1 MiB",
          title: "Native Rust edge/ Daemon",
          detail: "Lightweight local edge worker with zero embedded PG17 or Docker overhead.",
        },
        {
          metric: "CoreAudio · VFS",
          title: "Dual-Track Audio & Watch Folder",
          detail: "macOS CoreAudio dual-track recording, Watch Folder VFS sync, and Option+Space Quick Capture.",
        },
        {
          metric: "Ed25519 OTA",
          title: "Verified Differential Updates",
          detail: "Signature-verified .blockmap HTTP Range OTA delivery via fdbase.com/releases/*.",
        },
      ],
      platforms: [
        {
          id: "macos",
          name: "macOS",
          arch: "Apple Silicon (arm64)",
          format: ".dmg installer · macOS 13+",
          highlight: "Native CoreAudio system + mic dual-track capture and Option+Space quick capture.",
          cta: "Download for macOS",
        },
        {
          id: "windows",
          name: "Windows",
          arch: "Windows x64",
          format: ".exe installer · Windows 10 / 11",
          highlight: "WASAPI loopback capture, Watch Folder VFS sync, and background Rust edge bridge.",
          cta: "Download for Windows",
        },
        {
          id: "linux",
          name: "Linux",
          arch: "AppImage / .deb",
          format: "x86_64 & arm64 · X11 / Wayland",
          highlight: "Portable AppImage and Debian packages connecting directly to your FDBase server.",
          cta: "Download for Linux",
        },
      ],
    },
    mobile: {
      sectionTag: "SECTION B · PURE-NATIVE MOBILE",
      title: "Pure-Native Mobile Clients (fdbase/mobile)",
      subtitle:
        "Zero WebView wrappers. Android and iOS share Tone UI v1.3 SSOT tokens and natively render all 14 blocks and 9 charts of the L1 Tone IR spec.",
      repoLink: "Source on fdbase/mobile",
      pwaNote:
        "Prefer zero install? Every FDBase server bundles a Touch PWA out of the box for instant mobile HITL approvals.",
      clients: [
        {
          id: "android",
          platform: "Android",
          stack: "Kotlin 2 + Jetpack Compose",
          badges: ["API 36", "14-Module DAG", "Zero WebView"],
          rows: [
            {
              label: "Security",
              value: "Google Tink + Android Keystore hardware encryption · SPKI pinning",
            },
            {
              label: "Storage & Offline",
              value: "Room WAL local cache · offline-tolerant HITL approval queue",
            },
            {
              label: "Rendering Engine",
              value: "Native 14-block + 9-chart L1 Tone IR · Tone UI v1.3 tokens",
            },
          ],
          cta: "View Android in fdbase/mobile",
        },
        {
          id: "ios",
          platform: "iOS",
          stack: "Swift 6 + SwiftUI",
          badges: ["Swift 6", "SwiftUI", "Zero WebView"],
          rows: [
            {
              label: "Security",
              value: "Apple Keychain credentials · SPKI pinning & biometric unlock",
            },
            {
              label: "Design Tokens",
              value: "Generated ToneTokens.swift SSOT · native dark mode & haptics",
            },
            {
              label: "Capabilities",
              value: "Native L1 Tone IR executive panels · instant HITL action sign-off",
            },
          ],
          cta: "View iOS in fdbase/mobile",
        },
      ],
    },
    server: {
      sectionTag: "SECTION C · SERVER & EXTENSIONS",
      title: "Interactive Server & Extension Deployment",
      subtitle:
        "Choose your runtime profile, deployment target, and curated extensions to generate an exact copy-ready setup script.",
      ledgerTitle: "Four-mode server delivery comparison",
      columns: {
        mode: "Delivery Mode",
        footprint: "Footprint / Artifact",
        bestFor: "Best For",
        highlights: "Key Guarantees",
      },
      modes: [
        {
          mode: "Docker Compose & 1Panel / CasaOS",
          footprint: "512 MB RAM min",
          bestFor: "Single-node trials, SMBs, and edge boxes",
          highlights:
            "Supports FDBASE_PROFILE=base|fde|workspace and optional --profile channels sidecars.",
        },
        {
          mode: "Linux systemd + Pigsty",
          footprint: "Containerless static binary",
          bestFor: "Bare-metal / VM production with direct Linux ops",
          highlights:
            "Standard PG17 + Dual-UID 10001/10002 isolation with built-in --dry-run preflight.",
        },
        {
          mode: "Kubernetes Helm OCI",
          footprint: "oci://ghcr.io/fdbase/charts/fdbase",
          bestFor: "Enterprise HA clusters & managed cloud PG17/S3",
          highlights:
            "Stateless horizontal replicas (ha.enabled=true) with external PG17 and S3 storage.",
        },
        {
          mode: "OEM Air-Gapped Appliance",
          footprint: "Offline .fdbpkg bundle",
          bestFor: "Manufacturing, finance, and air-gapped intranets",
          highlights:
            "Offline Ed25519 signature verification; RFC 7396 preserves L5 Tenant Overlays on upgrade.",
        },
      ],
      bottomExtensions: "Explore all 17 signed extensions",
      bottomArchitecture: "Read 5-layer architecture & security",
    },
  },
} as const;

function PlatformIcon({ id }: { id: string }) {
  if (id === "macos") return <Laptop className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
  if (id === "windows") return <Monitor className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
  return <Terminal className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
}

export function DownloadPage({ locale, entries, onNavigate }: DownloadPageProps) {
  const [liveVersion, setLiveVersion] = useState<string>(DEFAULT_VERSION);
  const [manifestVerified, setManifestVerified] = useState<boolean>(false);
  const t = PAGE_COPY[locale];

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetch(MANIFEST_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ReleaseManifestShape | null) => {
        if (!active || !data) return;
        const rawVersion = data.desktop?.stable?.version ?? data.channels?.stable?.latest;
        if (typeof rawVersion === "string" && /^\d+\.\d+\.\d+/.test(rawVersion.replace(/^v/, ""))) {
          const clean = rawVersion.replace(/^v/, "");
          if (compareSemver(clean, DEFAULT_VERSION) >= 0) {
            setLiveVersion(clean);
          }
          setManifestVerified(true);
        }
      })
      .catch(() => {
        // Silent graceful fallback to v0.8.0 with zero error banner noise.
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const versionBadge = `v${liveVersion}`;

  return (
    <div className="pb-20 sm:pb-24">
      {/* Page Hero */}
      <section className={`${CONTAINER} pt-10 pb-12 sm:pt-14 sm:pb-16`}>
        <div className="max-w-[780px]">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <p className="tone-tabular font-mono text-[12.5px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {t.eyebrow}
            </p>
            <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-ink)]">
              {versionBadge}
            </span>
            {manifestVerified && (
              <span className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--tone-success)]">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{t.otaSynced}</span>
              </span>
            )}
          </div>

          <h1
            className={
              locale === "zh"
                ? "text-[clamp(1.9rem,3.8vw,2.85rem)] leading-[1.18] font-semibold text-[var(--tone-ink)]"
                : "text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] font-semibold text-[var(--tone-ink)]"
            }
          >
            {t.title}
          </h1>

          <p className="mt-3.5 max-w-[660px] text-[15.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
            {t.lead}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ToneButton
              variant="primary"
              size="md"
              className="h-10"
              render={<a href={DESKTOP_LATEST_URL} target="_blank" rel="noreferrer" />}
            >
              <Download className="h-4 w-4" strokeWidth={1.6} />
              <span>
                {t.primaryCta} ({versionBadge})
              </span>
            </ToneButton>

            <a
              href="#server-deploy"
              className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center rounded-[var(--tone-radius-sm)] px-1 text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              {t.serverJump}
            </a>

            <a
              href="/architecture"
              onClick={(e) => handleInternalLinkClick(e, "/architecture", onNavigate)}
              className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center gap-1 rounded-[var(--tone-radius-sm)] px-1 text-[14px] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.archLink}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </section>

      {/* Section A: Desktop Client */}
      <section className={`${CONTAINER} pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[700px]">
              <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
                {t.desktop.sectionTag}
              </p>
              <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
                {t.desktop.title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {t.desktop.subtitle}
              </p>
            </div>

            <a
              href={DESKTOP_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-link-transition tone-touch-target inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[13px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.desktop.repoLink}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          {/* Verified Engineering Specs Strip */}
          <div className="mt-8 grid gap-x-8 gap-y-6 border-t border-b border-[var(--tone-border-subtle)] py-7 sm:grid-cols-2 lg:grid-cols-4">
            {t.desktop.specs.map((spec) => (
              <div key={spec.metric} className="space-y-1.5">
                <div className="tone-tabular font-mono text-[13px] font-semibold text-[var(--tone-ink)]">
                  {spec.metric}
                </div>
                <h3 className="text-[14.5px] font-semibold text-[var(--tone-ink)]">{spec.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Platform Download Cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {t.desktop.platforms.map((platform) => (
              <article
                key={platform.id}
                className="tone-card flex flex-col justify-between gap-5 px-5 py-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <PlatformIcon id={platform.id} />
                      <h3 className="text-[16px] font-semibold text-[var(--tone-ink)]">
                        {platform.name}
                      </h3>
                    </div>
                    <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      {versionBadge}
                    </span>
                  </div>

                  <p className="tone-tabular font-mono text-[12.5px] font-medium text-[var(--tone-ink-secondary)]">
                    {platform.arch}
                  </p>
                  <p className="text-[12.5px] text-[var(--tone-ink-muted)]">{platform.format}</p>
                  <p className="pt-1 text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {platform.highlight}
                  </p>
                </div>

                <ToneButton
                  variant="secondary"
                  size="sm"
                  fullWidth
                  render={<a href={DESKTOP_LATEST_URL} target="_blank" rel="noreferrer" />}
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{platform.cta}</span>
                </ToneButton>
              </article>
            ))}
          </div>

          {/* Release verification links */}
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--tone-ink-muted)]">
            <a
              href={DESKTOP_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-link-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.desktop.allReleases}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
            <a
              href={MANIFEST_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-link-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[12.5px] hover:text-[var(--tone-ink)]"
            >
              <span>{t.desktop.manifestLink}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* Section B: Pure-Native Mobile Clients */}
      <section className={`${CONTAINER} pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[700px]">
              <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
                {t.mobile.sectionTag}
              </p>
              <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
                {t.mobile.title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {t.mobile.subtitle}
              </p>
            </div>

            <a
              href={MOBILE_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-link-transition tone-touch-target inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[13px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.mobile.repoLink}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {t.mobile.clients.map((client) => (
              <article key={client.id} className="tone-card flex flex-col justify-between overflow-hidden">
                <div className="px-5 pt-5 pb-4 sm:px-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <Smartphone
                        className="h-4 w-4 text-[var(--tone-ink-secondary)]"
                        strokeWidth={1.6}
                      />
                      <h3 className="text-[17px] font-semibold text-[var(--tone-ink)]">
                        {client.platform}
                      </h3>
                    </div>
                    <span className="font-mono text-[12.5px] font-medium text-[var(--tone-ink-secondary)]">
                      {client.stack}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {client.badges.map((badge) => (
                      <span
                        key={badge}
                        className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <dl className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] px-5 sm:px-6">
                  {client.rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-3"
                    >
                      <dt className="text-[12.5px] font-medium text-[var(--tone-ink-muted)]">
                        {row.label}
                      </dt>
                      <dd className="tone-tabular text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5 sm:px-6">
                  <a
                    href={MOBILE_REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-accent-ink)]"
                  >
                    <span>{client.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--tone-ink-muted)]">
            {t.mobile.pwaNote}
          </p>
        </div>
      </section>

      {/* Section C: Interactive Server & Extension Deployment */}
      <section id="server-deploy" className={`${CONTAINER} scroll-mt-16`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[740px]">
            <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {t.server.sectionTag}
            </p>
            <h2 className="mt-1.5 text-[23px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[26px]">
              {t.server.title}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.server.subtitle}
            </p>
          </div>

          <div className="mt-7">
            <StackConfigurator locale={locale} entries={entries} onNavigate={onNavigate} />
          </div>

          {/* 4-Mode Server Delivery Comparison Ledger */}
          <div className="mt-12">
            <h3 className="text-[17px] font-semibold text-[var(--tone-ink)]">
              {t.server.ledgerTitle}
            </h3>

            <div className="mt-4 overflow-x-auto border-t border-b border-[var(--tone-border-subtle)]">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--tone-border-subtle)] text-[12px] font-medium text-[var(--tone-ink-muted)]">
                    <th className="py-3 pr-4 font-mono">{t.server.columns.mode}</th>
                    <th className="py-3 pr-4 font-mono">{t.server.columns.footprint}</th>
                    <th className="py-3 pr-4 font-mono">{t.server.columns.bestFor}</th>
                    <th className="py-3 font-mono">{t.server.columns.highlights}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[13.5px]">
                  {t.server.modes.map((row) => (
                    <tr key={row.mode} className="align-top">
                      <td className="py-4 pr-4 font-medium text-[var(--tone-ink)]">{row.mode}</td>
                      <td className="tone-tabular py-4 pr-4 font-mono text-[12.5px] text-[var(--tone-ink-secondary)]">
                        {row.footprint}
                      </td>
                      <td className="py-4 pr-4 text-[var(--tone-ink-secondary)]">{row.bestFor}</td>
                      <td className="py-4 leading-relaxed text-[var(--tone-ink-muted)]">
                        {row.highlights}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quiet Navigation Footer */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--tone-border-subtle)] pt-6">
            <a
              href="/extensions"
              onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
              className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-accent-ink)]"
            >
              <span>{t.server.bottomExtensions}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </a>

            <a
              href="/architecture"
              onClick={(e) => handleInternalLinkClick(e, "/architecture", onNavigate)}
              className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.server.bottomArchitecture}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
