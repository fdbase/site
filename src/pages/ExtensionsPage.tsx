import { ArrowUpRight, Search, X } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { ExtensionIcon } from "../components/ExtensionIcon";
import type { Locale } from "../content";
import { getExtensionSummary, getExtensionTitle } from "../data/extensionCopy";
import type { RegistryEntry, RegistrySpecies } from "../data/registry";
import { ToneButton, ToneSegmentedControl, type ToneSegmentedOption } from "../tone";

export interface ExtensionsPageProps {
  locale: Locale;
  entries: RegistryEntry[];
  onNavigate: (path: string) => void;
}

type SpeciesFilter = "all" | RegistrySpecies;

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

function getKindLabel(entry: RegistryEntry, locale: Locale): string {
  if (locale === "zh") {
    if (entry.category === "connector") return "知识库";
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

export function ExtensionsPage({ locale, entries, onNavigate }: ExtensionsPageProps) {
  const isZh = locale === "zh";
  const [speciesFilter, setSpeciesFilter] = useState<SpeciesFilter>("all");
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
            <span>{isZh ? "工具连接" : "Apps"}</span>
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
            <span>{isZh ? "行业模板" : "Templates"}</span>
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
            <span>{isZh ? "界面主题" : "Themes"}</span>
            <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
              {speciesCounts.theme}
            </span>
          </span>
        ),
      },
    ],
    [isZh, speciesCounts],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (speciesFilter !== "all" && entry.species !== speciesFilter) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        getExtensionTitle(entry, "zh"),
        getExtensionTitle(entry, "en"),
        getExtensionSummary(entry, "zh"),
        getExtensionSummary(entry, "en"),
        entry.name.en,
        entry.name["zh-CN"],
        entry.slug,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [entries, normalizedQuery, speciesFilter]);

  const resetFilters = useCallback(() => {
    setSpeciesFilter("all");
    setQuery("");
  }, []);

  return (
    <div className={`${CONTAINER} pt-10 pb-20 sm:pt-14 sm:pb-24`}>
      {/* Page Header */}
      <header className="max-w-[680px]">
        <h1 className="text-[clamp(1.9rem,3.6vw,2.65rem)] leading-[1.15] font-semibold text-[var(--tone-ink)]">
          {isZh ? "扩展商店" : "Extension Store"}
        </h1>
        <p className="mt-3 text-[15.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
          {isZh
            ? "接入团队已经在用的聊天工具和知识库，或者一键套用行业模板与界面主题，全部免费开源。"
            : "Connect the chat apps and knowledge bases your team already uses, or start faster with ready-made templates and themes."}
        </p>
      </header>

      {/* Controls Bar */}
      <section
        aria-label={isZh ? "筛选与搜索" : "Filter and search"}
        className="mt-8 border-y border-[var(--tone-border-subtle)] py-4"
      >
        <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
          <ToneSegmentedControl
            variant="track"
            size="md"
            ariaLabel={isZh ? "按分类筛选" : "Filter by category"}
            options={speciesOptions}
            value={speciesFilter}
            onChange={setSpeciesFilter}
          />

          <div className="relative w-full md:w-[280px]">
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
              placeholder={isZh ? "搜索钉钉、飞书、报价..." : "Search Slack, Notion, quotes..."}
              aria-label={isZh ? "搜索扩展与模板" : "Search extensions and templates"}
              className="tone-focus tone-color-transition h-[var(--tone-control-h-md)] w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-9 pl-9 text-[16px] text-[var(--tone-ink)] shadow-[var(--tone-input-trough)] placeholder:text-[var(--tone-ink-faint)] hover:border-[var(--tone-border-strong)] sm:text-[14px]"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label={isZh ? "清空搜索" : "Clear search"}
                className="tone-focus tone-color-transition absolute top-1/2 right-1.5 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.7} />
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
            {isZh ? "没有找到匹配的应用" : "No matches found"}
          </p>
          <p className="mt-1.5 max-w-[380px] text-[14px] leading-relaxed text-[var(--tone-ink-muted)]">
            {isZh ? "换个关键词试试，或重置筛选查看全部内容。" : "Try another keyword or reset filters to see everything."}
          </p>
          <ToneButton variant="secondary" size="md" onClick={resetFilters} className="mt-5">
            {isZh ? "查看全部" : "Reset"}
          </ToneButton>
        </section>
      ) : (
        <section
          aria-label={isZh ? "扩展列表" : "Extensions list"}
          className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredEntries.map((entry) => {
            const detailPath = `/extensions/${entry.slug}`;

            return (
              <a
                key={entry.slug}
                href={detailPath}
                onClick={(e) => handleInternalLinkClick(e, detailPath, onNavigate)}
                className="tone-card tone-pressable tone-press-card tone-focus group flex flex-col justify-between p-5 hover:border-[var(--tone-border-strong)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <ExtensionIcon slug={entry.slug} species={entry.species} size="md" />
                      <div className="min-w-0">
                        <h2 className="truncate text-[15.5px] leading-[1.3] font-semibold text-[var(--tone-ink)]">
                          {getExtensionTitle(entry, locale)}
                        </h2>
                        <p className="mt-0.5 text-[12.5px] text-[var(--tone-ink-muted)]">
                          {getKindLabel(entry, locale)}
                        </p>
                      </div>
                    </div>

                    <span className="mt-0.5 inline-flex shrink-0 items-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[12px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[160ms] group-hover:bg-[var(--tone-ink)] group-hover:text-[var(--tone-ink-on-primary)]">
                      {isZh ? "获取" : "Get"}
                    </span>
                  </div>

                  <p className="mt-3.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {getExtensionSummary(entry, locale)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[12px] text-[var(--tone-ink-faint)]">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    {entry.platforms.map((platform) => (
                      <span key={platform}>{formatPlatformLabel(platform, locale)}</span>
                    ))}
                  </div>
                  <span>{isZh ? "免费" : "Free"}</span>
                </div>
              </a>
            );
          })}
        </section>
      )}

      {/* Quiet Community Submit Row */}
      <section className="mt-14 border-t border-[var(--tone-border-subtle)] pt-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[16px] font-semibold text-[var(--tone-ink)]">
              {isZh ? "想上架自己的插件或行业模板？" : "Want to publish your own extension?"}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--tone-ink-secondary)]">
              {isZh
                ? "在 GitHub 提交清单即可自动审核上架，完全开放。"
                : "Open a pull request on GitHub to publish your plugin, template, or theme."}
            </p>
          </div>

          <ToneButton
            variant="secondary"
            size="md"
            className="w-fit shrink-0"
            render={<a href={REGISTRY_PR_URL} target="_blank" rel="noreferrer" />}
          >
            <span>{isZh ? "前往 GitHub 提交" : "Submit on GitHub"}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </ToneButton>
        </div>
      </section>
    </div>
  );
}
