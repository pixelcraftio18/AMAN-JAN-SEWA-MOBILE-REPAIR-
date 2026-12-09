"use client";

import { createContext, useContext, useEffect } from "react";
import { dictionaries, type Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface LocaleContextValue {
  locale: Locale;
  t: Dict;
}

const LocaleContext = createContext<LocaleContextValue>({ locale: "en", t: dictionaries.en });

function hasCookieLocale(locale: Locale) {
  try {
    return document.cookie.split(";").some((c) => c.trim() === `sp_locale=${locale}`);
  } catch {
    return false;
  }
}

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = locale === "hi" ? dictionaries.hi : dictionaries.en;

  // Keep the chosen language active across internal link clicks even if the
  // browser blocks third-party cookies (e.g. inside an embedded preview iframe).
  useEffect(() => {
    const isHttps = window.location.protocol === "https:";
    if (!hasCookieLocale(locale)) {
      try {
        document.cookie = isHttps
          ? `sp_locale=${locale}; path=/; max-age=31536000; SameSite=None; Secure; Partitioned`
          : `sp_locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
      } catch {
        // ignore
      }
    }
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      if (locale === "en" || hasCookieLocale(locale)) return;
      const anchor = (event.target as Element | null)?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      const rawHref = anchor.getAttribute("href") ?? "";
      if (!rawHref.startsWith("/") || rawHref.startsWith("//") || rawHref.startsWith("/api/")) return;
      const dest = new URL(rawHref, window.location.origin);
      if (dest.searchParams.has("lang")) return;
      dest.searchParams.set("lang", locale);
      event.preventDefault();
      window.location.assign(`${dest.pathname}${dest.search}${dest.hash}`);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [locale]);

  return <LocaleContext.Provider value={{ locale, t }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
