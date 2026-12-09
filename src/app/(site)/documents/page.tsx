import type { Metadata } from "next";
import { Suspense } from "react";
import { asc, eq } from "drizzle-orm";
import { ShieldAlert } from "lucide-react";
import { db } from "@/db";
import { documentGuides, officialLinks } from "@/db/schema";
import { PageHero, Section } from "@/components/ui";
import { DocumentsExplorer } from "@/components/documents/DocumentsExplorer";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { getSettings } from "@/lib/settings";

export const generateMetadata = (): Promise<Metadata> => pageMeta("documents");

export const dynamic = "force-dynamic";

export default async function DocumentsPage() {
  const locale = await readLocale();
  const t = getDict(locale);
  const settings = await getSettings();
  const [guides, links] = await Promise.all([
    db.select().from(documentGuides).where(eq(documentGuides.active, true)).orderBy(asc(documentGuides.sortOrder)),
    db.select().from(officialLinks).orderBy(asc(officialLinks.sortOrder)),
  ]);

  return (
    <>
      <PageHero eyebrow={t.nav.documents} title={t.documents.title} subtitle={t.documents.subtitle} image="/images/janseva.jpg" />
      <Section>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-saffron-200 bg-saffron-50 p-4 text-sm text-saffron-900">
          <p className="flex max-w-3xl items-start gap-2 leading-relaxed">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-saffron-600" />
            {t.documents.categoryNote} {t.common.lastVerified}: <strong className="font-extrabold">{settings.lastVerified}</strong>
          </p>
        </div>
        <Suspense fallback={<p className="text-slate-600">{t.common.loading}</p>}>
          <DocumentsExplorer guides={guides} links={links} />
        </Suspense>
      </Section>
    </>
  );
}
