import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Laptop,
  Monitor,
  Smartphone,
  Terminal,
} from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";
import { DeployTerminal } from "../components/DeployTerminal";
import { COPY, LINKS, type Locale } from "../content";
import { ToneButton } from "../tone";

export interface DownloadPageProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";
const DEFAULT_VERSION = "0.8.0";
const DESKTOP_RELEASES_URL = "https://github.com/fdbase/desktop/releases";
const DESKTOP_LATEST_URL = "https://github.com/fdbase/desktop/releases/latest";
const MANIFEST_URL = "https://fdbase.com/releases/manifest.json";

interface ReleaseManifestShape {
  channels?: { stable?: { latest?: string } };
  desktop?: { stable?: { version?: string } };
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
    title: "下载与部署",
    lead: "下载桌面端和手机端随时使用，或者把服务端部署到自己的服务器上。",
    primaryCta: "下载桌面端",
    serverJump: "服务器部署指南",
    desktop: {
      title: "桌面客户端",
      subtitle: "轻巧不占内存，支持会议双轨录音、本地文件夹自动同步和快捷键随时呼出。",
      allReleases: "查看全部历史版本",
      platforms: [
        {
          id: "macos",
          name: "macOS",
          requirement: "Apple Silicon · macOS 13 及以上",
          note: "支持系统与麦克风双轨录音、本地文件夹同步与快捷键速记。",
          cta: "下载 macOS 版",
        },
        {
          id: "windows",
          name: "Windows",
          requirement: "Windows 10 / 11 (64 位)",
          note: "支持电脑内录与麦克风采集、文件夹自动同步与后台静默连接。",
          cta: "下载 Windows 版",
        },
        {
          id: "linux",
          name: "Linux",
          requirement: "AppImage / .deb",
          note: "免折腾直接连接企业 FDBase 服务，支持主流桌面环境。",
          cta: "下载 Linux 版",
        },
      ],
    },
    mobile: {
      title: "手机端",
      subtitle: "随时在手机上查数据、看报表、批流程。不想装 App，直接用手机浏览器扫码打开也能用。",
      clients: [
        {
          id: "android",
          name: "Android",
          note: "原生流畅体验，支持弱网离线缓存与审批推送提醒。",
          cta: "前往 GitHub 获取",
        },
        {
          id: "ios",
          name: "iOS",
          note: "原生界面与深浅色自适应，支持面容解锁与即时审批。",
          cta: "前往 GitHub 获取",
        },
      ],
    },
    server: {
      title: "部署到自己的服务器",
      subtitle: "数据完全留在你自己手里，单台 512 MB 内存的小服务器就能稳定跑起来。",
      nextExtensions: "浏览可用扩展与模板",
      nextSecurity: "了解工作原理与安全保障",
    },
  },
  en: {
    title: "Download & Deploy",
    lead: "Get the desktop and mobile apps, or self-host FDBase on your own server in minutes.",
    primaryCta: "Download Desktop",
    serverJump: "Self-host on a server",
    desktop: {
      title: "Desktop App",
      subtitle: "Fast and lightweight, with dual-track meeting recording, local folder sync, and quick capture.",
      allReleases: "View all releases",
      platforms: [
        {
          id: "macos",
          name: "macOS",
          requirement: "Apple Silicon · macOS 13+",
          note: "System + mic recording, local folder sync, and instant shortcut capture.",
          cta: "Download for macOS",
        },
        {
          id: "windows",
          name: "Windows",
          requirement: "Windows 10 / 11 (64-bit)",
          note: "System audio capture, folder sync, and quiet background connection.",
          cta: "Download for Windows",
        },
        {
          id: "linux",
          name: "Linux",
          requirement: "AppImage / .deb",
          note: "Portable packages connecting directly to your FDBase server.",
          cta: "Download for Linux",
        },
      ],
    },
    mobile: {
      title: "Mobile",
      subtitle: "Check data and approve requests on the go — or simply open your server in a mobile browser with zero install.",
      clients: [
        {
          id: "android",
          name: "Android",
          note: "Native performance with offline support and instant approval alerts.",
          cta: "Get on GitHub",
        },
        {
          id: "ios",
          name: "iOS",
          note: "Native interface with biometric unlock and real-time approvals.",
          cta: "Get on GitHub",
        },
      ],
    },
    server: {
      title: "Self-Host Server",
      subtitle: "Keep all data on your own infrastructure. Runs comfortably on a single 512 MB server.",
      nextExtensions: "Browse extensions & templates",
      nextSecurity: "See how it works and stays secure",
    },
  },
} as const;

