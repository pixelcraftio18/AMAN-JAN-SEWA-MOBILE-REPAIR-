"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cx } from "@/lib/utils";

/**
 * Back button shown at the top of every inner page/section.
 * Goes back in browser history when possible, otherwise to the fallback.
 */
export function BackButton({
  fallbackHref = "/",
  className,
  tone = "ghost",
}: {
  fallbackHref?: string;
  className?: string;
  tone?: "ghost" | "solid" | "link";
}) {
  const router = useRouter();
  const { t } = useLocale();
  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };
  const styles =
    tone === "solid"
      ? "btn btn-light btn-sm"
      : tone === "link"
        ? "inline-flex items-center gap-1.5 text-sm font-bold text-navy-700 hover:text-saffron-600"
        : "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-bold text-white/90 ring-1 ring-white/25 backdrop-blur transition hover:bg-white/10 hover:text-white";
  return (
    <button type="button" onClick={goBack} className={cx(styles, className)} aria-label={t.common.back}>
      <ArrowLeft size={16} />
      {t.common.back}
    </button>
  );
}
