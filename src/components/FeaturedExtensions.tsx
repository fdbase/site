import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import type { Locale } from "../content";
import { getExtensionSummary, getExtensionTitle } from "../data/extensionCopy";
import type { RegistryEntry } from "../data/registry";

export interface FeaturedExtensionsProps {
  locale: Locale;
  entries: RegistryEntry[];
  onNavigate: (path: string) => void;
}

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";

const CURATED_SLUGS = [
  "ext-conn-feishu-docs",
  "ext-conn-notion",
  "channel-dingtalk",
  "channel-slack",
  "trade-quote-starter",
  "sales-crm-starter",
] as const;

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
    if (entry.species === "theme") return "主题";
    return "插件";
  }
  if (entry.category === "connector") return "Knowledge";
  if (entry.category === "channel") return "Messaging";
  if (entry.species === "template") return "Template";
  if (entry.species === "theme") return "Theme";
  return "Plugin";
}

export function FeaturedExtensions({
  locale,
  entries,
  onNavigate,
}: FeaturedExtensionsProps) {
  const isZh = locale === "zh";

  const featured = useMemo(() => {
    const bySlug = new Map(entries.map((item) => [item.slug, item]));
    const picked: RegistryEntry[] = [];
    for (const slug of CURATED_SLUGS) {
      const match = bySlug.get(slug);
      if (match) picked.push(match);
    }
    if (picked.length < 6) {
      for (const item of entries) {
        if (picked.length >= 6) break;
        if (!picked.some((existing) => existing.slug === item.slug)) {
          picked.push(item);
        }
      }
    }
    return picked;
  }, [entries]);

  const totalCount = entries.length;

  return (
    <section
      id="extensions-showcase"
      aria-labelledby="featured-extensions-heading"
      className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-24`}
    >
      <div className="border-t border-[var(--tone-border-subtle)] pt-14 sm:pt-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[600px]">
            <h2
              id="featured-extensions-heading"
              className="text-[24px] leading-[1.24] font-semibold text-[var(--tone-ink)] sm:text-[28px]"
            >
              {isZh ? "连接常用工具，套用行业模板" : "Connect your tools, start from templates"}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {isZh
                ? "直接打通飞书、Notion、钉钉、Slack，或者一键套用外贸报价、销售管理等现成模板。"
                : "Plug in Feishu, Notion, Slack, or DingTalk, or launch faster with ready-made business templates."}
            </p>
          </div>

          <a
            href="/extensions"
            onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
            className="tone-focus tone-link-transition tone-touch-target inline-flex w-fit shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-sm)] py-1 text-[14px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
          >
            <span className="tone-tabular">
              {isZh ? `查看全部 ${totalCount} 项` : `View all ${totalCount}`}
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((entry) => {
            const detailPath = `/extensions/${entry.slug}`;

            return (
              <a
                key={entry.slug}
                href={detailPath}
                onClick={(e) => handleInternalLinkClick(e, detailPath, onNavigate)}
                className="tone-card tone-pressable tone-press-card tone-focus group flex flex-col justify-between p-5 hover:border-[var(--tone-border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-medium text-[var(--tone-ink-muted)]">
                      {getKindLabel(entry, locale)}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[160ms] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      strokeWidth={1.6}
                    />
                  </div>

                  <h3 className="mt-2.5 text-[15.5px] leading-[1.35] font-semibold text-[var(--tone-ink)]">
                    {getExtensionTitle(entry, locale)}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {getExtensionSummary(entry, locale)}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
