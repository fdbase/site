import assert from "node:assert/strict";
import test from "node:test";
import worker, {
  cacheControlForKey,
  inferContentType,
  isMutableControlPlaneKey,
  normalizeObjectKey,
  type Env,
  type R2Bucket,
  type R2ObjectBody,
} from "../src/index.ts";

test("normalizeObjectKey maps /releases and /registry prefixes accurately", () => {
  assert.deepEqual(normalizeObjectKey("/releases"), { key: "manifest.json" });
  assert.deepEqual(normalizeObjectKey("/releases/"), { key: "manifest.json" });
  assert.deepEqual(normalizeObjectKey("/releases/manifest.json.sig"), {
    key: "manifest.json.sig",
  });
  assert.deepEqual(normalizeObjectKey("/releases/desktop/stable/latest-mac.yml"), {
    key: "desktop/stable/latest-mac.yml",
  });

  assert.deepEqual(normalizeObjectKey("/registry"), { key: "registry/index.json" });
  assert.deepEqual(normalizeObjectKey("/registry/"), { key: "registry/index.json" });
  assert.deepEqual(normalizeObjectKey("/registry/index.json"), {
    key: "registry/index.json",
  });
  assert.deepEqual(normalizeObjectKey("/registry/index.json.sig"), {
    key: "registry/index.json.sig",
  });
  assert.deepEqual(normalizeObjectKey("/registry/public.key"), {
    key: "registry/public.key",
  });
});

test("normalizeObjectKey rejects traversal, bad encoding, and unknown prefixes", () => {
  assert.ok("error" in normalizeObjectKey("/registry/../secret"));
  assert.ok("error" in normalizeObjectKey("/releases/%2e%2e/secret"));
  assert.ok("error" in normalizeObjectKey("/registry/%E0%A4%A"));
  assert.ok("error" in normalizeObjectKey("/other/index.json"));
});

test("inferContentType serves .sig, .key, and .pem as text/plain before .json", () => {
  assert.equal(inferContentType("registry/index.json"), "application/json; charset=utf-8");
  assert.equal(inferContentType("registry/index.json.sig"), "text/plain; charset=utf-8");
  assert.equal(inferContentType("registry/public.key"), "text/plain; charset=utf-8");
  assert.equal(inferContentType("registry/registry-public-key.pem"), "text/plain; charset=utf-8");
  assert.equal(inferContentType("manifest.json.sig"), "text/plain; charset=utf-8");
  assert.equal(inferContentType("desktop/stable/latest-mac.yml"), "text/yaml; charset=utf-8");
});

test("mutable control plane patterns cover registry/index.json(.sig), public.key, and manifest.json(.sig)", () => {
  assert.equal(isMutableControlPlaneKey("registry/index.json"), true);
  assert.equal(isMutableControlPlaneKey("registry/index.json.sig"), true);
  assert.equal(isMutableControlPlaneKey("registry/public.key"), true);
  assert.equal(isMutableControlPlaneKey("registry/registry-public-key.pem"), true);
  assert.equal(isMutableControlPlaneKey("manifest.json"), true);
  assert.equal(isMutableControlPlaneKey("public.key"), true);
  assert.equal(isMutableControlPlaneKey("v0.8.0/fdbase.tar.gz"), false);
  assert.match(cacheControlForKey("registry/index.json", 300), /max-age=300/);
  assert.match(cacheControlForKey("registry/public.key", 300), /max-age=300/);
  assert.doesNotMatch(cacheControlForKey("registry/public.key", 300), /immutable/);
  assert.match(cacheControlForKey("v0.8.0/fdbase.tar.gz", 300), /immutable/);
});

