import { type MouseEvent, useCallback, useEffect, useState } from "react";

export type SiteRoute =
  | { name: "home" }
  | { name: "extensions" }
  | { name: "extension-detail"; slug: string }
  | { name: "solutions"; slug?: string }
  | { name: "playground" }
  | { name: "compare"; slug?: string }
  | { name: "download" }
  | { name: "architecture" }
  | { name: "security" }
  | { name: "changelog" }
  | { name: "fde" }
  | { name: "docs" };

function decodeSlugSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

export function normalizePathname(raw: string): string {
  const pathOnly = raw.split(/[?#]/)[0] || "/";
  const trimmed = pathOnly.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function parseRoute(rawPathname: string): SiteRoute {
  const pathname = normalizePathname(rawPathname);

  if (pathname === "/") {
    return { name: "home" };
  }
  if (pathname === "/extensions") {
    return { name: "extensions" };
  }
  if (pathname.startsWith("/extensions/")) {
    const rest = pathname.slice("/extensions/".length);
    if (rest && !rest.includes("/")) {
      return { name: "extension-detail", slug: decodeSlugSegment(rest) };
    }
  }
  if (pathname === "/solutions") {
    return { name: "solutions" };
  }
  if (pathname.startsWith("/solutions/")) {
    const rest = pathname.slice("/solutions/".length);
    if (rest && !rest.includes("/")) {
      const decoded = decodeSlugSegment(rest);
      const canonicalSlug =
        decoded === "foreign-trade"
          ? "trade"
          : decoded === "renovation"
            ? "interior-renovation"
            : decoded === "manufacturing"
              ? "oem-manufacturing"
              : decoded;
      return { name: "solutions", slug: canonicalSlug };
    }
  }
  if (pathname === "/playground") {
    return { name: "playground" };
  }
  if (pathname === "/compare") {
    return { name: "compare" };
  }
  if (pathname.startsWith("/compare/")) {
    const rest = pathname.slice("/compare/".length);
    if (rest && !rest.includes("/")) {
      return { name: "compare", slug: decodeSlugSegment(rest) };
    }
  }
  if (pathname === "/download") {
    return { name: "download" };
  }
  if (pathname === "/architecture") {
    return { name: "architecture" };
  }
  if (pathname === "/security") {
    return { name: "security" };
  }
  if (pathname === "/changelog") {
    return { name: "changelog" };
  }
  if (pathname === "/fde") {
    return { name: "fde" };
  }
  if (pathname === "/docs") {
    return { name: "docs" };
  }

  return { name: "home" };
}

function scrollToHashElement(hash: string, smooth: boolean): boolean {
  if (typeof document === "undefined") return false;
  const rawId = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!rawId) return false;

  let decodedId = rawId;
  try {
    decodedId = decodeURIComponent(rawId);
  } catch {
    // keep rawId
  }

  const target = document.getElementById(decodedId);
  if (!target) return false;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const instantAttr = document.documentElement.getAttribute("data-tone-motion") === "instant";

  target.scrollIntoView({
    behavior: smooth && !prefersReduced && !instantAttr ? "smooth" : "auto",
    block: "start",
  });
  return true;
}

function scrollToTopInstant(): void {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
}

export function shouldInterceptLinkClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  if (event.defaultPrevented) return false;
  if (event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  return true;
}

export interface SiteRouterState {
  route: SiteRoute;
  pathname: string;
  navigate: (to: string) => void;
}

export function useSiteRouter(): SiteRouterState {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === "undefined") return "/";
    return normalizePathname(window.location.pathname);
  });

  const route = parseRoute(pathname);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onPopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      const nextHash = window.location.hash;
      setPathname(nextPath);

      if (nextHash) {
        window.requestAnimationFrame(() => {
          scrollToHashElement(nextHash, false);
        });
      }
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === "undefined") return;

    if (to.startsWith("#")) {
      const currentPath = normalizePathname(window.location.pathname);
      if (currentPath !== "/") {
        window.history.pushState(null, "", `/${to}`);
        setPathname("/");
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (!scrollToHashElement(to, true)) {
              scrollToTopInstant();
            }
          });
        });
      } else {
        window.history.pushState(null, "", `${currentPath}${to}`);
        scrollToHashElement(to, true);
      }
      return;
    }

    const hashIndex = to.indexOf("#");
    const rawPath = hashIndex >= 0 ? to.slice(0, hashIndex) : to;
    const hash = hashIndex >= 0 ? to.slice(hashIndex) : "";
    const nextPath = normalizePathname(rawPath || "/");
    const currentPath = normalizePathname(window.location.pathname);
    const targetUrl = `${nextPath}${hash}`;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, "", targetUrl);
    }

    if (nextPath !== currentPath) {
      setPathname(nextPath);
      if (hash) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (!scrollToHashElement(hash, true)) {
              scrollToTopInstant();
            }
          });
        });
      } else {
        scrollToTopInstant();
      }
      return;
    }

    if (hash) {
      scrollToHashElement(hash, true);
    } else {
      scrollToTopInstant();
    }
  }, []);

  return { route, pathname, navigate };
}
