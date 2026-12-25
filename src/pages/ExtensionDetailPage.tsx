import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Download,
  ShieldCheck,
} from "lucide-react";
import { useMemo } from "react";
import { ExtensionIcon } from "../components/ExtensionIcon";
import type { Locale } from "../content";
import { getExtensionSummary, getExtensionTitle } from "../data/extensionCopy";
import {
  formatBytes,
  getEntryInstallCommand,
  type RegistryArtifact,
  type RegistryEntry,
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

function getKindLabel(entry: RegistryEntry, locale: Locale): string {
  if (locale === "zh") {
    if (entry.category === "connector") return "知识库连接";
    if (entry.category === "channel") return "聊天工具";
    if (entry.species === "template") return "行业模板";
    if (entry.species === "theme") return "界面主题";
    return "插件";
  }
  if (entry.category === "connector") return "Knowledge";
  if (entry.category === "channel") return "Messaging";
  if (entry.species === "template") return "Template";
  if (entry.species === "theme") return "Theme";
  return "Plugin";
}

function getRunModeText(tier: RegistryTier, locale: Locale): string {
  if (locale === "zh") {
    switch (tier) {
      case "tier1":
        return "纯配置模板（不含可执行代码，安全直接导入）";
      case "tier2":
        return "独立隔离插件（低权限运行，不影响主系统）";
      case "tier3":
        return "独立容器运行（与其他服务完全隔离）";
    }
  }
  switch (tier) {
    case "tier1":
      return "Pure configuration pack (no executable code)";
    case "tier2":
      return "Isolated plugin process (least-privilege sandbox)";
    case "tier3":
      return "Isolated container runtime";
  }
}

function formatPlatformLabel(platform: string, locale: Locale): string {
  switch (platform.toLowerCase()) {
    case "web":
      return "Web";
    case "desktop":
      return locale === "zh" ? "桌面端" : "Desktop";
    case "mobile":
      return locale === "zh" ? "手机端" : "Mobile";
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
        label: locale === "zh" ? "通用安装包" : "Universal package",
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
    const sameCategory = others.filter(
      (item) =>
        item.species === entry.species &&
        entry.category !== undefined &&
        item.category === entry.category,
    );
    const sameSpecies = others.filter(
      (item) =>
        item.species === entry.species &&
        !sameCategory.some((picked) => picked.slug === item.slug),
    );
    const fallback = others.filter(
      (item) =>
        !sameCategory.some((picked) => picked.slug === item.slug) &&
        !sameSpecies.some((picked) => picked.slug === item.slug),
    );
    return [...sameCategory, ...sameSpecies, ...fallback].slice(0, 3);
  }, [entries, entry]);

  if (!entry) {
    return (
      <div className={`${CONTAINER} pt-10 pb-24 sm:pt-14`}>
        <nav aria-label={isZh ? "面包屑" : "Breadcrumb"} className="mb-8">
          <a
            href="/extensions"
            onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
            className="tone-focus tone-link-transition inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{isZh ? "返回扩展列表" : "Back to Extensions"}</span>
          </a>
        </nav>

        <section className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-6 py-16 text-center">
          <h1 className="text-[22px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "未找到这项扩展" : "Extension not found"}
          </h1>
          <p className="mx-auto mt-2 max-w-[420px] text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
            {isZh ? "它可能已更名或尚未发布，去全部列表里看看吧。" : "It may have moved or hasn't been published yet."}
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
              <span>{isZh ? "浏览全部扩展" : "Browse all extensions"}</span>
            </ToneButton>
          </div>
        </section>
      </div>
    );
  }

  const title = getExtensionTitle(entry, locale);
  const summary = getExtensionSummary(entry, locale);
  const installCommand = getEntryInstallCommand(entry);
  const egressDomains = entry.egressDomains ?? [];
  const fdbpkgRows = extractFdbpkgRows(entry, locale);
  const ociArtifact = entry.artifacts?.oci;
  const requiresPlugins = entry.requiresPlugins ?? [];

  return (
    <div className={`${CONTAINER} pt-10 pb-20 sm:pt-14 sm:pb-24`}>
      {/* Breadcrumb */}
      <nav
        aria-label={isZh ? "面包屑" : "Breadcrumb"}
        className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--tone-ink-muted)]"
      >
        <a
          href="/extensions"
          onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
          className="tone-focus tone-link-transition rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
        >
          {isZh ? "扩展与模板" : "Extensions"}
        </a>
        <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
        <span aria-current="page" className="truncate font-medium text-[var(--tone-ink)]">
          {title}
        </span>
      </nav>

      {/* App Store Style Header */}
      <header className="mt-6 max-w-[740px]">
        <div className="flex items-start gap-4 sm:gap-5">
          <ExtensionIcon slug={entry.slug} species={entry.species} size="lg" className="mt-0.5" />

          <div className="min-w-0 flex-1">
            <h1 className="text-[clamp(1.65rem,3.2vw,2.3rem)] leading-[1.16] font-semibold text-[var(--tone-ink)]">
              {title}
            </h1>

            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[13px] text-[var(--tone-ink-muted)]">
              <span>{getKindLabel(entry, locale)}</span>
              <span aria-hidden="true">·</span>
              <span className="tone-tabular font-mono">v{entry.version}</span>
              <span aria-hidden="true">·</span>
              <span>{isZh ? "免费开源" : "Free & Open Source"}</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--tone-ink-secondary)]">
          {summary}
        </p>

        {/* Install Box */}
        <div className="tone-card mt-6 overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-4 py-2.5 sm:px-5">
            <span className="text-[13px] font-medium text-[var(--tone-ink)]">
              {isZh ? "命令行一键安装" : "Install via CLI"}
            </span>
            <ToneCopyButton
              value={installCommand}
              label={isZh ? "复制" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              failedLabel={isZh ? "复制失败" : "Failed"}
              variant="secondary"
              size="sm"
            />
          </div>
          <div className="bg-[var(--tone-bg-subtle)] px-4 py-3.5 sm:px-5">
            <pre className="overflow-x-auto font-mono text-[13px] leading-[1.6] text-[var(--tone-ink)]">
              <code>{installCommand}</code>
            </pre>
          </div>
        </div>

        <div className="mt-3.5 flex flex-col justify-between gap-2 text-[13.5px] text-[var(--tone-ink-muted)] sm:flex-row sm:items-center">
          <p>
            {isZh
              ? "也可以直接在后台「设置 → 扩展」里搜索名称一键安装。"
              : "Or install with one click inside Settings → Extensions."}
          </p>
          <a
            href={entry.repository}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-link-transition inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
          >
            <span>{isZh ? "查看开源代码" : "View source"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </header>

      {/* Plain-Language Details & Permissions */}
      <section className="mt-14 max-w-[740px]">
        <h2 className="text-[18px] font-semibold text-[var(--tone-ink)]">
          {isZh ? "权限与说明" : "Details & Permissions"}
        </h2>

        <dl className="mt-4 divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
          <div className="grid gap-1.5 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
            <dt className="text-[13.5px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "联网范围" : "Network access"}
            </dt>
            <dd className="min-w-0 text-[14px] text-[var(--tone-ink-secondary)]">
              {egressDomains.length === 0 ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--tone-success)]">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                  <span>{isZh ? "不联网，完全在本地运行" : "Offline only — no external network calls"}</span>
                </span>
              ) : (
                <div>
                  <p>
                    {isZh
                      ? "仅允许连接以下必要接口，不会向其他地址发送数据："
                      : "Only connects to these required endpoints:"}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {egressDomains.map((domain) => (
                      <li key={domain}>
                        <code className="inline-block rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink)]">
                          {domain}
                        </code>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </dd>
          </div>

          <div className="grid gap-1.5 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
            <dt className="text-[13.5px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "运行方式" : "Runtime"}
            </dt>
            <dd className="text-[14px] text-[var(--tone-ink-secondary)]">
              {getRunModeText(entry.tier, locale)}
            </dd>
          </div>

          <div className="grid gap-1.5 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
            <dt className="text-[13.5px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "适用平台" : "Platforms"}
            </dt>
            <dd className="text-[14px] text-[var(--tone-ink-secondary)]">
              {entry.platforms.map((p) => formatPlatformLabel(p, locale)).join(" / ")}
            </dd>
          </div>

          {requiresPlugins.length > 0 && (
            <div className="grid gap-1.5 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
              <dt className="text-[13.5px] font-medium text-[var(--tone-ink-muted)]">
                {isZh ? "需要同时安装" : "Requires"}
              </dt>
              <dd>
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
                            className="tone-focus tone-link-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink)] underline underline-offset-4 hover:text-[var(--tone-ink-secondary)]"
                          >
                            <span>{getExtensionTitle(matched, locale)}</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </a>
                        </li>
                      );
                    }
                    return (
                      <li key={dep} className="font-mono text-[13px] text-[var(--tone-ink)]">
                        {dep}
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        {/* Collapsible Offline Packages & Checksums for Ops/IT */}
        {(fdbpkgRows.length > 0 || ociArtifact) && (
          <details className="mt-6 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)]">
            <summary className="tone-focus cursor-pointer list-none px-4 py-3 text-[13.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]">
              {isZh ? "离线安装包与校验信息（供运维 / 内网环境使用）" : "Offline packages & checksums"}
            </summary>

            <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] px-4">
              {fdbpkgRows.map(({ target, label, artifact }) => (
                <div
                  key={target}
                  className="flex flex-col justify-between gap-2.5 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-[13px]">
                      <span className="font-mono font-medium text-[var(--tone-ink)]">{label}</span>
                      <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-muted)]">
                        {formatBytes(artifact.sizeBytes)}
                      </span>
                    </div>
                    <code
                      title={artifact.sha256}
                      className="block font-mono text-[12px] text-[var(--tone-ink-faint)]"
                    >
                      SHA-256: {truncateHash(artifact.sha256)}
                    </code>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <ToneCopyButton
                      value={artifact.sha256}
                      label={isZh ? "复制校验值" : "Copy hash"}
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
                <div className="flex flex-col justify-between gap-2.5 py-3.5 sm:flex-row sm:items-center">
                  <div className="min-w-0 space-y-0.5">
                    <span className="block break-all font-mono text-[13px] font-medium text-[var(--tone-ink)]">
                      {ociArtifact.image}
                    </span>
                    <code
                      title={ociArtifact.digest}
                      className="block font-mono text-[12px] text-[var(--tone-ink-faint)]"
                    >
                      {truncateHash(ociArtifact.digest)}
                    </code>
                  </div>
                  <ToneCopyButton
                    value={`${ociArtifact.image}@${ociArtifact.digest}`}
                    label={isZh ? "复制镜像地址" : "Copy image"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    failedLabel={isZh ? "失败" : "Failed"}
                    variant="secondary"
                    size="sm"
                  />
                </div>
              )}
            </div>
          </details>
        )}
      </section>

      {/* Related Extensions */}
      {relatedEntries.length > 0 && (
        <section className="mt-16 border-t border-[var(--tone-border-subtle)] pt-10">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold text-[var(--tone-ink)]">
              {isZh ? "更多相关扩展" : "Related"}
            </h2>
            <a
              href="/extensions"
              onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
              className="tone-focus tone-link-transition inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{isZh ? "查看全部" : "View all"}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {relatedEntries.map((item) => {
              const itemPath = `/extensions/${item.slug}`;
              return (
                <a
                  key={item.slug}
                  href={itemPath}
                  onClick={(e) => handleInternalLinkClick(e, itemPath, onNavigate)}
                  className="tone-card tone-pressable tone-press-card tone-focus group flex flex-col justify-between p-4 hover:border-[var(--tone-border-strong)]"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <ExtensionIcon slug={item.slug} species={item.species} size="sm" />
                      <div className="min-w-0">
                        <h3 className="truncate text-[14.5px] font-semibold text-[var(--tone-ink)]">
                          {getExtensionTitle(item, locale)}
                        </h3>
                        <span className="text-[12px] text-[var(--tone-ink-muted)]">
                          {getKindLabel(item, locale)}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                      {getExtensionSummary(item, locale)}
                    </p>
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
