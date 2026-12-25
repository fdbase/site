import { ArrowRight, ArrowUpRight, Maximize2, Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { lazy, type MouseEvent, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { FdbaseMark } from "./components/FdbaseMark";
import { FeaturedExtensions } from "./components/FeaturedExtensions";
import { HeroStage } from "./components/HeroStage";
import { COPY, GALLERY_ORDER, LINKS, type Locale } from "./content";
import { fetchLiveRegistry, REGISTRY_SNAPSHOT, type RegistryEntry } from "./data/registry";
import { shouldInterceptLinkClick, useSiteRouter } from "./lib/router";

const Lightbox = lazy(() =>
  import("./components/Lightbox").then((m) => ({ default: m.Lightbox })),
);
const StackConfigurator = lazy(() =>
  import("./components/StackConfigurator").then((m) => ({ default: m.StackConfigurator })),
);

const ExtensionsPage = lazy(() =>
  import("./pages/ExtensionsPage").then((m) => ({ default: m.ExtensionsPage })),
);
const ExtensionDetailPage = lazy(() =>
  import("./pages/ExtensionDetailPage").then((m) => ({ default: m.ExtensionDetailPage })),
);
const DownloadPage = lazy(() =>
  import("./pages/DownloadPage").then((m) => ({ default: m.DownloadPage })),
);
const ArchitecturePage = lazy(() =>
  import("./pages/ArchitecturePage").then((m) => ({ default: m.ArchitecturePage })),
);
import {
  resolveToneTransition,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
  ToneButton,
  ToneCollapse,
  ToneIconMenu,
  ToneLocaleContext,
  ToneMotionRoot,
  useToneMotionMode,
} from "./tone";

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem("fdbase-site-locale");
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // ignore storage access issues
  }
  return typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")
    ? "en"
    : "zh";
}

function getInitialDark(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function GithubMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const CONTAINER = "mx-auto w-full max-w-[1040px] px-5 sm:px-8";

function ThemeIcon({ dark }: { dark: boolean }) {
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const enterTx = resolveToneTransition(TONE_SPRING_SNAPPY, mode);
  const exitTx = resolveToneTransition(TONE_EXIT_TRANSITION, mode);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={dark ? "sun" : "moon"}
        initial={
          mode === "instant" ? false : reduced ? { opacity: 0 } : { opacity: 0, rotate: -35, scale: 0.8 }
        }
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        exit={
          mode === "instant"
            ? undefined
            : reduced
              ? { opacity: 0, transition: exitTx }
              : { opacity: 0, rotate: 35, scale: 0.8, transition: exitTx }
        }
        transition={enterTx}
        className="inline-flex items-center justify-center"
      >
        {dark ? (
          <Sun className="h-4 w-4" strokeWidth={1.5} />
        ) : (
          <Moon className="h-4 w-4" strokeWidth={1.5} />
        )}
      </motion.span>
    </AnimatePresence>
  );
}

interface InternalNavItem {
  kind: "internal";
  href: string;
  label: string;
  active: boolean;
  badge?: number;
}

interface ExternalNavItem {
  kind: "external";
  href: string;
  label: string;
}

type PrimaryNavItem = InternalNavItem | ExternalNavItem;

