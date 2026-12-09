import Link from "next/link";
import { Clock, Mail, MapPin, Navigation, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { getDict } from "@/lib/i18n";
import { cx, formatHourRange, mapsDirectionsUrl, telHref, whatsappHref } from "@/lib/utils";
import type { Locale, SiteSettings } from "@/lib/types";

const DAY_LABELS: Record<Locale, Record<string, string>> = {
  en: { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" },
  hi: { mon: "सोम", tue: "मंगल", wed: "बुध", thu: "गुरु", fri: "शुक्र", sat: "शनि", sun: "रवि" },
};

export function Footer({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const t = getDict(locale);
  const days = DAY_LABELS[locale];
  const businessName = locale === "en" ? settings.businessNameEn : settings.businessNameHi;
  const directionsHref = mapsDirectionsUrl(settings.addressEn, settings.mapsUrl);
  const waText =
    locale === "hi"
      ? "नमस्ते, मुझे एक सेवा या एक्सेसरीज़ के बारे में पूछना है।"
      : "Hello, I have a question about a service or accessory.";
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services/mobile-repairing", label: t.nav.mobile },
    { href: "/services/mobile-accessories", label: t.nav.accessories },
    { href: "/services/jan-seva-kendra", label: t.nav.janSeva },
    { href: "/documents", label: t.nav.documents },
    { href: "/links", label: t.nav.links },
    { href: "/book", label: t.nav.book },
    { href: "/contact", label: t.nav.contact },
  ];
  return (
    <footer className="bg-navy-950 pb-20 text-navy-100 lg:pb-0">
      <div className="container-x grid gap-10 py-12 sm:py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <Logo className="h-11 w-11" />
            <span className="text-base font-extrabold text-white">{businessName}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-200">{t.footer.about}</p>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-white/5 p-3 text-xs leading-relaxed text-navy-200">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-leaf-500" />
            {t.common.noOtp}
          </p>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-300">{t.footer.quickLinks}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-navy-100 transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-300">{t.footer.contact}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-saffron-400" />
              <span>{locale === "en" ? settings.addressEn : settings.addressHi}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-saffron-400" />
              <a href={telHref(settings.phone)} className="hover:text-white">
                {settings.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <WhatsAppIcon size={16} className="text-[#25D366]" />
              <a
                href={whatsappHref(settings.whatsapp, waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {t.common.whatsapp}: +91 {settings.whatsapp.replace(/\D/g, "").slice(-10)}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-saffron-400" />
              <a href={`mailto:${settings.email}`} className="break-all hover:text-white">
                {settings.email}
              </a>
            </li>
            <li className="pt-1">
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-saffron-300 underline-offset-4 hover:underline"
              >
                <Navigation size={14} />
                {t.common.directions} →
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-saffron-300">
            <Clock size={14} />
            {t.footer.hours}
          </h3>
          <p className="mt-2 text-xs font-semibold text-leaf-200">{t.common.openAllWeek}</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {settings.hours.map((h) => (
              <li key={h.day} className={cx("flex justify-between gap-4", h.closed && "text-navy-300")}>
                <span>{days[h.day] ?? h.day}</span>
                <span className="font-semibold tabular-nums">{h.closed ? t.common.closed : formatHourRange(h)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-navy-300 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">
            {t.footer.disclaimer} {t.footer.verified}: {settings.lastVerified}.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <Link href="/privacy" className="hover:text-white">
              {t.footer.privacy}
            </Link>
            <Link href="/admin" className="hover:text-white">
              {t.footer.admin}
            </Link>
            <span>
              © {new Date().getFullYear()} {businessName}. {t.footer.rights}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
