import type { Metadata } from "next";
import { CheckCircle2, Headphones, Info, Navigation, Phone, Plug, Smartphone, Sparkles } from "lucide-react";
import { Badge, ButtonLink, PageHero, Reveal, Section } from "@/components/ui";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import {
  MOBILE_ACCESSORIES,
  TOP_AUDIO_BRANDS,
  TOP_PHONE_BRANDS,
  TOP_POWER_BRANDS,
} from "@/lib/accessories";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { getSettings } from "@/lib/settings";
import { mapsDirectionsUrl, telHref, whatsappHref } from "@/lib/utils";

export const generateMetadata = (): Promise<Metadata> => pageMeta("accessories");

export const dynamic = "force-dynamic";

export default async function MobileAccessoriesPage() {
  const locale = await readLocale();
  const hi = locale === "hi";
  const t = getDict(locale);
  const settings = await getSettings();
  const directionsHref = mapsDirectionsUrl(settings.addressEn, settings.mapsUrl);
  const generalWaText = hi
    ? "नमस्ते, मुझे मोबाइल एक्सेसरीज़ (कवर / स्किन / टेम्पर्ड ग्लास / ईयरफोन / चार्जर / स्पीकर) की उपलब्धता जाननी है।"
    : "Hello, I would like to check availability of mobile accessories at Aman Jan Sewa and Mobile Repair.";

  return (
    <>
      <PageHero
        eyebrow={t.nav.accessories}
        title={t.accessories.title}
        subtitle={t.accessories.subtitle}
        image="/images/accessories/covers.jpg"
        imageAlt={hi ? "मोबाइल फोन कवर और एक्सेसरीज़" : "Mobile phone covers and accessories display"}
      >
        <ButtonLink href={whatsappHref(settings.whatsapp, generalWaText)} variant="whatsapp">
          <WhatsAppIcon size={18} />
          {t.common.whatsappChat}
        </ButtonLink>
        <ButtonLink href={directionsHref} variant="light">
          <Navigation size={17} />
          {t.common.directions}
        </ButtonLink>
      </PageHero>

      {/* Photographic Accessory Catalog */}
      <Section title={t.accessories.catalogTitle} subtitle={t.accessories.catalogSubtitle} tone="soft">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOBILE_ACCESSORIES.map((item, i) => {
            const name = hi ? item.nameHi : item.nameEn;
            const badge = hi ? item.badgeHi : item.badgeEn;
            const summary = hi ? item.summaryHi : item.summaryEn;
            const features = hi ? item.featuresHi : item.featuresEn;
            const brandsNote = hi ? item.brandsNoteHi : item.brandsNoteEn;
            const itemWaText = hi
              ? `नमस्ते, मुझे "${item.nameHi}" के बारे में जानकारी और उपलब्धता जाननी है।`
              : `Hello, I would like to enquire about "${item.nameEn}" availability.`;

            return (
              <Reveal key={item.slug} delay={i * 55}>
                <article id={item.slug} className="card card-hover group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={name}
                      width={900}
                      height={600}
                      loading={i < 3 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <Badge className="absolute left-3.5 top-3.5 bg-navy-900/90 text-white ring-0 shadow-soft">
                      <Sparkles size={12} className="text-saffron-300" />
                      {badge}
                    </Badge>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-extrabold text-navy-900">{name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{summary}</p>
                    <ul className="mt-4 space-y-2 text-sm text-navy-800">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-leaf-600" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 rounded-xl bg-navy-50 px-3.5 py-2.5 text-xs font-semibold text-navy-700">
                      {brandsNote}
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                      <span className="text-xs font-bold text-leaf-700">{t.common.availableAtShop}</span>
                      <a
                        href={whatsappHref(settings.whatsapp, itemWaText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                      >
                        <WhatsAppIcon size={15} />
                        {t.accessories.enquireWhatsapp}
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-8 flex items-start gap-2.5 rounded-2xl bg-white p-4 text-sm text-slate-600 ring-1 ring-navy-100">
          <Info size={17} className="mt-0.5 shrink-0 text-saffron-600" />
          <p>{t.accessories.stockNote}</p>
        </div>
      </Section>

      {/* Top Brands Availability */}
      <Section title={t.accessories.brandsTitle} subtitle={t.accessories.brandsSubtitle}>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-6 ring-1 ring-saffron-200">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-saffron-50 text-saffron-600">
              <Headphones size={23} />
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-navy-900">{t.accessories.audioBrandsTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{t.accessories.audioBrandsDesc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {TOP_AUDIO_BRANDS.map((brand) => (
                <span key={brand} className="chip bg-saffron-50 text-navy-900 ring-1 ring-saffron-200">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-6 ring-1 ring-leaf-200">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf-50 text-leaf-700">
              <Plug size={23} />
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-navy-900">{t.accessories.powerBrandsTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{t.accessories.powerBrandsDesc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {TOP_POWER_BRANDS.map((brand) => (
                <span key={brand} className="chip bg-leaf-50 text-navy-900 ring-1 ring-leaf-200">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-6 ring-1 ring-navy-200">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
              <Smartphone size={23} />
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-navy-900">{t.accessories.phoneBrandsTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{t.accessories.phoneBrandsDesc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {TOP_PHONE_BRANDS.map((brand) => (
                <span key={brand} className="chip bg-navy-50 text-navy-900 ring-1 ring-navy-200">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Visit / Enquire CTA */}
      <Section tone="soft" className="!pt-0">
        <div className="hero-pattern relative overflow-hidden rounded-3xl p-7 text-white sm:p-11">
          <div className="dots-pattern absolute inset-0 opacity-[0.12]" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold sm:text-3xl">{t.accessories.ctaTitle}</h2>
              <p className="mt-2 text-sm text-navy-100 sm:text-base">{t.accessories.ctaBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={whatsappHref(settings.whatsapp, generalWaText)} variant="whatsapp">
                <WhatsAppIcon size={18} />
                {t.common.whatsapp}
              </ButtonLink>
              <ButtonLink href={telHref(settings.phone)} variant="saffron">
                <Phone size={17} />
                {t.common.callNow}
              </ButtonLink>
              <ButtonLink href={directionsHref} variant="light">
                <Navigation size={17} />
                {t.common.directions}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
