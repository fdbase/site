import { ArrowUpRight, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { DeployTerminal } from "../components/DeployTerminal";
import {
  AndroidLogo,
  AppleLogo,
  LinuxLogo,
  WindowsLogo,
} from "../components/PlatformIcons";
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

const PAGE_COPY = {
  zh: {
    title: "下载 FDBase",
    primaryCta: "下载电脑客户端",
    liveCta: "网页版直接用",
    desktop: {
      title: "电脑端",
      allReleases: "历史版本",
      platforms: [
        { id: "macos", name: "macOS", spec: "Apple Silicon", cta: "下载 macOS 版" },
        { id: "windows", name: "Windows", spec: "Windows 10 / 11", cta: "下载 Windows 版" },
        { id: "linux", name: "Linux", spec: "AppImage · .deb", cta: "下载 Linux 版" },
      ],
    },
    mobile: {
      title: "手机端",
      clients: [
        { id: "ios", name: "iOS", cta: "前往获取" },
        { id: "android", name: "Android", cta: "前往获取" },
      ],
    },
    server: {
      summary: "企业私有部署（供 IT 团队使用）",
    },
  },
  en: {
    title: "Download FDBase",
    primaryCta: "Download Desktop",
    liveCta: "Open Web App",
    desktop: {
      title: "Desktop",
      allReleases: "All releases",
      platforms: [
        { id: "macos", name: "macOS", spec: "Apple Silicon", cta: "Download for macOS" },
        { id: "windows", name: "Windows", spec: "Windows 10 / 11", cta: "Download for Windows" },
        { id: "linux", name: "Linux", spec: "AppImage · .deb", cta: "Download for Linux" },
      ],
    },
    mobile: {
      title: "Mobile",
      clients: [
        { id: "ios", name: "iOS", cta: "Get App" },
        { id: "android", name: "Android", cta: "Get App" },
      ],
    },
    server: {
      summary: "Self-host on your company server (for IT)",
    },
  },
} as const;

function OsBrandIcon({ id }: { id: string }) {
  if (id === "macos" || id === "ios") {
    return <AppleLogo className="h-5 w-5 text-[var(--tone-ink)]" />;
  }
  if (id === "windows") {
    return <WindowsLogo className="h-4.5 w-4.5 text-[var(--tone-accent)]" />;
  }
  if (id === "android") {
    return <AndroidLogo className="h-5 w-5 text-[#3DDC84]" />;
  }
  return <LinuxLogo className="h-5 w-5 text-[var(--tone-ink)]" />;
}

export function DownloadPage({ locale }: DownloadPageProps) {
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
      <section className={`${CONTAINER} pt-10 pb-12 sm:pt-14 sm:pb-14`}>
        <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.16] font-semibold text-[var(--tone-ink)]">
          {t.title}
        </h1>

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
            href={LINKS.liveDemo}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center gap-1 rounded-[var(--tone-radius-sm)] px-1 text-[14.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <span>{t.liveCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </section>

      <section className={`${CONTAINER} pb-14 sm:pb-18`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[22px] leading-[1.25] font-semibold text-[var(--tone-ink)]">
              {t.desktop.title}
            </h2>

            <a
              href={DESKTOP_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-link-transition inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.desktop.allReleases}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {t.desktop.platforms.map((platform) => (
              <article
                key={platform.id}
                className="tone-card flex flex-col justify-between gap-6 p-5"
              >
                <div className="flex items-center gap-3">
                  <OsBrandIcon id={platform.id} />
                  <div>
                    <h3 className="text-[16px] font-semibold text-[var(--tone-ink)]">
                      {platform.name}
                    </h3>
                    <p className="text-[12.5px] text-[var(--tone-ink-muted)]">{platform.spec}</p>
                  </div>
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

      <section className={`${CONTAINER} pb-14 sm:pb-18`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12">
          <h2 className="text-[22px] leading-[1.25] font-semibold text-[var(--tone-ink)]">
            {t.mobile.title}
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {t.mobile.clients.map((client) => (
              <a
                key={client.id}
                href={LINKS.mobile}
                target="_blank"
                rel="noreferrer"
                className="tone-card tone-pressable tone-press-card tone-focus flex items-center justify-between gap-4 p-5 hover:border-[var(--tone-border-strong)]"
              >
                <div className="flex items-center gap-3">
                  <OsBrandIcon id={client.id} />
                  <span className="text-[16px] font-semibold text-[var(--tone-ink)]">
                    {client.name}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--tone-ink-secondary)]">
                  <span>{client.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Progressive disclosure (P0-03): Server CLI deployment tucked for IT teams */}
      <section id="server-deploy" className={`${CONTAINER} scroll-mt-16`}>
        <details className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <summary className="tone-focus cursor-pointer list-none px-5 py-4 text-[15px] font-semibold text-[var(--tone-ink)] sm:px-6">
            {t.server.summary}
          </summary>

          <div className="border-t border-[var(--tone-border-subtle)] px-5 pt-1 pb-6 sm:px-6">
            <DeployTerminal
              tabs={deployCopy.tabs}
              copyLabel={deployCopy.copyLabel}
              copiedLabel={deployCopy.copiedLabel}
              copyFailedLabel={deployCopy.copyFailedLabel}
            />
          </div>
        </details>
      </section>
    </div>
  );
}
