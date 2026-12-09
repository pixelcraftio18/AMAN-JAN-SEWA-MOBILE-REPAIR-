import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileSearch,
  Headphones,
  IdCard,
  Landmark,
  Mail,
  MapPin,
  Navigation,
  Palette,
  Phone,
  Printer,
  ScanLine,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { db } from "@/db";
import { officialLinks, reviews, services } from "@/db/schema";
import { Badge, ButtonLink, Reveal, Section, ServiceIcon } from "@/components/ui";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { MOBILE_ACCESSORIES, TOP_AUDIO_BRANDS, TOP_PHONE_BRANDS } from "@/lib/accessories";
import { getDict } from "@/lib/i18n";
import { pageMeta, readLocale } from "@/lib/page-meta";
import { getSettings } from "@/lib/settings";
import {
  cx,
  formatHourRange,
  hoursForToday,
  isOpenNow,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  telHref,
  whatsappHref,
} from "@/lib/utils";

export const generateMetadata = () => pageMeta("home");

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const locale = await readLocale();
  const hi = locale === "hi";
  const t = getDict(locale);
  const settings = await getSettings();
  const open = isOpenNow(settings.hours);
  const today = hoursForToday(settings.hours);
  const directionsHref = mapsDirectionsUrl(settings.addressEn, settings.mapsUrl);
  const embedSrc = mapsEmbedUrl(settings.addressEn, locale);
  const waGreeting = hi
    ? "नमस्ते, मुझे अमन जन सेवा एंड मोबाइल रिपेयर में सेवा या एक्सेसरीज़ के बारे में पूछना है।"
    : "Hello, I have a question about a service or mobile accessory at Aman Jan Sewa and Mobile Repair.";
  const waHref = whatsappHref(settings.whatsapp, waGreeting);

  const [mobile, digital, approvedReviews, links] = await Promise.all([
    db.select().from(services).where(eq(services.category, "mobile")).orderBy(asc(services.sortOrder)),
    db.select().from(services).where(eq(services.category, "digital")).orderBy(asc(services.sortOrder)),
    db.select().from(reviews).where(eq(reviews.approved, true)).orderBy(reviews.createdAt).limit(12),
    db.select().from(officialLinks).where(eq(officialLinks.active, true)).orderBy(asc(officialLinks.sortOrder)),
  ]);

  const name = (s: { nameEn: string; nameHi: string }) => (hi ? s.nameHi : s.nameEn);
  const dayNames: Record<string, string> = hi
    ? { mon: "सोमवार", tue: "मंगलवार", wed: "बुधवार", thu: "गुरुवार", fri: "शुक्रवार", sat: "शनिवार", sun: "रविवार" }
    : { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const featured = [
    ...mobile.filter((s) => s.featured && s.active).slice(0, 3),
    ...digital.filter((s) => s.featured && s.active).slice(0, 3),
  ];
  const linkName = (l: { titleEn: string; titleHi: string }) => (hi ? l.titleHi : l.titleEn);
  const heroTitle = hi ? settings.heroTitleHi : settings.heroTitleEn;
  const heroSubtitle = hi ? settings.heroSubtitleHi : settings.heroSubtitleEn;

  return (
    <>
      {/* Hero */}
      <section className="hero-pattern relative overflow-hidden text-white">
        <div className="dots-pattern absolute inset-0 opacity-[0.12]" aria-hidden />
        <div className="container-x relative grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="animate-fade-up lg:col-span-7">
            <span className="chip mb-4 max-w-full bg-white/10 text-saffron-200 ring-1 ring-white/15 sm:mb-5">
              <span className={cx("h-2 w-2 shrink-0 rounded-full", open ? "bg-leaf-500" : "bg-saffron-400")} />
              <span className="truncate">{t.home.badge}</span>
            </span>
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.25rem]">
              {heroTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-100 sm:mt-5 sm:text-lg">
              {heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <ButtonLink href="/book" variant="saffron" className="px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base">
                <CalendarCheck size={18} />
                {t.common.book}
              </ButtonLink>
              <ButtonLink href={waHref} variant="whatsapp" className="px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base">
                <WhatsAppIcon size={19} />
                {t.common.whatsapp}
              </ButtonLink>
              <ButtonLink href={telHref(settings.phone)} variant="light" className="px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base">
                <Phone size={18} />
                {t.common.callNow}
              </ButtonLink>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-navy-100 sm:mt-8 sm:text-sm">
              {t.home.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-leaf-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: "120ms" }}>
            <div className="relative mx-auto max-w-md pb-4 sm:pb-0">
              <img
                src="/images/hero.jpg"
                alt={hi ? "तकनीशियन स्मार्टफ़ोन की मरम्मत करते हुए" : "Technician repairing a smartphone at the service counter"}
                width={800}
                height={600}
                className="h-60 w-full rounded-2xl object-cover shadow-2xl sm:h-80 lg:h-[410px]"
              />
              <div className="absolute -bottom-1 left-3 w-[14.5rem] rounded-xl bg-white p-3.5 text-navy-900 shadow-card sm:-bottom-5 sm:-left-6 sm:w-[15.5rem] sm:p-4">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
                  <Clock size={13} />
                  {t.common.openAllWeek}
                </p>
                <p className={cx("mt-1 text-sm font-extrabold", open ? "text-leaf-700" : "text-saffron-600")}>
                  {open ? t.common.openNow : t.common.closedNow}
                </p>
                <p className="text-xs text-slate-600 sm:text-sm">
                  {today && !today.closed ? `${t.common.opensToday} ${formatHourRange(today)}` : t.common.closed}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick actions — tidy responsive grid on mobile & desktop */}
      <section className="border-b border-navy-100 bg-white">
        <div className="container-x grid grid-cols-2 gap-2.5 py-5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
          <a
            href={telHref(settings.phone)}
            className="flex items-center gap-2.5 rounded-xl border border-navy-100 bg-white p-2.5 transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-soft sm:p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
              <Phone size={18} />
            </span>
            <span className="min-w-0 truncate text-xs font-bold text-navy-900 sm:text-sm">{t.home.quick.call}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-[#25D366]/35 bg-[#25D366]/5 p-2.5 transition hover:-translate-y-0.5 hover:border-[#25D366] hover:shadow-soft sm:p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
              <WhatsAppIcon size={19} />
            </span>
            <span className="min-w-0 truncate text-xs font-bold text-navy-900 sm:text-sm">{t.home.quick.whatsapp}</span>
          </a>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-navy-100 bg-white p-2.5 transition hover:-translate-y-0.5 hover:border-saffron-300 hover:shadow-soft sm:p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-saffron-50 text-saffron-700">
              <Navigation size={18} />
            </span>
            <span className="min-w-0 truncate text-xs font-bold text-navy-900 sm:text-sm">{t.home.quick.directions}</span>
          </a>
          <Link
            href="/services/mobile-accessories"
            className="flex items-center gap-2.5 rounded-xl border border-navy-100 bg-white p-2.5 transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-soft sm:p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
              <Headphones size={18} />
            </span>
            <span className="min-w-0 truncate text-xs font-bold text-navy-900 sm:text-sm">{t.home.quick.accessories}</span>
          </Link>
          <Link
            href="/book"
            className="flex items-center gap-2.5 rounded-xl border border-navy-100 bg-white p-2.5 transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-soft sm:p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-saffron-50 text-saffron-700">
              <CalendarDays size={18} />
            </span>
            <span className="min-w-0 truncate text-xs font-bold text-navy-900 sm:text-sm">{t.home.quick.book}</span>
          </Link>
          <Link
            href="/documents"
            className="flex items-center gap-2.5 rounded-xl border border-navy-100 bg-white p-2.5 transition hover:-translate-y-0.5 hover:border-leaf-200 hover:shadow-soft sm:p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-leaf-50 text-leaf-700">
              <FileSearch size={18} />
            </span>
            <span className="min-w-0 truncate text-xs font-bold text-navy-900 sm:text-sm">{t.home.quick.documents}</span>
          </Link>
        </div>
      </section>

      {/* Highlighted Service Categories (Mobile Repair, Jan Seva Kendra, Mobile Accessories) */}
      <Section title={t.home.servicesTitle} subtitle={t.home.servicesSubtitle} tone="soft">
        <div className="mb-8 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          <Link href="/services/mobile-repairing" className="btn btn-saffron btn-sm sm:text-sm">
            <Smartphone size={17} /> {t.nav.mobile}
          </Link>
          <Link href="/services/jan-seva-kendra" className="btn btn-green btn-sm sm:text-sm">
            <Landmark size={17} /> {t.nav.janSeva}
          </Link>
          <Link href="/services/mobile-accessories" className="btn btn-primary btn-sm sm:text-sm">
            <Headphones size={17} /> {t.nav.accessories}
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              href: "/services/mobile-repairing",
              img: "/images/repair.jpg",
              title: t.home.mobileTitle,
              desc: t.home.mobileDesc,
              items: mobile.filter((s) => s.active).slice(0, 4).map((s) => name(s)),
              cta: t.nav.mobile,
              ring: "ring-2 ring-saffron-400",
              badgeCls: "bg-saffron-500 text-white",
              checkCls: "text-saffron-600",
              btnCls: "btn-saffron",
              icon: <Smartphone size={13} />,
            },
            {
              href: "/services/jan-seva-kendra",
              img: "/images/janseva.jpg",
              title: t.home.digitalTitle,
              desc: t.home.digitalDesc,
              items: [
                ...digital.filter((s) => s.active).slice(0, 2).map((s) => name(s)),
                hi ? "आय, जाति व निवास प्रमाण पत्र" : "Income, Caste & Domicile",
                hi ? "ब्लैक-एंड-व्हाइट व कलर फोटोकॉपी" : "B&W and Colour Photocopy",
              ],
              cta: t.nav.janSeva,
              ring: "ring-2 ring-leaf-500",
              badgeCls: "bg-leaf-600 text-white",
              checkCls: "text-leaf-600",
              btnCls: "btn-green",
              icon: <Landmark size={13} />,
            },
            {
              href: "/services/mobile-accessories",
              img: "/images/accessories/covers.jpg",
              title: t.home.accessoriesTitle,
              desc: t.home.accessoriesDesc,
              items: [
                hi ? "मोबाइल कवर एवं कस्टम स्किन" : "Phone Covers & Mobile Skins",
                hi ? "9H टेम्पर्ड ग्लास (प्राइवेसी/UV)" : "9H Tempered Glasses",
                hi ? "सभी टॉप ब्रांड्स के ईयरफोन व स्पीकर" : "Top-Brand Earphones & Speakers",
                hi ? "फास्ट चार्जर एवं डेटा केबल" : "Fast Chargers & Cables",
              ],
              cta: t.nav.accessories,
              ring: "ring-2 ring-navy-700",
              badgeCls: "bg-navy-800 text-white",
              checkCls: "text-navy-700",
              btnCls: "btn-primary",
              icon: <Headphones size={13} />,
            },
          ].map((card, i) => (
            <Reveal key={card.href} delay={i * 70}>
              <Link href={card.href} className={cx("card card-hover group flex h-full flex-col overflow-hidden", card.ring)}>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={card.img}
                    alt={card.title}
                    width={800}
                    height={500}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <Badge className={cx("absolute left-3.5 top-3.5 shadow-card ring-0", card.badgeCls)}>
                    {card.icon} {card.cta}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-extrabold text-navy-900 sm:text-2xl">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {card.items.map((label) => (
                      <li key={label} className="flex items-center gap-2 rounded-lg bg-navy-50 px-3 py-2 text-sm">
                        <CheckCircle2 size={15} className={cx("shrink-0", card.checkCls)} />
                        <span className="font-semibold text-navy-800">{label}</span>
                      </li>
                    ))}
                  </ul>
                  <span className={cx("btn mt-auto w-full pt-3", card.btnCls)} style={{ marginTop: "1.25rem" }}>
                    {t.common.learnMore} <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Photocopy Highlight Strip: B&W and Colour */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="chip bg-saffron-50 text-saffron-700 ring-1 ring-saffron-200">
                <Printer size={13} /> {t.home.photocopyBadge}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-navy-900">{t.home.photocopyTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.home.photocopySubtitle}</p>
              <Link href="/services/jan-seva-kendra#photocopy" className="btn btn-outline btn-sm mt-4">
                {t.common.learnMore} <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Printer size={19} />
                </span>
                <h4 className="mt-3 text-sm font-extrabold text-navy-900">{t.home.photocopyBw}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{t.home.photocopyBwDesc}</p>
              </div>
              <div className="rounded-2xl border border-saffron-200 bg-saffron-50/70 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-saffron-500 text-white">
                  <Palette size={19} />
                </span>
                <h4 className="mt-3 text-sm font-extrabold text-navy-900">{t.home.photocopyColor}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.home.photocopyColorDesc}</p>
              </div>
              <div className="rounded-2xl border border-leaf-200 bg-leaf-50/70 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-leaf-600 text-white">
                  <ScanLine size={19} />
                </span>
                <h4 className="mt-3 text-sm font-extrabold text-navy-900">{t.home.photocopyExtra}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.home.photocopyExtraDesc}</p>
              </div>
            </div>
          </div>
        </div>

        {featured.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <Reveal key={s.id} delay={i * 40}>
                <Link
                  href={s.category === "mobile" ? "/services/mobile-repairing" : "/services/jan-seva-kendra"}
                  className="card card-hover flex h-full gap-4 p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-white">
                    <ServiceIcon name={s.icon} size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-navy-900">{name(s)}</span>
                    <span className="mt-0.5 line-clamp-2 block text-sm text-slate-600">
                      {hi ? s.summaryHi : s.summaryEn}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      {/* Mobile Accessories Photo Showcase + Top Brands */}
      <Section id="accessories" title={t.home.accessoriesSectionTitle} subtitle={t.home.accessoriesSectionSubtitle}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MOBILE_ACCESSORIES.map((item, i) => {
            const title = hi ? item.nameHi : item.nameEn;
            const desc = hi ? item.summaryHi : item.summaryEn;
            const badge = hi ? item.badgeHi : item.badgeEn;
            const itemWa = whatsappHref(
              settings.whatsapp,
              hi
                ? `नमस्ते, मुझे "${item.nameHi}" की उपलब्धता के बारे में पूछना है।`
                : `Hello, I want to ask about "${item.nameEn}" availability.`,
            );
            return (
              <Reveal key={item.slug} delay={i * 50}>
                <article className="card card-hover group flex h-full flex-col overflow-hidden">
                  <Link href={`/services/mobile-accessories#${item.slug}`} className="relative block aspect-[3/2] overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={title}
                      width={900}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <Badge className="absolute left-3 top-3 bg-navy-900/90 text-white ring-0">
                      <Sparkles size={11} className="text-saffron-300" />
                      {badge}
                    </Badge>
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-extrabold text-navy-900">{title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{desc}</p>
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-navy-50 pt-3">
                      <Link
                        href={`/services/mobile-accessories#${item.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-navy-700 hover:text-saffron-600"
                      >
                        {t.common.learnMore} <ArrowRight size={13} />
                      </Link>
                      <a
                        href={itemWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366]/10 px-2.5 py-1.5 text-xs font-bold text-[#147a3a] transition hover:bg-[#25D366] hover:text-white"
                      >
                        <WhatsAppIcon size={14} />
                        {t.accessories.enquireWhatsapp}
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Top Brands Strip */}
        <div className="mt-10 rounded-3xl border border-navy-100 bg-navy-50 p-6 sm:p-8">
          <div className="text-center">
            <h3 className="text-xl font-extrabold text-navy-900 sm:text-2xl">{t.home.brandsTitle}</h3>
            <p className="mt-1.5 text-sm text-slate-600">{t.home.brandsSubtitle}</p>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {Array.from(new Set([...TOP_AUDIO_BRANDS, ...TOP_PHONE_BRANDS.slice(0, 10)])).map((brand) => (
              <span
                key={brand}
                className="chip bg-white px-3.5 py-1.5 text-xs font-bold text-navy-900 shadow-xs ring-1 ring-navy-200"
              >
                {brand}
              </span>
            ))}
          </div>
          <div className="mt-6 text-center">
            <ButtonLink href="/services/mobile-accessories" variant="primary">
              {t.home.accessoriesCta} <ArrowRight size={16} />
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Opening Hours + Direct Google Maps Location & Directions */}
      <Section id="location" title={t.home.mapTitle} subtitle={t.home.mapSubtitle} tone="soft">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="card flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-600">
                  <Clock size={14} /> {t.home.hoursTitle}
                </p>
                <Badge tone="green">{t.common.openAllWeek}</Badge>
              </div>
              <p className={cx("mt-2 text-2xl font-extrabold", open ? "text-leaf-700" : "text-saffron-600")}>
                {open ? t.common.openNow : t.common.closedNow}
              </p>
              <ul className="mt-3 divide-y divide-navy-100">
                {settings.hours.map((h) => (
                  <li key={h.day} className={cx("flex items-center justify-between py-2 text-sm", h.closed && "text-slate-400")}>
                    <span className="font-semibold">{dayNames[h.day] ?? h.day}</span>
                    <span className="font-bold tabular-nums">{h.closed ? t.common.closed : formatHourRange(h)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-2 border-t border-navy-100 pt-4 text-sm text-slate-700">
                <p className="flex items-center gap-2">
                  <Phone size={15} className="shrink-0 text-navy-700" />
                  <a href={telHref(settings.phone)} className="font-bold text-navy-900 hover:text-saffron-600">
                    {settings.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={15} className="shrink-0 text-navy-700" />
                  <a href={`mailto:${settings.email}`} className="break-all font-semibold text-navy-800 hover:text-saffron-600">
                    {settings.email}
                  </a>
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <ButtonLink href={telHref(settings.phone)} variant="outline" className="btn-sm">
                  <Phone size={15} /> {t.common.callShort}
                </ButtonLink>
                <ButtonLink href={waHref} variant="whatsapp" className="btn-sm">
                  <WhatsAppIcon size={16} /> {t.common.whatsapp}
                </ButtonLink>
                <ButtonLink href={directionsHref} variant="saffron" className="btn-sm">
                  <Navigation size={15} /> {t.common.directions}
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <div className="card flex h-full flex-col overflow-hidden">
              <iframe
                title={t.home.mapTitle}
                src={embedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[280px] w-full flex-1 border-0 sm:min-h-[340px]"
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
          </Reveal>
        </div>
      </Section>

      {/* Documents Shortcut & How It Works */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">{t.home.howTitle}</h2>
            <ol className="mt-6 space-y-4">
              {t.home.howSteps.map((step, i) => (
                <li key={step.title} className="card flex items-start gap-4 p-4 sm:p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-saffron-500 text-sm font-extrabold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-extrabold text-navy-900">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="card h-full p-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-600">
                <IdCard size={14} /> {t.nav.documents}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-navy-900">{t.documents.title}</h3>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">{t.documents.subtitle}</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {[
                  ["pan-new", hi ? "नया पैन कार्ड" : "New PAN card"],
                  ["pan-correction", hi ? "पैन सुधार" : "PAN correction"],
                  ["aadhaar-services", hi ? "आधार सेवाएँ" : "Aadhaar services"],
                  ["income-certificate", hi ? "आय प्रमाण पत्र" : "Income certificate"],
                  ["caste-certificate", hi ? "जाति प्रमाण पत्र" : "Caste certificate"],
                  ["domicile-certificate", hi ? "निवास प्रमाण पत्र" : "Domicile certificate"],
                  ["voter-id", hi ? "मतदाता पहचान पत्र" : "Voter ID (Form 6)"],
                  ["passport", hi ? "पासपोर्ट" : "Passport"],
                ].map(([slug, label]) => (
                  <Link
                    key={slug}
                    href={`/documents?service=${slug}`}
                    className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm font-bold text-navy-800 transition hover:border-saffron-300 hover:bg-saffron-50"
                  >
                    {label} <ArrowRight size={16} className="shrink-0 text-saffron-500" />
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">{t.documents.categoryNote}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Reviews */}
      <Section title={t.home.reviewsTitle} subtitle={t.home.reviewsSubtitle} tone="soft">
        <ReviewsSection
          reviews={approvedReviews.map((r) => ({
            id: r.id,
            name: r.name,
            locality: r.locality,
            rating: r.rating,
            comment: r.comment,
          }))}
        />
      </Section>

      {/* Official links teaser */}
      <Section title={t.home.linksTitle} subtitle={t.home.linksSubtitle}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links
            .filter((l) =>
              ["edistrict", "esathi", "pan-protean", "pan-utiitsl", "uidai", "uidai-docs", "myaadhaar", "voters", "passport"].includes(
                l.category,
              ),
            )
            .map((l) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover flex items-start gap-3 p-4"
                title={t.common.newTab}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                  <IdCard size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-navy-900">{linkName(l)}</span>
                  <span className="block truncate text-xs text-slate-500">{new URL(l.url).hostname}</span>
                </span>
                <ArrowRight size={16} className="ml-auto shrink-0 text-slate-400" />
              </a>
            ))}
        </div>
        <div className="mt-8 text-center">
          <ButtonLink href="/links" variant="outline">
            {t.nav.links} <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </Section>

      {/* CTA */}
      <section className="hero-pattern py-14 text-white sm:py-20">
        <div className="container-x flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-2xl text-2xl font-extrabold tracking-tight sm:text-4xl">{t.home.ctaTitle}</h2>
          <p className="max-w-xl text-sm text-navy-100 sm:text-base">{t.home.ctaBody}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/book" variant="saffron" className="px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base">
              <CalendarCheck size={18} /> {t.common.book}
            </ButtonLink>
            <ButtonLink href={waHref} variant="whatsapp" className="px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base">
              <WhatsAppIcon size={19} /> {t.common.whatsapp}
            </ButtonLink>
            <ButtonLink href={directionsHref} variant="light" className="px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base">
              <Navigation size={18} /> {t.common.directions}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
