"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Logo } from "@/components/layout/Logo";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { cx, telHref, whatsappHref } from "@/lib/utils";

export function Header({
  phone,
  whatsapp,
  businessNameEn,
  businessNameHi,
  announcement,
}: {
  phone: string;
  whatsapp: string;
  businessNameEn: string;
  businessNameHi: string;
  announcement: string;
}) {
  const { locale, t } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const moreRef = useRef<HTMLDetailsElement>(null);

  const primary = [
    { href: "/", label: t.nav.home },
    { href: "/services/mobile-repairing", label: t.nav.mobile },
    { href: "/services/mobile-accessories", label: t.nav.accessories },
    { href: "/services/jan-seva-kendra", label: t.nav.janSeva },
    { href: "/book", label: t.nav.book },
    { href: "/contact", label: t.nav.contact },
  ];
  const secondary = [
    { href: "/about", label: t.nav.about },
    { href: "/documents", label: t.nav.documents },
    { href: "/links", label: t.nav.links },
  ];
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const waMessage =
    locale === "hi"
      ? "नमस्ते, मुझे अमन जन सेवा एंड मोबाइल रिपेयर से जानकारी चाहिए।"
      : "Hello, I would like to enquire at Aman Jan Sewa and Mobile Repair.";

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy-900 text-[11.5px] text-navy-100 sm:text-[13px]">
        <div className="container-x flex items-center justify-between gap-2 py-1.5 sm:gap-3">
          <p className="min-w-0 truncate">{announcement}</p>
          <LanguageSwitcher tone="dark" />
        </div>
      </div>
      <div className="border-b border-navy-100 bg-white/95 shadow-[0_1px_0_rgba(10,31,68,0.04)] backdrop-blur">
        <div className="container-x flex h-16 items-center gap-2 sm:h-[72px] sm:gap-3">
          <Link href="/" className="flex min-w-0 shrink items-center gap-2.5 sm:gap-3">
            <Logo className="h-9 w-9 sm:h-11 sm:w-11" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-extrabold text-navy-900 sm:text-[15px]">
                {locale === "en" ? businessNameEn : businessNameHi}
              </span>
              <span className="block truncate text-[10.5px] font-semibold text-navy-600 sm:text-[11px]">
                {locale === "en"
                  ? "Mobile Repair · Accessories · Jan Seva Kendra"
                  : "मोबाइल मरम्मत · एक्सेसरीज़ · जन सेवा केंद्र"}
              </span>
            </span>
          </Link>

          <nav className="ml-auto hidden shrink-0 items-center gap-0.5 xl:flex" aria-label="Main">
            {primary.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cx(
                  "whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-semibold transition",
                  active(l.href)
                    ? "bg-navy-50 text-navy-900 ring-1 ring-navy-100"
                    : "text-navy-800 hover:bg-navy-50 hover:text-navy-600",
                )}
              >
                {l.label}
              </Link>
            ))}
            <details ref={moreRef} className="group relative">
              <summary
                className={cx(
                  "flex cursor-pointer list-none items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-semibold transition",
                  secondary.some((s) => active(s.href))
                    ? "bg-navy-50 text-navy-900 ring-1 ring-navy-100"
                    : "text-navy-800 hover:bg-navy-50",
                )}
              >
                {locale === "en" ? "More" : "और"}
                <ChevronDown size={14} className="transition group-open:rotate-180" />
              </summary>
              <div className="invisible absolute right-0 top-full z-50 mt-1 w-60 translate-y-1 rounded-xl border border-navy-100 bg-white p-2 opacity-0 shadow-card transition group-open:visible group-open:translate-y-0 group-open:opacity-100">
                {secondary.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => moreRef.current?.removeAttribute("open")}
                    className={cx(
                      "block rounded-lg px-3 py-2.5 text-sm font-semibold",
                      active(l.href) ? "bg-navy-50 text-navy-900" : "text-navy-800 hover:bg-navy-50",
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
                <div className="mt-1 border-t border-navy-100 px-3 py-2.5">
                  <LanguageSwitcher tone="light" className="w-full justify-center" />
                </div>
              </div>
            </details>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 xl:ml-2">
            <a
              href={whatsappHref(whatsapp, waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.common.whatsappChat}
              title={t.common.whatsappChat}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366] text-white shadow-sm transition hover:bg-[#1da851] sm:h-9 sm:w-9"
            >
              <WhatsAppIcon size={19} />
            </a>
            <a href={telHref(phone)} className="btn btn-primary btn-sm hidden sm:inline-flex">
              <Phone size={15} />
              {t.common.callShort}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-navy-200 text-navy-900 transition hover:bg-navy-50 xl:hidden"
              aria-label={t.common.menu}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-7rem)] animate-fade-up overflow-y-auto border-t border-navy-100 bg-white shadow-lg xl:hidden">
          <div className="container-x flex flex-col py-3">
            {[...primary, ...secondary].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cx(
                  "rounded-lg px-3 py-2.5 text-[15px] font-semibold transition",
                  active(l.href) ? "bg-navy-50 text-navy-900" : "text-navy-800 hover:bg-navy-50",
                )}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={telHref(phone)} className="btn btn-primary btn-sm">
                <Phone size={16} />
                {t.common.callShort}
              </a>
              <a
                href={whatsappHref(whatsapp, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <WhatsAppIcon size={17} />
                {t.common.whatsapp}
              </a>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-navy-50 px-3 py-2">
              <span className="text-xs font-bold text-navy-800">{t.common.language}</span>
              <LanguageSwitcher tone="light" compact />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