test("worker serves /registry/index.json, .sig, and public.key with CORS, Cache-Control, ETag/304, and 404 JSON on misses", async () => {
  const payload = JSON.stringify({ schemaVersion: 1, entries: [] });
  const pubKeyPem = "-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==\n-----END PUBLIC KEY-----\n";
  const objects = new Map<string, { body: string; etag: string }>([
    ["registry/index.json", { body: payload, etag: '"etag-index-1"' }],
    ["registry/index.json.sig", { body: "BASE64SIG==\n", etag: '"etag-sig-1"' }],
    ["registry/public.key", { body: pubKeyPem, etag: '"etag-pub-1"' }],
  ]);

  const bucket: R2Bucket = {
    async head(key) {
      const hit = objects.get(key);
      if (!hit) return null;
      return {
        key,
        version: "1",
        size: Buffer.byteLength(hit.body),
        etag: hit.etag,
        httpEtag: hit.etag,
        uploaded: new Date(),
        writeHttpMetadata() {},
      };
    },
    async get(key) {
      const hit = objects.get(key);
      if (!hit) return null;
      const bytes = new TextEncoder().encode(hit.body);
      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(bytes);
          controller.close();
        },
      });
      const obj: R2ObjectBody = {
        key,
        version: "1",
        size: bytes.byteLength,
        etag: hit.etag,
        httpEtag: hit.etag,
        uploaded: new Date(),
        body: stream,
        bodyUsed: false,
        writeHttpMetadata() {},
        async arrayBuffer() {
          return bytes.buffer;
        },
        async text() {
          return hit.body;
        },
      };
      return obj;
    },
  };

  const env: Env = { RELEASES_BUCKET: bucket };

  const res = await worker.fetch(new Request("https://fdbase.com/registry/index.json"), env);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "application/json; charset=utf-8");
  assert.match(res.headers.get("cache-control") ?? "", /max-age=300/);
  assert.equal(res.headers.get("etag"), '"etag-index-1"');
  assert.equal(res.headers.get("access-control-allow-origin"), "*");
  assert.match(res.headers.get("access-control-expose-headers") ?? "", /\bETag\b/);
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.equal(await res.text(), payload);

  const notModRes = await worker.fetch(
    new Request("https://fdbase.com/registry/index.json", {
      headers: { "If-None-Match": '"etag-index-1"' },
    }),
    env,
  );
  assert.equal(notModRes.status, 304);
  assert.equal(notModRes.headers.get("etag"), '"etag-index-1"');

  const sigRes = await worker.fetch(
    new Request("https://fdbase.com/registry/index.json.sig"),
    env,
  );
  assert.equal(sigRes.status, 200);
  assert.equal(sigRes.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.match(sigRes.headers.get("cache-control") ?? "", /max-age=300/);
  assert.equal(sigRes.headers.get("etag"), '"etag-sig-1"');
  assert.equal(sigRes.headers.get("access-control-allow-origin"), "*");

  const pubRes = await worker.fetch(new Request("https://fdbase.com/registry/public.key"), env);
  assert.equal(pubRes.status, 200);
  assert.equal(pubRes.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.match(pubRes.headers.get("cache-control") ?? "", /max-age=300/);
  assert.doesNotMatch(pubRes.headers.get("cache-control") ?? "", /immutable/);
  assert.equal(pubRes.headers.get("etag"), '"etag-pub-1"');
  assert.equal(pubRes.headers.get("access-control-allow-origin"), "*");
  assert.match(pubRes.headers.get("access-control-expose-headers") ?? "", /\bETag\b/);
  assert.equal(await pubRes.text(), pubKeyPem);

  const pubHead304 = await worker.fetch(
    new Request("https://fdbase.com/registry/public.key", {
      method: "HEAD",
      headers: { "If-None-Match": '"etag-pub-1"' },
    }),
    env,
  );
  assert.equal(pubHead304.status, 304);
  assert.equal(pubHead304.headers.get("content-type"), "text/plain; charset=utf-8");

  const optionsRes = await worker.fetch(
    new Request("https://fdbase.com/registry/public.key", { method: "OPTIONS" }),
    env,
  );
  assert.equal(optionsRes.status, 204);
  assert.equal(optionsRes.headers.get("access-control-allow-origin"), "*");
  assert.match(optionsRes.headers.get("access-control-allow-methods") ?? "", /GET/);

  const missRes = await worker.fetch(new Request("https://fdbase.com/registry/missing.json"), env);
  assert.equal(missRes.status, 404);
  assert.equal(missRes.headers.get("content-type"), "application/json; charset=utf-8");

  const healthRes = await worker.fetch(new Request("https://fdbase.com/registry/healthz"), env);
  assert.equal(healthRes.status, 200);
});
