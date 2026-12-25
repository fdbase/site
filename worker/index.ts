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
    const title = "FDBase — FDE 开源企业数据本体与行动基座";
    const description =
      "FDE 开源企业数据本体与行动基座：五层架构、ADR-0005 四大定制物种与七仓开源生态（fdbase / desktop / mobile / plugins / templates / registry / site），17 款 Ed25519 签名认证扩展，单静态 Go 二进制 + 标准 PostgreSQL 17，Apache-2.0 免费白标。";
    const twitterTitle = "FDBase — Open-Source Enterprise Data & Action Foundation for FDEs";
    const twitterDescription =
      "5-layer architecture, ADR-0005 four-species customization, 7-repo Apache-2.0 ecosystem, and 17 Ed25519-signed extensions (11 Gold plugins, 3 templates, 3 OKLCH themes) on standard PG17.";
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
    const title = `生态目录 (${total} 款认证扩展) — FDBase Extensions Directory`;
    const description = `浏览 ${total} 款 Ed25519 签名认证的 FDBase Apache-2.0 扩展：${plugins} 款 Gold 级代码插件（IM 通道与企业知识库连接器）、${templates} 款零代码行业样板套件与 ${themes} 款 OKLCH 主题，完整透明展示网络出站白名单与 SHA-256 供应链校验。`;
    const twitterTitle = `FDBase Extensions Directory — ${total} Ed25519-Signed Plugins, Templates & Themes`;
    const twitterDescription = `Browse ${total} Apache-2.0 FDBase extensions (${plugins} Gold plugins, ${templates} zero-code templates, ${themes} OKLCH themes) with transparent egress allowlists and SHA-256 supply-chain ledgers.`;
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
    const title = "客户端下载与服务端部署中心 — FDBase Download";
    const description =
      "下载 FDBase 跨平台桌面端（Electron 轻壳 + Rust edge 守护进程，macOS / Windows / Linux）、纯原生移动端（Android Kotlin + iOS Swift），并交互式生成 Docker Compose、Linux systemd、Kubernetes Helm OCI 与离线一体机部署命令。";
    const twitterTitle = "FDBase Download — Desktop, Native Mobile & 4-Mode Server Deployment";
    const twitterDescription =
      "Download FDBase Desktop (Electron + Rust edge daemon) and pure-native Android/iOS clients, or generate copy-ready Docker, systemd, Helm OCI, and air-gapped server commands.";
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
    const title = "五层架构与零信任安全白皮书 — FDBase Architecture";
    const description =
      "深入解析 FDBase 五层洁净架构（L1 安全微核至 L5 租户 Overlay）、Open Enterprise Ontology、ADR-0005 四大定制物种与三级 .fdbpkg 封装、双 UID 10001/10002 隔离与 Ed25519 离线签名供应链安全矩阵。";
    const twitterTitle = "FDBase Architecture — 5-Layer Stack, ADR-0005 & Zero-Trust Security";
    const twitterDescription =
      "Deep technical whitepaper covering FDBase's 5-layer stack, Open Enterprise Ontology on standard PG17, ADR-0005 four-species customization, dual-UID isolation, and Ed25519 supply-chain security.";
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
