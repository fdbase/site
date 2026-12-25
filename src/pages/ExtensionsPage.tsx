import { ArrowRight, ArrowUpRight, Globe, Search, ShieldCheck, X } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import type { Locale } from "../content";
import type { RegistryEntry, RegistrySpecies, RegistryTier } from "../data/registry";
import { ToneButton, ToneSegmentedControl, type ToneSegmentedOption } from "../tone";

export interface ExtensionsPageProps {
  locale: Locale;
  entries: RegistryEntry[];
  onNavigate: (path: string) => void;
}

type SpeciesFilter = "all" | RegistrySpecies;
type TierFilter = "all" | RegistryTier;

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";
const REGISTRY_PR_URL = "https://github.com/fdbase/registry";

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
        return "套件";
      case "theme":
        return "主题";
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

function getTierBadge(tier: RegistryTier): string {
  switch (tier) {
    case "tier1":
      return "Tier 1";
    case "tier2":
      return "Tier 2";
    case "tier3":
      return "Tier 3";
  }
}

function formatPlatformLabel(platform: string, locale: Locale): string {
  switch (platform.toLowerCase()) {
    case "web":
      return "Web";
    case "desktop":
      return locale === "zh" ? "桌面端" : "Desktop";
    case "mobile":
      return locale === "zh" ? "移动端" : "Mobile";
    default:
      return platform;
  }
}

