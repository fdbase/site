import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { REGISTRY_SNAPSHOT } from "../src/data/registry.ts";
import worker, { type Env, type Fetcher } from "./index.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const indexHtml = fs.readFileSync(path.resolve(__dirname, "..", "index.html"), "utf8");

function createMockEnv(): {
  env: Env;
  calls: { assets: string[]; releases: string[] };
} {
  const calls = { assets: [] as string[], releases: [] as string[] };

  const releasesFetcher: Fetcher = {
    async fetch(request: Request): Promise<Response> {
      const pathname = new URL(request.url).pathname;
      calls.releases.push(pathname);
      return new Response(JSON.stringify({ origin: "releases-worker", pathname }), {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    },
  };

  const assetsFetcher: Fetcher = {
    async fetch(request: Request): Promise<Response> {
      const pathname = new URL(request.url).pathname;
      calls.assets.push(pathname);
      if (pathname.endsWith(".js")) {
        return new Response("console.log('ok');", {
          status: 200,
          headers: { "Content-Type": "application/javascript; charset=utf-8" },
        });
      }
      return new Response(indexHtml, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=0, must-revalidate",
        },
      });
    },
  };

  return {
    env: {
      ASSETS: assetsFetcher,
      RELEASES_WORKER: releasesFetcher,
    },
    calls,
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function extractJsonLd(html: string): Record<string, unknown> {
  const match = html.match(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i,
  );
  assert.ok(match, "Expected JSON-LD script tag in HTML response");
  return JSON.parse(match[1]) as Record<string, unknown>;
}

test("strictly forwards /releases, /releases/*, /registry, and /registry/* directly to RELEASES_WORKER", async () => {
  const { env, calls } = createMockEnv();
  const paths = [
    "/releases",
    "/releases/manifest.json",
    "/releases/desktop/stable/latest-mac.yml",
    "/registry",
    "/registry/index.json",
    "/registry/index.json.sig",
  ];

  for (const pathname of paths) {
    const res = await worker.fetch(new Request(`https://fdbase.com${pathname}`), env);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("content-type"), "application/json; charset=utf-8");
    const body = (await res.json()) as { origin: string; pathname: string };
    assert.equal(body.origin, "releases-worker");
    assert.equal(body.pathname, pathname);
  }

  assert.deepEqual(calls.releases, paths);
  assert.equal(calls.assets.length, 0, "ASSETS must never be invoked for /releases* or /registry*");
});

test("injects route-specific title, canonical URL, OG/Twitter tags, and SoftwareApplication JSON-LD for core routes", async () => {
  const { env } = createMockEnv();
  const totalEntries = REGISTRY_SNAPSHOT.entries.length;

  const cases = [
    {
      path: "/",
      expectedTitle: /<title>FDBase — 开源、可自由拼装的个人与企业 AI 数字化底座<\/title>/,
      expectedCanonical: "https://fdbase.com/",
      expectedJsonLdName: "FDBase",
    },
    {
      path: "/extensions",
      expectedTitle: new RegExp(`<title>应用商店 \\(${totalEntries}\\) — FDBase</title>`),
      expectedCanonical: "https://fdbase.com/extensions",
      expectedJsonLdName: "FDBase Extensions Directory",
    },
    {
      path: "/extensions/ext-conn-feishu-docs",
      expectedTitle: /<title>飞书文档 \(Feishu Docs\) — FDBase Extensions<\/title>/,
      expectedCanonical: "https://fdbase.com/extensions/ext-conn-feishu-docs",
      expectedJsonLdName: "Feishu Docs",
    },
    {
      path: "/download",
      expectedTitle: /<title>下载 FDBase<\/title>/,
      expectedCanonical: "https://fdbase.com/download",
      expectedJsonLdName: "FDBase Clients & Server Deployment",
    },
    {
      path: "/architecture",
      expectedTitle: /<title>安全与信任 — FDBase<\/title>/,
      expectedCanonical: "https://fdbase.com/architecture",
      expectedJsonLdName: "FDBase Architecture & Security Whitepaper",
    },
  ];

  for (const tc of cases) {
    const res = await worker.fetch(new Request(`https://fdbase.com${tc.path}`), env);
    assert.equal(res.status, 200);
    const html = await res.text();

    assert.match(html, tc.expectedTitle, `title mismatch for ${tc.path}`);
    assert.ok(
      html.includes(`<link rel="canonical" href="${tc.expectedCanonical}" />`),
      `canonical mismatch for ${tc.path}`,
    );
    assert.ok(
      html.includes(`<meta property="og:url" content="${tc.expectedCanonical}" />`),
      `og:url mismatch for ${tc.path}`,
    );

    const jsonLd = extractJsonLd(html);
    assert.equal(jsonLd["@context"], "https://schema.org");
    assert.equal(jsonLd["@type"], "SoftwareApplication");
    assert.equal(jsonLd.name, tc.expectedJsonLdName);
    assert.equal(jsonLd.url, tc.expectedCanonical);
  }

  // Verify extension-specific enrichment on /extensions/ext-conn-feishu-docs
  const feishuRes = await worker.fetch(
    new Request("https://fdbase.com/extensions/ext-conn-feishu-docs"),
    env,
  );
  const feishuHtml = await feishuRes.text();
  assert.ok(feishuHtml.includes("open.feishu.cn"), "Expected egress domain in extension SEO description");
  const feishuJsonLd = extractJsonLd(feishuHtml);
  const feishuEntry = REGISTRY_SNAPSHOT.entries.find((e) => e.slug === "ext-conn-feishu-docs");
  assert.ok(feishuEntry, "Expected ext-conn-feishu-docs in REGISTRY_SNAPSHOT");
  assert.equal(feishuJsonLd.identifier, "fdbase.ext-conn-feishu-docs");
  assert.equal(feishuJsonLd.softwareVersion, feishuEntry.version);
  assert.equal(feishuJsonLd.codeRepository, "https://github.com/fdbase/plugins");

  // Verify the 6 Open Office Suite plugins (ext-office-tools, ext-office-refinery-pro, ext-slides, ext-doc, ext-whiteboard, ext-sheet)
  const officePlugins = [
    { slug: "ext-office-tools", version: "0.16.0", zhName: "Office 文档工具集", enName: "Office Tools" },
    {
      slug: "ext-office-refinery-pro",
      version: "0.16.0",
      zhName: "高精文档解析边车（Refinery Pro）",
      enName: "Office Refinery Pro (Tier-3 Sidecars)",
    },
    { slug: "ext-slides", version: "0.16.0", zhName: "AI 声明式演示文稿", enName: "AI Slides Deck" },
    { slug: "ext-doc", version: "0.16.0", zhName: "富块文档工作台", enName: "Rich Block Document" },
    { slug: "ext-whiteboard", version: "0.16.0", zhName: "双模协作白板", enName: "Dual-Mode Collaborative Whiteboard" },
    { slug: "ext-sheet", version: "0.16.0", zhName: "自由测算表", enName: "Freeform Spreadsheet" },
  ];
  for (const item of officePlugins) {
    const entry = REGISTRY_SNAPSHOT.entries.find((e) => e.slug === item.slug);
    assert.ok(entry, `Expected ${item.slug} in REGISTRY_SNAPSHOT`);
    assert.equal(entry.version, item.version);
    assert.equal(entry.status, "published");
    const res = await worker.fetch(new Request(`https://fdbase.com/extensions/${item.slug}`), env);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(
      html.includes(`<title>${item.zhName} (${item.enName}) — FDBase Extensions</title>`),
      `title mismatch for ${item.slug}`,
    );
    assert.ok(html.includes("Zero external network egress."), `offline egress note missing for ${item.slug}`);
    const jsonLd = extractJsonLd(html);
    assert.equal(jsonLd.identifier, `fdbase.${item.slug}`);
    assert.equal(jsonLd.softwareVersion, item.version);
  }

  // Verify the 4 published Enterprise Mail Archive & Action Suite entries (ADR-0015)
  const mailSuite = [
    { slug: "ext-mail-archive", id: "fdbase.ext-mail-archive", version: "0.13.0", repo: "https://github.com/fdbase/plugins" },
    { slug: "channel-email", id: "fdbase.channel-email", version: "0.15.0", repo: "https://github.com/fdbase/plugins" },
    { slug: "trade-mail-workbench", id: "fdbase.pack-trade-mail-workbench", version: "1.0.0", repo: "https://github.com/fdbase/templates" },
    { slug: "sales-mail-archive-handover", id: "fdbase.pack-sales-mail-archive-handover", version: "1.0.0", repo: "https://github.com/fdbase/templates" },
  ];
  for (const item of mailSuite) {
    const entry = REGISTRY_SNAPSHOT.entries.find((e) => e.slug === item.slug);
    assert.ok(entry, `Expected ${item.slug} in REGISTRY_SNAPSHOT`);
    assert.equal(entry.version, item.version);
    assert.equal(entry.status, "published");
    const res = await worker.fetch(new Request(`https://fdbase.com/extensions/${item.slug}`), env);
    assert.equal(res.status, 200);
    const html = await res.text();
    const expectedTitle = `${entry.name["zh-CN"]} (${entry.name.en}) — FDBase Extensions`.replaceAll("&", "&amp;");
    assert.ok(html.includes(`<title>${expectedTitle}</title>`), `title mismatch for ${item.slug}`);
    const jsonLd = extractJsonLd(html);
    assert.equal(jsonLd.identifier, item.id);
    assert.equal(jsonLd.softwareVersion, item.version);
    assert.equal(jsonLd.codeRepository, item.repo);
  }

  // Verify the 4 published Workspace Suite v0.9.0 plugins, tier1.5 plugin-tables-pro, and 4 ADR-0014 Presets
  assert.equal(REGISTRY_SNAPSHOT.entries.length, 68, "Expected 68 synced registry entries");
  assert.deepEqual(
    REGISTRY_SNAPSHOT.presets.map((p) => p.id),
    [
      "personal-ai-starter",
      "personal-workspace",
      "enterprise-collab-suite",
      "enterprise-ontology-fde",
    ],
  );
  const workspaceSuite = [
    "workspace-hub-chat",
    "workspace-calendar",
    "workspace-meetings",
    "workspace-projects",
  ];
  for (const slug of workspaceSuite) {
    const entry = REGISTRY_SNAPSHOT.entries.find((e) => e.slug === slug);
    assert.ok(entry, `Expected ${slug} in REGISTRY_SNAPSHOT`);
    assert.equal(entry.version, "0.9.0");
    assert.equal(entry.status, "published");
    assert.equal(entry.repository, "https://github.com/fdbase/workspace-suite");
    const res = await worker.fetch(new Request(`https://fdbase.com/extensions/${slug}`), env);
    assert.equal(res.status, 200);
    const html = await res.text();
    const jsonLd = extractJsonLd(html);
    assert.equal(jsonLd.softwareVersion, "0.9.0");
  }
  const tablesPro = REGISTRY_SNAPSHOT.entries.find((e) => e.slug === "plugin-tables-pro");
  assert.ok(tablesPro, "Expected plugin-tables-pro in REGISTRY_SNAPSHOT");
  assert.equal(tablesPro.tier, "tier1.5");
  assert.equal(tablesPro.status, "published");
});

test("injects tailored title, canonical URL, OG/Twitter tags, and JSON-LD for all 13 Wave-2 routes", async () => {
  const { env } = createMockEnv();

  const wave2Cases = [
    {
      path: "/solutions",
      expectedTitle: "行业样板与解决方案 — FDBase",
      expectedCanonical: "https://fdbase.com/solutions",
      expectedTwitterTitle: "FDBase Industry Solutions — Commercial Fit-Out Showrooms & Starters",
      expectedJsonLdType: "CollectionPage",
      expectedJsonLdName: "FDBase Industry Solutions",
    },
    {
      path: "/solutions/trade",
      expectedTitle: "B2B 外贸中后端经营与防飞单商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/trade",
      expectedTwitterTitle: "B2B Foreign Trade Operations & Anti-Leakage Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase B2B Foreign Trade Commercial Fit-Out",
    },
    {
      path: "/solutions/trade/",
      expectedTitle: "B2B 外贸中后端经营与防飞单商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/trade",
      expectedTwitterTitle: "B2B Foreign Trade Operations & Anti-Leakage Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase B2B Foreign Trade Commercial Fit-Out",
    },
    {
      path: "/solutions/foreign-trade",
      expectedTitle: "B2B 外贸中后端经营与防飞单商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/trade",
      expectedTwitterTitle: "B2B Foreign Trade Operations & Anti-Leakage Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase B2B Foreign Trade Commercial Fit-Out",
    },
    {
      path: "/solutions/law-firm",
      expectedTitle: "律所零信任智能办案与防串权商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/law-firm",
      expectedTwitterTitle: "Zero-Trust Law Firm Legal Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Zero-Trust Law Firm Commercial Fit-Out",
    },
    {
      path: "/solutions/law-firm/",
      expectedTitle: "律所零信任智能办案与防串权商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/law-firm",
      expectedTwitterTitle: "Zero-Trust Law Firm Legal Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Zero-Trust Law Firm Commercial Fit-Out",
    },
    {
      path: "/solutions/interior-renovation",
      expectedTitle: "全案装修与工装多工地管控商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/interior-renovation",
      expectedTwitterTitle: "Interior Design & Build Multi-Site Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Interior Design & Build Commercial Fit-Out",
    },
    {
      path: "/solutions/interior-renovation/",
      expectedTitle: "全案装修与工装多工地管控商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/interior-renovation",
      expectedTwitterTitle: "Interior Design & Build Multi-Site Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Interior Design & Build Commercial Fit-Out",
    },
    {
      path: "/solutions/renovation",
      expectedTitle: "全案装修与工装多工地管控商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/interior-renovation",
      expectedTwitterTitle: "Interior Design & Build Multi-Site Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Interior Design & Build Commercial Fit-Out",
    },
    {
      path: "/solutions/oem-manufacturing",
      expectedTitle: "离散制造与定制 OEM 工厂商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/oem-manufacturing",
      expectedTwitterTitle: "Discrete Manufacturing & OEM Factory Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Discrete Manufacturing & OEM Factory Commercial Fit-Out",
    },
    {
      path: "/solutions/oem-manufacturing/",
      expectedTitle: "离散制造与定制 OEM 工厂商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/oem-manufacturing",
      expectedTwitterTitle: "Discrete Manufacturing & OEM Factory Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Discrete Manufacturing & OEM Factory Commercial Fit-Out",
    },
    {
      path: "/solutions/manufacturing",
      expectedTitle: "离散制造与定制 OEM 工厂商业精装 — FDBase 行业样板房",
      expectedCanonical: "https://fdbase.com/solutions/oem-manufacturing",
      expectedTwitterTitle: "Discrete Manufacturing & OEM Factory Operations Fit-Out — FDBase",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Discrete Manufacturing & OEM Factory Commercial Fit-Out",
    },
    {
      path: "/solutions/sales-crm",
      expectedTitle: "全渠道 B2B 销售与 AI 售前 CRM — FDBase 行业样板",
      expectedCanonical: "https://fdbase.com/solutions/sales-crm",
      expectedTwitterTitle: "Omnichannel B2B Sales & AI Pre-Sales CRM — FDBase Solution",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Omnichannel B2B Sales & AI Pre-Sales CRM Solution",
    },
    {
      path: "/solutions/enterprise-kb",
      expectedTitle: "零泄密企业私有知识库与会议沉淀 — FDBase 行业样板",
      expectedCanonical: "https://fdbase.com/solutions/enterprise-kb",
      expectedTwitterTitle: "Zero-Leak Enterprise Private Knowledge Base — FDBase Solution",
      expectedJsonLdType: "SoftwareApplication",
      expectedJsonLdName: "FDBase Zero-Leak Enterprise Private Knowledge Base Solution",
    },
    {
      path: "/playground",
      expectedTitle: "30 秒零登录交互演练场 — FDBase Playground",
      expectedCanonical: "https://fdbase.com/playground",
      expectedTwitterTitle: "FDBase 30-Second Interactive Playground (Zero Login)",
      expectedJsonLdType: "WebApplication",
      expectedJsonLdName: "FDBase Interactive Ontology & HITL Playground",
    },
    {
      path: "/compare",
      expectedTitle: "选型对比 — FDBase",
      expectedCanonical: "https://fdbase.com/compare",
      expectedTwitterTitle: "FDBase Honest Architecture Comparisons",
      expectedJsonLdType: "CollectionPage",
      expectedJsonLdName: "FDBase Honest Architecture Comparisons",
    },
    {
      path: "/compare/foundry",
      expectedTitle: "FDBase vs Palantir Foundry — 坦诚架构对比",
      expectedCanonical: "https://fdbase.com/compare/foundry",
      expectedTwitterTitle: "FDBase vs Palantir Foundry — Honest Comparison",
      expectedJsonLdType: "TechArticle",
      expectedJsonLdName: "FDBase vs Palantir Foundry — Honest Architecture Comparison",
    },
    {
      path: "/compare/workflow",
      expectedTitle: "FDBase vs Dify / n8n / Coze — 坦诚架构对比",
      expectedCanonical: "https://fdbase.com/compare/workflow",
      expectedTwitterTitle: "FDBase vs Dify / n8n / Coze — Honest Comparison",
      expectedJsonLdType: "TechArticle",
      expectedJsonLdName: "FDBase vs Dify / n8n / Coze — Honest Architecture Comparison",
    },
    {
      path: "/compare/im",
      expectedTitle: "FDBase 与飞书 / 钉钉 / Slack — 协同架构对比",
      expectedCanonical: "https://fdbase.com/compare/im",
      expectedTwitterTitle: "FDBase with Feishu / DingTalk / Slack — Architecture Guide",
      expectedJsonLdType: "TechArticle",
      expectedJsonLdName: "FDBase with Feishu / DingTalk / Slack — Honest Architecture Comparison",
    },
    {
      path: "/security",
      expectedTitle: "企业信息安全评审单 — FDBase Security",
      expectedCanonical: "https://fdbase.com/security",
      expectedTwitterTitle: "FDBase Enterprise Security & InfoSec Review Packet",
      expectedJsonLdType: "TechArticle",
      expectedJsonLdName: "FDBase Enterprise Security & InfoSec Review Packet",
    },
    {
      path: "/changelog",
      expectedTitle: "更新日志 — FDBase Changelog",
      expectedCanonical: "https://fdbase.com/changelog",
      expectedTwitterTitle: "FDBase Engineering Changelog & Releases",
      expectedJsonLdType: "WebPage",
      expectedJsonLdName: "FDBase Engineering Changelog",
    },
    {
      path: "/fde",
      expectedTitle: "FDE 伙伴与行业交付中心 — FDBase",
      expectedCanonical: "https://fdbase.com/fde",
      expectedTwitterTitle: "FDBase FDE Partner & Turnkey Delivery Hub",
      expectedJsonLdType: "WebPage",
      expectedJsonLdName: "FDBase Forward Deployed Engineer (FDE) Partner & Delivery Hub",
    },
    {
      path: "/docs",
      expectedTitle: "快速上手文档 — FDBase Docs",
      expectedCanonical: "https://fdbase.com/docs",
      expectedTwitterTitle: "FDBase Quickstart Documentation & Guides",
      expectedJsonLdType: "TechArticle",
      expectedJsonLdName: "FDBase Quickstart Documentation",
    },
  ];

  for (const tc of wave2Cases) {
    const res = await worker.fetch(new Request(`https://fdbase.com${tc.path}`), env);
    assert.equal(res.status, 200);
    const html = await res.text();
    const expectedTitleHtml = escapeHtmlAttr(tc.expectedTitle);
    const expectedTwitterTitleHtml = escapeHtmlAttr(tc.expectedTwitterTitle);

    assert.ok(html.includes(`<title>${expectedTitleHtml}</title>`), `title mismatch for ${tc.path}`);
    assert.ok(
      html.includes(`<link rel="canonical" href="${tc.expectedCanonical}" />`),
      `canonical mismatch for ${tc.path}`,
    );
    assert.ok(
      html.includes(`<meta property="og:title" content="${expectedTitleHtml}" />`),
      `og:title mismatch for ${tc.path}`,
    );
    assert.ok(
      html.includes(`<meta property="og:url" content="${tc.expectedCanonical}" />`),
      `og:url mismatch for ${tc.path}`,
    );
    assert.ok(
      html.includes(`<meta name="twitter:title" content="${expectedTwitterTitleHtml}" />`),
      `twitter:title mismatch for ${tc.path}`,
    );
    assert.match(html, /<meta name="description" content="[^"]+" \/>/, `description missing for ${tc.path}`);
    assert.match(html, /<meta property="og:description" content="[^"]+" \/>/, `og:description missing for ${tc.path}`);
    assert.match(html, /<meta name="twitter:description" content="[^"]+" \/>/, `twitter:description missing for ${tc.path}`);

    const jsonLd = extractJsonLd(html);
    assert.equal(jsonLd["@context"], "https://schema.org", `jsonld context mismatch for ${tc.path}`);
    assert.equal(jsonLd["@type"], tc.expectedJsonLdType, `jsonld type mismatch for ${tc.path}`);
    assert.equal(jsonLd.name, tc.expectedJsonLdName, `jsonld name mismatch for ${tc.path}`);
    assert.equal(jsonLd.url, tc.expectedCanonical, `jsonld url mismatch for ${tc.path}`);
  }
});

test("unknown and malformed sub-slugs under /extensions/*, /solutions/*, and /compare/* degrade cleanly", async () => {
  const { env } = createMockEnv();

  const fallbackGroups = [
    {
      paths: [
        "/extensions/does-not-exist",
        "/extensions/does-not-exist/",
        "/extensions/%E0%A4%A",
        "/extensions/<script>alert(1)</script>",
      ],
      expectedTitle: "未找到该扩展 — FDBase Extensions Directory",
      expectedCanonical: "https://fdbase.com/extensions",
      expectedJsonLdType: "SoftwareApplication",
    },
    {
      paths: [
        "/solutions/does-not-exist",
        "/solutions/trade/extra",
        "/solutions/%E0%A4%A",
        "/solutions/<script>alert(1)</script>",
      ],
      expectedTitle: "行业样板与解决方案 — FDBase",
      expectedCanonical: "https://fdbase.com/solutions",
      expectedJsonLdType: "CollectionPage",
    },
    {
      paths: [
        "/compare/does-not-exist",
        "/compare/foundry/extra",
        "/compare/%E0%A4%A",
        "/compare/<script>alert(1)</script>",
      ],
      expectedTitle: "选型对比 — FDBase",
      expectedCanonical: "https://fdbase.com/compare",
      expectedJsonLdType: "CollectionPage",
    },
  ];

  for (const group of fallbackGroups) {
    for (const badPath of group.paths) {
      const res = await worker.fetch(new Request(`https://fdbase.com${badPath}`), env);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes(`<title>${group.expectedTitle}</title>`), `fallback title mismatch for ${badPath}`);
      assert.ok(
        html.includes(`<link rel="canonical" href="${group.expectedCanonical}" />`),
        `fallback canonical mismatch for ${badPath}`,
      );
      assert.ok(!html.includes("<script>alert(1)</script>"), "Must never reflect untrusted path into HTML");
      const jsonLd = extractJsonLd(html);
      assert.equal(jsonLd["@type"], group.expectedJsonLdType);
      assert.equal(jsonLd.url, group.expectedCanonical);
    }
  }
});

test("passes non-HTML static assets through untouched", async () => {
  const { env } = createMockEnv();
  const res = await worker.fetch(new Request("https://fdbase.com/assets/app.js"), env);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "console.log('ok');");
});
