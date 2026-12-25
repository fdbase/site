import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { type MouseEvent, useCallback, useMemo, useState } from "react";
import type { Locale } from "../content";
import { getEntryInstallCommand, type RegistryEntry } from "../data/registry";
import { ToneCopyButton, ToneSegmentedControl } from "../tone";

export type StackProfile = "base" | "fde" | "workspace";
export type StackDeployMode = "docker" | "systemd" | "helm" | "source";

export interface StackConfiguratorProps {
  locale: Locale;
  entries: RegistryEntry[];
  onNavigate: (path: string) => void;
}

const CURATED_SLUGS: readonly string[] = [
  "ext-conn-feishu-docs",
  "ext-conn-notion",
  "channel-dingtalk",
  "channel-slack",
  "ontology-trade-starter",
  "trade-quote-starter",
  "enterprise-slate",
];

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

function isChannelEntry(entry: RegistryEntry): boolean {
  return entry.slug.startsWith("channel-") || entry.category === "channel";
}

function buildDeployScript(
  locale: Locale,
  profile: StackProfile,
  deployMode: StackDeployMode,
  selectedEntries: RegistryEntry[],
): string {
  const isZh = locale === "zh";
  const hasChannel = selectedEntries.some(isChannelEntry);
  const lines: string[] = [];

  if (deployMode === "docker") {
    lines.push(
      isZh
        ? `# 1. 拉取核心仓库并准备环境（512 MB 内存起步 · 标准 PG17 + S3）`
        : `# 1. Clone FDBase and prepare config (512 MB RAM min · standard PG17 + S3)`,
    );
    lines.push("git clone https://github.com/fdbase/fdbase.git && cd fdbase");
    lines.push("cp .env.example .env");
    lines.push("");
    lines.push(
      isZh
        ? `# 2. 以 FDBASE_PROFILE=${profile} 启动服务栈`
        : `# 2. Boot stack with FDBASE_PROFILE=${profile}`,
    );
    if (hasChannel) {
      lines.push(`FDBASE_PROFILE=${profile} docker compose --profile channels up -d`);
    } else {
      lines.push(`FDBASE_PROFILE=${profile} make docker-up`);
    }
  } else if (deployMode === "systemd") {
    lines.push(
      isZh
        ? `# 1. 无容器部署至 Linux 裸机 systemd + Pigsty（先 Dry-Run 校验）`
        : `# 1. Install on bare-metal Linux systemd + Pigsty (dry-run first)`,
    );
    lines.push("git clone https://github.com/fdbase/fdbase.git && cd fdbase");
    lines.push(`FDBASE_PROFILE=${profile} sudo -E bash deploy/systemd/install.sh --dry-run`);
    lines.push(`FDBASE_PROFILE=${profile} sudo -E bash deploy/systemd/install.sh`);
  } else if (deployMode === "helm") {
    lines.push(
      isZh
        ? `# 1. 通过 OCI Helm Chart 部署无状态高可用副本`
        : `# 1. Deploy stateless HA replicas via OCI Helm chart`,
    );
    lines.push("helm upgrade --install fdbase oci://ghcr.io/fdbase/charts/fdbase \\");
    lines.push("  --namespace fdbase --create-namespace \\");
    lines.push(`  --set profile=${profile} \\`);
    if (hasChannel) {
      lines.push("  --set channels.enabled=true \\");
    }
    lines.push("  --set ha.enabled=true --set replicaCount=2");
  } else {
    lines.push(
      isZh
        ? `# 1. 启动本地开发依赖（Go 1.26+ · Node.js 22 · pnpm 12+）`
        : `# 1. Start local dev dependencies (Go 1.26+ · Node.js 22 · pnpm 12+)`,
    );
    lines.push("git clone https://github.com/fdbase/fdbase.git && cd fdbase");
    lines.push("make env-up");
    lines.push(`FDBASE_PROFILE=${profile} make dev-server`);
  }

  if (selectedEntries.length > 0) {
    lines.push("");
    lines.push(
      isZh
        ? `# 安装已选 Ed25519 签名扩展（来源：https://fdbase.com/registry/index.json）`
        : `# Install selected Ed25519-signed extensions (from https://fdbase.com/registry/index.json)`,
    );
    for (const entry of selectedEntries) {
      lines.push(getEntryInstallCommand(entry));
    }
  }

  return lines.join("\n");
}

