import type { Metadata } from "next";
import { asc, eq } from "drizzle-orm";
import { ArrowUpRight, Info, Landmark } from "lucide-react";
import { db } from "@/db";
import { officialLinks } from "@/db/schema";
import { ButtonLink, PageHero, Reveal, Section } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { cx } from "@/lib/utils";

export const generateMetadata = (): Promise<Metadata> => pageMeta("links");

export const dynamic = "force-dynamic";

function groupOf(category: string) {
  if (category.startsWith("edistrict") || category.startsWith("esathi")) return "edistrict";
  if (category.startsWith("pan")) return "pan";
  if (category.startsWith("uidai") || category.startsWith("myaadhaar")) return "aadhaar";
  if (category.startsWith("voters")) return "voters";
  if (category.startsWith("passport")) return "passport";
  return "other";
}

export default async function LinksPage() {
  const locale = await readLocale();
  const t = getDict(locale);
  const rows = await db.select().from(officialLinks).where(eq(officialLinks.active, true)).orderBy(asc(officialLinks.sortOrder));
  const groups = [
    { key: "edistrict", title: locale === "hi" ? "यूपी ई-डिस्ट्रिक्ट / eSathi — प्रमाण पत्र" : "UP eDistrict / eSathi — Certificates", tone: "bg-saffron-500" },
    { key: "pan", title: locale === "hi" ? "पैन कार्ड — Protean और UTIITSL" : "PAN Card — Protean and UTIITSL", tone: "bg-navy-600" },
    { key: "aadhaar", title: locale === "hi" ? "आधार — UIDAI" : "Aadhaar — UIDAI", tone: "bg-leaf-600" },
    { key: "voters", title: locale === "hi" ? "मतदाता सेवाएँ — भारत निर्वाचन आयोग" : "Voter Services — Election Commission of India", tone: "bg-navy-800" },
    { key: "passport", title: locale === "hi" ? "पासपोर्ट सेवा — विदेश मंत्रालय" : "Passport Seva — Ministry of External Affairs", tone: "bg-saffron-600" },
    { key: "other", title: locale === "hi" ? "अन्य" : "Other", tone: "bg-slate-600" },
  ];

  return (
    <>
      <PageHero eyebrow={t.nav.links} title={t.links.title} subtitle={t.links.subtitle} image="/images/janseva.jpg" imageAlt={locale === "hi" ? "ऑनलाइन आवेदन" : "Online application assistance"}>
        <ButtonLink href="/documents" variant="light">
          {t.nav.documents}
        </ButtonLink>
        <ButtonLink href="/book?type=digital" variant="saffron">
          {t.common.book}
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="mb-10 flex items-start gap-3 rounded-2xl bg-navy-50 p-4 text-sm leading-relaxed text-navy-800">
          <Info size={18} className="mt-0.5 shrink-0 text-navy-600" />
          <p>{t.links.disclaimer}</p>
        </div>
        <div className="space-y-12">
          {groups.map((g) => {
            const items = rows.filter((r) => groupOf(r.category) === g.key);
            if (!items.length) return null;
            return (
              <div key={g.key}>
                <h2 className="flex items-center gap-3 text-xl font-extrabold text-navy-900">
                  <span className={cx("h-3 w-3 rounded-full", g.tone)} />
                  {g.title}
                </h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {items.map((l, i) => (
                    <Reveal key={l.id} delay={i * 40}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className="card card-hover group flex h-full items-start gap-4 p-5" title={t.common.newTab}>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                          <Landmark size={20} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-extrabold text-navy-900 group-hover:text-saffron-700">{locale === "hi" ? l.titleHi : l.titleEn}</span>
                          <span className="mt-1 block text-sm text-slate-600">{locale === "hi" ? l.descriptionHi : l.descriptionEn}</span>
                          <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-navy-600">
                            <ArrowUpRight size={13} /> {new URL(l.url).hostname}
                          </span>
                        </span>
                      </a>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
