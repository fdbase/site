import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  ChevronRight,
  Download,
  Globe,
  KeyRound,
  Layers,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";
import { useMemo } from "react";
import type { Locale } from "../content";
import {
  formatBytes,
  getEntryInstallCommand,
  type RegistryArtifact,
  type RegistryEntry,
  type RegistrySpecies,
  type RegistryTier,
} from "../data/registry";
import { ToneButton, ToneCopyButton } from "../tone";

export interface ExtensionDetailPageProps {
  locale: Locale;
  slug: string;
  entries: RegistryEntry[];
  onNavigate: (path: string) => void;
}

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";

function handleInternalLinkClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  path: string,
  onNavigate: (path: string) => void,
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

function getEntryName(entry: RegistryEntry, locale: Locale): string {
  return locale === "zh" ? entry.name["zh-CN"] || entry.name.en : entry.name.en;
}

function getEntryDescription(entry: RegistryEntry, locale: Locale): string {
  return locale === "zh"
    ? entry.description["zh-CN"] || entry.description.en
    : entry.description.en;
}

function getSpeciesLabel(species: RegistrySpecies, locale: Locale): string {
  if (locale === "zh") {
    switch (species) {
      case "plugin":
        return "插件";
      case "template":
        return "行业套件";
      case "theme":
        return "声明式主题";
    }
  }
  switch (species) {
    case "plugin":
      return "Plugin";
    case "template":
      return "Template";
    case "theme":
      return "Theme";
  }
}

function getCategoryLabel(category: string | undefined, locale: Locale): string | null {
  if (!category) return null;
  if (locale === "zh") {
    if (category === "connector") return "知识库连接器";
    if (category === "channel") return "IM 通道";
  } else {
    if (category === "connector") return "Connector";
    if (category === "channel") return "Channel";
  }
  return category;
}

function getTierInfo(tier: RegistryTier, locale: Locale): {
  badge: string;
  title: string;
  detail: string;
} {
  if (locale === "zh") {
    switch (tier) {
      case "tier1":
        return {
          badge: "Tier 1",
          title: "Tier 1 · 零可执行代码",
          detail:
            "纯声明式 JSON / Tone IR 资产包，无任何可执行二进制或脚本注入，由宿主机微核直接解析并受策略守卫约束。",
        };
      case "tier2":
        return {
          badge: "Tier 2",
          title: "Tier 2 · 静态二进制降权进程（UID 10002，零 Docker）",
          detail:
            "独立静态编译二进制进程，以低权限非 root UID 10002 运行并移除全部内核特权（cap_drop: ALL），通过 ext/wire v2 Reverse WebSocket 与宿主机通信，无需 Docker Daemon。",
        };
      case "tier3":
        return {
          badge: "Tier 3",
          title: "Tier 3 · 重型运行时 OCI 容器（@sha256 摘要锁定）",
          detail:
            "独立隔离容器运行时，镜像严格按不可变 @sha256 摘要锁定部署，网络出站与挂载边界由宿主机统一管控。",
        };
    }
  }

  switch (tier) {
    case "tier1":
      return {
        badge: "Tier 1",
        title: "Tier 1 · Zero executable code",
        detail:
          "Pure declarative manifest and L1 Tone IR bundle with zero executable binaries or JS injection; validated and executed safely inside the host microkernel.",
      };
    case "tier2":
      return {
        badge: "Tier 2",
        title: "Tier 2 · Static binary under lowered UID 10002, zero Docker",
        detail:
          "Out-of-process static binary running under unprivileged UID 10002 with cap_drop: [ALL] over ext/wire v2 Reverse WebSocket—no Docker daemon required.",
      };
    case "tier3":
      return {
        badge: "Tier 3",
        title: "Tier 3 · Heavy runtime OCI pinned by @sha256",
        detail:
          "Isolated container runtime pinned strictly to an immutable @sha256 image digest under host egress and policy controls.",
      };
  }
}

function formatPlatformLabel(platform: string, locale: Locale): string {
  switch (platform.toLowerCase()) {
    case "web":
      return "Web";
    case "desktop":
      return locale === "zh" ? "Desktop 桌面端" : "Desktop";
    case "mobile":
      return locale === "zh" ? "Mobile 移动端" : "Mobile";
    default:
      return platform;
  }
}

