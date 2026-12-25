import {
  REGISTRY_SNAPSHOT,
  type RegistryArtifact,
  type RegistryEntry,
} from "../src/data/registry.ts";

export interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: Fetcher;
  RELEASES_WORKER: Fetcher;
}

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  jsonLd: Record<string, unknown>;
}

const SITE_ORIGIN = "https://fdbase.com";
const ENTRIES_BY_SLUG = new Map<string, RegistryEntry>(
  REGISTRY_SNAPSHOT.entries.map((entry) => [entry.slug, entry]),
);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") {
    return "/";
  }
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

function isSingleArtifact(
  fdbpkg: RegistryArtifact | Record<string, RegistryArtifact> | undefined,
): fdbpkg is RegistryArtifact {
  return Boolean(fdbpkg && typeof (fdbpkg as RegistryArtifact).url === "string");
}

function getPrimaryDownloadUrl(entry: RegistryEntry): string | undefined {
  const fdbpkg = entry.artifacts?.fdbpkg;
  if (!fdbpkg) return undefined;
  if (isSingleArtifact(fdbpkg)) {
    return fdbpkg.url;
  }
  const firstArch = Object.keys(fdbpkg).sort()[0];
  return firstArch ? fdbpkg[firstArch]?.url : undefined;
}

function buildExtensionSeo(entry: RegistryEntry): RouteSeoMetadata {
  const canonicalUrl = `${SITE_ORIGIN}/extensions/${entry.slug}`;
  const speciesLabel =
    entry.species === "plugin"
      ? "Plugin"
      : entry.species === "template"
        ? "Template"
        : "Theme";
  const egressNote =
    entry.egressDomains && entry.egressDomains.length > 0
      ? `Egress allowlist: ${entry.egressDomains.join(", ")}.`
      : "Zero external network egress.";
  const title = `${entry.name["zh-CN"]} (${entry.name.en}) — FDBase Extensions`;
  const description = `${entry.description["zh-CN"]} ${entry.description.en} (${entry.tier.toUpperCase()}, v${entry.version}, ${entry.license}. ${egressNote})`;
  const twitterTitle = `${entry.name.en} — FDBase ${speciesLabel} (v${entry.version})`;
  const twitterDescription = `${entry.description.en} ${egressNote}`;
  const downloadUrl = getPrimaryDownloadUrl(entry);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: entry.name.en,
    alternateName: entry.name["zh-CN"],
    identifier: entry.id,
    applicationCategory:
      entry.species === "plugin" ? "DeveloperApplication" : "BusinessApplication",
    applicationSubCategory: `FDBase ${speciesLabel} (${entry.tier})`,
    operatingSystem: entry.platforms.join(", "),
    softwareVersion: entry.version,
    softwareRequirements: `FDBase >= ${entry.minHostVersion}`,
    license: `https://spdx.org/licenses/${entry.license}`,
    url: canonicalUrl,
    codeRepository: entry.repository,
    description: entry.description.en,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
  if (downloadUrl) {
    jsonLd.downloadUrl = downloadUrl;
  }

  return {
    title,
    description,
    canonicalUrl,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonicalUrl,
    twitterTitle,
    twitterDescription,
    jsonLd,
  };
}

