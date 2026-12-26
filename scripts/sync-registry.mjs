#!/usr/bin/env node
/**
 * Deterministically syncs official FDBase Registry entries from ../fdbase-registry
 * plus standardized icon.svg and bilingual README.md / README.zh-CN.md assets from
 * sibling extension repositories (../fdbase-plugins, ../fdbase-templates).
 *
 * Outputs:
 *   - src/data/registry.ts
 *   - src/data/extensionDocs.ts
 *   - public/icons/extensions/<slug>.svg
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
const pluginsRoot = path.resolve(process.env.FDBASE_PLUGINS_DIR || path.resolve(workspaceParent, "fdbase-plugins"));
const templatesRoot = path.resolve(process.env.FDBASE_TEMPLATES_DIR || path.resolve(workspaceParent, "fdbase-templates"));

const outputPath = path.resolve(siteRoot, "src", "data", "registry.ts");
const docsOutputPath = path.resolve(siteRoot, "src", "data", "extensionDocs.ts");
const iconsOutputDir = path.resolve(siteRoot, "public", "icons", "extensions");

const SPECIES_DIRS = [
  { species: "plugin", dir: "plugins" },
  { species: "template", dir: "templates" },
  { species: "theme", dir: "themes" },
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

function resolveExtensionSourceDir(entry) {
  if (entry.species === "plugin") {
    const candidate = path.join(pluginsRoot, entry.slug);
    if (fs.existsSync(candidate)) return candidate;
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
  // Remove stale icons for removed slugs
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

export interface RegistrySnapshot {
  generatedAt: string;
  source: string;
  entries: RegistryEntry[];
}

export const REGISTRY_SNAPSHOT: RegistrySnapshot = ${serialized};

interface LiveRegistryIndexDocument {
  generatedAt?: unknown;
  registry?: unknown;
  entries?: unknown;
  plugins?: unknown;
  templates?: unknown;
  themes?: unknown;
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
`;
}

const entries = readEntries(registryRoot);
const snapshot = {
  generatedAt: detectGeneratedAt(registryRoot),
  source: "https://fdbase.com/registry/index.json",
  entries,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, generateTypeScript(snapshot), "utf8");
const { iconCount, readmeCount } = syncExtensionAssets(entries);

const counts = {
  plugins: entries.filter((e) => e.species === "plugin").length,
  templates: entries.filter((e) => e.species === "template").length,
  themes: entries.filter((e) => e.species === "theme").length,
};
console.log(
  `Synced ${entries.length} registry entries (${counts.plugins} plugins, ${counts.templates} templates, ${counts.themes} themes), ${iconCount} icon.svg assets, ${readmeCount} bilingual READMEs.`,
);
