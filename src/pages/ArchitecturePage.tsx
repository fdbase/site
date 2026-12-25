import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  EyeOff,
  Lock,
  Palette,
} from "lucide-react";
import type { MouseEvent } from "react";
import { LINKS, type Locale } from "../content";
import { ToneButton } from "../tone";

export interface ArchitecturePageProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";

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
    title: "安全与信任",
    cards: [
      {
        id: "private",
        title: "数据留在你自己手里",
        points: [
          "装在公司自己的服务器或内网，不经过第三方云端。",
          "不采集使用数据，支持完全断网环境运行。",
        ],
      },
      {
        id: "mask",
        title: "敏感信息自动隐身",
        points: [
          "按岗位区分可见范围，成本价、底价在发给 AI 前已被隐藏。",
          "多人工作群里只查大家都能看的内容，防止私人文件串味。",
        ],
      },
      {
        id: "approval",
        title: "关键操作必须人拍板",
        points: [
          "改报价、批付款、写回系统先停下展示改动对比，人工同意才生效。",
          "谁查过、谁改过、谁批过，全程留痕可追溯。",
        ],
      },
      {
        id: "brand",
        title: "自由定制，升级无忧",
        points: [
          "免费换成你自己的品牌名称、Logo 与配色，没有按人头锁功能。",
          "自己加的字段与审批规则独立保存，系统升级永不覆盖。",
        ],
      },
    ],
    primaryCta: "免费在线体验",
    downloadCta: "下载客户端",
    githubCta: "查看开源代码",
  },
  en: {
    title: "Security & Trust",
    cards: [
      {
        id: "private",
        title: "Your data stays yours",
        points: [
          "Runs on your own server or private network — never routed through third-party clouds.",
          "Zero telemetry, works even in fully offline environments.",
        ],
      },
      {
        id: "mask",
        title: "Sensitive details stay hidden",
        points: [
          "Access follows company roles; cost prices and margins are removed before AI sees them.",
          "In shared team chats, AI only searches what everyone in the room can view.",
        ],
      },
      {
        id: "approval",
        title: "Humans sign off on key edits",
        points: [
          "Price changes, payouts, and system updates pause with a clear before-and-after view.",
          "Every lookup, edit, and approval leaves a clear history.",
        ],
      },
      {
        id: "brand",
        title: "Yours to brand, safe to upgrade",
        points: [
          "Free to white-label with your name, logo, and colors — no seat paywalls.",
          "Custom fields and rules stay untouched whenever the platform updates.",
        ],
      },
    ],
    primaryCta: "Try Live Demo",
    downloadCta: "Download App",
    githubCta: "Open Source on GitHub",
  },
} as const;

function CardIcon({ id }: { id: string }) {
  const cls = "h-5 w-5 text-[var(--tone-ink)]";
  switch (id) {
    case "private":
      return <Building2 className={cls} strokeWidth={1.6} />;
    case "mask":
      return <EyeOff className={cls} strokeWidth={1.6} />;
    case "approval":
      return <Lock className={cls} strokeWidth={1.6} />;
    default:
      return <Palette className={cls} strokeWidth={1.6} />;
  }
}

export function ArchitecturePage({ locale, onNavigate }: ArchitecturePageProps) {
  const t = PAGE_COPY[locale];

  return (
    <div className="pb-20 sm:pb-24">
      <section className={`${CONTAINER} pt-10 pb-10 sm:pt-14 sm:pb-12`}>
        <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.16] font-semibold text-[var(--tone-ink)]">
          {t.title}
        </h1>
      </section>

      <section className={`${CONTAINER}`}>
        <div className="grid gap-5 md:grid-cols-2">
          {t.cards.map((card) => (
            <article key={card.id} className="tone-card flex flex-col gap-3.5 p-6">
              <CardIcon id={card.id} />

              <h2 className="text-[17.5px] leading-[1.3] font-semibold text-[var(--tone-ink)]">
                {card.title}
              </h2>

              <ul className="space-y-2 text-[14.5px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--tone-ink-muted)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className={`${CONTAINER} pt-12`}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ToneButton
            variant="primary"
            size="md"
            className="h-10"
            render={<a href={LINKS.liveDemo} target="_blank" rel="noreferrer" />}
          >
            <span>{t.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </ToneButton>

          <a
            href="/download"
            onClick={(e) => handleInternalLinkClick(e, "/download", onNavigate)}
            className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
          >
            <span>{t.downloadCta}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>

          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            <span>{t.githubCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </section>
    </div>
  );
}
