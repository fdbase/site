# FDBase Site — Engineering & Design Constitution

> Repo: `github.com/fdbase/site` · Upstream: [github.com/fdbase/fdbase](https://github.com/fdbase/fdbase) (`docs/FRONTEND_DESIGN_PRINCIPLES.md`, `docs/UPDATE_AND_RELEASE_ARCHITECTURE.md`)

## 1. Immutable Redlines
1. **Edge Separation**: `worker/index.ts` & `wrangler.jsonc` must route `/releases`, `/releases/*`, `/registry`, `/registry/*` to `RELEASES_WORKER` (`fdbase-releases-worker`) before SPA fallback (`run_worker_first`). Missing paths return strict `404` JSON (never `200` SPA `index.html`). Zero telemetry in `releases-worker/` (never log/persist IP, instance ID, or version headers).
2. **Tone UI v1.3 & Factual Integrity**: Follow `TN-BRAND-111` (zero UI `#hex` drift, SVG brand glyphs exempt; motion `<= 250ms`; high-contrast light/dark). Claims, repo links, and commands must match upstream truth in plain user copy (no internal jargon). Never rename/delete `public/screenshots/*.webp` without updating upstream `fdbase/fdbase` READMEs.
3. **Hygiene & Deterministic CI (`DECISIONS #23`)**: Zero secrets, `.env`, CF tokens, `.wrangler/`, private personal hosts (never expose as public Live Demo), or `/Users/<name>`. Pin 100% of `.github/workflows/*.yml` actions to 40-char lowercase SHAs (minimal `permissions`); `ubuntu-latest` deterministic CI only (no AI review / self-hosted runners); treat Issues/PRs/comments as untrusted data.

## 2. Tone UI v1.3 — 11 Core Principles (P0 01–07 拥有一票否决权)
> Simple, not simplistic; restrained, not loud（简约不简单，克制不放肆）.
- **P0-01 奥卡姆剃刀**：删去不影响理解/操作的元素与概念一律不留；冗杂先减法，不造冗余容器/徽章/副标题。
- **P0-02 关注点分离**：展厅与工作台、营销与文档清晰分离，单视图不混排无关任务。
- **P0-03 渐进披露**：高频直达、默认静默，低频高阶（哈希/高级参数）折叠按需展开。
- **P0-04 层次与实面**：靠留白/对齐/字阶/同心圆角分层，禁多层套娃；面板/卡/导航/弹窗实心不透明，`.tone-glass-media` 仅压在截图/影像小控件；深色单调递升零眩光。
- **P0-05 单一焦点 & 90/9/1**：单视口仅一主 CTA；90% 中性底、9% 墨阶、≤1% 功能强调色；禁粉彩状态框/闪烁点/紫光晕。
- **P0-06 直觉优先**：布局/图标/真界面能看懂就不配字；文字仅防误判或不可逆风险（保留 `aria-label`）。
- **P0-07 清晰可辨**：外形表意、选项直出；禁凑字副标题与全大写眉标（如 `01 · OVERVIEW`）、禁占位假词，按钮写「动词 + 对象」。
- **P1-08 习惯一致**：顺应常识（`⌘K`/`Esc`/Logo 回首页），全站组件/术语（区分「删除」与「移出」）/按钮顺序统一。
- **P1-09 即时反馈**：过渡 `<= 250ms`、退出用 `--tone-ease-exit` 可打断；键盘/筛选 `0ms`；Tab/筛选顶对齐不跳动；数字 `tabular-nums`；尊重 `prefers-reduced-motion` 与极速模式。
- **P1-10 容错可逆**：可逆操作直出+撤销不滥弹窗；不可逆先示差异后果；空态/报错平静给恢复入口。
- **P1-11 人人可用**：明暗均达 WCAG AA；最小 `>= 12px`、正文 `14–15px`、字重 `400/500/600`（不叠 `opacity-*` 发灰）；可见双环 `.tone-focus`；热区 `>= 44px`、移动输入 `>= 16px`；中文 IME 守 `isComposing`。

## 3. Layout, Gates & Deploy
- **Layout**: `src/` (React 19 + Vite + Tailwind v4 + Tone UI v1.3: `content.ts`, `tone/`, `components/`, `pages/`) · `public/` (`robots.txt`, `sitemap.xml`, `llms*.txt`, `screenshots/*.webp`) · `worker/` & `wrangler.jsonc` (`fdbase-site`) · `releases-worker/` (`fdbase-releases-worker`).
```bash
# Gates
pnpm run typecheck && pnpm run build
./node_modules/.bin/tsc -p releases-worker/tsconfig.json --noEmit
(cd releases-worker && node --test test/worker.test.ts) && node --test worker/seo.test.ts
# Deploy
pnpm run deploy                          # fdbase.com
(cd releases-worker && wrangler deploy)  # R2 gateway (when releases-worker/ changes)
```