function isSingleArtifact(
  fdbpkg: RegistryArtifact | Record<string, RegistryArtifact>,
): fdbpkg is RegistryArtifact {
  return (
    typeof (fdbpkg as RegistryArtifact).url === "string" &&
    typeof (fdbpkg as RegistryArtifact).sha256 === "string"
  );
}

function truncateHash(hash: string): string {
  const clean = hash.replace(/^sha256:/i, "");
  if (clean.length <= 20) return hash;
  const prefix = hash.startsWith("sha256:") ? "sha256:" : "";
  return `${prefix}${clean.slice(0, 12)}…${clean.slice(-8)}`;
}

function getRepoShortName(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.pathname.replace(/^\/+/, "") || url;
  } catch {
    return url;
  }
}

interface ArtifactRow {
  target: string;
  label: string;
  artifact: RegistryArtifact;
}

function extractFdbpkgRows(entry: RegistryEntry, locale: Locale): ArtifactRow[] {
  const fdbpkg = entry.artifacts?.fdbpkg;
  if (!fdbpkg) return [];
  if (isSingleArtifact(fdbpkg)) {
    return [
      {
        target: "universal",
        label: locale === "zh" ? "通用声明式包 (.fdbpkg)" : "Universal (.fdbpkg)",
        artifact: fdbpkg,
      },
    ];
  }
  return Object.entries(fdbpkg).map(([arch, artifact]) => ({
    target: arch,
    label: arch,
    artifact,
  }));
}

