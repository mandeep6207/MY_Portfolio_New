import type { Locale } from "../i18n/translations";

export type LegalPageId = "imprint" | "privacy";
export type PageId = "home" | "certifications" | LegalPageId | "notFound";
export type Route = { page: PageId; locale: Locale };

const PATHS: Record<Exclude<PageId, "notFound">, Record<Locale, string>> = {
  home: { en: "/", hi: "/hi" },
  certifications: { en: "/certifications", hi: "/hi/certifications" },
  imprint: { en: "/imprint", hi: "/hi/imprint" },
  privacy: { en: "/privacy", hi: "/hi/privacy" },
};

export const ROUTES: Route[] = (Object.keys(PATHS) as (keyof typeof PATHS)[]).flatMap((page) =>
  (["en", "hi"] as Locale[]).map((locale) => ({ page, locale }))
);

export function pathFor(page: PageId, locale: Locale): string {
  if (page === "notFound") return locale === "en" ? "/" : "/hi";
  return PATHS[page][locale];
}

export function legalHref(page: LegalPageId, locale: Locale): string {
  return pathFor(page, locale);
}

export function resolvePath(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  for (const page of Object.keys(PATHS) as (keyof typeof PATHS)[]) {
    for (const locale of ["en", "hi"] as Locale[]) {
      if (PATHS[page][locale] === path) return { page, locale };
    }
  }
  return { page: "notFound", locale: path === "/" || path.startsWith("/en/") ? "en" : "hi" };
}

export function currentRoute(): Route {
  if (typeof window === "undefined") return { page: "home", locale: "en" };
  return resolvePath(window.location.pathname);
}
