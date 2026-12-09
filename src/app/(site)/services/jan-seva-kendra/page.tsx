import type { Metadata } from "next";
import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { ArrowRight, Info, Palette, Printer, ScanLine } from "lucide-react";
import { db } from "@/db";
import { services } from "@/db/schema";
import { ButtonLink, PageHero, Reveal, Section, ServiceIcon } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";

export const generateMetadata = (): Promise<Metadata> => pageMeta("janSeva");

export const dynamic = "force-dynamic";

type GroupKey = "identity" | "certificates" | "civic" | "shop";

const GROUPS: Record<GroupKey, string[]> = {
  identity: ["pan-card-application", "pan-correction", "aadhaar-services"],
  certificates: ["income-certificate", "caste-certificate", "domicile-certificate", "government-forms"],
  civic: ["voter-services", "passport-assistance", "scheme-applications"],
  shop: ["bw-photocopy", "colour-photocopy", "printing-scanning"],
};

const GROUP_ORDER: GroupKey[] = ["identity", "certificates", "civic", "shop"];

export default async function JanSevaPage() {
  const locale = await readLocale();
  const hi = locale === "hi";
  const t = getDict(locale);
  const rows = await db.select().from(services).where(eq(services.category, "digital")).orderBy(asc(services.sortOrder));
  const active = rows.filter((r) => r.active);
  const grouped: Array<{ key: GroupKey; items: typeof active }> = GROUP_ORDER.map((key) => ({
    key,
    items: active.filter((s) => GROUPS[key].includes(s.slug)),
  }));
  const rest = active.filter((s) => !GROUP_ORDER.some((k) => GROUPS[k].includes(s.slug)));
  grouped[grouped.length - 1].items.push(...rest);

  return (
    <>
      <PageHero
        eyebrow={t.nav.janSeva}
        title={t.janSeva.title}
        subtitle={t.janSeva.subtitle}
        image="/images/janseva.jpg"
        imageAlt={hi ? "ग्राहक को ऑनलाइन फॉर्म भरने में सहायता" : "Helping a customer with an online form"}
      >
        <ButtonLink href="/book?type=digital" variant="saffron">
          {t.janSeva.cta}
        </ButtonLink>
        <ButtonLink href="/documents" variant="light">
          {t.janSeva.docsCta}
        </ButtonLink>
      </PageHero>

      <Section className="!pb-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-saffron-200 bg-saffron-50 p-5 text-sm leading-relaxed text-saffron-900">
            <Info size={20} className="mt-0.5 shrink-0 text-saffron-600" />
            <p>
              <strong className="font-extrabold">{t.janSeva.noteTitle}: </strong>
              {t.janSeva.note}
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-leaf-200 bg-leaf-50 p-5 text-sm leading-relaxed text-leaf-800">
            <Printer size={20} className="mt-0.5 shrink-0 text-leaf-700" />
            <p>
              <strong className="font-extrabold">{t.janSeva.photocopyHighlightTitle}: </strong>
              {t.janSeva.photocopyHighlightDesc}
            </p>
          </div>
        </div>
      </Section>

      {grouped.map(
        (group, gi) =>
          group.items.length > 0 && (
            <Section
              key={group.key}
              id={group.key === "shop" ? "photocopy" : group.key}
              tone={gi % 2 === 0 ? "soft" : "white"}
              title={t.janSeva.groups[group.key].title}
              subtitle={t.janSeva.groups[group.key].desc}
            >
              {group.key === "shop" && (
                <div className="mb-6 flex flex-wrap justify-center gap-2.5">
                  <span className="chip bg-navy-900 px-3.5 py-1.5 text-white">
                    <Printer size={13} /> {t.home.photocopyBw}
                  </span>
                  <span className="chip bg-saffron-500 px-3.5 py-1.5 text-white">
                    <Palette size={13} /> {t.home.photocopyColor}
                  </span>
                  <span className="chip bg-leaf-600 px-3.5 py-1.5 text-white">
                    <ScanLine size={13} /> {t.home.photocopyExtra}
                  </span>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((s, i) => (
                  <Reveal key={s.id} delay={i * 40}>
                    <Link href={`/book?type=digital&service=${s.id}`} className="card card-hover flex h-full gap-4 p-5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                        <ServiceIcon name={s.icon} />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="font-bold text-navy-900">{hi ? s.nameHi : s.nameEn}</span>
                        <span className="mt-1 text-sm leading-relaxed text-slate-600">
                          {hi ? s.summaryHi : s.summaryEn}
                        </span>
                        <span className="mt-auto flex items-center justify-between gap-2 pt-3 text-sm">
                          <span className="text-xs font-extrabold text-leaf-700">
                            {group.key === "shop"
                              ? t.common.availableAtShop
                              : hi
                                ? "जन सेवा केंद्र"
                                : "Jan Seva Kendra"}
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold text-navy-700">
                            {t.common.bookShort} <ArrowRight size={14} />
                          </span>
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </Section>
          ),
      )}

      <Section tone="navy" title={t.home.howTitle}>
        <ol className="grid gap-5 md:grid-cols-3">
          {t.home.howSteps.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron-500 font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-extrabold">{s.title}</h3>
              <p className="mt-1 text-sm text-navy-100">{s.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/links" variant="light">
            {t.nav.links}
          </ButtonLink>
          <ButtonLink href="/services/mobile-accessories" variant="saffron">
            {t.nav.accessories}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