export function ExtensionDetailPage({
  locale,
  slug,
  entries,
  onNavigate,
}: ExtensionDetailPageProps) {
  const isZh = locale === "zh";

  const entry = useMemo(
    () => entries.find((item) => item.slug === slug),
    [entries, slug],
  );

  const relatedEntries = useMemo(() => {
    if (!entry) return [];
    const others = entries.filter((item) => item.slug !== entry.slug);
    const sameSpeciesAndCategory = others.filter(
      (item) =>
        item.species === entry.species &&
        entry.category !== undefined &&
        item.category === entry.category,
    );
    const sameSpecies = others.filter(
      (item) =>
        item.species === entry.species &&
        !sameSpeciesAndCategory.some((picked) => picked.slug === item.slug),
    );
    const fallback = others.filter(
      (item) =>
        !sameSpeciesAndCategory.some((picked) => picked.slug === item.slug) &&
        !sameSpecies.some((picked) => picked.slug === item.slug),
    );
    return [...sameSpeciesAndCategory, ...sameSpecies, ...fallback].slice(0, 3);
  }, [entries, entry]);

  if (!entry) {
    return (
      <div className={`${CONTAINER} pt-8 pb-24 sm:pt-12`}>
        <nav aria-label={isZh ? "面包屑导航" : "Breadcrumb"} className="mb-8">
          <a
            href="/extensions"
            onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
            className="tone-focus tone-link-transition inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{isZh ? "返回生态目录" : "Back to Extensions"}</span>
          </a>
        </nav>

        <section className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-6 py-16 text-center">
          <p className="font-mono text-[12.5px] text-[var(--tone-ink-muted)]">404 · {slug}</p>
          <h1 className="mt-2 text-[22px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "未找到该扩展" : "Extension not found"}
          </h1>
          <p className="mx-auto mt-2 max-w-[460px] text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
            {isZh
              ? `官方目录中不存在 slug 为 "${slug}" 的已验证扩展，可能已更名或尚未发布。`
              : `No verified listing with slug "${slug}" exists in the official registry. It may have moved or not been published yet.`}
          </p>
          <div className="mt-6">
            <ToneButton
              variant="primary"
              size="md"
              render={
                <a
                  href="/extensions"
                  onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
                />
              }
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              <span>{isZh ? "浏览全部扩展" : "Browse all extensions"}</span>
            </ToneButton>
          </div>
        </section>
      </div>
    );
  }

  const title = getEntryName(entry, locale);
  const description = getEntryDescription(entry, locale);
  const categoryLabel = getCategoryLabel(entry.category, locale);
  const tierInfo = getTierInfo(entry.tier, locale);
  const installCommand = getEntryInstallCommand(entry);
  const egressDomains = entry.egressDomains ?? [];
  const fdbpkgRows = extractFdbpkgRows(entry, locale);
  const ociArtifact = entry.artifacts?.oci;
  const requiresPlugins = entry.requiresPlugins ?? [];
  const isGold = entry.certification === "gold";
  const repoShort = getRepoShortName(entry.repository);

  return (
    <div className={`${CONTAINER} pt-8 pb-20 sm:pt-12 sm:pb-24`}>
      {/* Breadcrumb */}
      <nav
        aria-label={isZh ? "面包屑导航" : "Breadcrumb"}
        className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--tone-ink-muted)]"
      >
        <a
          href="/extensions"
          onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
          className="tone-focus tone-link-transition rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
        >
          {isZh ? "生态目录" : "Extensions"}
        </a>
        <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
        <span aria-current="page" className="truncate font-medium text-[var(--tone-ink)]">
          {title}
        </span>
      </nav>

      {/* Hero Strip */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-ink-secondary)]">
            {getSpeciesLabel(entry.species, locale)}
            {categoryLabel ? ` / ${categoryLabel}` : ""}
          </span>

          <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-ink-secondary)]">
            {tierInfo.badge}
          </span>

          {isGold && (
            <span className="inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[12px] font-medium text-[var(--tone-ink)]">
              <ShieldCheck
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--tone-success)]"
                strokeWidth={1.8}
              />
              <span>{isZh ? "Gold 官方认证" : "Gold Certified"}</span>
            </span>
          )}

          <span className="tone-tabular font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
            v{entry.version}
          </span>
          <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
            ·
          </span>
          <span className="font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
            {entry.license}
          </span>
        </div>

        <h1 className="mt-3.5 text-[clamp(1.7rem,3.3vw,2.4rem)] leading-[1.16] font-semibold text-[var(--tone-ink)]">
          {title}
        </h1>

        <p className="tone-tabular mt-1.5 font-mono text-[12.5px] text-[var(--tone-ink-faint)]">
          {entry.id}
        </p>

        <p className="mt-3.5 max-w-[760px] text-[15px] leading-[1.7] text-[var(--tone-ink-secondary)] sm:text-[15.5px]">
          {description}
        </p>

        {/* Primary Install Command Box */}
        <div className="tone-card mt-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-4 py-2.5 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--tone-ink-muted)]">
              <span className="font-medium text-[var(--tone-ink)]">
                {isZh ? "CLI 安装命令" : "CLI Install Command"}
              </span>
              <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
                {isZh
                  ? `最低宿主机 v${entry.minHostVersion}`
                  : `Min Host v${entry.minHostVersion}`}
              </span>
            </div>

            <ToneCopyButton
              value={installCommand}
              label={isZh ? "复制命令" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              failedLabel={isZh ? "复制失败" : "Copy failed"}
              variant="secondary"
              size="sm"
            />
          </div>

          <div className="bg-[var(--tone-bg-subtle)] px-4 py-3.5 sm:px-5">
            <pre className="overflow-x-auto font-mono text-[13.5px] leading-[1.6] text-[var(--tone-ink)]">
              <code>{installCommand}</code>
            </pre>
          </div>
        </div>

        {/* Web Studio Hint & Source Link */}
        <div className="mt-3.5 flex flex-col justify-between gap-2.5 text-[13.5px] text-[var(--tone-ink-muted)] sm:flex-row sm:items-center">
          <p>
            {isZh ? (
              <>
                也可在 FDBase Web Studio 前往「设置 → 扩展目录」搜索{" "}
                <code className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--tone-ink)]">
                  {entry.slug}
                </code>{" "}
                一键安装。
              </>
            ) : (
              <>
                Or install in one click from FDBase Web Studio under Settings → Extensions by
                searching{" "}
                <code className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--tone-ink)]">
                  {entry.slug}
                </code>
                .
              </>
            )}
          </p>

          <a
            href={entry.repository}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-link-transition inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-accent-ink)]"
          >
            <span>{isZh ? `查看源码 (${repoShort})` : `Source (${repoShort})`}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </header>

      {/* SECURITY NUTRITION LABEL */}
      <section aria-labelledby="security-nutrition-heading" className="mt-14">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {isZh ? "安全透明披露 · ZERO-TRUST AUDIT" : "TRANSPARENCY DISCLOSURE · ZERO-TRUST AUDIT"}
            </p>
            <h2
              id="security-nutrition-heading"
              className="mt-1 text-[21px] leading-[1.24] font-semibold text-[var(--tone-ink)] sm:text-[24px]"
            >
              {isZh ? "安全营养标签" : "Security Nutrition Label"}
            </h2>
          </div>
          <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
            {entry.schemaVersion}
          </span>
        </div>

        <dl className="mt-5 divide-y divide-[var(--tone-border-subtle)] border-t-2 border-b-2 border-[var(--tone-ink)]">
          {/* a) Network Egress Allowlist */}
          <div className="grid gap-2 py-5 sm:grid-cols-[230px_1fr] sm:gap-6">
            <dt className="flex items-start gap-2 text-[14px] font-semibold text-[var(--tone-ink)]">
              <Globe
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.6}
              />
              <span>{isZh ? "网络出站白名单" : "Network Egress Allowlist"}</span>
            </dt>
            <dd className="min-w-0">
              {egressDomains.length === 0 ? (
                <div className="flex items-start gap-2 text-[14px] font-medium text-[var(--tone-success)]">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.8}
                  />
                  <span>
                    {isZh
                      ? "零外部网络出站 — 纯声明式资产，离线与政企内网环境绝对安全"
                      : "Zero external network egress — pure declarative / offline safe"}
                  </span>
                </div>
              ) : (
                <div>
                  <p className="tone-tabular text-[13.5px] text-[var(--tone-ink-secondary)]">
                    {isZh
                      ? `仅允许访问以下 ${egressDomains.length} 个显式声明域名，其余出站流量默认阻断：`
                      : `Explicitly allowlisted to ${egressDomains.length} ${egressDomains.length === 1 ? "domain" : "domains"}; all other outbound traffic is blocked by default:`}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {egressDomains.map((domain) => (
                      <li key={domain}>
                        <code className="inline-block rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[12.5px] text-[var(--tone-ink)]">
                          {domain}
                        </code>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </dd>
          </div>

          {/* b) Execution Isolation */}
          <div className="grid gap-2 py-5 sm:grid-cols-[230px_1fr] sm:gap-6">
            <dt className="flex items-start gap-2 text-[14px] font-semibold text-[var(--tone-ink)]">
              <Layers
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.6}
              />
              <span>{isZh ? "运行隔离级别" : "Execution Isolation"}</span>
            </dt>
            <dd className="space-y-1">
              <p className="text-[14.5px] font-medium text-[var(--tone-ink)]">{tierInfo.title}</p>
              <p className="text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {tierInfo.detail}
              </p>
            </dd>
          </div>

          {/* c) Trust & Verification */}
          <div className="grid gap-2 py-5 sm:grid-cols-[230px_1fr] sm:gap-6">
            <dt className="flex items-start gap-2 text-[14px] font-semibold text-[var(--tone-ink)]">
              <KeyRound
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.6}
              />
              <span>{isZh ? "可信签名与校验" : "Trust & Verification"}</span>
            </dt>
            <dd className="space-y-1">
              <p className="tone-tabular text-[14.5px] font-medium text-[var(--tone-ink)]">
                {isZh
                  ? `Ed25519 签名目录 · ${entry.license} · 最低宿主机 v${entry.minHostVersion}`
                  : `Ed25519 Signed Registry · ${entry.license} · Min Host v${entry.minHostVersion}`}
              </p>
              <p className="text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {isGold
                  ? isZh
                    ? "已通过 FDBase Gold 认证：完成出站声明审计、双层 Ed25519 离线签名验证与 SHA-256 制品一致性核验。"
                    : "Gold Certified by FDBase: verified egress allowlist declaration, offline Ed25519 registry signature, and SHA-256 artifact integrity."
                  : isZh
                    ? "索引清单由官方 Ed25519 密钥签名分发，安装时宿主机自动校验制品 SHA-256。"
                    : "Indexed with official Ed25519 signature verification; host automatically checks artifact SHA-256 on install."}
              </p>
            </dd>
          </div>

          {/* d) Multi-Platform Compatibility */}
          <div className="grid gap-2 py-5 sm:grid-cols-[230px_1fr] sm:gap-6">
            <dt className="flex items-start gap-2 text-[14px] font-semibold text-[var(--tone-ink)]">
              <MonitorSmartphone
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.6}
              />
              <span>{isZh ? "多端兼容能力" : "Multi-Platform Compatibility"}</span>
            </dt>
            <dd className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {entry.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 text-[12.5px] font-medium text-[var(--tone-ink)]"
                  >
                    {formatPlatformLabel(platform, locale)}
                  </span>
                ))}
              </div>
              <p className="text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {isZh
                  ? "通过 L1 Tone IR 统一声明式渲染，在 Web Studio、桌面端与纯原生移动端保持一致交互与零 WebView 兼容。"
                  : "Rendered uniformly via L1 Tone IR across Web Studio, Desktop, and native Mobile clients with zero WebView drift."}
              </p>
            </dd>
          </div>

          {/* e) Dependencies */}
          <div className="grid gap-2 py-5 sm:grid-cols-[230px_1fr] sm:gap-6">
            <dt className="flex items-start gap-2 text-[14px] font-semibold text-[var(--tone-ink)]">
              <Box
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.6}
              />
              <span>{isZh ? "前置插件依赖" : "Dependencies"}</span>
            </dt>
            <dd>
              {requiresPlugins.length === 0 ? (
                <p className="text-[14px] text-[var(--tone-ink-secondary)]">
                  {isZh ? "无外部依赖（独立运行）" : "None — standalone"}
                </p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {requiresPlugins.map((dep) => {
                    const matched = entries.find(
                      (candidate) => candidate.id === dep || candidate.slug === dep,
                    );
                    if (matched) {
                      const depPath = `/extensions/${matched.slug}`;
                      return (
                        <li key={dep}>
                          <a
                            href={depPath}
                            onClick={(e) => handleInternalLinkClick(e, depPath, onNavigate)}
                            className="tone-focus tone-color-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[13px] font-medium text-[var(--tone-accent-ink)] hover:border-[var(--tone-border-strong)] hover:bg-[var(--tone-bg-hover)]"
                          >
                            <span>{getEntryName(matched, locale)}</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </a>
                        </li>
                      );
                    }
                    return (
                      <li key={dep}>
                        <code className="inline-block rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[12.5px] text-[var(--tone-ink)]">
                          {dep}
                        </code>
                      </li>
                    );
                  })}
                </ul>
              )}
            </dd>
          </div>
        </dl>
      </section>

      {/* Supply-Chain Artifacts Ledger */}
      {(fdbpkgRows.length > 0 || ociArtifact) && (
        <section aria-labelledby="artifacts-ledger-heading" className="mt-14">
          <div className="max-w-[740px]">
            <h2
              id="artifacts-ledger-heading"
              className="text-[20px] leading-[1.25] font-semibold text-[var(--tone-ink)] sm:text-[22px]"
            >
              {isZh ? "供应链制品与 SHA-256 校验台账" : "Supply-Chain Artifacts Ledger"}
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--tone-ink-muted)]">
              {isZh
                ? "所有发行包均支持离线下载与 SHA-256 哈希核验，适用于气隙（Air-Gapped）与企业内网私有部署。"
                : "Download release packages directly or verify full 64-character SHA-256 digests for air-gapped and sovereign deployments."}
            </p>
          </div>

          <div className="mt-5 divide-y divide-[var(--tone-border-subtle)] border-t border-b border-[var(--tone-border-subtle)]">
            {fdbpkgRows.map(({ target, label, artifact }) => (
              <div
                key={target}
                className="flex flex-col justify-between gap-3 py-4 md:flex-row md:items-center md:gap-6"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[13.5px] font-semibold text-[var(--tone-ink)]">
                      {label}
                    </span>
                    <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      .fdbpkg
                    </span>
                    <span className="tone-tabular font-mono text-[12.5px] text-[var(--tone-ink-secondary)]">
                      {formatBytes(artifact.sizeBytes)}
                    </span>
                    {artifact.maxSizeBytes && (
                      <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
                        {isZh
                          ? `（上限 ${formatBytes(artifact.maxSizeBytes)}）`
                          : `(cap ${formatBytes(artifact.maxSizeBytes)})`}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[12px] text-[var(--tone-ink-faint)]">
                      SHA-256
                    </span>
                    <code
                      title={artifact.sha256}
                      className="tone-tabular font-mono text-[12.5px] text-[var(--tone-ink-muted)]"
                    >
                      {truncateHash(artifact.sha256)}
                    </code>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <ToneCopyButton
                    value={artifact.sha256}
                    label={isZh ? "复制 SHA-256" : "Copy SHA-256"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    failedLabel={isZh ? "失败" : "Failed"}
                    variant="secondary"
                    size="sm"
                  />
                  <ToneButton
                    variant="ghost"
                    size="sm"
                    render={<a href={artifact.url} target="_blank" rel="noreferrer" />}
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{isZh ? "下载" : "Download"}</span>
                  </ToneButton>
                </div>
              </div>
            ))}

            {ociArtifact && (
              <div className="flex flex-col justify-between gap-3 py-4 md:flex-row md:items-center md:gap-6">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="break-all font-mono text-[13.5px] font-semibold text-[var(--tone-ink)]">
                      {ociArtifact.image}
                    </span>
                    <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      OCI
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[12px] text-[var(--tone-ink-faint)]">
                      Digest
                    </span>
                    <code
                      title={ociArtifact.digest}
                      className="tone-tabular font-mono text-[12.5px] text-[var(--tone-ink-muted)]"
                    >
                      {truncateHash(ociArtifact.digest)}
                    </code>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <ToneCopyButton
                    value={ociArtifact.digest}
                    label={isZh ? "复制 Digest" : "Copy Digest"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    failedLabel={isZh ? "失败" : "Failed"}
                    variant="secondary"
                    size="sm"
                  />
                  <ToneCopyButton
                    value={`${ociArtifact.image}@${ociArtifact.digest}`}
                    label={isZh ? "复制镜像引用" : "Copy Image Ref"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    failedLabel={isZh ? "失败" : "Failed"}
                    variant="ghost"
                    size="sm"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Extensions */}
      {relatedEntries.length > 0 && (
        <section
          aria-labelledby="related-extensions-heading"
          className="mt-14 border-t border-[var(--tone-border-subtle)] pt-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="related-extensions-heading"
              className="text-[19px] font-semibold text-[var(--tone-ink)]"
            >
              {isZh ? "相关扩展" : "Related Extensions"}
            </h2>
            <a
              href="/extensions"
              onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
              className="tone-focus tone-link-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{isZh ? "查看全部扩展" : "Browse all extensions"}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {relatedEntries.map((item) => {
              const itemPath = `/extensions/${item.slug}`;
              const itemEgressCount = item.egressDomains?.length ?? 0;
              return (
                <a
                  key={item.slug}
                  href={itemPath}
                  onClick={(e) => handleInternalLinkClick(e, itemPath, onNavigate)}
                  className="tone-card tone-pressable tone-press-card tone-focus group flex flex-col justify-between p-4 hover:border-[var(--tone-border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                        {getSpeciesLabel(item.species, locale)}
                      </span>
                      <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-secondary)]">
                        {getTierInfo(item.tier, locale).badge}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-[15px] font-semibold text-[var(--tone-ink)]">
                      {getEntryName(item, locale)}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--tone-ink-secondary)]">
                      {getEntryDescription(item, locale)}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-[12px]">
                    <span
                      className={
                        itemEgressCount === 0
                          ? "font-medium text-[var(--tone-success)]"
                          : "tone-tabular text-[var(--tone-ink-muted)]"
                      }
                    >
                      {itemEgressCount === 0
                        ? isZh
                          ? "零网络出站"
                          : "Zero Egress"
                        : isZh
                          ? `${itemEgressCount} 个出站域名`
                          : `${itemEgressCount} egress ${itemEgressCount === 1 ? "domain" : "domains"}`}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[var(--tone-ink-muted)] transition-transform duration-[160ms] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      strokeWidth={1.6}
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
