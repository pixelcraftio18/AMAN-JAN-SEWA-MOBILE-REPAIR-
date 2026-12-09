"use client";

import { useLocale } from "@/components/providers/LocaleProvider";

export function HeroCaption() {
  const { t } = useLocale();
  return (
    <div className="absolute -bottom-4 -left-4 hidden rounded-xl bg-white px-4 py-3 text-navy-900 shadow-card sm:block">
      <p className="text-[11px] font-bold uppercase tracking-wider text-saffron-600">
        {t.common.heroBadgeRegion}
      </p>
      <p className="text-sm font-bold">{t.common.heroBadgeSub}</p>
    </div>
  );
}
