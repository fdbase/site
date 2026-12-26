#!/usr/bin/env node
/**
 * Deterministically syncs official FDBase Registry entries & declarative presets
 * from ../fdbase-registry plus standardized icon.svg and bilingual README.md /
 * README.zh-CN.md assets from sibling extension repositories
 * (../fdbase-plugins, ../fdbase-templates, ../fdbase-workspace-suite).
 *
 * Outputs:
 *   - src/data/registry.ts
 *   - src/data/extensionDocs.ts
 *   - public/icons/extensions/<slug>.svg
 *   - public/llms.txt
 *   - public/llms-full.txt
 *   - public/sitemap.xml
 *
 * Usage:
 *   node scripts/sync-registry.mjs [path-to-fdbase-registry]
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const siteRoot = path.resolve(__dirname, "..");
const workspaceParent = path.resolve(siteRoot, "..");
const registryRoot = path.resolve(
  process.argv[2] || process.env.FDBASE_REGISTRY_DIR || path.resolve(workspaceParent, "fdbase-registry"),
);
const registryParent = path.dirname(registryRoot);

function resolveSiblingRepo(envVar, dirName) {
  if (process.env[envVar]) {
    return path.resolve(process.env[envVar]);
  }
  const fromSite = path.resolve(workspaceParent, dirName);
  if (fs.existsSync(fromSite)) {
    return fromSite;
  }
  return path.resolve(registryParent, dirName);
}

const pluginsRoot = resolveSiblingRepo("FDBASE_PLUGINS_DIR", "fdbase-plugins");
const templatesRoot = resolveSiblingRepo("FDBASE_TEMPLATES_DIR", "fdbase-templates");
const workspaceSuiteRoot = resolveSiblingRepo("FDBASE_WORKSPACE_SUITE_DIR", "fdbase-workspace-suite");

const outputPath = path.resolve(siteRoot, "src", "data", "registry.ts");
const docsOutputPath = path.resolve(siteRoot, "src", "data", "extensionDocs.ts");
const iconsOutputDir = path.resolve(siteRoot, "public", "icons", "extensions");
const llmsTxtPath = path.resolve(siteRoot, "public", "llms.txt");
const llmsFullTxtPath = path.resolve(siteRoot, "public", "llms-full.txt");
const sitemapPath = path.resolve(siteRoot, "public", "sitemap.xml");

const SPECIES_DIRS = [
  { species: "plugin", dir: "plugins" },
  { species: "template", dir: "templates" },
  { species: "theme", dir: "themes" },
];

const CANONICAL_PRESET_ORDER = [
  "personal-ai-starter",
  "personal-workspace",
  "enterprise-collab-suite",
  "enterprise-ontology-fde",
];

function detectGeneratedAt(repoRoot) {
  if (process.env.REGISTRY_GENERATED_AT?.trim()) {
    return process.env.REGISTRY_GENERATED_AT.trim();
  }
  try {
    const out = execFileSync("git", ["-C", repoRoot, "log", "-1", "--format=%cI"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (out) {
      return out.replace("+00:00", "Z");
    }
  } catch {
    // Fallback to deterministic epoch if git metadata is unavailable.
  }
  return "1970-01-01T00:00:00Z";
}

function readEntries(repoRoot) {
  const entriesDir = path.join(repoRoot, "entries");
  if (!fs.existsSync(entriesDir)) {
    throw new Error(`Registry entries directory not found: ${entriesDir}`);
  }

  const allEntries = [];
  const seenSlugs = new Set();

  for (const { species, dir } of SPECIES_DIRS) {
    const subdir = path.join(entriesDir, dir);
    if (!fs.existsSync(subdir)) {
      throw new Error(`Missing species directory: ${subdir}`);
    }
    const files = fs
      .readdirSync(subdir)
      .filter((name) => name.endsWith(".json"))
      .sort((a, b) => a.localeCompare(b, "en"));

    const bucket = [];
    for (const file of files) {
      const fullPath = path.join(subdir, file);
      const raw = JSON.parse(fs.readFileSync(fullPath, "utf8"));
      if (raw.species !== species) {
        throw new Error(`Entry ${dir}/${file} has species "${raw.species}", expected "${species}"`);
      }
      if (!raw.slug || seenSlugs.has(raw.slug)) {
        throw new Error(`Missing or duplicate slug "${raw.slug}" in ${dir}/${file}`);
      }
      seenSlugs.add(raw.slug);
      bucket.push(raw);
    }

    bucket.sort((a, b) => a.slug.localeCompare(b.slug, "en"));
    allEntries.push(...bucket);
  }

  return allEntries;
}

function readPresets(repoRoot) {
  const presetsDir = path.join(repoRoot, "presets");
  if (!fs.existsSync(presetsDir)) {
    return [];
  }

  const files = fs
    .readdirSync(presetsDir)
    .filter((name) => name.endsWith(".json"))
    .sort((a, b) => a.localeCompare(b, "en"));

  const presets = [];
  const seenIds = new Set();

  for (const file of files) {
    const fullPath = path.join(presetsDir, file);
    const raw = JSON.parse(fs.readFileSync(fullPath, "utf8"));
    if (raw.schemaVersion !== "fdbase.registry.preset/v1") {
      throw new Error(`Preset ${file} has unexpected schemaVersion "${raw.schemaVersion}"`);
    }
    if (!raw.id || seenIds.has(raw.id)) {
      throw new Error(`Missing or duplicate preset id "${raw.id}" in ${file}`);
    }
    if (raw.mode !== "opc" && raw.mode !== "enterprise") {
      throw new Error(`Preset ${file} has unexpected mode "${raw.mode}"`);
    }
    seenIds.add(raw.id);
    presets.push(raw);
  }

  presets.sort((a, b) => {
    const ia = CANONICAL_PRESET_ORDER.indexOf(a.id);
    const ib = CANONICAL_PRESET_ORDER.indexOf(b.id);
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return a.id.localeCompare(b.id, "en");
  });

  return presets;
}

function resolveExtensionSourceDir(entry) {
  if (entry.species === "plugin") {
    const pluginCandidate = path.join(pluginsRoot, entry.slug);
    if (fs.existsSync(pluginCandidate)) return pluginCandidate;
    const workspaceCandidate = path.join(workspaceSuiteRoot, entry.slug);
    if (fs.existsSync(workspaceCandidate)) return workspaceCandidate;
  } else if (entry.species === "template") {
    const candidate = path.join(templatesRoot, "templates", entry.slug);
    if (fs.existsSync(candidate)) return candidate;
  } else if (entry.species === "theme") {
    const candidate = path.join(templatesRoot, "themes", entry.slug);
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function syncExtensionAssets(entries) {
  fs.mkdirSync(iconsOutputDir, { recursive: true });
  const activeSet = new Set(entries.map((e) => `${e.slug}.svg`));
  for (const existing of fs.readdirSync(iconsOutputDir)) {
    if (existing.endsWith(".svg") && !activeSet.has(existing)) {
      fs.unlinkSync(path.join(iconsOutputDir, existing));
    }
  }

  const docsMap = {};
  let iconCount = 0;
  let readmeCount = 0;

  for (const entry of entries) {
    const srcDir = resolveExtensionSourceDir(entry);
    let hasIcon = false;
    let en = "";
    let zh = "";

    if (srcDir) {
      const iconPath = path.join(srcDir, "icon.svg");
      if (fs.existsSync(iconPath)) {
        fs.copyFileSync(iconPath, path.join(iconsOutputDir, `${entry.slug}.svg`));
        hasIcon = true;
        iconCount += 1;
      }

      const enPath = path.join(srcDir, "README.md");
      if (fs.existsSync(enPath)) {
        en = fs.readFileSync(enPath, "utf8").trim();
      }
      const zhPath = path.join(srcDir, "README.zh-CN.md");
      if (fs.existsSync(zhPath)) {
        zh = fs.readFileSync(zhPath, "utf8").trim();
      }
      if (en || zh) {
        readmeCount += 1;
      }
    }

    docsMap[entry.slug] = {
      hasIcon,
      en,
      zh: zh || en,
    };
  }

  const docsTs = `// AUTO-GENERATED by scripts/sync-registry.mjs from upstream extension repos. Do not edit manually.

export interface ExtensionDocAsset {
  hasIcon: boolean;
  en: string;
  zh: string;
}

export const EXTENSION_DOCS: Record<string, ExtensionDocAsset> = ${JSON.stringify(docsMap, null, 2)};
`;
  fs.writeFileSync(docsOutputPath, docsTs, "utf8");
  return { iconCount, readmeCount };
}

function generateTypeScript(snapshot) {
  const serialized = JSON.stringify(snapshot, null, 2);
  return `// AUTO-GENERATED by scripts/sync-registry.mjs from fdbase/registry. Do not edit manually.

export type RegistrySpecies = "plugin" | "template" | "theme";
export type RegistryTier = "tier1" | "tier1.5" | "tier2" | "tier3";
export type RegistryPresetMode = "opc" | "enterprise";

export interface RegistryArtifact {
  url: string;
  sha256: string | null;
  sizeBytes: number | null;
  maxSizeBytes?: number;
}

export interface RegistryMobileSupport {
  renderTier: string;
  mobileFallback: string;
  toneIrSchema?: string;
  toneIrEndpoints?: string[];
}

export interface RegistryEntry {
  schemaVersion: string;
  species: RegistrySpecies;
  id: string;
  slug: string;
  version: string;
  minHostVersion: string;
  extsdkRange?: string;
  hostSdkRange?: string;
  renderMode?: string;
  tier: RegistryTier;
  status: string;
  certification?: string;
  category?: string;
  templateKind?: string;
  scope?: string;
  license: string;
  repository: string;
  platforms: string[];
  capabilities?: string[];
  mobileSupport?: RegistryMobileSupport;
  name: { en: string; "zh-CN": string };
  description: { en: string; "zh-CN": string };
  egressDomains?: string[];
  requiresPlugins?: string[];
  artifacts?: {
    fdbpkg?: RegistryArtifact | Record<string, RegistryArtifact>;
    oci?: { image: string; digest: string | null };
    manifestUrl?: string | null;
    themeJson?: RegistryArtifact;
  };
}

export interface RegistryPreset {
  schemaVersion: string;
  id: string;
  version: string;
  mode: RegistryPresetMode;
  name: { en: string; "zh-CN": string };
  description: { en: string; "zh-CN": string };
  builtin_modules: {
    enable: string[];
    disable: string[];
  };
  plugins: string[];
  templates: string[];
  theme: string;
}

export interface RegistrySnapshot {
  generatedAt: string;
  source: string;
  entries: RegistryEntry[];
  presets: RegistryPreset[];
}

export const REGISTRY_SNAPSHOT: RegistrySnapshot = ${serialized};

export const REGISTRY_PRESETS: RegistryPreset[] = REGISTRY_SNAPSHOT.presets;

interface LiveRegistryIndexDocument {
  generatedAt?: unknown;
  registry?: unknown;
  entries?: unknown;
  plugins?: unknown;
  templates?: unknown;
  themes?: unknown;
  presets?: unknown;
}

function isRegistryEntry(value: unknown): value is RegistryEntry {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<RegistryEntry>;
  return (
    typeof candidate.slug === "string" &&
    (candidate.species === "plugin" ||
      candidate.species === "template" ||
      candidate.species === "theme") &&
    typeof candidate.id === "string" &&
    typeof candidate.version === "string" &&
    typeof candidate.name?.en === "string" &&
    typeof candidate.name?.["zh-CN"] === "string" &&
    typeof candidate.description?.en === "string" &&
    typeof candidate.description?.["zh-CN"] === "string"
  );
}

function isRegistryPreset(value: unknown): value is RegistryPreset {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<RegistryPreset>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.version === "string" &&
    (candidate.mode === "opc" || candidate.mode === "enterprise") &&
    typeof candidate.name?.en === "string" &&
    typeof candidate.name?.["zh-CN"] === "string" &&
    typeof candidate.description?.en === "string" &&
    typeof candidate.description?.["zh-CN"] === "string" &&
    Array.isArray(candidate.builtin_modules?.enable) &&
    Array.isArray(candidate.builtin_modules?.disable) &&
    Array.isArray(candidate.plugins) &&
    Array.isArray(candidate.templates) &&
    typeof candidate.theme === "string"
  );
}

export async function fetchLiveRegistry(signal?: AbortSignal): Promise<RegistrySnapshot | null> {
  try {
    const response = await fetch("https://fdbase.com/registry/index.json", {
      signal,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      return null;
    }
    const doc = (await response.json()) as LiveRegistryIndexDocument;
    if (!doc || typeof doc !== "object") {
      return null;
    }

    let rawEntries: unknown[] = [];
    if (Array.isArray(doc.entries)) {
      rawEntries = doc.entries;
    } else {
      const plugins = Array.isArray(doc.plugins) ? doc.plugins : [];
      const templates = Array.isArray(doc.templates) ? doc.templates : [];
      const themes = Array.isArray(doc.themes) ? doc.themes : [];
      rawEntries = [...plugins, ...templates, ...themes];
    }

    const entries = rawEntries.filter(isRegistryEntry);
    if (entries.length === 0) {
      return null;
    }

    const livePresets = Array.isArray(doc.presets) ? doc.presets.filter(isRegistryPreset) : [];

    return {
      generatedAt:
        typeof doc.generatedAt === "string" && doc.generatedAt.trim()
          ? doc.generatedAt
          : REGISTRY_SNAPSHOT.generatedAt,
      source:
        typeof doc.registry === "string" && doc.registry.trim()
          ? doc.registry
          : REGISTRY_SNAPSHOT.source,
      entries,
      presets: livePresets.length > 0 ? livePresets : REGISTRY_SNAPSHOT.presets,
    };
  } catch {
    return null;
  }
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }
  const kib = 1024;
  const mib = kib * 1024;
  const gib = mib * 1024;
  if (bytes < kib) {
    return \`\${Math.round(bytes)} B\`;
  }
  if (bytes < mib) {
    return \`\${(bytes / kib).toFixed(1)} KiB\`;
  }
  if (bytes < gib) {
    return \`\${(bytes / mib).toFixed(2)} MiB\`;
  }
  return \`\${(bytes / gib).toFixed(2)} GiB\`;
}

export function getEntryInstallCommand(entry: RegistryEntry): string {
  return \`fdbase ext install \${entry.slug}\`;
}

export function getPresetStartCommand(preset: RegistryPreset): string {
  if (preset.mode === "opc") {
    return "fdbase local up";
  }
  return "docker compose up -d";
}
`;
}

function generateLlmsTxt(snapshot) {
  const plugins = snapshot.entries.filter((e) => e.species === "plugin");
  const templates = snapshot.entries.filter((e) => e.species === "template");
  const themes = snapshot.entries.filter((e) => e.species === "theme");
  const presets = snapshot.presets;

  const presetLines = presets
    .map(
      (p) =>
        `- \`${p.id}\` (${p.mode === "opc" ? "Personal" : "Enterprise"} · v${p.version}): **${p.name.en}** — ${p.description.en}`,
    )
    .join("\n");

  const pluginLines = plugins
    .map(
      (e) =>
        `- [${e.slug}](https://fdbase.com/extensions/${e.slug}): ${e.name.en} (\`v${e.version}\`, \`${e.tier}\`, \`${e.status}\`)`,
    )
    .join("\n");

  const templateLines = templates
    .map(
      (e) =>
        `- [${e.slug}](https://fdbase.com/extensions/${e.slug}): ${e.name.en} (\`v${e.version}\`, \`${e.status}\`)`,
    )
    .join("\n");

  const themeLines = themes
    .map(
      (e) =>
        `- [${e.slug}](https://fdbase.com/extensions/${e.slug}): ${e.name.en} (\`v${e.version}\`, \`${e.status}\`)`,
    )
    .join("\n");

  return `# FDBase

> Open-source, modular AI-Native digital base for individuals and enterprises (ADR-0014). One 512 MB immutable security chassis (single static Go binary + standard PostgreSQL 17 + S3/local storage) with dual-mode onboarding (Personal / Enterprise), declarative Presets, and hot-pluggable modules that never drop your tables on uninstall.

FDBase unifies Personal AI Knowledge & Workspace capabilities with Enterprise Data Ontology, Kinetic HITL writeback actions, and Dynamic AI agent guardrails on standard PostgreSQL 17 without Neo4j, Spark, or Kafka. Extensions follow ADR-0005 (Four-Species orthogonal boundaries) and ADR-0014 (pure declarative Presets + hot-pluggable modules), distributed through an Ed25519-signed registry.

## Core Pages

- [Home](https://fdbase.com/): Dual-mode Personal / Enterprise AI-Native digital base overview, interactive 4-mode Preset Morph Showcase, live workspace preview, commercial industry Fit-Out bridges, and curated extensions.
- [Extensions Directory](https://fdbase.com/extensions): ${presets.length} official declarative Presets and all ${snapshot.entries.length} Ed25519-signed registry entries (${plugins.length} plugins, ${templates.length} zero-code templates, ${themes.length} OKLCH themes) with transparent network egress allowlists and SHA-256 supply-chain ledgers.
- [30-Second Interactive Playground](https://fdbase.com/playground): Zero-login browser simulators for (A) public \`#channel\` minimal-intersection RAG guardrails + HITL ERP writeback approval audit loops and (B) RFC 7396 \`Base <- Fit-Out <- Tenant Overlay\` upgrades that never overwrite L5 tenant customizations.
- [Download & Deployment](https://fdbase.com/download): 1-minute Personal quickstart (\`fdbase local up\` / \`docker-compose.personal.yml\` + Desktop thin shell), pure-native Android/iOS clients, and Enterprise 4-mode deployment (Docker Compose, Linux systemd, Kubernetes Helm OCI, Source / Air-Gapped).
- [Quickstart Docs](https://fdbase.com/docs): Hands-on guides covering Personal & Enterprise self-hosting, connectors, Preset & industry Fit-Out installation, Desktop/Mobile pairing, and building & signing custom \`.fdbpkg\` packages.
- [Architecture & Security](https://fdbase.com/architecture): 5-layer clean stack (L1 immutable security microkernel to L5 tenant overlay), ADR-0005, ADR-0014, dual-UID 10001/10002 isolation, and Ed25519 offline signing.
- [Enterprise Security Review Packet](https://fdbase.com/security): Print-ready CTO & InfoSec dossier detailing Dual-UID 10001/10002 isolation, OSP/PSP row & field policies, HITL gates, Ed25519 + Cosign/SLSA/SBOM verification commands, zero telemetry, and responsible disclosure.
- [Engineering Changelog](https://fdbase.com/changelog): Chronological milestones, live stable manifest feed, and Atom/RSS subscriptions.
- [FDE Partner & Delivery Hub](https://fdbase.com/fde): Dual-track hub for Forward Deployed Engineers building reusable vertical \`.fdbpkg\` Fit-Outs and enterprise teams comparing free self-hosting with FDE-assisted delivery (connected to [FDE Academy](https://learn.fdbase.com)).
- [Full Machine Reference](https://fdbase.com/llms-full.txt): Complete structured catalog including all ${presets.length} Presets and ${snapshot.entries.length} registry entries, solutions, comparisons, security verification commands, tiers, egress allowlists, artifacts, and install commands.

## Official Declarative Presets (${presets.length} — ADR-0014)

${presetLines}

## Industry Solutions

- [Solutions Overview](https://fdbase.com/solutions): Commercial vertical Fit-Out showrooms (signed proprietary \`.fdbpkg\` packages built on the open-source FDBase core) and open-source starter blueprints.
- [B2B Foreign Trade Mid/Back-Office & Anti-Leakage Commercial Fit-Out](https://fdbase.com/solutions/trade): Commercial \`.fdbpkg\` Fit-Out with 6 live product screens covering regional OSP isolation, physical factory-cost PSP masking, >10% discount HITL, 3-doc matrix auditing, passwordless buyer reconciliation, atomic handover, and CEO true-margin cockpit (1-on-1 demo & licensing: \`business@fdbase.com\`).
- [Zero-Trust Law Firm Legal Operations Commercial Fit-Out](https://fdbase.com/solutions/law-firm): On-premise commercial \`.fdbpkg\` Fit-Out with 6 live product screens covering mutual \`LIT\`/\`CORP\`/\`IP_INTL\` Chinese-wall isolation, conflict-of-interest HITL blocks, page-cited M&A DD matrix auditing, P0 statutory deadline calendars, passwordless client portals, and zero-miss lawyer departure handovers (1-on-1 demo & licensing: \`business@fdbase.com\`).
- [Interior Design & Build Multi-Site Operations Commercial Fit-Out](https://fdbase.com/solutions/interior-renovation): On-premise commercial \`.fdbpkg\` Fit-Out with 6 live product screens covering \`ext-pm\` multi-site Gantt scheduling, \`WEST_RES\`/\`BINJIANG_RES\`/\`COMM\` regional isolation, factory supplier-cost and site-margin PSP masking, >=CNY 20,000 change-order and procurement HITL, blueprint-vs-BOQ omission auditing, passwordless homeowner e-sign portals, and per-site CEO margin cockpit (1-on-1 demo & licensing: \`business@fdbase.com\`).
- [Discrete Manufacturing & OEM Factory Operations Commercial Fit-Out](https://fdbase.com/solutions/oem-manufacturing): Plant-intranet commercial \`.fdbpkg\` Fit-Out (512 MB RAM baseline) with 6 live product screens covering \`ext-pm\` multi-line production Gantt & kitting alerts, \`DIE_CAST\`/\`CNC_MACH\`/\`ASSEMBLY\` plant-unit OSP isolation, raw-material and target-cost PSP masking, BOM revision omission auditing, passwordless anti-kickback supplier bidding portals, >=CNY 500K OEM quote & >8% supplier PO HITL, and per-line net margin & stagnant-stock cockpit (1-on-1 demo & licensing: \`business@fdbase.com\`).
- [Omnichannel B2B Sales & AI Pre-Sales CRM](https://fdbase.com/solutions/sales-crm): Open-source starter unifying WeChat, DingTalk, Slack, and WhatsApp leads into a deal pipeline with AI qualification and HITL discount approvals (\`sales-crm-starter\`, \`channel-wechat-clawbot\`, \`channel-dingtalk\`, \`channel-slack\`, \`channel-whatsapp-cloud\`).
- [Zero-Leak Enterprise Private Knowledge Base](https://fdbase.com/solutions/enterprise-kb): Open-source starter mirroring Feishu Docs, Notion, and Confluence ACLs with public \`#channel\` minimal-intersection RAG isolation and local meeting capture (\`ext-conn-feishu-docs\`, \`ext-conn-notion\`, \`ext-conn-confluence\`, \`enterprise-slate\`).

## Honest Architecture Comparisons

- [Comparisons Overview](https://fdbase.com/compare): Engineering-grounded decision guides comparing architecture, deployment footprint, sovereignty, and best-fit scenarios.
- [FDBase vs Palantir Foundry](https://fdbase.com/compare/foundry): When Fortune 500 enterprises should buy Foundry vs when teams and FDEs choose single Go binary + standard PostgreSQL 17 FDBase.
- [FDBase vs Dify / n8n / Coze](https://fdbase.com/compare/workflow): Prompt and workflow orchestrators vs OS-grade enterprise data ontology, Dual-UID security microkernel, native clients, and upgradeable \`.fdbpkg\` Fit-Outs.
- [FDBase with Feishu / DingTalk / Slack](https://fdbase.com/compare/im): How FDBase complements workplace IM as thin chat front-ends and knowledge sources while keeping ontology, approvals, and audit trails sovereign in your PostgreSQL 17.

## Open-Source Repository Matrix

- [fdbase/fdbase](https://github.com/fdbase/fdbase): Core Go control plane, L1/L2 open protocols, hot-pluggable built-in L3 modules, Web Studio, \`extsdk\`, and \`fdbase-conformance\` (FDBase Open Source License).
- [fdbase/desktop](https://github.com/fdbase/desktop): Cross-platform Electron thin shell (\`< 3,000 LOC\`) + native Rust \`edge/\` daemon (\`~9.1 MiB\`, zero embedded PG17/Docker).
- [fdbase/ios](https://github.com/fdbase/ios): Pure-native iOS (Swift 6 + SwiftUI) client implementing native 14+9 L1 Tone IR.
- [fdbase/android](https://github.com/fdbase/android): Pure-native Android (Kotlin 2 + Jetpack Compose) client implementing native 14+9 L1 Tone IR.
- [fdbase/plugins](https://github.com/fdbase/plugins): Official Apache-2.0 out-of-process plugins (IM channels, KB connectors, Open Office Kit, Enterprise Mail, ASR, parsers, tools).
- [fdbase/workspace-suite](https://github.com/fdbase/workspace-suite): Official Apache-2.0 Workspace Suite plugins (\`workspace-hub-chat\`, \`workspace-calendar\`, \`workspace-meetings\`, \`workspace-projects\`).
- [fdbase/templates](https://github.com/fdbase/templates): Official Apache-2.0 zero-code Tier 1 industry starter templates and pure-JSON OKLCH Tone UI v1.3 themes.
- [fdbase/registry](https://github.com/fdbase/registry): Ed25519-signed ecosystem catalog and declarative presets feeding \`https://fdbase.com/registry/index.json\`.
- [fdbase/site](https://github.com/fdbase/site): Official website (\`https://fdbase.com\`, All Rights Reserved — Ningbo Xinghe Chuangzhi Technology Co., Ltd.) and Cloudflare R2 edge gateway.

## Verified Extensions Index (${snapshot.entries.length} — Ed25519 Signed)

### Plugins (${plugins.length} — Tier 1.5 / Tier 2 / Tier 3)
${pluginLines}

### Templates (${templates.length} — Tier 1 Zero-Code, Zero Egress)
${templateLines}

### Themes (${themes.length} — Tier 1 OKLCH Tone UI, Zero Egress)
${themeLines}

## Quick Install Commands

\`\`\`bash
# Personal 1-minute local quickstart (PostgreSQL 17 + local storage, zero RustFS)
fdbase local up

# Or manually with Personal Docker Compose
POSTGRES_PASSWORD="$(openssl rand -hex 32)" docker compose -f deploy/compose/docker-compose.personal.yml up -d

# Enterprise / Team self-hosted deployment
git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env && make docker-up

# Install any verified extension from the signed registry
fdbase ext install <slug>
\`\`\`

## Live Feeds & Resources

- FDE Academy: https://learn.fdbase.com
- Signed Registry JSON Feed: https://fdbase.com/registry/index.json
- Detached Ed25519 Signature: https://fdbase.com/registry/index.json.sig
- Release Manifest: https://fdbase.com/releases/manifest.json
- Release Atom Feed: https://fdbase.com/releases/atom.xml
- Security Atom Feed: https://fdbase.com/releases/security-atom.xml
`;
}

function generateLlmsFullTxt(snapshot) {
  const plugins = snapshot.entries.filter((e) => e.species === "plugin");
  const templates = snapshot.entries.filter((e) => e.species === "template");
  const themes = snapshot.entries.filter((e) => e.species === "theme");
  const presets = snapshot.presets;

  const formatPresetBlock = (p, idx) => {
    const modeLabel = p.mode === "opc" ? "Personal (`opc`)" : "Enterprise (`enterprise`)";
    const enabled = p.builtin_modules.enable.join(", ") || "none";
    const disabled = p.builtin_modules.disable.join(", ") || "none";
    const pluginList = p.plugins.join(", ") || "none";
    const templateList = p.templates.join(", ") || "none";
    return `#### ${idx + 1}. \`${p.id}\` — ${p.name.en} / ${p.name["zh-CN"]}
- **Version**: \`${p.version}\` | **Mode**: ${modeLabel} | **Theme**: \`${p.theme}\`
- **Description (EN)**: ${p.description.en}
- **Description (ZH)**: ${p.description["zh-CN"]}
- **Built-in Modules Enabled**: ${enabled}
- **Built-in Modules Disabled**: ${disabled}
- **Plugins**: ${pluginList}
- **Templates**: ${templateList}`;
  };

  const formatEntryBlock = (e, idx) => {
    const egress =
      Array.isArray(e.egressDomains) && e.egressDomains.length > 0
        ? e.egressDomains.join(", ")
        : "none (zero external network egress)";
    const metaParts = [
      `**ID**: \`${e.id}\``,
      `**Version**: \`${e.version}\``,
      `**Min Host**: \`${e.minHostVersion}\``,
      `**Tier**: \`${e.tier}\``,
      `**Status**: \`${e.status}\``,
    ];
    if (e.category) metaParts.push(`**Category**: \`${e.category}\``);
    if (e.certification) metaParts.push(`**Certification**: \`${e.certification}\``);
    metaParts.push(`**License**: \`${e.license}\``);

    const lines = [
      `#### ${idx + 1}. \`${e.slug}\` — ${e.name.en} / ${e.name["zh-CN"]}`,
      `- ${metaParts.join(" | ")}`,
      `- **URL**: https://fdbase.com/extensions/${e.slug}`,
      `- **Repository**: ${e.repository}`,
      `- **Install**: \`fdbase ext install ${e.slug}\``,
      `- **Description**: ${e.description.en}`,
    ];
    if (e.species === "plugin") {
      lines.push(`- **Egress Allowlist**: ${egress}`);
    }
    if (Array.isArray(e.requiresPlugins) && e.requiresPlugins.length > 0) {
      lines.push(`- **Requires Plugins**: ${e.requiresPlugins.join(", ")}`);
    }
    if (e.artifacts?.oci?.image) {
      const ociRef = e.artifacts.oci.digest
        ? `${e.artifacts.oci.image}@${e.artifacts.oci.digest}`
        : e.artifacts.oci.image;
      lines.push(`- **OCI**: \`${ociRef}\``);
    }
    return lines.join("\n");
  };

  return `# FDBase — Complete Technical & Extensions Reference

> Canonical AI-agent reference for FDBase (\`https://fdbase.com\`), an open-source, modular AI-Native digital base for individuals and enterprises (ADR-0014) built on one 512 MB immutable security chassis (single static Go binary + standard PostgreSQL 17 + S3/local storage).

## 1. Platform Overview

- **Website**: https://fdbase.com (Copyright © 2026 Ningbo Xinghe Chuangzhi Technology Co., Ltd. — All Rights Reserved)
- **Interactive 30-Second Playground**: https://fdbase.com/playground
- **Industry Solutions**: https://fdbase.com/solutions
- **Honest Architecture Comparisons**: https://fdbase.com/compare
- **Enterprise Security Review Packet**: https://fdbase.com/security
- **Engineering Changelog**: https://fdbase.com/changelog
- **FDE Partner & Delivery Hub**: https://fdbase.com/fde
- **Quickstart Documentation**: https://fdbase.com/docs
- **FDE Academy**: https://learn.fdbase.com
- **Signed Registry Feed**: https://fdbase.com/registry/index.json
- **Detached Ed25519 Signature**: https://fdbase.com/registry/index.json.sig
- **Release Manifest**: https://fdbase.com/releases/manifest.json
- **Registry Snapshot Synced At**: \`${snapshot.generatedAt}\`
- **Dual Onboarding Modes**: **Personal (\`opc\`)** — quiet solo AI workbench with controlled single-owner self-approval and lightweight local storage; **Team & Enterprise (\`enterprise\`)** — full multi-member RBAC/ACL, mandatory dual-person HITL approvals, S3/HA/K8s. Personal workspaces upgrade in-place to Enterprise with zero data migration.
- **Data Sovereignty Guarantee**: Every built-in module and external plugin can be enabled, disabled, or uninstalled independently at runtime — **uninstalling never runs \`DROP TABLE\` or \`DROP SCHEMA\`** so historical data is preserved losslessly.
- **Licensing**: Core & Clients (\`fdbase/fdbase\`, \`desktop\`, \`ios\`, \`android\`): FDBase Open Source License (Apache-2.0 with Additional Conditions); SDKs & Ecosystem (\`extsdk\`, \`plugins\`, \`workspace-suite\`, \`templates\`, \`registry\`): Apache-2.0.

## 2. Five-Layer Clean Architecture

1. **L5 — Tenant Overlay**: Workspace-level overrides, role/field dynamic policies (OSP/PSP), and white-label brand bindings without forking core code.
2. **L4 — Turnkey Industry Fit-Out (\`.fdbpkg\`)**: Zero-code declarative blueprints combining ontology schemas, views, Tone IR bindings, HITL actions, and sandboxed AI evals.
3. **L3 — Unprivileged Bricks**: Hot-pluggable built-in L3 modules (\`instance_plugin_states\`) plus out-of-process plugins executed under lowered UID \`10002\` (\`fdbase-plugin-supervisor\`, \`cap_drop: [ALL]\`, \`read_only\`, \`role_app_<slug>\`, \`netsec\` egress allowlist) communicating over \`ext/wire v2\` JSON-RPC 2.0 Reverse WebSocket.
4. **L2 — Locked Open Protocols**: Open Enterprise Ontology (\`fdbase.ontology/v1\`), OSDK, MCP, \`ext/wire v2\`, and 14+9 L1 Tone IR rendered natively across Web, Desktop, Android, and iOS.
5. **L1 — Immutable Security Microkernel**: Single static Go binary (\`UID 10001\`) backed by standard PostgreSQL 17 with Materialized Projections, HITL Writeback, dual-layer Ed25519 offline signing, and public \`#channel\` minimal-intersection RAG guardrails.

## 3. ADR-0005 Four-Species Boundaries & ADR-0014 Declarative Presets

- **Species 1 — Plugins (\`tier1.5\` / \`tier2\` / \`tier3\`)**: Executable code plugins. \`tier1.5\` delivers signed Trusted ESM UI bundles; \`tier2\` packages per-OS/Arch static binaries (\`linux-amd64\`, \`linux-arm64\`, \`darwin-arm64\`, <= 50 MiB) plus optional pinned OCI image; \`tier3\` references pinned \`ghcr.io/fdbase/...\` OCI containers (\`@sha256:...\`).
- **Species 2 — Templates (\`tier1\`)**: Pure-declarative zero-code industry blueprints (\`<= 16 MiB\`, zero JS/WASM/binaries), declaring optional plugin dependencies via \`requiresPlugins\`.
- **Species 3 — Themes (\`tier1\`)**: Pure-JSON OKLCH Tone UI v1.3 \`--tone-*\` token packs (\`<= 16 MiB\`, strictly zero JavaScript or CSS injection).
- **Species 4 — Headless Clients**: External web/desktop/mobile/agent apps consuming OSDK and MCP with full OSP/PSP policy enforcement.
- **Declarative Presets (\`presets/\`)**: Pure JSON manifest pointers declaring target \`mode\`, \`builtin_modules\`, \`plugins\`, \`templates\`, and \`theme\`. Applied via Kahn topological ordering; every component remains independently toggleable or uninstallable afterward without dropping tables.

## 4. Official Declarative Presets (${presets.length})

${presets.map(formatPresetBlock).join("\n\n")}

## 5. Open-Source Repository Matrix

| Repository | URL | Role |
| :--- | :--- | :--- |
| \`fdbase/fdbase\` | https://github.com/fdbase/fdbase | Core Go control plane, L1/L2 open protocols, hot-pluggable L3 modules, Web Studio, \`extsdk\`, \`fdbase-conformance\` |
| \`fdbase/desktop\` | https://github.com/fdbase/desktop | Cross-platform Electron thin shell (\`< 3,000 LOC\`) + native Rust \`edge/\` daemon (\`~9.1 MiB\`, zero embedded PG17/Docker, 3-entry Personal/Enterprise onboarding) |
| \`fdbase/ios\` | https://github.com/fdbase/ios | Pure-native iOS (Swift 6 + SwiftUI, Keychain) client with native 14+9 L1 Tone IR |
| \`fdbase/android\` | https://github.com/fdbase/android | Pure-native Android (Kotlin 2 + Jetpack Compose, API 36, Tink+Keystore, SPKI pinning) client with native 14+9 L1 Tone IR |
| \`fdbase/plugins\` | https://github.com/fdbase/plugins | Official Apache-2.0 plugins (IM channels, KB connectors, Open Office Kit, Enterprise Mail, ASR, parsers, tools) |
| \`fdbase/workspace-suite\` | https://github.com/fdbase/workspace-suite | Official Apache-2.0 Workspace Suite plugins (\`workspace-hub-chat\`, \`workspace-calendar\`, \`workspace-meetings\`, \`workspace-projects\`) |
| \`fdbase/templates\` | https://github.com/fdbase/templates | Official Apache-2.0 zero-code Tier 1 industry starter templates & pure-JSON OKLCH Tone UI v1.3 themes |
| \`fdbase/registry\` | https://github.com/fdbase/registry | Ed25519-signed ecosystem catalog & declarative presets (\`https://fdbase.com/registry/index.json\`) |
| \`fdbase/site\` | https://github.com/fdbase/site | Official website (\`https://fdbase.com\`, All Rights Reserved) & Cloudflare R2 edge gateway (\`/releases/*\`, \`/registry/*\`) |

## 6. Industry Solutions, Playground & Honest Comparisons

### Turnkey Industry Solutions (\`/solutions\`)
- **Overview**: https://fdbase.com/solutions
- **B2B Foreign Trade Mid/Back-Office & Anti-Leakage Commercial Fit-Out** (\`https://fdbase.com/solutions/trade\`, alias \`/solutions/foreign-trade\`): Commercial signed \`.fdbpkg\` Fit-Out on the open-source FDBase core, featuring 6 live 1440×900 product screens for regional OSP isolation, physical factory-cost PSP masking, >10% discount HITL, cross-document matrix auditing, passwordless buyer reconciliation, atomic handover, and CEO true-margin cockpit. Commercial demo & licensing: \`business@fdbase.com\`.
- **Zero-Trust Law Firm Legal Operations Commercial Fit-Out** (\`https://fdbase.com/solutions/law-firm\`): On-premise commercial signed \`.fdbpkg\` Fit-Out on the open-source FDBase core, featuring 6 live 1440×900 product screens for mutual \`LIT\`/\`CORP\`/\`IP_INTL\` Chinese-wall isolation, conflict-of-interest hard blocks, page-cited M&A due-diligence matrix auditing, P0 statutory deadline calendars, passwordless client portals, and zero-miss departure handovers. Commercial demo & licensing: \`business@fdbase.com\`.
- **Interior Design & Build Multi-Site Operations Commercial Fit-Out** (\`https://fdbase.com/solutions/interior-renovation\`): On-premise commercial signed \`.fdbpkg\` Fit-Out on the open-source FDBase core, featuring 6 live 1440×900 product screens for \`ext-pm\` multi-site construction Gantt scheduling, \`WEST_RES\`/\`BINJIANG_RES\`/\`COMM\` regional isolation, factory supplier-cost and per-site true-margin PSP masking, >=CNY 20,000 change-order and over-budget procurement HITL, blueprint-vs-BOQ omission auditing, passwordless homeowner sign-off portals, and per-site executive margin cockpit. Commercial demo & licensing: \`business@fdbase.com\`.
- **Discrete Manufacturing & OEM Factory Operations Commercial Fit-Out** (\`https://fdbase.com/solutions/oem-manufacturing\`, alias \`/solutions/manufacturing\`): Plant-intranet commercial signed \`.fdbpkg\` Fit-Out on the open-source FDBase core (512 MB RAM baseline), featuring 6 live 1440×900 product screens for \`ext-pm\` multi-line production Gantt & kit-readiness alerts, \`DIE_CAST\`/\`CNC_MACH\`/\`ASSEMBLY\` plant-unit OSP isolation, raw-material floor-cost and target-cost PSP masking, CAD Rev.C vs. costing sheet omission auditing, passwordless anti-kickback supplier bidding portals, >=CNY 500K OEM quote and >8% supplier PO HITL, and per-line true-margin & stagnant-stock cockpit. Commercial demo & licensing: \`business@fdbase.com\`.
- **Omnichannel B2B Sales & AI Pre-Sales CRM** (\`https://fdbase.com/solutions/sales-crm\`): Open-source starter consolidating WeChat, DingTalk, Slack, and WhatsApp leads into a multi-dimensional deal pipeline with AI qualification and HITL special-discount approval (\`sales-crm-starter\`, \`channel-wechat-clawbot\`, \`channel-dingtalk\`, \`channel-slack\`, \`channel-whatsapp-cloud\`).
- **Zero-Leak Enterprise Private Knowledge Base & Meetings** (\`https://fdbase.com/solutions/enterprise-kb\`): Open-source starter mirroring Feishu Docs, Notion, and Confluence ACLs with public \`#channel\` minimal-intersection RAG isolation and local macOS dual-track meeting capture (\`ext-conn-feishu-docs\`, \`ext-conn-notion\`, \`ext-conn-confluence\`, \`enterprise-slate\`).

### Zero-Login 30-Second Interactive Playground (\`/playground\`)
- **URL**: https://fdbase.com/playground
- **Simulator A — Ontology × Security Guardrails × HITL Approval Loop**: Public \`#channel\` minimal-intersection RAG isolation, OSP/PSP field masking, deterministic HITL pause on \`discount > 10%\`, interactive Approve/Reject decision cards, and an immutable audit ledger.
- **Simulator B — Base ← Fit-Out Bundle ← Tenant Overlay**: RFC 7396 three-layer overlay upgrades and one-click rollback while preserving 100% of live L5 tenant custom fields with zero \`DROP TABLE\`.

### Honest Architecture Comparisons (\`/compare\`)
- **FDBase vs Palantir Foundry** (\`https://fdbase.com/compare/foundry\`)
- **FDBase vs Dify / n8n / Coze** (\`https://fdbase.com/compare/workflow\`)
- **FDBase with Feishu / DingTalk / Slack** (\`https://fdbase.com/compare/im\`)

## 7. Deployment Modes

\`\`\`bash
# 1. Personal 1-Minute Local Quickstart (PostgreSQL 17 + local storage, zero RustFS)
fdbase local up

# 2. Personal Lightweight Docker Compose (Mac / Windows / NAS / 2C4G)
POSTGRES_PASSWORD="$(openssl rand -hex 32)" docker compose -f deploy/compose/docker-compose.personal.yml up -d

# 3. Enterprise Docker Compose (single-node production with S3/RustFS + plugin supervisor)
git clone https://github.com/fdbase/fdbase.git && cd fdbase
cp .env.example .env && make docker-up

# 4. Linux systemd (bare-metal / Pigsty PostgreSQL 17)
git clone https://github.com/fdbase/fdbase.git && cd fdbase
sudo bash deploy/systemd/install.sh --dry-run
sudo bash deploy/systemd/install.sh

# 5. Kubernetes Helm OCI (HA cluster)
helm upgrade --install fdbase oci://ghcr.io/fdbase/charts/fdbase \\
  --namespace fdbase --create-namespace \\
  --set ha.enabled=true --set replicaCount=2
\`\`\`

## 8. Official Signed Registry Catalog (${snapshot.entries.length} Entries)

All entries below are verified in \`https://fdbase.com/registry/index.json\`.

### Plugins (${plugins.length})

${plugins.map(formatEntryBlock).join("\n\n")}

### Templates (${templates.length} — Tier 1 Zero-Code, Zero Egress)

${templates.map(formatEntryBlock).join("\n\n")}

### Themes (${themes.length} — Tier 1 OKLCH Tone UI, Zero Egress)

${themes.map(formatEntryBlock).join("\n\n")}
`;
}

function generateSitemapXml(snapshot) {
  const lastmod = snapshot.generatedAt.slice(0, 10) || "2026-12-26";
  const staticUrls = [
    { loc: "https://fdbase.com/", changefreq: "weekly", priority: "1.0" },
    { loc: "https://fdbase.com/extensions", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/download", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/architecture", changefreq: "monthly", priority: "0.8" },
    { loc: "https://fdbase.com/solutions", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/solutions/trade", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/solutions/law-firm", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/solutions/interior-renovation", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/solutions/oem-manufacturing", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/solutions/sales-crm", changefreq: "weekly", priority: "0.85" },
    { loc: "https://fdbase.com/solutions/enterprise-kb", changefreq: "weekly", priority: "0.85" },
    { loc: "https://fdbase.com/playground", changefreq: "weekly", priority: "0.9" },
    { loc: "https://fdbase.com/compare", changefreq: "monthly", priority: "0.85" },
    { loc: "https://fdbase.com/compare/foundry", changefreq: "monthly", priority: "0.8" },
    { loc: "https://fdbase.com/compare/workflow", changefreq: "monthly", priority: "0.8" },
    { loc: "https://fdbase.com/compare/im", changefreq: "monthly", priority: "0.8" },
    { loc: "https://fdbase.com/security", changefreq: "monthly", priority: "0.85" },
    { loc: "https://fdbase.com/changelog", changefreq: "weekly", priority: "0.8" },
    { loc: "https://fdbase.com/fde", changefreq: "monthly", priority: "0.85" },
    { loc: "https://fdbase.com/docs", changefreq: "weekly", priority: "0.9" },
  ];

  const extensionUrls = snapshot.entries.map((entry) => ({
    loc: `https://fdbase.com/extensions/${entry.slug}`,
    changefreq: "weekly",
    priority: entry.species === "theme" ? "0.7" : "0.8",
  }));

  const allUrls = [...staticUrls, ...extensionUrls];
  const items = allUrls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
}

const entries = readEntries(registryRoot);
const presets = readPresets(registryRoot);
const snapshot = {
  generatedAt: detectGeneratedAt(registryRoot),
  source: "https://fdbase.com/registry/index.json",
  entries,
  presets,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, generateTypeScript(snapshot), "utf8");
const { iconCount, readmeCount } = syncExtensionAssets(entries);
fs.writeFileSync(llmsTxtPath, generateLlmsTxt(snapshot), "utf8");
fs.writeFileSync(llmsFullTxtPath, generateLlmsFullTxt(snapshot), "utf8");
fs.writeFileSync(sitemapPath, generateSitemapXml(snapshot), "utf8");

const counts = {
  plugins: entries.filter((e) => e.species === "plugin").length,
  templates: entries.filter((e) => e.species === "template").length,
  themes: entries.filter((e) => e.species === "theme").length,
  presets: presets.length,
};
console.log(
  `Synced ${entries.length} registry entries (${counts.plugins} plugins, ${counts.templates} templates, ${counts.themes} themes) + ${counts.presets} presets, ${iconCount} icon.svg assets, ${readmeCount} bilingual READMEs, plus llms.txt, llms-full.txt & sitemap.xml.`,
);
