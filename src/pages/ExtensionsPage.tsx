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
const EXTENSION_STANDARD_URL =
  "https://github.com/fdbase/fdbase/blob/main/docs/EXTENSION_STANDARD.md";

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
            <span>{isZh ? "应用" : "Apps"}</span>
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
            <span>{isZh ? "模板" : "Templates"}</span>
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
      <header className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-[clamp(1.9rem,3.6vw,2.65rem)] leading-[1.15] font-semibold text-[var(--tone-ink)]">
          {isZh ? "应用商店" : "Store"}
        </h1>

        <div className="flex items-center gap-5">
          <a
            href={EXTENSION_STANDARD_URL}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-link-transition tone-touch-target inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "开发规范" : "Build Guide"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>

          <a
            href={REGISTRY_PR_URL}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-link-transition tone-touch-target inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "提交应用" : "Submit"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </header>

      <section
        aria-label={isZh ? "筛选与搜索" : "Filter and search"}
        className="mt-7 border-y border-[var(--tone-border-subtle)] py-4"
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

          <div className="relative w-full md:w-[260px]">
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
              placeholder={isZh ? "搜索" : "Search"}
              aria-label={isZh ? "搜索扩展" : "Search extensions"}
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

      {filteredEntries.length === 0 ? (
        <section
          aria-live="polite"
          className="mt-8 flex flex-col items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-6 py-16 text-center"
        >
          <p className="text-[15.5px] font-medium text-[var(--tone-ink)]">
            {isZh ? "无匹配结果" : "No matches"}
          </p>
          <ToneButton variant="secondary" size="sm" onClick={resetFilters} className="mt-4">
            {isZh ? "重置筛选" : "Reset"}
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
                className="tone-card tone-pressable tone-press-card tone-focus group flex items-center gap-3.5 p-4 hover:border-[var(--tone-border-strong)]"
              >
                <ExtensionIcon slug={entry.slug} species={entry.species} size="md" />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-[15px] leading-[1.3] font-semibold text-[var(--tone-ink)]">
                    {getExtensionTitle(entry, locale)}
                  </h2>
                  <p className="mt-1 truncate text-[13.5px] text-[var(--tone-ink-secondary)]">
                    {getExtensionSummary(entry, locale)}
                  </p>
                </div>
              </a>
            );
          })}
        </section>
      )}
    </div>
  );
}