export function App() {
  const { route, navigate } = useSiteRouter();
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [dark, setDark] = useState<boolean>(getInitialDark);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [registryEntries, setRegistryEntries] = useState<RegistryEntry[]>(
    () => REGISTRY_SNAPSHOT.entries,
  );
  const [lightboxMounted, setLightboxMounted] = useState<boolean>(false);
  const [lightboxState, setLightboxState] = useState<{
    open: boolean;
    index: number;
    useDark: boolean;
  }>({ open: false, index: 0, useDark: false });

  const t = COPY[locale];

  const galleryItems = useMemo(
    () => GALLERY_ORDER.map((id) => t.screenshots[id]).filter(Boolean),
    [t.screenshots],
  );

  // Silent live hydration from https://fdbase.com/registry/index.json (zero spinner, zero flicker)
  useEffect(() => {
    const controller = new AbortController();
    fetchLiveRegistry(controller.signal)
      .then((snapshot) => {
        if (snapshot && snapshot.entries.length > 0) {
          setRegistryEntries(snapshot.entries);
        }
      })
      .catch(() => {
        // Silently keep synchronous snapshot
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  // Sync document.title and lang per route & locale
  useEffect(() => {
    let nextTitle = t.routeTitles.home;
    if (route.name === "extensions") {
      nextTitle = t.routeTitles.extensions;
    } else if (route.name === "extension-detail") {
      const entry = registryEntries.find((item) => item.slug === route.slug);
      if (entry) {
        const entryName = locale === "zh" ? entry.name["zh-CN"] : entry.name.en;
        nextTitle = `${entryName} — FDBase`;
      } else {
        nextTitle = t.routeTitles.extensions;
      }
    } else if (route.name === "download") {
      nextTitle = t.routeTitles.download;
    } else if (route.name === "architecture") {
      nextTitle = t.routeTitles.architecture;
    }

    document.title = nextTitle;
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("fdbase-site-locale", locale);
    } catch {
      // ignore storage errors
    }
  }, [locale, registryEntries, route, t.routeTitles]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("tone-theme-switching");
    if (dark) {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      root.style.colorScheme = "light";
    }
    try {
      localStorage.setItem("fdbase-site-theme", dark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
    const raf = window.requestAnimationFrame(() => {
      root.classList.remove("tone-theme-switching");
    });
    return () => window.cancelAnimationFrame(raf);
  }, [dark]);

  const handleInternalLink = useCallback(
    (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (!shouldInterceptLinkClick(event)) return;
      event.preventDefault();
      setMobileMenuOpen(false);
      navigate(to);
    },
    [navigate],
  );

  const openLightbox = useCallback((screenshotId: string, initialDark: boolean) => {
    const idx = Math.max(0, GALLERY_ORDER.indexOf(screenshotId));
    setLightboxMounted(true);
    setLightboxState({ open: true, index: idx, useDark: initialDark });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, open: false }));
  }, []);

  const navigateLightbox = useCallback((nextIndex: number) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  const toggleLightboxVariant = useCallback((useDark: boolean) => {
    setLightboxState((prev) => ({ ...prev, useDark }));
  }, []);

  const navItems: PrimaryNavItem[] = useMemo(
    () => [
      {
        kind: "internal",
        href: "/extensions",
        label: t.nav.extensions,
        active: route.name === "extensions" || route.name === "extension-detail",
        badge: registryEntries.length,
      },
      {
        kind: "internal",
        href: "/download",
        label: t.nav.download,
        active: route.name === "download",
      },
      {
        kind: "internal",
        href: "/architecture",
        label: t.nav.architecture,
        active: route.name === "architecture",
      },
      {
        kind: "external",
        href: LINKS.liveDemo,
        label: t.nav.liveDemo,
      },
      {
        kind: "external",
        href: LINKS.courses,
        label: t.nav.courses,
      },
    ],
    [registryEntries.length, route.name, t.nav],
  );

  return (
    <ToneMotionRoot>
      <ToneLocaleContext.Provider value={locale}>
        <div className="flex min-h-dvh flex-col bg-[var(--tone-bg)] text-[var(--tone-ink)]">
          {/* Honest Opaque Sticky Header — borderless at top, crisp hairline on scroll (Tone UI v1.3) */}
          <header
            className={`tone-header-transition sticky top-0 z-40 w-full bg-[var(--tone-bg)] ${
              scrolled || mobileMenuOpen
                ? "border-b border-[var(--tone-border-subtle)]"
                : "border-b border-transparent"
            }`}
          >
            <div className={`${CONTAINER} flex h-16 items-center justify-between gap-4`}>
              <a
                href="/"
                onClick={handleInternalLink("/")}
                className="tone-focus tone-touch-target inline-flex items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[16px] font-semibold tracking-tight text-[var(--tone-ink)]"
              >
                <FdbaseMark size={24} />
                <span>FDBase</span>
              </a>

              <nav
                aria-label="Primary"
                className="hidden items-center gap-5 text-[14px] font-medium md:flex lg:gap-6"
              >
                {navItems.map((item) =>
                  item.kind === "internal" ? (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={handleInternalLink(item.href)}
                      aria-current={item.active ? "page" : undefined}
                      className={`tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] py-1 ${
                        item.active
                          ? "font-semibold text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {typeof item.badge === "number" ? (
                        <span
                          className={`tone-tabular inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-[var(--tone-radius-pill)] border px-1.5 font-mono text-[12px] leading-none ${
                            item.active
                              ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                              : "border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </a>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] py-1 text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]" strokeWidth={1.6} />
                    </a>
                  ),
                )}
              </nav>

              <div className="flex items-center gap-1">
                <ToneButton
                  variant="ghost"
                  size="icon"
                  onClick={() => setDark((prev) => !prev)}
                  aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                >
                  <ThemeIcon dark={dark} />
                </ToneButton>

                <ToneButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setLocale((prev) => (prev === "zh" ? "en" : "zh"))}
                  aria-label={locale === "zh" ? "Switch to English" : "切换为中文"}
                  className="px-2.5"
                >
                  {locale === "zh" ? "EN" : "中文"}
                </ToneButton>

                <span
                  aria-hidden="true"
                  className="mx-1 hidden h-4 w-px bg-[var(--tone-border)] sm:block"
                />

                <ToneButton
                  variant="ghost"
                  size="icon"
                  aria-label="GitHub"
                  className="hidden sm:inline-flex"
                  render={<a href={LINKS.githubOrg} target="_blank" rel="noreferrer" />}
                >
                  <GithubMark className="h-4 w-4" />
                </ToneButton>

                <ToneButton
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
                  className="md:hidden"
                >
                  <ToneIconMenu active={mobileMenuOpen} size={16} />
                </ToneButton>
              </div>
            </div>

            <ToneCollapse
              open={mobileMenuOpen}
              unmountOnExit
              className="md:hidden"
              innerClassName="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] px-5 py-3"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navItems.map((item) =>
                  item.kind === "internal" ? (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={handleInternalLink(item.href)}
                      aria-current={item.active ? "page" : undefined}
                      className={`tone-focus tone-pressable tone-touch-target flex min-h-11 items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 text-[15px] font-medium ${
                        item.active
                          ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {typeof item.badge === "number" ? (
                        <span className="tone-tabular rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                          {item.badge}
                        </span>
                      ) : null}
                    </a>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="tone-focus tone-pressable tone-touch-target flex min-h-11 items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 text-[15px] font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--tone-ink-faint)]" strokeWidth={1.6} />
                    </a>
                  ),
                )}
                <a
                  href={LINKS.githubOrg}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="tone-focus tone-pressable tone-touch-target flex min-h-11 items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 text-[15px] font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--tone-ink-faint)]" strokeWidth={1.6} />
                </a>
              </nav>
            </ToneCollapse>
          </header>

          <main className="flex-1">
            {route.name === "home" ? (
              <>
                {/* 1. Hero + Above-the-Fold Interactive Product Stage */}
                <section className={`${CONTAINER} pt-8 pb-16 sm:pt-12 sm:pb-20`}>
                  <div className="max-w-[780px]">
                    <p className="tone-tabular mb-3 font-mono text-[12.5px] font-medium tracking-wide text-[var(--tone-ink-muted)]">
                      <span>{t.hero.eyebrowPrefix}</span>
                      <span className="whitespace-nowrap">{t.hero.eyebrowLicense}</span>
                      <span>{t.hero.eyebrowSuffix}</span>
                    </p>
                    <h1
                      className={
                        locale === "zh"
                          ? "text-[clamp(1.95rem,4vw,3rem)] leading-[1.18] font-semibold text-[var(--tone-ink)]"
                          : "text-[clamp(2.1rem,4.3vw,3.3rem)] leading-[1.08] font-semibold text-[var(--tone-ink)]"
                      }
                    >
                      {t.hero.title}
                    </h1>

                    <p className="mt-3.5 max-w-[660px] text-[15.5px] leading-[1.68] text-[var(--tone-ink-secondary)] sm:text-[16px]">
                      {t.hero.lead}
                    </p>

                    {/* Single Primary CTA + Quiet Secondary Links */}
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <ToneButton
                        variant="primary"
                        size="md"
                        className="h-10"
                        render={<a href={LINKS.liveDemo} target="_blank" rel="noreferrer" />}
                      >
                        <span>{t.hero.primaryCta}</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                      </ToneButton>

                      <a
                        href="/extensions"
                        onClick={handleInternalLink("/extensions")}
                        className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center gap-1 rounded-[var(--tone-radius-sm)] px-1 text-[14.5px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
                      >
                        <span>{t.hero.secondaryCta}</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                      </a>

                      <a
                        href="#quick-deploy"
                        onClick={handleInternalLink("#quick-deploy")}
                        className="tone-focus tone-link-transition tone-touch-target inline-flex min-h-10 items-center rounded-[var(--tone-radius-sm)] px-1 text-[14.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                      >
                        {t.hero.deployCta}
                      </a>
                    </div>
                  </div>

                  <HeroStage
                    tabs={t.hero.stageTabs}
                    screenshots={t.screenshots}
                    dark={dark}
                    inspectLabel={t.hero.inspectLabel}
                    onInspect={openLightbox}
                  />
                </section>

                {/* 2. Three Core Value Pillars (Human-Readable, Zero Jargon Overload) */}
                <section id="value" className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-24`}>
                  <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-16">
                    <div className="max-w-[740px]">
                      <h2 className="text-[24px] leading-[1.24] font-semibold text-[var(--tone-ink)] sm:text-[28px]">
                        {t.valuePillarsSection.title}
                      </h2>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--tone-ink-secondary)]">
                        {t.valuePillarsSection.subtitle}
                      </p>
                    </div>

                    <div className="mt-8 grid gap-x-8 gap-y-8 border-t border-b border-[var(--tone-border-subtle)] py-8 md:grid-cols-3">
                      {t.valuePillarsSection.pillars.map((pillar) => (
                        <div key={pillar.index} className="space-y-2">
                          <div className="tone-tabular flex items-center gap-2 font-mono text-[12px] font-medium text-[var(--tone-ink-muted)]">
                            <span>{pillar.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{pillar.tag}</span>
                          </div>
                          <h3 className="text-[16px] font-semibold text-[var(--tone-ink)]">
                            {pillar.title}
                          </h3>
                          <p className="text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5">
                      <a
                        href="/architecture"
                        onClick={handleInternalLink("/architecture")}
                        className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] py-1 text-[14px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
                      >
                        <span>{t.valuePillarsSection.architectureCta}</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                      </a>
                    </div>
                  </div>
                </section>

                {/* 3. Curated Flagship Extensions Showcase */}
                <FeaturedExtensions
                  locale={locale}
                  entries={registryEntries}
                  onNavigate={navigate}
                />

                {/* 4. Product Surfaces Showcase — Real Web Studio & Mobile PWA (2x3 Grid) */}
                <section id="surfaces" className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-24`}>
                  <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-16">
                    <div className="max-w-[740px]">
                      <h2 className="text-[24px] leading-[1.24] font-semibold text-[var(--tone-ink)] sm:text-[28px]">
                        {t.modulesSection.title}
                      </h2>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                        {t.modulesSection.subtitle}
                      </p>
                    </div>

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                      {t.modulesSection.items.map((item) => {
                        const asset = t.screenshots[item.screenshotId];
                        const isMobile = asset.aspect === "mobile";
                        const hasDarkVariant = Boolean(asset.darkSrc);
                        const imgSrc = dark && asset.darkSrc ? asset.darkSrc : asset.lightSrc;
                        const lightOnlyAttenuation = !hasDarkVariant
                          ? "dark:brightness-[0.94] dark:contrast-[1.02]"
                          : "";

                        return (
                          <article
                            key={item.id}
                            className="tone-card tone-pressable tone-press-card group flex flex-col overflow-hidden"
                          >
                            <ToneButton
                              variant="ghost"
                              onClick={() => openLightbox(item.screenshotId, dark && hasDarkVariant)}
                              aria-label={`${t.hero.inspectLabel}: ${item.title}`}
                              className={`block aspect-[16/10] h-auto w-full cursor-zoom-in overflow-hidden rounded-none border-0 border-b border-[var(--tone-border-subtle)] p-0 text-left hover:bg-transparent active:scale-100 [&>.tone-btn-label]:block [&>.tone-btn-label]:h-full ${
                                isMobile
                                  ? "bg-[var(--tone-bg-subtle)] px-6 pt-5 hover:bg-[var(--tone-bg-subtle)]"
                                  : "bg-[var(--tone-bg-stage)] hover:bg-[var(--tone-bg-stage)]"
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={item.title}
                                width={isMobile ? 390 : 1440}
                                height={isMobile ? 844 : 900}
                                loading="lazy"
                                decoding="async"
                                className={
                                  isMobile
                                    ? `mx-auto block h-full w-auto rounded-t-[14px] object-cover object-top shadow-[var(--tone-shadow-card)] ${lightOnlyAttenuation}`
                                    : `tone-img-zoom block h-full w-full object-cover object-top ${lightOnlyAttenuation}`
                                }
                              />
                              <span
                                aria-hidden="true"
                                className="tone-glass-media tone-hover-reveal pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-[var(--tone-radius-pill)]"
                              >
                                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                              </span>
                            </ToneButton>

                            <div className="px-5 py-4">
                              <h3 className="text-[15.5px] font-semibold text-[var(--tone-ink)]">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-[14px] leading-relaxed text-[var(--tone-ink-muted)]">
                                {item.summary}
                              </p>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* 5. Interactive Stack Configurator (#quick-deploy) */}
                <section id="quick-deploy" className={`${CONTAINER} scroll-mt-16 pb-16 sm:pb-24`}>
                  <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-16">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="max-w-[680px]">
                        <h2 className="text-[24px] leading-[1.24] font-semibold text-[var(--tone-ink)] sm:text-[28px]">
                          {t.quickDeploySection.title}
                        </h2>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                          {t.quickDeploySection.subtitle}
                        </p>
                      </div>
                      <a
                        href="/download"
                        onClick={handleInternalLink("/download")}
                        className="tone-focus tone-link-transition tone-touch-target inline-flex shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-sm)] py-1 text-[14px] font-medium text-[var(--tone-ink)] hover:text-[var(--tone-ink-secondary)]"
                      >
                        <span>{t.quickDeploySection.downloadCta}</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                      </a>
                    </div>

                    <div className="mt-8">
                      <Suspense fallback={<div className="tone-card min-h-[320px]" aria-hidden="true" />}>
                        <StackConfigurator
                          locale={locale}
                          entries={registryEntries}
                          onNavigate={navigate}
                        />
                      </Suspense>
                    </div>
                  </div>
                </section>

                {/* 6. Live 7-Repo Open-Source Matrix (github.com/fdbase) */}
                <section id="ecosystem" className={`${CONTAINER} scroll-mt-16 pb-20 sm:pb-24`}>
                  <div className="border-t border-[var(--tone-border-subtle)] pt-12 sm:pt-16">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                      <div className="max-w-[680px]">
                        <h2 className="text-[24px] leading-[1.24] font-semibold text-[var(--tone-ink)] sm:text-[28px]">
                          {t.ecosystemSection.title}
                        </h2>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--tone-ink-secondary)]">
                          {t.ecosystemSection.subtitle}
                        </p>
                      </div>
                      <span className="tone-tabular shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[12px] font-medium text-[var(--tone-ink-muted)]">
                        {t.ecosystemSection.meta}
                      </span>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {t.ecosystemSection.repos.map((repo, idx) => (
                        <a
                          key={repo.slug}
                          href={repo.href}
                          target="_blank"
                          rel="noreferrer"
                          className={`tone-card tone-focus tone-pressable tone-press-card tone-touch-target group flex flex-col justify-between gap-3 px-5 py-4 hover:border-[var(--tone-border-strong)] ${
                            idx === t.ecosystemSection.repos.length - 1 &&
                            t.ecosystemSection.repos.length % 3 === 1
                              ? "sm:col-span-2 lg:col-span-3"
                              : ""
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[14px] font-semibold text-[var(--tone-ink)]">
                                {repo.name}
                              </span>
                              <ArrowUpRight
                                className="tone-link-transition h-4 w-4 shrink-0 text-[var(--tone-ink-muted)] group-hover:text-[var(--tone-ink)]"
                                strokeWidth={1.6}
                              />
                            </div>
                            <p className="text-[13.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                              {repo.summary}
                            </p>
                          </div>

                          <div className="pt-1">
                            <span className="tone-tabular inline-block rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                              {repo.badge}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
                {route.name === "extensions" ? (
                  <ExtensionsPage
                    locale={locale}
                    entries={registryEntries}
                    onNavigate={navigate}
                  />
                ) : route.name === "extension-detail" ? (
                  <ExtensionDetailPage
                    locale={locale}
                    slug={route.slug}
                    entries={registryEntries}
                    onNavigate={navigate}
                  />
                ) : route.name === "download" ? (
                  <DownloadPage
                    locale={locale}
                    entries={registryEntries}
                    onNavigate={navigate}
                  />
                ) : (
                  <ArchitecturePage locale={locale} onNavigate={navigate} />
                )}
              </Suspense>
            )}
          </main>

          {/* Swiss Minimalist Two-Tier Footer */}
          <footer className="mt-auto w-full border-t border-[var(--tone-border-subtle)]">
            <div
              className={`${CONTAINER} flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
                <a
                  href="/"
                  onClick={handleInternalLink("/")}
                  className="tone-focus tone-touch-target inline-flex w-fit items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[15px] font-semibold text-[var(--tone-ink)]"
                >
                  <FdbaseMark size={20} />
                  <span>FDBase</span>
                </a>

                <nav
                  aria-label="Footer"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-[var(--tone-ink-secondary)]"
                >
                  <a
                    href="/extensions"
                    onClick={handleInternalLink("/extensions")}
                    className="tone-focus tone-link-transition tone-touch-target inline-flex items-center rounded-[var(--tone-radius-sm)] hover:text-[var(--tone-ink)]"
                  >
                    {t.footer.links.extensions}
                  </a>
                  <a
                    href="/download"
                    onClick={handleInternalLink("/download")}
                    className="tone-focus tone-link-transition tone-touch-target inline-flex items-center rounded-[var(--tone-radius-sm)] hover:text-[var(--tone-ink)]"
                  >
                    {t.footer.links.download}
                  </a>
                  <a
                    href="/architecture"
                    onClick={handleInternalLink("/architecture")}
                    className="tone-focus tone-link-transition tone-touch-target inline-flex items-center rounded-[var(--tone-radius-sm)] hover:text-[var(--tone-ink)]"
                  >
                    {t.footer.links.architecture}
                  </a>
                  <span aria-hidden="true" className="hidden h-3.5 w-px bg-[var(--tone-border)] sm:inline-block" />
                  <a
                    href={LINKS.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] hover:text-[var(--tone-ink)]"
                  >
                    <span>{t.footer.links.live}</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--tone-ink-faint)]" strokeWidth={1.6} />
                  </a>
                  <a
                    href={LINKS.courses}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] hover:text-[var(--tone-ink)]"
                  >
                    <span>{t.footer.links.courses}</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--tone-ink-faint)]" strokeWidth={1.6} />
                  </a>
                  <a
                    href={LINKS.githubOrg}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] hover:text-[var(--tone-ink)]"
                  >
                    <span>{t.footer.links.github}</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--tone-ink-faint)]" strokeWidth={1.6} />
                  </a>
                </nav>
              </div>

              <ToneButton
                variant="ghost"
                size="sm"
                onClick={() => setLocale((prev) => (prev === "zh" ? "en" : "zh"))}
                className="w-fit px-2.5"
              >
                {locale === "zh" ? "English" : "中文"}
              </ToneButton>
            </div>

            <div className="border-t border-[var(--tone-border-subtle)]">
              <div
                className={`${CONTAINER} flex flex-wrap items-center justify-between gap-3 py-4 text-[13px] text-[var(--tone-ink-muted)]`}
              >
                <p>FDBase · {t.footer.license}</p>
                <a
                  href={LINKS.author}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-focus tone-link-transition tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                >
                  <span>chendahuang.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </footer>

          {lightboxMounted ? (
            <Suspense fallback={null}>
              <Lightbox
                open={lightboxState.open}
                items={galleryItems}
                currentIndex={lightboxState.index}
                useDarkVariant={lightboxState.useDark}
                labels={t.lightbox}
                onClose={closeLightbox}
                onNavigate={navigateLightbox}
                onToggleVariant={toggleLightboxVariant}
              />
            </Suspense>
          ) : null}
        </div>
      </ToneLocaleContext.Provider>
    </ToneMotionRoot>
  );
}
