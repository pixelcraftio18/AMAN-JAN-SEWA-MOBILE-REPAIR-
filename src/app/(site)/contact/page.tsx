import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { Badge, ButtonLink, PageHero, Section } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { getSettings } from "@/lib/settings";
import { formatHourRange, mapsDirectionsUrl, mapsEmbedUrl, telHref, whatsappHref } from "@/lib/utils";

export const generateMetadata = (): Promise<Metadata> => pageMeta("contact");

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const locale = await readLocale();
  const hi = locale === "hi";
  const t = getDict(locale);
  const settings = await getSettings();
  const directionsHref = mapsDirectionsUrl(settings.addressEn, settings.mapsUrl);
  const mapEmbed = mapsEmbedUrl(settings.addressEn, locale);
  const waHref = whatsappHref(
    settings.whatsapp,
    hi
      ? "नमस्ते, मुझे अमन जन सेवा एंड मोबाइल रिपेयर से संपर्क करना है।"
      : "Hello, I would like to contact Aman Jan Sewa and Mobile Repair.",
  );
  const days: Record<string, string> = hi
    ? { mon: "सोमवार", tue: "मंगलवार", wed: "बुधवार", thu: "गुरुवार", fri: "शुक्रवार", sat: "शनिवार", sun: "रविवार" }
    : { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };

  return (
    <>
      <PageHero
        eyebrow={t.nav.contact}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        image="/images/about.jpg"
        imageAlt={hi ? "अमन जन सेवा एंड मोबाइल रिपेयर दुकान" : "Aman Jan Sewa and Mobile Repair shop"}
      >
        <ButtonLink href={telHref(settings.phone)} variant="saffron">
          <Phone size={18} /> {t.common.callNow}
        </ButtonLink>
        <ButtonLink href={waHref} variant="whatsapp">
          <WhatsAppIcon size={19} /> {t.common.whatsapp}
        </ButtonLink>
        <ButtonLink href={directionsHref} variant="light">
          <Navigation size={17} /> {t.common.directions}
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <ContactForm />
          </div>
          <div className="order-1 space-y-4 lg:order-2 lg:col-span-7">
            <div className="card overflow-hidden">
              <iframe
                title={t.contact.mapTitle}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 sm:h-80"
                allowFullScreen
              />
              <div className="flex flex-col gap-3 border-t border-navy-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <p className="flex items-start gap-2 text-sm text-slate-700">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-saffron-600" />
                  <span>{hi ? settings.addressHi : settings.addressEn}</span>
                </p>
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm shrink-0"
                >
                  <Navigation size={15} /> {t.common.openInMaps}
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <InfoTile
                icon={<Phone size={18} />}
                iconCls="bg-navy-50 text-navy-700"
                label={t.contact.phone}
                value={settings.phone}
                href={telHref(settings.phone)}
              />
              <InfoTile
                icon={<WhatsAppIcon size={20} />}
                iconCls="bg-[#25D366] text-white"
                label={t.contact.whatsappLabel}
                value={`+91 ${settings.whatsapp.replace(/\D/g, "").slice(-10)}`}
                href={waHref}
              />
              <InfoTile
                icon={<Mail size={18} />}
                iconCls="bg-saffron-50 text-saffron-700"
                label={t.contact.email}
                value={settings.email}
                href={`mailto:${settings.email}`}
              />
            </div>

            <div className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-extrabold text-navy-900">
                  <Clock size={18} className="text-saffron-600" /> {t.contact.hoursLabel}
                </h3>
                <Badge tone="green">{t.common.openAllWeek}</Badge>
              </div>
              <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                {settings.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-3 rounded-lg bg-navy-50 px-3 py-2">
                    <span className="font-semibold text-navy-800">{days[h.day]}</span>
                    <span className="font-bold tabular-nums">{h.closed ? t.common.closed : formatHourRange(h)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function InfoTile({
  icon,
  iconCls,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  iconCls: string;
  label: string;
  value: string;
  href: string;
}) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="card card-hover p-4"
    >
      <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconCls}`}>{icon}</span>
      <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-0.5 break-all text-sm font-bold text-navy-900">{value}</p>
    </a>
  );
}