export function resolveRouteSeo(rawPathname: string): RouteSeoMetadata | null {
  const pathname = normalizePathname(rawPathname);

  if (pathname === "/") {
    const title = "FDBase — 让 AI 安全接入企业真实业务";
    const description =
      "开源、可私有部署的企业 AI 业务底座：打通业务表、ERP 与合同文档，在严密权限与人工审批下，让 AI 真正帮你查数、干活、跑流程，支持免费白标定制。";
    const twitterTitle = "FDBase — Connect AI safely to your real business";
    const twitterDescription =
      "Open-source, self-hosted AI foundation that unifies tables, ERPs, and documents under strict permissions, human approvals, and free white-labeling.";
    return {
      title,
      description,
      canonicalUrl: `${SITE_ORIGIN}/`,
      ogTitle: title,
      ogDescription: description,
      ogUrl: `${SITE_ORIGIN}/`,
      twitterTitle,
      twitterDescription,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "FDBase",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Linux, macOS, Windows, Android, iOS, Web",
        softwareVersion: "0.8.0",
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        url: `${SITE_ORIGIN}/`,
        downloadUrl: `${SITE_ORIGIN}/download`,
        codeRepository: "https://github.com/fdbase/fdbase",
        description: twitterDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    };
  }

  if (pathname === "/extensions") {
    const total = REGISTRY_SNAPSHOT.entries.length;
    const plugins = REGISTRY_SNAPSHOT.entries.filter((e) => e.species === "plugin").length;
    const templates = REGISTRY_SNAPSHOT.entries.filter((e) => e.species === "template").length;
    const themes = REGISTRY_SNAPSHOT.entries.filter((e) => e.species === "theme").length;
    const title = `扩展与模板 (${total}) — FDBase`;
    const description = `接入飞书、Notion、钉钉、Slack 等常用工具，或直接套用外贸报价、销售管理等开箱模板与主题，全部开源免费。`;
    const twitterTitle = `FDBase Extensions & Templates (${total})`;
    const twitterDescription = `Connect chat apps and knowledge bases, or launch faster with ready-made business templates and themes.`;
    return {
      title,
      description,
      canonicalUrl: `${SITE_ORIGIN}/extensions`,
      ogTitle: title,
      ogDescription: description,
      ogUrl: `${SITE_ORIGIN}/extensions`,
      twitterTitle,
      twitterDescription,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "FDBase Extensions Directory",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web, Desktop, Mobile",
        softwareVersion: "0.8.0",
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        url: `${SITE_ORIGIN}/extensions`,
        codeRepository: "https://github.com/fdbase/registry",
        description: twitterDescription,
        featureList: [
          `${plugins} Gold-certified Tier 2 plugins`,
          `${templates} zero-code Tier 1 industry templates`,
          `${themes} pure-JSON OKLCH Tone UI themes`,
          "Ed25519 signed catalog feed at https://fdbase.com/registry/index.json",
        ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    };
  }

  if (pathname.startsWith("/extensions/")) {
    const rawSlug = pathname.slice("/extensions/".length);
    let slug = "";
    if (!rawSlug.includes("/")) {
      try {
        slug = decodeURIComponent(rawSlug).trim();
      } catch {
        slug = "";
      }
    }
    const entry = slug ? ENTRIES_BY_SLUG.get(slug) : undefined;
    if (entry) {
      return buildExtensionSeo(entry);
    }

    const fallbackTitle = "未找到该扩展 — FDBase Extensions Directory";
    const fallbackDescription =
      "请求的扩展未在 FDBase 官方 Ed25519 签名目录中找到。浏览全部已认证的 Apache-2.0 插件、零代码模板与 OKLCH 主题。";
    const fallbackTwitterTitle = "Extension Not Found — FDBase Extensions Directory";
    const fallbackTwitterDescription =
      "The requested extension was not found in the official Ed25519-signed FDBase Registry. Browse all verified Apache-2.0 plugins, templates, and themes.";
    return {
      title: fallbackTitle,
      description: fallbackDescription,
      canonicalUrl: `${SITE_ORIGIN}/extensions`,
      ogTitle: fallbackTitle,
      ogDescription: fallbackDescription,
      ogUrl: `${SITE_ORIGIN}/extensions`,
      twitterTitle: fallbackTwitterTitle,
      twitterDescription: fallbackTwitterDescription,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "FDBase Extensions Directory",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web, Desktop, Mobile",
        softwareVersion: "0.8.0",
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        url: `${SITE_ORIGIN}/extensions`,
        codeRepository: "https://github.com/fdbase/registry",
        description: fallbackTwitterDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    };
  }

  if (pathname === "/download") {
    const title = "下载与部署 — FDBase";
    const description =
      "下载 FDBase 桌面端（macOS / Windows / Linux）与手机端，或通过 Docker、Linux 服务器与 Kubernetes 将服务端私有部署到你自己的服务器上。";
    const twitterTitle = "FDBase — Download & Self-Host";
    const twitterDescription =
      "Download desktop and mobile apps or self-host FDBase on your own server with Docker, Linux, or Kubernetes.";
    return {
      title,
      description,
      canonicalUrl: `${SITE_ORIGIN}/download`,
      ogTitle: title,
      ogDescription: description,
      ogUrl: `${SITE_ORIGIN}/download`,
      twitterTitle,
      twitterDescription,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "FDBase Clients & Server Deployment",
        applicationCategory: "BusinessApplication",
        operatingSystem: "macOS, Windows, Linux, Android, iOS, Docker, Kubernetes",
        softwareVersion: "0.8.0",
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        url: `${SITE_ORIGIN}/download`,
        downloadUrl: "https://github.com/fdbase/desktop/releases/latest",
        codeRepository: "https://github.com/fdbase/desktop",
        description: twitterDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    };
  }

  if (pathname === "/architecture") {
    const title = "工作原理与安全保障 — FDBase";
    const description =
      "了解 FDBase 如何在标准 PostgreSQL 上轻量运行，如何在底层强制执行权限与人工审批，并保障自由定制后升级永不覆盖。";
    const twitterTitle = "FDBase — How It Works & Security";
    const twitterDescription =
      "Learn how FDBase runs lightly on standard PostgreSQL, enforces permissions and human approvals at the core, and preserves customizations across upgrades.";
    return {
      title,
      description,
      canonicalUrl: `${SITE_ORIGIN}/architecture`,
      ogTitle: title,
      ogDescription: description,
      ogUrl: `${SITE_ORIGIN}/architecture`,
      twitterTitle,
      twitterDescription,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "FDBase Architecture & Security Whitepaper",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, macOS, Windows, Android, iOS, Web",
        softwareVersion: "0.8.0",
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        url: `${SITE_ORIGIN}/architecture`,
        codeRepository: "https://github.com/fdbase/fdbase",
        description: twitterDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    };
  }

  return null;
}

function replaceOrInsertMeta(
  html: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string,
): string {
  const escapedContent = escapeHtml(content);
  const tag = `<meta ${attrName}="${attrValue}" content="${escapedContent}" />`;
  const escapedAttrValue = attrValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<meta\\b[^>]*\\b${attrName}=["']${escapedAttrValue}["'][^>]*>`,
    "i",
  );
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace(/<\/head>/i, () => `    ${tag}\n  </head>`);
}

function replaceOrInsertCanonical(html: string, canonicalUrl: string): string {
  const tag = `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;
  const pattern = /<link\b[^>]*\brel=["']canonical["'][^>]*>/i;
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace(/<\/head>/i, () => `    ${tag}\n  </head>`);
}

function replaceOrInsertTitle(html: string, title: string): string {
  const tag = `<title>${escapeHtml(title)}</title>`;
  const pattern = /<title\b[^>]*>[\s\S]*?<\/title>/i;
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace(/<\/head>/i, () => `    ${tag}\n  </head>`);
}

function replaceOrInsertJsonLd(html: string, jsonLd: Record<string, unknown>): string {
  const scriptTag = `<script id="fdbase-jsonld" type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`;
  const existingPattern =
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i;
  if (existingPattern.test(html)) {
    return html.replace(existingPattern, () => scriptTag);
  }
  return html.replace(/<\/head>/i, () => `    ${scriptTag}\n  </head>`);
}

export function rewriteHtmlWithSeo(html: string, seo: RouteSeoMetadata): string {
  let out = html;
  out = replaceOrInsertTitle(out, seo.title);
  out = replaceOrInsertMeta(out, "name", "description", seo.description);
  out = replaceOrInsertCanonical(out, seo.canonicalUrl);
  out = replaceOrInsertMeta(out, "property", "og:title", seo.ogTitle);
  out = replaceOrInsertMeta(out, "property", "og:description", seo.ogDescription);
  out = replaceOrInsertMeta(out, "property", "og:url", seo.ogUrl);
  out = replaceOrInsertMeta(out, "name", "twitter:title", seo.twitterTitle);
  out = replaceOrInsertMeta(out, "name", "twitter:description", seo.twitterDescription);
  out = replaceOrInsertJsonLd(out, seo.jsonLd);
  return out;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // CRITICAL INVARIANT: Always forward /releases* and /registry* directly to RELEASES_WORKER first.
    if (
      url.pathname === "/releases" ||
      url.pathname.startsWith("/releases/") ||
      url.pathname === "/registry" ||
      url.pathname.startsWith("/registry/")
    ) {
      return env.RELEASES_WORKER.fetch(request);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("text/html")) {
      return assetResponse;
    }

    const method = request.method.toUpperCase();
    if (method !== "GET") {
      return assetResponse;
    }

    const seo = resolveRouteSeo(url.pathname);
    if (!seo) {
      return assetResponse;
    }

    const originalHtml = await assetResponse.text();
    const rewrittenHtml = rewriteHtmlWithSeo(originalHtml, seo);

    const headers = new Headers(assetResponse.headers);
    headers.delete("content-length");
    return new Response(rewrittenHtml, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