const COPY = {
  zh: {
    step1Label: "1. 选择运行档位（Profile）",
    step2Label: "2. 选择交付方式",
    step3Label: "3. 可选预装签名扩展",
    clearLabel: "清空已选",
    selectedSuffix: "项已选",
    channelHint: "已含 IM 通道插件，自动启用 --profile channels",
    copyLabel: "复制脚本",
    copiedLabel: "已复制",
    copyFailedLabel: "复制失败",
    firstBootNote: "首次启动访问 http://localhost:8080/setup · 全程离线 Ed25519 验签",
    exploreAll: "浏览全部 17 款签名扩展",
    profileOptions: [
      { value: "base" as const, label: "base · 最小内核" },
      { value: "fde" as const, label: "fde · 企业本体" },
      { value: "workspace" as const, label: "workspace · 全家桶" },
    ],
    profileHints: {
      base: "L1 安全微核 + L2 协议 + FDBase Studio + Ontology / Connectors / Tables / VFS / MCP，适合 Headless 与 Agent 后端。",
      fde: "默认推荐：在 base 之上加入 Workflows、可选 Refinery / RAG、.fdbpkg 签名精装引擎与 L1 Tone IR 作战面板。",
      workspace:
        "在 fde 之上挂载可选 AI 员工、会议中心、项目空间、看板视图与 IM 通道插件，开箱即用。",
    },
    deployOptions: [
      { value: "docker" as const, label: "Docker Compose" },
      { value: "systemd" as const, label: "Linux systemd" },
      { value: "helm" as const, label: "Kubernetes Helm" },
      { value: "source" as const, label: "本地源码开发" },
    ],
    deployMeta: {
      docker: "512 MB 内存起步 · 支持 1Panel / CasaOS",
      systemd: "脱离容器 · 静态 Go 二进制 + Pigsty PG17",
      helm: "无状态水平扩容 · oci://ghcr.io/fdbase/charts/fdbase",
      source: "Go 1.26+ · Node 22 · pnpm 12+",
    },
    speciesShort: {
      plugin: "插件",
      template: "模板",
      theme: "主题",
    },
  },
  en: {
    step1Label: "1. Select runtime profile",
    step2Label: "2. Select deployment mode",
    step3Label: "3. Optional signed extensions",
    clearLabel: "Clear",
    selectedSuffix: "selected",
    channelHint: "IM channel selected — --profile channels enabled automatically",
    copyLabel: "Copy script",
    copiedLabel: "Copied",
    copyFailedLabel: "Copy failed",
    firstBootNote: "Open http://localhost:8080/setup on first boot · offline Ed25519 verification",
    exploreAll: "Explore all 17 signed extensions",
    profileOptions: [
      { value: "base" as const, label: "base · Minimal Kernel" },
      { value: "fde" as const, label: "fde · Enterprise Ontology" },
      { value: "workspace" as const, label: "workspace · Full Suite" },
    ],
    profileHints: {
      base: "L1 microkernel + L2 protocols + Studio + Ontology, Connectors, Tables, VFS & MCP. Clean headless backend.",
      fde: "Recommended default: base + Workflows, optional Refinery / RAG, .fdbpkg Fit-Out engine & L1 Tone IR panels.",
      workspace:
        "Adds optional AI Hub, Meetings, Project Spaces, Kanban views & IM channel plugins for turnkey teams.",
    },
    deployOptions: [
      { value: "docker" as const, label: "Docker Compose" },
      { value: "systemd" as const, label: "Linux systemd" },
      { value: "helm" as const, label: "Kubernetes Helm" },
      { value: "source" as const, label: "Local Dev" },
    ],
    deployMeta: {
      docker: "512 MB RAM min · Docker Compose & 1Panel / CasaOS",
      systemd: "Containerless · static Go binary + Pigsty PG17",
      helm: "Stateless HA · oci://ghcr.io/fdbase/charts/fdbase",
      source: "Go 1.26+ · Node 22 · pnpm 12+",
    },
    speciesShort: {
      plugin: "Plugin",
      template: "Template",
      theme: "Theme",
    },
  },
} as const;

