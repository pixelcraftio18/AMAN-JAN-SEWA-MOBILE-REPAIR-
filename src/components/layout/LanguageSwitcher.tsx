"use client";

import { useState } from "react";
import { Languages } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cx } from "@/lib/utils";
import type { Locale } from "@/lib/types";

/**
 * Sets the locale cookie (including SameSite=None; Secure; Partitioned on HTTPS
 * so embedded preview iframes work too), saves to localStorage, calls /api/locale,
 * and reloads with ?lang= so even browsers that block all cookies switch immediately.
 */
export async function switchLanguage(next: Locale) {
  if (typeof window === "undefined") return;
  const isHttps = window.location.protocol === "https:";
  try {
    document.cookie = isHttps
      ? `sp_locale=${next}; path=/; max-age=31536000; SameSite=None; Secure; Partitioned`
      : `sp_locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // ignore cookie errors in restricted contexts
  }
  try {
    window.localStorage.setItem("sp_locale", next);
  } catch {
    // ignore storage errors in private browsing
  }
  try {
    await fetch("/api/locale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: next }),
      cache: "no-store",
    });
  } catch {
    // fallback handled by ?lang= query parameter via proxy
  }
  const url = new URL(window.location.href);
  url.searchParams.set("lang", next);
  window.location.assign(`${url.pathname}${url.search}${url.hash}`);
}

export function LanguageSwitcher({
  className,
  tone = "dark",
  compact = false,
}: {
  className?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const { locale } = useLocale();
  const [switching, setSwitching] = useState(false);
  const isDark = tone === "dark";

  const handleSelect = (next: Locale) => {
    if (next === locale || switching) return;
    setSwitching(true);
    void switchLanguage(next);
  };

  return (
    <div
      className={cx(
        "inline-flex shrink-0 items-center gap-0.5 rounded-full p-0.5",
        isDark ? "border border-white/25 bg-white/10" : "border border-navy-200 bg-navy-50/70",
        className,
      )}
      role="group"
      aria-label="Language / भाषा"
    >
      {!compact && (
        <Languages
          size={13}
          className={cx("ml-2 mr-0.5 hidden shrink-0 sm:block", isDark ? "text-saffron-300" : "text-navy-600")}
          aria-hidden
        />
      )}
      {(["en", "hi"] as Locale[]).map((l) => (
        <button
          key={l}
          type="button"
          disabled={switching}
          onClick={() => handleSelect(l)}
          aria-pressed={locale === l}
          className={cx(
            "cursor-pointer rounded-full px-2.5 py-0.5 text-[11.5px] font-extrabold transition sm:px-3 sm:py-1 sm:text-xs",
            locale === l
              ? isDark
                ? "bg-white text-navy-900 shadow-sm"
                : "bg-navy-800 text-white shadow-sm"
              : isDark
                ? "text-white hover:bg-white/15"
                : "text-navy-800 hover:bg-navy-100",
          )}
        >
          {l === "en" ? "EN" : "हिंदी"}
        </button>
      ))}
    </div>
  );
}
