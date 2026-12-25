import { ArrowRight, ArrowUpRight } from "lucide-react";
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
    title: "安全与原理",
    sections: [
      {
        title: "轻量部署，无需重集群",
        points: [
          "仅依赖标准 PostgreSQL 与对象存储，512 MB 内存即可运行。",
          "统一接入业务表、ERP 与合同文件，不替换现有系统。",
          "支持云服务器、本地机房与完全断网内网。",
        ],
      },
      {
        title: "权限与审批锁在底层",
        points: [
          "按角色过滤可见数据，成本价等敏感字段在进入 AI 前自动隐藏。",
          "群聊中仅检索全体成员共有的可见权限，防止私人资料泄漏。",
          "改价、付款、写回 ERP 等操作先展示差异并挂起人工审批，全程留痕。",
        ],
      },
      {
        title: "自由定制，升级不覆盖",
        points: [
          "核心底座、插件、行业模板、主题与客户配置完全分层隔离。",
          "客户自定义字段、审批门槛与偏好在系统升级或回滚时原样保留。",
          "免费支持商用白标，一键替换品牌名称、Logo 与配色。",
        ],
      },
      {
        title: "开源透明，离线可验",
        points: [
          "Apache-2.0 全量开源，零遥测、无按人头收费锁。",
          "扩展包经数字签名，明确公开联网范围。",
          "支持离线导入安装包与私有镜像源。",
        ],
      },
    ],
    primaryCta: "下载与部署",
    githubCta: "GitHub 文档",
  },
  en: {
    title: "Security & How It Works",
    sections: [
      {
        title: "Lightweight on standard PostgreSQL",
        points: [
          "Requires only standard PostgreSQL and object storage — starts in 512 MB RAM.",
          "Unifies tables, ERPs, and contract files without replacing existing systems.",
          "Runs on cloud VMs, on-premise servers, or air-gapped networks.",
        ],
      },
      {
        title: "Permissions & approvals at the core",
        points: [
          "Rows filter by role and sensitive fields are stripped before reaching AI.",
          "Shared chat retrieval intersects every participant's permissions.",
          "Key writes pause with a clear diff for human approval and full audit logs.",
        ],
      },
      {
        title: "Customize without breaking upgrades",
        points: [
          "Core platform, plugins, templates, themes, and tenant overrides stay cleanly separated.",
          "Custom fields, thresholds, and preferences survive upgrades and rollbacks.",
          "Free white-labeling for your own brand, logo, and colors.",
        ],
      },
      {
        title: "Open source & offline-ready",
        points: [
          "100% Apache-2.0 licensed with zero telemetry or seat lock-in.",
          "Extensions are cryptographically signed with explicit network permissions.",
          "Supports offline package installs and private mirrors.",
        ],
      },
    ],
    primaryCta: "Download & Deploy",
    githubCta: "GitHub Docs",
  },
} as const;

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
        <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-b border-[var(--tone-border-subtle)]">
          {t.sections.map((section) => (
            <article
              key={section.title}
              className="grid gap-5 py-9 sm:py-11 lg:grid-cols-[300px_1fr] lg:gap-12"
            >
              <h2 className="text-[18.5px] leading-[1.3] font-semibold text-[var(--tone-ink)]">
                {section.title}
              </h2>

              <ul className="space-y-2.5 text-[15px] leading-[1.68] text-[var(--tone-ink-secondary)]">
                {section.points.map((point) => (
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

      <section className={`${CONTAINER} pt-10`}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ToneButton
            variant="primary"
            size="md"
            render={
              <a
                href="/download"
                onClick={(e) => handleInternalLinkClick(e, "/download", onNavigate)}
              />
            }
          >
            <span>{t.primaryCta}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </ToneButton>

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