export function StackConfigurator({ locale, entries, onNavigate }: StackConfiguratorProps) {
  const [profile, setProfile] = useState<StackProfile>("fde");
  const [deployMode, setDeployMode] = useState<StackDeployMode>("docker");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const t = COPY[locale];

  const curatedEntries = useMemo(() => {
    const bySlug = new Map(entries.map((item) => [item.slug, item]));
    const picked: RegistryEntry[] = [];
    for (const slug of CURATED_SLUGS) {
      const found = bySlug.get(slug);
      if (found) picked.push(found);
    }
    return picked.length > 0 ? picked : entries.slice(0, 7);
  }, [entries]);

  const selectedEntries = useMemo(() => {
    if (selectedSlugs.length === 0) return [];
    const selectedSet = new Set(selectedSlugs);
    return curatedEntries.filter((entry) => selectedSet.has(entry.slug));
  }, [curatedEntries, selectedSlugs]);

  const hasChannelSelected = useMemo(
    () => selectedEntries.some(isChannelEntry),
    [selectedEntries],
  );

  const toggleExtension = useCallback((slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedSlugs([]);
  }, []);

  const script = useMemo(
    () => buildDeployScript(locale, profile, deployMode, selectedEntries),
    [locale, profile, deployMode, selectedEntries],
  );

  const totalCount = entries.length > 0 ? entries.length : 17;
  const exploreLabel =
    locale === "zh"
      ? `浏览全部 ${totalCount} 款签名扩展`
      : `Explore all ${totalCount} signed extensions`;

  return (
    <div className="tone-card overflow-hidden">
      {/* Configuration Controls */}
      <div className="divide-y divide-[var(--tone-border-subtle)] px-5 sm:px-6">
        {/* Step 1: Profile */}
        <div className="min-w-0 space-y-2.5 py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[var(--tone-ink)]">
              {t.step1Label}
            </span>
            <code className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
              FDBASE_PROFILE={profile}
            </code>
          </div>

          <ToneSegmentedControl
            variant="track"
            size="sm"
            ariaLabel={t.step1Label}
            options={t.profileOptions}
            value={profile}
            onChange={setProfile}
          />

          <p className="text-[13px] leading-relaxed text-[var(--tone-ink-muted)]">
            {t.profileHints[profile]}
          </p>
        </div>

        {/* Step 2: Deploy Mode */}
        <div className="min-w-0 space-y-2.5 py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[var(--tone-ink)]">
              {t.step2Label}
            </span>
            <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-muted)]">
              {deployMode}
            </span>
          </div>

          <ToneSegmentedControl
            variant="track"
            size="sm"
            ariaLabel={t.step2Label}
            options={t.deployOptions}
            value={deployMode}
            onChange={setDeployMode}
          />

          <p className="text-[13px] leading-relaxed text-[var(--tone-ink-muted)]">
            {t.deployMeta[deployMode]}
          </p>
        </div>

        {/* Step 3: Curated Extensions */}
        <div className="py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[13px] font-semibold text-[var(--tone-ink)]">
                {t.step3Label}
              </span>
              <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                {selectedEntries.length} {t.selectedSuffix}
              </span>
            </div>

            {selectedEntries.length > 0 && (
              <button
                type="button"
                onClick={clearSelection}
                className="tone-focus tone-color-transition inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[12.5px] font-medium text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{t.clearLabel}</span>
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={t.step3Label}
            className="mt-3 flex flex-wrap gap-2"
          >
            {curatedEntries.map((entry) => {
              const selected = selectedSlugs.includes(entry.slug);
              const label = locale === "zh" ? entry.name["zh-CN"] : entry.name.en;
              const speciesLabel = t.speciesShort[entry.species];

              return (
                <button
                  key={entry.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleExtension(entry.slug)}
                  className={`tone-focus tone-pressable tone-touch-target inline-flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-pill)] border px-3 py-1.5 text-[13px] ${
                    selected
                      ? "border-[var(--tone-ink)] bg-[var(--tone-bg-active)] font-medium text-[var(--tone-ink)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-normal text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-strong)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[var(--tone-ink)] bg-[var(--tone-ink)] text-[var(--tone-ink-on-primary)]"
                        : "border-[var(--tone-border-strong)] bg-transparent text-transparent"
                    }`}
                  >
                    <Check className="h-2.5 w-2.5" strokeWidth={2.4} />
                  </span>
                  <span>{label}</span>
                  <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-faint)]">
                    {speciesLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {hasChannelSelected && deployMode === "docker" && (
            <p className="mt-2.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
              {t.channelHint}
            </p>
          )}
        </div>
      </div>

      {/* Output Terminal Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-5 py-3 sm:px-6">
        <div className="tone-tabular flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
          <span className="font-medium text-[var(--tone-ink)]">FDBASE_PROFILE={profile}</span>
          <span aria-hidden="true">·</span>
          <span>{deployMode}</span>
          {selectedEntries.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>+{selectedEntries.length} ext</span>
            </>
          )}
        </div>

        <ToneCopyButton
          value={script}
          label={t.copyLabel}
          copiedLabel={t.copiedLabel}
          failedLabel={t.copyFailedLabel}
          variant="secondary"
          size="sm"
        />
      </div>

      {/* Output Terminal Body */}
      <div className="bg-[var(--tone-bg-subtle)]">
        <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-[1.75] text-[var(--tone-ink)] sm:px-6">
          <code>
            {script.split("\n").map((line, idx) => {
              const isComment = line.trim().startsWith("#");
              return (
                <span
                  key={`line-${idx}-${line.slice(0, 16)}`}
                  className={`block ${
                    isComment ? "text-[var(--tone-ink-muted)]" : "text-[var(--tone-ink)]"
                  }`}
                >
                  {line || " "}
                </span>
              );
            })}
          </code>
        </pre>
      </div>

      {/* Footer Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-5 py-3 sm:px-6">
        <span className="text-[12.5px] text-[var(--tone-ink-muted)]">{t.firstBootNote}</span>

        <a
          href="/extensions"
          onClick={(e) => handleInternalLinkClick(e, "/extensions", onNavigate)}
          className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[13px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
        >
          <span>{exploreLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
        </a>
      </div>
    </div>
  );
}
