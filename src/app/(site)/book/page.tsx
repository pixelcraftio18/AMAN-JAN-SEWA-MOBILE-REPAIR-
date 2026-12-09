import type { Metadata } from "next";
import { asc, eq } from "drizzle-orm";
import { Suspense } from "react";
import { db } from "@/db";
import { repairBrands, repairIssues, services } from "@/db/schema";
import { PageHero, Section } from "@/components/ui";
import { BookingForm } from "@/components/forms/BookingForm";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";

export const generateMetadata = (): Promise<Metadata> => pageMeta("book");

export const dynamic = "force-dynamic";

export default async function BookPage() {
  const locale = await readLocale();
  const t = getDict(locale);
  const [servicesRows, brands, issues] = await Promise.all([
    db
      .select()
      .from(services)
      .where(eq(services.category, "digital"))
      .orderBy(asc(services.sortOrder)),
    db.select().from(repairBrands).where(eq(repairBrands.active, true)).orderBy(asc(repairBrands.sortOrder)),
    db.select().from(repairIssues).where(eq(repairIssues.active, true)).orderBy(asc(repairIssues.sortOrder)),
  ]);

  return (
    <>
      <PageHero eyebrow={t.nav.book} title={t.book.title} subtitle={t.book.subtitle} image="/images/about.jpg" imageAlt={locale === "hi" ? "सेवा काउंटर" : "Service counter"} />
      <Section>
        <Suspense fallback={<p className="text-slate-600">{t.common.loading}</p>}>
          <BookingForm
            services={servicesRows.filter((s) => s.active).map((s) => ({ id: s.id, nameEn: s.nameEn, nameHi: s.nameHi, price: s.price, priceNoteEn: s.priceNoteEn, priceNoteHi: s.priceNoteHi }))}
            brands={brands.map((b) => ({ id: b.id, name: b.name }))}
            issues={issues.map((i) => ({ id: i.id, nameEn: i.nameEn, nameHi: i.nameHi, defaultPrice: i.defaultPrice }))}
          />
        </Suspense>
      </Section>
    </>
  );
}
