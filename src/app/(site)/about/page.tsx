import type { Metadata } from "next";
import { HandCoins, Landmark, Languages, Navigation, ShieldCheck } from "lucide-react";
import { Badge, ButtonLink, PageHero, Reveal, Section } from "@/components/ui";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { getSettings } from "@/lib/settings";
import { mapsDirectionsUrl, telHref, whatsappHref } from "@/lib/utils";

export const generateMetadata = (): Promise<Metadata> => pageMeta("about");

export const dynamic = "force-dynamic";

const VALUE_ICONS = [HandCoins, ShieldCheck, Landmark, Languages];

export default async function AboutPage() {
  const locale = await readLocale();
  const hi = locale === "hi";
  const t = getDict(locale);
  const settings = await getSettings();
  const paragraphs = hi ? settings.aboutHi : settings.aboutEn;
  const directionsHref = mapsDirectionsUrl(settings.addressEn, settings.mapsUrl);

  return (
    <>
      <PageHero
        eyebrow={t.nav.about}
        title={t.about.title}
        subtitle={t.about.subtitle}
        image="/images/about.jpg"
        imageAlt={hi ? "दुकान के स्वामी काउंटर पर" : "Owner at the shop counter"}
      >
        <ButtonLink href="/book" variant="saffron">
          {t.common.book}
        </ButtonLink>
        <ButtonLink href="/contact" variant="light">
          {t.nav.contact}
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="prose-navy space-y-5 text-base sm:text-[17px] lg:col-span-7">
            {paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-lg font-semibold leading-relaxed text-navy-900 sm:text-xl" : undefined}>
                {p}
              </p>
            ))}
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="navy">{hi ? "मोबाइल मरम्मत" : "Mobile repairing"}</Badge>
              <Badge tone="saffron">{hi ? "मोबाइल एक्सेसरीज़" : "Mobile accessories"}</Badge>
              <Badge tone="green">{hi ? "जन सेवा केंद्र" : "Jan Seva Kendra"}</Badge>
              <Badge tone="slate">{hi ? "ब्लैक-एंड-व्हाइट व कलर फोटोकॉपी" : "B&W & Colour Photocopy"}</Badge>
              <Badge tone="navy">{hi ? "पूरे 7 दिन खुला" : "Open all 7 days"}</Badge>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="card sticky top-28 p-6">
              <h3 className="text-lg font-extrabold text-navy-900">{t.footer.contact}</h3>
              <address className="mt-3 space-y-1.5 text-sm not-italic leading-relaxed text-slate-600">
                <p>{hi ? settings.addressHi : settings.addressEn}</p>
                <p>
                  <a href={telHref(settings.phone)} className="font-bold text-navy-900 hover:text-saffron-600">
                    {settings.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${settings.email}`} className="break-all font-semibold text-navy-800 hover:text-saffron-600">
                    {settings.email}
                  </a>
                </p>
              </address>
              <div className="mt-4 flex flex-wrap gap-2">
                <ButtonLink href={directionsHref} variant="outline" className="btn-sm">
                  <Navigation size={14} /> {t.common.directions}
                </ButtonLink>
                <ButtonLink href={whatsappHref(settings.whatsapp)} variant="whatsapp" className="btn-sm">
                  <WhatsAppIcon size={15} /> {t.common.whatsapp}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title={t.about.valuesTitle} tone="soft">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.values.map((v, i) => {
            const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
            return (
              <Reveal key={v.title} delay={i * 70}>
                <div className="card h-full p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="hero-pattern relative overflow-hidden rounded-3xl p-7 text-white sm:p-12">
          <div className="dots-pattern absolute inset-0 opacity-[0.12]" aria-hidden />
          <div className="relative grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">{t.about.documentsTitle}</h2>
              <p className="mt-3 text-navy-100">{t.about.documentsDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ButtonLink href="/documents" variant="saffron">
                {t.about.documentsCta}
              </ButtonLink>
              <ButtonLink href="/services/mobile-accessories" variant="light">
                {t.nav.accessories}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
