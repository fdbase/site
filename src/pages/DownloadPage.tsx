import {
  ArrowUpRight,
  Download,
  Laptop,
  Monitor,
  Smartphone,
  Terminal,
} from "lucide-react";
import { useEffect, useState } from "react";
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

const PAGE_COPY = {
  zh: {
    title: "下载与部署",
    primaryCta: "下载桌面端",
    serverJump: "服务器部署",
    desktop: {
      title: "桌面端",
      allReleases: "全部版本",
      platforms: [
        { id: "macos", name: "macOS", spec: "Apple Silicon · macOS 13+", cta: "下载 .dmg" },
        { id: "windows", name: "Windows", spec: "Windows 10 / 11 (64 位)", cta: "下载 .exe" },
        { id: "linux", name: "Linux", spec: "AppImage · .deb", cta: "下载 Linux 版" },
      ],
    },
    mobile: {
      title: "手机端",
      clients: [
        { id: "android", name: "Android", cta: "GitHub" },
        { id: "ios", name: "iOS", cta: "GitHub" },
      ],
    },
    server: {
      title: "服务器部署",
    },
  },
  en: {
    title: "Download & Deploy",
    primaryCta: "Download Desktop",
    serverJump: "Server deploy",
    desktop: {
      title: "Desktop",
      allReleases: "All releases",
      platforms: [
        { id: "macos", name: "macOS", spec: "Apple Silicon · macOS 13+", cta: "Download .dmg" },
        { id: "windows", name: "Windows", spec: "Windows 10 / 11 (64-bit)", cta: "Download .exe" },
        { id: "linux", name: "Linux", spec: "AppImage · .deb", cta: "Download Linux" },
      ],
    },
    mobile: {
      title: "Mobile",
      clients: [
        { id: "android", name: "Android", cta: "GitHub" },
        { id: "ios", name: "iOS", cta: "GitHub" },
      ],
    },
    server: {
      title: "Server",
    },
  },
} as const;

function PlatformIcon({ id }: { id: string }) {
  if (id === "macos") return <Laptop className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
  if (id === "windows") return <Monitor className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
  return <Terminal className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />;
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
            href="#server-deploy"
            className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center rounded-[var(--tone-radius-sm)] px-1 text-[14.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            {t.serverJump}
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
                className="tone-card flex flex-col justify-between gap-5 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <PlatformIcon id={platform.id} />
                      <h3 className="text-[15.5px] font-semibold text-[var(--tone-ink)]">
                        {platform.name}
                      </h3>
                    </div>
                    <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
                      {versionBadge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[var(--tone-ink-muted)]">{platform.spec}</p>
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
                className="tone-card tone-pressable tone-press-card tone-focus flex items-center justify-between gap-4 px-5 py-4 hover:border-[var(--tone-border-strong)]"
              >
                <div className="inline-flex items-center gap-2.5">
                  <Smartphone className="h-4 w-4 text-[var(--tone-ink-secondary)]" strokeWidth={1.6} />
                  <span className="text-[15.5px] font-semibold text-[var(--tone-ink)]">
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

      <section id="server-deploy" className={`${CONTAINER} scroll-mt-16`}>
        <div className="border-t border-[var(--tone-border-subtle)] pt-10 sm:pt-12">
          <h2 className="text-[22px] leading-[1.25] font-semibold text-[var(--tone-ink)]">
            {t.server.title}
          </h2>

          <DeployTerminal
            tabs={deployCopy.tabs}
            copyLabel={deployCopy.copyLabel}
            copiedLabel={deployCopy.copiedLabel}
            copyFailedLabel={deployCopy.copyFailedLabel}
          />
        </div>
      </section>
    </div>
  );
}