export function ExtensionsPage({ locale, entries, onNavigate }: ExtensionsPageProps) {
  const isZh = locale === "zh";
  const [speciesFilter, setSpeciesFilter] = useState<SpeciesFilter>("all");
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [query, setQuery] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const speciesCounts = useMemo(() => {
    const counts: Record<SpeciesFilter, number> = {
      all: entries.length,
      plugin: 0,
      template: 0,
      theme: 0,
    };
    for (const entry of entries) {
      counts[entry.species] = (counts[entry.species] ?? 0) + 1;
    }
    return counts;
  }, [entries]);

  const tierCounts = useMemo(() => {
    const counts: Record<TierFilter, number> = {
      all: 0,
      tier1: 0,
      tier2: 0,
      tier3: 0,
    };
    for (const entry of entries) {
      if (speciesFilter !== "all" && entry.species !== speciesFilter) continue;
      counts.all += 1;
      counts[entry.tier] = (counts[entry.tier] ?? 0) + 1;
    }
    return counts;
  }, [entries, speciesFilter]);

  const speciesOptions = useMemo<ReadonlyArray<ToneSegmentedOption<SpeciesFilter>>>(
    () => [
      {
        value: "all",
        label: (
          <span className="inline-flex items-center gap-1.5">
            <span>{isZh ? "全部" : "All"}</span>
            <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
              {speciesCounts.all}
            </span>
          </span>
        ),
      },
      {
        value: "plugin",
        label: (
          <span className="inline-flex items-center gap-1.5">
            <span>{isZh ? "插件" : "Plugins"}</span>
            <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
              {speciesCounts.plugin}
            </span>
          </span>
        ),
      },
      {
        value: "template",
        label: (
          <span className="inline-flex items-center gap-1.5">
            <span>{isZh ? "套件" : "Templates"}</span>
            <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
              {speciesCounts.template}
            </span>
          </span>
        ),
      },
      {
        value: "theme",
        label: (
          <span className="inline-flex items-center gap-1.5">
            <span>{isZh ? "主题" : "Themes"}</span>
            <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
              {speciesCounts.theme}
            </span>
          </span>
        ),
      },
    ],
    [isZh, speciesCounts],
  );

  const tierOptions = useMemo<
    Array<{ value: TierFilter; label: string; count: number }>
  >(
    () => [
      { value: "all", label: isZh ? "全部层级" : "All Tiers", count: tierCounts.all },
      { value: "tier1", label: isZh ? "Tier 1 · 纯声明式" : "Tier 1", count: tierCounts.tier1 },
      { value: "tier2", label: isZh ? "Tier 2 · 静态二进制" : "Tier 2", count: tierCounts.tier2 },
      { value: "tier3", label: isZh ? "Tier 3 · OCI" : "Tier 3", count: tierCounts.tier3 },
    ],
    [isZh, tierCounts],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (speciesFilter !== "all" && entry.species !== speciesFilter) return false;
      if (tierFilter !== "all" && entry.tier !== tierFilter) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        entry.name.en,
        entry.name["zh-CN"],
        entry.slug,
        entry.id,
        entry.description.en,
        entry.description["zh-CN"],
        entry.category ?? "",
        ...(entry.egressDomains ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [entries, normalizedQuery, speciesFilter, tierFilter]);

  const hasActiveFilters =
    speciesFilter !== "all" || tierFilter !== "all" || normalizedQuery.length > 0;

  const resetFilters = useCallback(() => {
    setSpeciesFilter("all");
    setTierFilter("all");
    setQuery("");
  }, []);

  return (
    <div className={`${CONTAINER} pt-8 pb-20 sm:pt-12 sm:pb-24`}>
      {/* Page Header */}
      <header className="max-w-[760px]">
        <p className="tone-tabular mb-3 font-mono text-[12.5px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
          {isZh
            ? `ED25519 签名官方目录 · APACHE-2.0 · ${entries.length} 项已验证扩展`
            : `ED25519 SIGNED REGISTRY · APACHE-2.0 · ${entries.length} VERIFIED EXTENSIONS`}
        </p>
        <h1 className="text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.15] font-semibold text-[var(--tone-ink)]">
          {isZh ? "生态目录" : "Extensions Directory"}
        </h1>
        <p className="mt-3 text-[15px] leading-[1.68] text-[var(--tone-ink-secondary)] sm:text-[15.5px]">
          {isZh
            ? "浏览全部经过 Ed25519 离线签名验证的 Apache-2.0 独立进程插件、零代码行业精装套件与 OKLCH 声明式主题。每项扩展均公开网络出站白名单与 SHA-256 供应链校验和。"
            : "Browse verified Apache-2.0 out-of-process plugins, zero-code Fit-Out templates, and declarative OKLCH themes signed by Ed25519. Every listing publishes an explicit network egress allowlist and SHA-256 supply-chain digest."}
        </p>
      </header>

      {/* Controls Bar */}
      <section
        aria-label={isZh ? "筛选与搜索" : "Filter and search"}
        className="mt-8 border-y border-[var(--tone-border-subtle)] py-5"
      >
        <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
          <ToneSegmentedControl
            variant="track"
            size="md"
            ariaLabel={isZh ? "按扩展物种筛选" : "Filter by extension species"}
            options={speciesOptions}
            value={speciesFilter}
            onChange={setSpeciesFilter}
          />

          <div className="relative w-full md:w-[300px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--tone-ink-faint)]"
              strokeWidth={1.6}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  if (query) {
                    e.preventDefault();
                    setQuery("");
                  } else {
                    searchInputRef.current?.blur();
                  }
                }
              }}
              placeholder={
                isZh ? "搜索名称、slug、分类或出站域名..." : "Search name, slug, category, domain..."
              }
              aria-label={isZh ? "搜索扩展目录" : "Search extensions directory"}
              className="tone-focus tone-color-transition h-[var(--tone-control-h-md)] w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-9 pl-9 text-[16px] text-[var(--tone-ink)] shadow-[var(--tone-input-trough)] placeholder:text-[var(--tone-ink-faint)] hover:border-[var(--tone-border-strong)] sm:text-[14px]"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label={isZh ? "清空搜索关键词" : "Clear search"}
                className="tone-focus tone-color-transition absolute top-1/2 right-1.5 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.7} />
              </button>
            )}
          </div>
        </div>

        {/* Tier Filter Row + Match Counter */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label={isZh ? "按安全层级筛选" : "Filter by packaging tier"}
            className="flex flex-wrap items-center gap-1.5"
          >
            {tierOptions.map((opt) => {
              const active = tierFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTierFilter(opt.value)}
                  className={`tone-focus tone-pressable tone-touch-target inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 text-[12.5px] font-medium ${
                    active
                      ? "border-[var(--tone-ink)] bg-[var(--tone-ink)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-strong)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`tone-tabular font-mono text-[12px] ${
                      active ? "text-[var(--tone-ink-on-primary)] opacity-80" : "text-[var(--tone-ink-faint)]"
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-[13px] text-[var(--tone-ink-muted)]">
            <span className="tone-tabular">
              {isZh
                ? `显示 ${filteredEntries.length} / ${entries.length} 项`
                : `Showing ${filteredEntries.length} of ${entries.length}`}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="tone-focus tone-link-transition cursor-pointer rounded-[var(--tone-radius-sm)] text-[13px] font-medium text-[var(--tone-accent-ink)] underline-offset-4 hover:underline"
              >
                {isZh ? "重置筛选" : "Reset"}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Grid or Empty State */}
      {filteredEntries.length === 0 ? (
        <section
          aria-live="polite"
          className="mt-8 flex flex-col items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-6 py-16 text-center"
        >
          <p className="text-[16px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "未找到匹配的扩展" : "No matching extensions found"}
          </p>
          <p className="mt-1.5 max-w-[420px] text-[14px] leading-relaxed text-[var(--tone-ink-muted)]">
            {isZh
              ? "请尝试调整物种、安全层级筛选或清空搜索词，查看全部官方签名扩展。"
              : "Try adjusting the species or tier filters, or clear your search query to browse all verified listings."}
          </p>
          <ToneButton
            variant="secondary"
            size="md"
            onClick={resetFilters}
            className="mt-5"
          >
            {isZh ? "重置筛选" : "Reset filters"}
          </ToneButton>
        </section>
      ) : (
        <section
          aria-label={isZh ? "扩展列表" : "Extensions list"}
          className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredEntries.map((entry) => {
            const detailPath = `/extensions/${entry.slug}`;
            const title = getEntryName(entry, locale);
            const description = getEntryDescription(entry, locale);
            const categoryLabel = getCategoryLabel(entry.category, locale);
            const egressCount = entry.egressDomains?.length ?? 0;
            const isGold = entry.certification === "gold";

            return (
              <a
                key={entry.slug}
                href={detailPath}
                onClick={(e) => handleInternalLinkClick(e, detailPath, onNavigate)}
                className="tone-card tone-pressable tone-press-card tone-focus group flex flex-col justify-between p-5 hover:border-[var(--tone-border-strong)]"
              >
                <div>
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      <span>{getSpeciesLabel(entry.species, locale)}</span>
                      {categoryLabel && (
                        <>
                          <span aria-hidden="true" className="text-[var(--tone-ink-faint)]">
                            /
                          </span>
                          <span>{categoryLabel}</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isGold && (
                        <span className="inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[12px] font-medium text-[var(--tone-ink)]">
                          <ShieldCheck
                            aria-hidden="true"
                            className="h-3 w-3 text-[var(--tone-success)]"
                            strokeWidth={1.8}
                          />
                          <span>Gold</span>
                        </span>
                      )}
                      <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-ink-secondary)]">
                        {getTierBadge(entry.tier)}
                      </span>
                    </div>
                  </div>

                  {/* Title & Slug */}
                  <h2 className="mt-3 text-[15.5px] leading-[1.35] font-semibold text-[var(--tone-ink)]">
                    {title}
                  </h2>
                  <p className="tone-tabular mt-1 font-mono text-[12px] text-[var(--tone-ink-faint)]">
                    {entry.slug} · v{entry.version}
                  </p>

                  {/* Description */}
                  <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {description}
                  </p>
                </div>

                {/* Footer Signals */}
                <div className="mt-4 flex items-end justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3.5">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[12px] font-medium">
                      {egressCount === 0 ? (
                        <>
                          <ShieldCheck
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-[var(--tone-success)]"
                            strokeWidth={1.7}
                          />
                          <span className="text-[var(--tone-success)]">
                            {isZh ? "零网络出站" : "Zero Egress"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Globe
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]"
                            strokeWidth={1.6}
                          />
                          <span className="tone-tabular text-[var(--tone-ink-secondary)]">
                            {isZh
                              ? `${egressCount} 个出站域名`
                              : `${egressCount} egress ${egressCount === 1 ? "domain" : "domains"}`}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[var(--tone-ink-faint)]">
                      {entry.platforms.map((platform) => (
                        <span key={platform}>{formatPlatformLabel(platform, locale)}</span>
                      ))}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-transform duration-[160ms] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </div>
              </a>
            );
          })}
        </section>
      )}

      {/* Submit Callout Banner */}
      <section
        aria-labelledby="submit-extension-heading"
        className="mt-14 border-t border-[var(--tone-border-subtle)] pt-10"
      >
        <div className="tone-card flex flex-col justify-between gap-5 px-6 py-6 sm:flex-row sm:items-center">
          <div className="max-w-[640px]">
            <h2
              id="submit-extension-heading"
              className="text-[17px] font-semibold text-[var(--tone-ink)]"
            >
              {isZh
                ? "提交你的插件、行业套件或主题"
                : "Submit your plugin, template, or theme"}
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {isZh
                ? "FDBase 生态目录完全基于 GitHub PR 驱动（零中心化后台）。提交 JSON 清单后，CI 自动校验 Schema、出站域名白名单与 SHA-256 制品摘要，合入即签发 Ed25519 索引。"
                : "The FDBase registry is 100% GitHub PR driven with zero backend lock-in. Open a PR with your manifest to trigger automated schema, egress allowlist, and SHA-256 verification before Ed25519 publication."}
            </p>
          </div>

          <ToneButton
            variant="secondary"
            size="md"
            className="shrink-0"
            render={<a href={REGISTRY_PR_URL} target="_blank" rel="noreferrer" />}
          >
            <span>{isZh ? "前往 Registry 提交 PR" : "Submit via GitHub PR"}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </ToneButton>
        </div>
      </section>
    </div>
  );
}
