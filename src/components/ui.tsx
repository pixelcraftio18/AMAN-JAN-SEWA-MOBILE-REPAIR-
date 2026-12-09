import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import {
  ArrowUpRight,
  BatteryCharging,
  Camera,
  CreditCard,
  Droplets,
  FilePenLine,
  FileText,
  Fingerprint,
  Globe,
  GraduationCap,
  HardDrive,
  Headphones,
  Home,
  IdCard,
  Landmark,
  Layers,
  Palette,
  Plug,
  Printer,
  ReceiptIndianRupee,
  ScrollText,
  Settings2,
  ShieldCheck,
  Signal,
  Smartphone,
  Sparkles,
  Speaker,
  Stamp,
  Star,
  Thermometer,
  Volume2,
  Vote,
  type LucideProps,
} from "lucide-react";
import { BackButton } from "@/components/layout/BackButton";
import { HeroCaption } from "@/components/layout/HeroCaption";
import { cx } from "@/lib/utils";

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
  tone = "white",
}: {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  tone?: "white" | "soft" | "navy";
}) {
  return (
    <section
      id={id}
      className={cx(
        "py-12 sm:py-16 lg:py-20",
        tone === "soft" && "bg-navy-50",
        tone === "navy" && "hero-pattern text-white",
        className,
      )}
    >
      <div className="container-x">
        {title && (
          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
            <h2 className={cx("text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl", tone === "navy" ? "text-white" : "text-navy-900")}>
              {title}
            </h2>
            {subtitle && (
              <p className={cx("mt-3 text-sm leading-relaxed sm:text-base lg:text-lg", tone === "navy" ? "text-navy-100" : "text-slate-600")}>
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-pattern relative overflow-hidden text-white">
      <div className="dots-pattern absolute inset-0 opacity-[0.12]" aria-hidden />
      <div className="container-x relative grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="animate-fade-up lg:col-span-7">
          <div className="mb-4 sm:mb-5">
            <BackButton />
          </div>
          {eyebrow && (
            <span className="chip mb-4 bg-white/10 text-saffron-200 ring-1 ring-white/15 sm:mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron-400" />
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-100 sm:mt-5 sm:text-lg">{subtitle}</p>}
          {children && <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">{children}</div>}
        </div>
        {image && (
          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: "120ms" }}>
            <div className="relative mx-auto max-w-md">
              <img
                src={image}
                alt={imageAlt ?? ""}
                width={800}
                height={600}
                className="h-56 w-full rounded-2xl object-cover shadow-2xl sm:h-72 lg:h-[380px]"
              />
              <HeroCaption />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export type ButtonVariant = "primary" | "saffron" | "green" | "whatsapp" | "outline" | "light";

export function btnClass(variant: ButtonVariant = "primary", className?: string) {
  return cx("btn", `btn-${variant}`, className);
}

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className,
  external,
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const isHttp = /^https?:\/\//i.test(href);
  const isScheme = /^(tel|mailto|whatsapp):/i.test(href);
  if (external || isHttp) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={btnClass(variant, className)}>
        {children}
      </a>
    );
  }
  if (isScheme) {
    return (
      <a href={href} className={btnClass(variant, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={btnClass(variant, className)}>
      {children}
    </Link>
  );
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cx("inline-flex items-center gap-1.5 font-semibold text-navy-700 underline-offset-4 hover:text-saffron-600 hover:underline", className)}>
      {children}
      <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

export function Badge({ children, tone = "navy", className }: { children: ReactNode; tone?: "navy" | "saffron" | "green" | "slate" | "red"; className?: string }) {
  const tones = {
    navy: "bg-navy-50 text-navy-800 ring-1 ring-navy-100",
    saffron: "bg-saffron-50 text-saffron-700 ring-1 ring-saffron-200",
    green: "bg-leaf-50 text-leaf-700 ring-1 ring-leaf-100",
    slate: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
    red: "bg-red-50 text-red-700 ring-1 ring-red-200",
  };
  return <span className={cx("chip", tones[tone], className)}>{children}</span>;
}

export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-0.5", className)} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={16} className={i <= value ? "fill-saffron-500 text-saffron-500" : "fill-slate-200 text-slate-200"} />
      ))}
    </span>
  );
}

const ICONS: Record<string, ComponentType<LucideProps>> = {
  Smartphone,
  BatteryCharging,
  Plug,
  Settings2,
  Droplets,
  Camera,
  Volume2,
  Signal,
  Layers,
  HardDrive,
  Thermometer,
  CreditCard,
  FilePenLine,
  Fingerprint,
  ReceiptIndianRupee,
  ScrollText,
  Home,
  FileText,
  Vote,
  Globe,
  GraduationCap,
  Printer,
  Palette,
  Headphones,
  Speaker,
  ShieldCheck,
  IdCard,
  Landmark,
  Stamp,
  Sparkles,
};

export function ServiceIcon({ name, className, size = 22 }: { name: string; className?: string; size?: number }) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon size={size} className={className} aria-hidden />;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cx("animate-fade-up", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeading({ title, subtitle, tone = "light" }: { title: string; subtitle?: string; tone?: "light" | "dark" }) {
  return (
    <div className="mb-8 max-w-3xl">
      <h2 className={cx("text-2xl font-extrabold tracking-tight sm:text-3xl", tone === "dark" ? "text-white" : "text-navy-900")}>{title}</h2>
      {subtitle && <p className={cx("mt-2 text-base", tone === "dark" ? "text-navy-100" : "text-slate-600")}>{subtitle}</p>}
    </div>
  );
}
