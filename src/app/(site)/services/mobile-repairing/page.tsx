import type { Metadata } from "next";
import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { ArrowRight, Headphones, Info, ShieldCheck } from "lucide-react";
import { db } from "@/db";
import { repairBrands, repairIssues, services } from "@/db/schema";
import { Badge, ButtonLink, PageHero, Reveal, Section } from "@/components/ui";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { getSettings } from "@/lib/settings";
import { whatsappHref } from "@/lib/utils";

export const generateMetadata = (): Promise<Metadata> => pageMeta("mobile");

export const dynamic = "force-dynamic";

export default async function MobileRepairPage() {
  const locale = await readLocale();
  const hi = locale === "hi";
  const t = getDict(locale);
  const [settings, brands, issues, mobileServices] = await Promise.all([
    getSettings(),
    db.select().from(repairBrands).where(eq(repairBrands.active, true)).orderBy(asc(repairBrands.sortOrder)),
    db.select().from(repairIssues).where(eq(repairIssues.active, true)).orderBy(asc(repairIssues.sortOrder)),
    db.select().from(services).where(eq(services.category, "mobile")).orderBy(asc(services.sortOrder)),
  ]);
  const waUrl = whatsappHref(
    settings.whatsapp,
    hi ? "नमस्ते, मुझे मोबाइल मरम्मत के बारे में पूछना है।" : "Hello, I would like to enquire about a mobile repair.",
  );

  return (
    <>
      <PageHero
        eyebrow={t.nav.mobile}
        title={t.mobile.title}
        subtitle={t.mobile.subtitle}
        image="/images/repair.jpg"
        imageAlt={hi ? "स्मार्टफ़ोन की मरम्मत" : "Smartphone repair bench"}
      >
        <ButtonLink href="/book?type=repair" variant="saffron">
          {t.mobile.cta}
        </ButtonLink>
        <ButtonLink href={waUrl} variant="whatsapp">
          <WhatsAppIcon size={18} />
          {t.common.whatsapp}
        </ButtonLink>
        <ButtonLink href="/services/mobile-accessories" variant="light">
          <Headphones size={17} />
          {t.nav.accessories}
        </ButtonLink>
      </PageHero>

      <Section title={t.mobile.issuesTitle} tone="soft">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mobileServices
            .filter((s) => s.active)
            .map((s, i) => (
              <Reveal key={s.id} delay={i * 40}>
                <Link href={`/book?type=repair&service=${s.id}`} className="card card-hover flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-extrabold text-navy-900">{hi ? s.nameHi : s.nameEn}</h3>
                    <Badge tone="saffron">{hi ? "विशेषज्ञ मरम्मत" : "Expert repair"}</Badge>
                  </div>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{hi ? s.summaryHi : s.summaryEn}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-navy-700">
                    {t.mobile.cta} <ArrowRight size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
        </div>
        <div className="mt-6 flex items-start gap-2 rounded-xl bg-white p-4 text-sm text-slate-600 ring-1 ring-navy-100">
          <Info size={16} className="mt-0.5 shrink-0 text-saffron-600" />
          {t.mobile.priceNote}
        </div>
      </Section>

      <Section title={t.mobile.brandsTitle}>
        <div className="flex flex-wrap justify-center gap-2">
          {brands.map((b) => (
            <span key={b.id} className="chip bg-white text-navy-800 ring-1 ring-navy-200">
              {b.name}
            </span>
          ))}
        </div>
        {issues.length > 0 && (
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-navy-100">
            <table className="w-full text-sm">
              <thead className="bg-navy-50 text-left text-xs font-bold uppercase tracking-wider text-navy-700">
                <tr>
                  <th className="px-4 py-3">{t.mobile.issuesTitle}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100 bg-white">
                {issues.map((i) => (
                  <tr key={i.id}>
                    <td className="px-4 py-3 font-semibold text-navy-900">{hi ? i.nameHi : i.nameEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      <Section title={t.mobile.processTitle} tone="soft">
        <ol className="grid gap-5 md:grid-cols-3">
          {t.mobile.process.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <li className="card h-full p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 text-sm font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-navy-900">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{p.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h3 className="text-xl font-extrabold text-navy-900">{t.mobile.tipsTitle}</h3>
            <ul className="mt-4 space-y-3">
              {t.mobile.tips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-slate-700">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-leaf-600" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-pattern flex flex-col justify-center rounded-3xl p-7 text-white sm:p-8">
            <h3 className="text-2xl font-extrabold">{t.mobile.accessoriesBannerTitle}</h3>
            <p className="mt-2 text-sm text-navy-100 sm:text-base">{t.mobile.accessoriesBannerDesc}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/services/mobile-accessories" variant="saffron">
                <Headphones size={17} /> {t.mobile.accessoriesBannerCta}
              </ButtonLink>
              <ButtonLink href="/book?type=repair" variant="light">
                {t.mobile.cta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
