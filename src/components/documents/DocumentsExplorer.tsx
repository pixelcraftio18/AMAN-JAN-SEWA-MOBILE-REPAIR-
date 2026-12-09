"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowUpRight, BookOpen, CalendarCheck, CheckCircle2, ExternalLink as LinkIcon, ListChecks, Printer, Users } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { ButtonLink } from "@/components/ui";
import { cx, formatDate } from "@/lib/utils";
import type { DocumentGuide, OfficialLink } from "@/lib/types";

export function DocumentsExplorer({ guides, links }: { guides: DocumentGuide[]; links: OfficialLink[] }) {
  const { locale, t } = useLocale();
  const params = useSearchParams();
  const initial = params.get("service") ?? "";
  const [slug, setSlug] = useState(initial || guides[0]?.slug || "");
  const guide = guides.find((g) => g.slug === slug) ?? guides[0];

  useEffect(() => {
    const requested = params.get("service");
    if (requested && guides.some((g) => g.slug === requested)) setSlug(requested);
  }, [params, guides]);

  if (!guide) {
    return <p className="text-slate-600">{t.common.loading}</p>;
  }
  const hi = locale === "hi";
  const docs = hi ? guide.documentsHi : guide.documentsEn;
  const eligibility = hi ? guide.eligibilityHi : guide.eligibilityEn;
  const instructions = hi ? guide.instructionsHi : guide.instructionsEn;
  const warnings = hi ? guide.warningsHi : guide.warningsEn;
  const related = links.filter((l) => l.active && guide.officialLinks.includes(l.category));

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <label className="label" htmlFor="guide-select">
          {t.documents.select}
        </label>
        <select id="guide-select" value={guide.slug} onChange={(e) => setSlug(e.target.value)} className="input lg:hidden">
          {guides.map((g) => (
            <option key={g.slug} value={g.slug}>
              {hi ? g.titleHi : g.titleEn}
            </option>
          ))}
        </select>
        <div className="hidden flex-col gap-2 lg:flex" role="tablist" aria-orientation="vertical">
          {guides.map((g) => (
            <button
              key={g.slug}
              type="button"
              role="tab"
              aria-selected={g.slug === guide.slug}
              onClick={() => setSlug(g.slug)}
              className={cx(
                "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-bold transition",
                g.slug === guide.slug ? "border-navy-800 bg-navy-800 text-white shadow-card" : "border-navy-100 bg-white text-navy-800 hover:border-navy-300 hover:bg-navy-50",
              )}
            >
              <span>{hi ? g.titleHi : g.titleEn}</span>
              <span className={cx("h-2 w-2 shrink-0 rounded-full", g.slug === guide.slug ? "bg-saffron-400" : "bg-navy-200")} />
            </button>
          ))}
        </div>
        <div className="mt-4 hidden rounded-2xl bg-saffron-50 p-4 text-sm leading-relaxed text-saffron-800 ring-1 ring-saffron-200 lg:block">
          <strong className="flex items-center gap-1.5 font-extrabold">
            <AlertTriangle size={14} /> {t.common.disclaimer.split(".")[0]}.
          </strong>
          <p className="mt-1">{t.common.noOtp}</p>
        </div>
      </aside>

      <article className="lg:col-span-8">
        <div key={guide.slug} className="animate-fade-up rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">{hi ? guide.titleHi : guide.titleEn}</h2>
            <button type="button" onClick={() => window.print()} className="btn btn-outline btn-sm">
              <Printer size={15} /> {t.documents.print}
            </button>
          </div>
          <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{hi ? guide.summaryHi : guide.summaryEn}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
            <span className="chip bg-leaf-50 text-leaf-700 ring-1 ring-leaf-100">
              <CheckCircle2 size={12} /> {t.common.lastVerified}: {formatDate(guide.lastVerified, locale)}
            </span>
            <span className="text-slate-500">{t.documents.categoryNote}</span>
          </div>

          <section className="mt-8">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-navy-900">
              <ListChecks size={20} className="text-saffron-600" /> {t.documents.checklist}
            </h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {docs.map((d, i) => (
                <li key={i} className="rounded-xl border border-navy-100 bg-navy-50/60 p-4">
                  <p className="flex items-start gap-2 font-bold text-navy-900">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-leaf-600" /> {d.label}
                  </p>
                  {d.note && <p className="mt-1.5 pl-6 text-sm leading-relaxed text-slate-600">{d.note}</p>}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-navy-900">
              <Users size={20} className="text-saffron-600" /> {t.documents.eligibility}
            </h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              {eligibility.map((e, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-500" /> {e}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-navy-900">
              <BookOpen size={20} className="text-saffron-600" /> {t.documents.instructions}
            </h3>
            <ol className="mt-3 space-y-3">
              {instructions.map((s, i) => (
                <li key={i} className="flex gap-3 text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-800 text-xs font-extrabold text-white">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-5">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-red-800">
              <AlertTriangle size={20} /> {t.documents.warnings}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-red-900/90">
              {warnings.map((w, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" /> {w}
                </li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section className="mt-8">
              <h3 className="flex items-center gap-2 text-lg font-extrabold text-navy-900">
                <LinkIcon size={20} className="text-saffron-600" /> {t.documents.officialLinks}
              </h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {related.map((l) => (
                  <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 rounded-xl border border-navy-100 bg-white p-3 text-sm transition hover:border-saffron-300 hover:bg-saffron-50" title={t.common.newTab}>
                    <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-saffron-600" />
                    <span>
                      <span className="block font-bold text-navy-900">{hi ? l.titleHi : l.titleEn}</span>
                      <span className="block text-xs text-slate-500">{new URL(l.url).hostname}</span>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl bg-navy-50 p-5">
            <p className="flex-1 text-sm text-navy-800">{t.documents.hint}</p>
            <ButtonLink href={`/book?type=digital`} variant="primary" className="btn-sm">
              <CalendarCheck size={15} /> {t.common.book}
            </ButtonLink>
          </div>
        </div>
      </article>
    </div>
  );
}
