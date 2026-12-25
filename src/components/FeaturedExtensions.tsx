import { ArrowRight, Globe, ShieldCheck } from "lucide-react";
import { useMemo } from "react";
import type { Locale } from "../content";
import type { RegistryEntry, RegistrySpecies, RegistryTier } from "../data/registry";
import { ToneButton } from "../tone";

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
  "ontology-trade-starter",
  "trade-quote-starter",
  "enterprise-slate",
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
      <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[660px]">
            <p className="tone-tabular font-mono text-[12px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
              {isZh
                ? "OFFICIAL REGISTRY · ED25519 签名验证"
                : "OFFICIAL REGISTRY · ED25519 VERIFIED"}
            </p>
            <h2
              id="featured-extensions-heading"
              className="mt-1.5 text-[24px] leading-[1.24] font-semibold text-[var(--tone-ink)] sm:text-[28px]"
            >
              {isZh ? "官方扩展与行业精装套件" : "Verified Extensions & Fit-Out Packs"}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)] sm:text-[15px]">
              {isZh
                ? "零 Fork 接入飞书、Notion、钉钉与外贸数据本体样板——所有扩展均公布安全营养标签、出站白名单与 SHA-256 校验和。"
                : "Zero-fork connectors, IM approval channels, industry ontology packs, and OKLCH themes—each shipped with a Security Nutrition Label and SHA-256 digest."}
            </p>
          </div>

          <ToneButton
            variant="secondary"
            size="md"
            className="w-fit shrink-0"
            render={
              <a
                href="/extensions"
                onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
              />
            }
          >
            <span className="tone-tabular">
              {isZh
                ? `浏览全部 ${totalCount} 项已验证扩展`
                : `Browse all ${totalCount} verified extensions`}
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </ToneButton>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((entry) => {
            const detailPath = `/extensions/${entry.slug}`;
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
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      {getSpeciesLabel(entry.species, locale)}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {isGold && (
                        <ShieldCheck
                          role="img"
                          aria-label={isZh ? "Gold 官方认证" : "Gold Certified"}
                          className="h-3.5 w-3.5 text-[var(--tone-success)]"
                          strokeWidth={1.8}
                        />
                      )}
                      <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-ink-secondary)]">
                        {getTierBadge(entry.tier)}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-[15.5px] leading-[1.35] font-semibold text-[var(--tone-ink)]">
                    {getEntryName(entry, locale)}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {getEntryDescription(entry, locale)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3.5">
                  <span className="flex items-center gap-1.5 text-[12px] font-medium">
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
                  </span>

                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[160ms] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    strokeWidth={1.6}
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
