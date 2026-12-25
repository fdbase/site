import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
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

test("injects route-specific title, canonical URL, OG/Twitter tags, and SoftwareApplication JSON-LD", async () => {
  const { env } = createMockEnv();

  const cases = [
    {
      path: "/",
      expectedTitle: /FDBase — FDE 开源企业数据本体与行动基座/,
      expectedCanonical: "https://fdbase.com/",
      expectedJsonLdName: "FDBase",
    },
    {
      path: "/extensions",
      expectedTitle: /生态目录 \(17 款认证扩展\) — FDBase Extensions Directory/,
      expectedCanonical: "https://fdbase.com/extensions",
      expectedJsonLdName: "FDBase Extensions Directory",
    },
    {
      path: "/extensions/ext-conn-feishu-docs",
      expectedTitle: /飞书云文档与知识库连接器 \(Feishu Docs &amp; Wiki Connector\)/,
      expectedCanonical: "https://fdbase.com/extensions/ext-conn-feishu-docs",
      expectedJsonLdName: "Feishu Docs & Wiki Connector",
    },
    {
      path: "/download",
      expectedTitle: /客户端下载与服务端部署中心 — FDBase Download/,
      expectedCanonical: "https://fdbase.com/download",
      expectedJsonLdName: "FDBase Clients & Server Deployment",
    },
    {
      path: "/architecture",
      expectedTitle: /五层架构与零信任安全白皮书 — FDBase Architecture/,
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
  assert.equal(feishuJsonLd.identifier, "fdbase.ext-conn-feishu-docs");
  assert.equal(feishuJsonLd.softwareVersion, "0.8.0");
  assert.equal(feishuJsonLd.codeRepository, "https://github.com/fdbase/plugins");
});

test("unknown /extensions/does-not-exist and malformed slugs degrade cleanly without crashing", async () => {
  const { env } = createMockEnv();

  for (const badPath of [
    "/extensions/does-not-exist",
    "/extensions/does-not-exist/",
    "/extensions/%E0%A4%A",
    "/extensions/<script>alert(1)</script>",
  ]) {
    const res = await worker.fetch(new Request(`https://fdbase.com${badPath}`), env);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /<title>未找到该扩展 — FDBase Extensions Directory<\/title>/);
    assert.ok(html.includes('<link rel="canonical" href="https://fdbase.com/extensions" />'));
    assert.ok(!html.includes("<script>alert(1)</script>"), "Must never reflect untrusted path into HTML");
    const jsonLd = extractJsonLd(html);
    assert.equal(jsonLd["@type"], "SoftwareApplication");
    assert.equal(jsonLd.url, "https://fdbase.com/extensions");
  }
});

test("passes non-HTML static assets through untouched", async () => {
  const { env } = createMockEnv();
  const res = await worker.fetch(new Request("https://fdbase.com/assets/app.js"), env);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "console.log('ok');");
});
