import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { getDict } from "@/lib/i18n";
import { telHref, whatsappHref } from "@/lib/utils";
import type { Locale, SiteSettings } from "@/lib/types";

/** Floating WhatsApp button (desktop) + sticky Call / WhatsApp / Book bar (mobile & tablet). */
export function FloatingActions({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const t = getDict(locale);
  const waText =
    locale === "hi"
      ? "नमस्ते, मुझे अमन जन सेवा एंड मोबाइल रिपेयर में एक सेवा के बारे में पूछना है।"
      : "Hello, I have a question about a service at Aman Jan Sewa and Mobile Repair.";
  const waUrl = whatsappHref(settings.whatsapp, waText);

  return (
    <>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsappChat}
        title={`${t.common.whatsappChat} (+91 ${settings.whatsapp.replace(/\D/g, "").slice(-10)})`}
        className="group fixed bottom-6 left-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.75)] ring-2 ring-white transition duration-200 hover:scale-105 hover:bg-[#1da851] hover:pr-5 lg:inline-flex"
      >
        <WhatsAppIcon size={28} />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-extrabold transition-all duration-200 group-hover:max-w-[10rem]">
          {t.common.whatsapp}
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-navy-100 bg-white/95 px-2.5 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-6px_20px_-10px_rgba(10,31,68,0.2)] backdrop-blur lg:hidden">
        <a href={telHref(settings.phone)} className="btn btn-primary btn-sm min-w-0 !px-2 text-xs sm:text-[13px]">
          <Phone size={15} className="shrink-0" />
          <span className="truncate">{t.common.callShort}</span>
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.common.whatsappChat}
          className="btn btn-whatsapp btn-sm min-w-0 !px-2 text-xs sm:text-[13px]"
        >
          <WhatsAppIcon size={17} />
          <span className="truncate">{t.common.whatsapp}</span>
        </a>
        <Link href="/book" className="btn btn-saffron btn-sm min-w-0 !px-2 text-xs sm:text-[13px]">
          <CalendarCheck size={15} className="shrink-0" />
          <span className="truncate">{t.common.bookShort}</span>
        </Link>
      </div>
    </>
  );
}
