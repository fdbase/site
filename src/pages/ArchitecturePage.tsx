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
    title: "工作原理与安全保障",
    lead: "企业用 AI 最担心的三件事：数据接不进来、AI 乱改越权、定制完不敢升级。FDBase 从底层设计上一次性解决。",
    sections: [
      {
        title: "一套标准数据库就够，不用养重型集群",
        summary:
          "很多企业数据平台动辄要求部署图数据库、大数据集群和消息队列，光运维成本就压垮团队。FDBase 只依赖最常见的 PostgreSQL 和对象存储，单台 512 MB 内存的小服务器就能稳稳跑起来，也能随业务平滑扩容。",
        points: [
          "把业务表、合同文件和外部 ERP 数据统一梳理清楚，不用推倒现有系统",
          "单文件服务启动快、维护简单，IT 团队不用专门学一套新中间件",
          "既能装在云服务器上，也能装在公司机房或完全断网的内网机器里",
        ],
      },
      {
        title: "权限和审批锁死在底层，AI 绕不过去",
        summary:
          "靠提示词提醒 AI「别乱看、别乱改」在生产环境里根本靠不住。FDBase 把权限过滤和人工审批直接做进系统核心——不是靠 AI 自觉，而是规则不允许它越界。",
        points: [
          "按员工角色自动过滤可见数据，成本价、底价等敏感列在发给大模型之前就被隐藏",
          "在多人工作群里 @AI 提问时，只检索群里所有人都允许看的内容，防止私人文件串味泄漏",
          "涉及改价、审批、写回 ERP 等关键动作，自动暂停并展示改动对比，人点同意后才执行，全程留痕可查",
        ],
      },
      {
        title: "按行业自由定制，以后升级永不覆盖",
        summary:
          "传统项目交付最头疼的是「改完代码就成了孤本，以后再也升不了级」。FDBase 把底座、插件、行业模板、品牌主题和客户自定义配置彻底分开存放。",
        points: [
          "插件、业务模板和外观主题互相独立，像装 App 一样按需增删，不需要改核心源码",
          "每个客户自己加的字段、审批门槛和界面偏好保存在独立层，系统升级或回滚时原封不动",
          "支持完全免费商用白标，一键换成你自己的品牌名、Logo 和配色方案",
        ],
      },
      {
        title: "100% 开源透明，支持完全断网运行",
        summary:
          "全部代码以 Apache-2.0 协议公开在 GitHub，没有暗箱、没有强行回传数据的遥测，也不存在按人头收费的功能锁。",
        points: [
          "所有扩展包都经过数字签名，并明确标出它是否联网、连哪些接口",
          "支持把安装包导入企业内网离线验签部署，适合对数据合规要求高的制造、外贸与金融团队",
          "详细架构文档、接口规范与全部源码均可在 GitHub 直接查阅和审计",
        ],
      },
    ],
    ctaTitle: "准备好了吗？",
    ctaSubtitle: "几分钟部署到自己的服务器，或者先去 GitHub 看看源码和技术文档。",
    primaryCta: "前往下载与部署",
    secondaryCta: "浏览扩展与模板",
    githubCta: "在 GitHub 查看技术文档",
  },
  en: {
    title: "How It Works & Security",
    lead: "Enterprise AI usually breaks in three places: messy data, risky AI edits, and fragile one-off forks. FDBase is built from the ground up to solve all three.",
    sections: [
      {
        title: "Runs on standard PostgreSQL — no heavy clusters",
        summary:
          "Instead of forcing you to operate graph databases, big-data pipelines, and message brokers, FDBase runs on standard PostgreSQL and object storage. Start on a single 512 MB server and scale when you need to.",
        points: [
          "Unifies business tables, contract documents, and external ERP records without replacing existing tools",
          "Single-binary server that is fast to start and easy for any team to maintain",
          "Runs anywhere: cloud VMs, on-premise racks, or fully air-gapped networks",
        ],
      },
      {
        title: "Permissions and approvals enforced at the core",
        summary:
          "Relying on AI prompts to behave is never safe enough for real business data. FDBase enforces access rules and human approvals below the AI layer so models cannot bypass them.",
        points: [
          "Rows are filtered by user role and sensitive fields like cost prices are removed before AI ever sees them",
          "In shared team chats, AI only searches information everyone in the room is allowed to see",
          "High-impact updates pause with a clear before-and-after diff for human sign-off, with a full audit trail",
        ],
      },
      {
        title: "Customize freely without breaking future upgrades",
        summary:
          "FDBase cleanly separates the core platform, plugins, business templates, brand themes, and per-company customizations.",
        points: [
          "Add or remove connectors, templates, and themes without forking the core codebase",
          "Custom fields, approval thresholds, and preferences stay intact across every upgrade or rollback",
          "100% free white-labeling: swap in your own name, logo, and colors with no paywall",
        ],
      },
      {
        title: "Open source, auditable, and offline-ready",
        summary:
          "Everything is open source under Apache-2.0 with zero telemetry and no vendor lock-in.",
        points: [
          "Every extension is cryptographically signed and declares exactly which external domains it contacts",
          "Supports fully offline installation and updates for regulated or air-gapped environments",
          "Full architecture specs, API docs, and source code are open for inspection on GitHub",
        ],
      },
    ],
    ctaTitle: "Ready to try it?",
    ctaSubtitle: "Deploy on your own server in minutes, or read the full technical documentation on GitHub.",
    primaryCta: "Download & Deploy",
    secondaryCta: "Browse Extensions",
    githubCta: "Read technical docs on GitHub",
  },
} as const;

export function ArchitecturePage({ locale, onNavigate }: ArchitecturePageProps) {
  const t = PAGE_COPY[locale];

  return (
    <div className="pb-20 sm:pb-24">
      <section className={`${CONTAINER} pt-10 pb-12 sm:pt-14 sm:pb-16`}>
        <div className="max-w-[680px]">
          <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.16] font-semibold text-[var(--tone-ink)]">
            {t.title}
          </h1>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[var(--tone-ink-secondary)]">
            {t.lead}
          </p>
        </div>
      </section>

      <section className={`${CONTAINER}`}>
        <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-b border-[var(--tone-border-subtle)]">
          {t.sections.map((section) => (
            <article
              key={section.title}
              className="grid gap-6 py-10 sm:py-12 lg:grid-cols-[320px_1fr] lg:gap-12"
            >
              <div>
                <h2 className="text-[20px] leading-[1.3] font-semibold text-[var(--tone-ink)]">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-4">
                <p className="text-[15px] leading-[1.72] text-[var(--tone-ink-secondary)]">
                  {section.summary}
                </p>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.68] text-[var(--tone-ink-muted)]">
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
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${CONTAINER} pt-14 sm:pt-16`}>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[560px]">
            <h2 className="text-[21px] font-semibold text-[var(--tone-ink)]">{t.ctaTitle}</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t.ctaSubtitle}
            </p>
          </div>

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
              href="/extensions"
              onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
              className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.secondaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              <span>{t.githubCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