function PlatformIcon({ id }: { id: string }) {
  if (id === "macos") return <Laptop className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
  if (id === "windows") return <Monitor className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
  return <Terminal className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
}

export function DownloadPage({ locale, onNavigate }: DownloadPageProps) {
  const [liveVersion, setLiveVersion] = useState<string>(DEFAULT_VERSION);
  const t = PAGE_COPY[locale];
  const deployCopy = COPY[locale].deploySection;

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
        }
      })
      .catch(() => {
        // Silent graceful fallback
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const versionBadge = `v${liveVersion}`;

  return (
    <div className="pb-20 sm:pb-24">
      {/* Header */}
      <section className={`${CONTAINER} pt-10 pb-12 sm:pt-14 sm:pb-16`}>
        <div className="max-w-[680px]">
          <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.16] font-semibold text-[var(--tone-ink)]">
            {t.title}
          </h1>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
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
              className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center rounded-[var(--tone-radius-sm)] px-1 text-[14.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              {t.serverJump}
            </a>
          </div>
        </div>
      </section>

      {/* Desktop */}
      <section className={`${CONTAINER} pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[620px]">
              <h2 className="text-[22px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[25px]">
                {t.desktop.title}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {t.desktop.subtitle}
              </p>
            </div>

            <a
              href={DESKTOP_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-link-transition inline-flex w-fit shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.desktop.allReleases}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {t.desktop.platforms.map((platform) => (
              <article
                key={platform.id}
                className="tone-card flex flex-col justify-between gap-5 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <PlatformIcon id={platform.id} />
                      <h3 className="text-[16px] font-semibold text-[var(--tone-ink)]">
                        {platform.name}
                      </h3>
                    </div>
                    <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
                      {versionBadge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] text-[var(--tone-ink-muted)]">
                    {platform.requirement}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {platform.note}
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
        </div>
      </section>

      {/* Mobile */}
      <section className={`${CONTAINER} pb-16 sm:pb-20`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[620px]">
            <h2 className="text-[22px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[25px]">
              {t.mobile.title}
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.mobile.subtitle}
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {t.mobile.clients.map((client) => (
              <article
                key={client.id}
                className="tone-card flex flex-col justify-between gap-5 p-5"
              >
                <div>
                  <div className="inline-flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />
                    <h3 className="text-[16px] font-semibold text-[var(--tone-ink)]">
                      {client.name}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {client.note}
                  </p>
                </div>

                <a
                  href={LINKS.mobile}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-focus tone-link-transition inline-flex w-fit items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
                >
                  <span>{client.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Server Deployment */}
      <section id="server-deploy" className={`${CONTAINER} scroll-mt-16`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-14">
          <div className="max-w-[640px]">
            <h2 className="text-[22px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[25px]">
              {t.server.title}
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.server.subtitle}
            </p>
          </div>

          <DeployTerminal
            tabs={deployCopy.tabs}
            copyLabel={deployCopy.copyLabel}
            copiedLabel={deployCopy.copiedLabel}
            copyFailedLabel={deployCopy.copyFailedLabel}
          />

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--tone-border-subtle)] pt-6">
            <a
              href="/extensions"
              onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
              className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
            >
              <span>{t.server.nextExtensions}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </a>

            <a
              href="/architecture"
              onClick={(e) => handleInternalLinkClick(e, "/architecture", onNavigate)}
              className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.server.nextSecurity}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
