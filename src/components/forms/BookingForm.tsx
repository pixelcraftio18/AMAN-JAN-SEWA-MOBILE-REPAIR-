"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, CalendarCheck, CheckCircle2, Copy, Loader2, ShieldCheck } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { submitBookingAction, type ActionState } from "@/lib/actions/public";
import { cx } from "@/lib/utils";

interface ServiceOption {
  id: string;
  nameEn: string;
  nameHi: string;
  price: number | null;
  priceNoteEn: string;
  priceNoteHi: string;
}
interface BrandOption {
  id: string;
  name: string;
}
interface IssueOption {
  id: string;
  nameEn: string;
  nameHi: string;
  defaultPrice: number;
}

function todayIST() {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function BookingForm({ services, brands, issues }: { services: ServiceOption[]; brands: BrandOption[]; issues: IssueOption[] }) {
  const { locale, t } = useLocale();
  const params = useSearchParams();
  const [type, setType] = useState<"repair" | "digital">(params.get("type") === "digital" ? "digital" : "repair");
  const [brandId, setBrandId] = useState("");
  const [issueId, setIssueId] = useState("");
  const [serviceId, setServiceId] = useState(params.get("service") ?? "");
  const [state, action, pending] = useActionState<ActionState, FormData>(submitBookingAction, { ok: false });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const requested = params.get("type");
    if (requested === "digital" || requested === "repair") setType(requested);
  }, [params]);



  const errorText = useMemo(() => {
    if (!state.error) return null;
    const key = state.error as keyof typeof t.book.errors;
    return t.book.errors[key] ?? t.common.error;
  }, [state.error, t]);

  if (state.ok && state.requestId) {
    return (
      <div className="card mx-auto max-w-xl p-8 text-center" role="status">
        <CheckCircle2 size={48} className="mx-auto text-leaf-600" />
        <h2 className="mt-4 text-2xl font-extrabold text-navy-900">{t.book.successTitle}</h2>
        <p className="mt-2 text-slate-600">{t.book.successBody}</p>
        <div className="mx-auto mt-6 max-w-sm rounded-2xl border-2 border-dashed border-navy-200 bg-navy-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-navy-600">{t.book.requestId}</p>
          <p className="mt-1 select-all text-2xl font-extrabold tracking-widest text-navy-900">{state.requestId}</p>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(state.requestId ?? "");
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="btn btn-outline btn-sm mt-3"
          >
            <Copy size={14} /> {copied ? t.common.copied : t.common.copy}
          </button>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn btn-primary">
            {t.nav.contact}
          </Link>
          <Link href="/book" className="btn btn-outline">
            {t.book.another}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-8 lg:grid-cols-12">
      <div className="card p-6 sm:p-8 lg:col-span-8">
        <h2 className="text-xl font-extrabold text-navy-900">{t.book.typeTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(
            [
              { value: "repair", label: t.book.repair, desc: t.book.repairDesc },
              { value: "digital", label: t.book.digital, desc: t.book.digitalDesc },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setType(opt.value)}
              aria-pressed={type === opt.value}
              className={cx("rounded-2xl border-2 p-4 text-left transition", type === opt.value ? "border-navy-800 bg-navy-50" : "border-navy-100 bg-white hover:border-navy-300")}
            >
              <span className="block font-extrabold text-navy-900">{opt.label}</span>
              <span className="mt-1 block text-sm text-slate-600">{opt.desc}</span>
            </button>
          ))}
        </div>
        <input type="hidden" name="type" value={type} />

        <h2 className="mt-8 text-xl font-extrabold text-navy-900">{t.book.detailsTitle}</h2>

        {type === "repair" ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="brand">
                {t.book.brandLabel} <span className="text-red-500">*</span>
              </label>
              <select id="brand" name="brandId" required value={brandId} onChange={(e) => setBrandId(e.target.value)} className="input">
                <option value="">—</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="issue">
                {t.book.issueLabel} <span className="text-red-500">*</span>
              </label>
              <select id="issue" name="issueId" required value={issueId} onChange={(e) => setIssueId(e.target.value)} className="input">
                <option value="">—</option>
                {issues.map((i) => (
                  <option key={i.id} value={i.id}>
                    {locale === "hi" ? i.nameHi : i.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="model">
                {t.book.modelLabel} <span className="text-xs font-semibold text-slate-400">({t.common.optional})</span>
              </label>
              <input id="model" name="modelName" className="input" maxLength={80} placeholder={t.book.modelPlaceholder} />
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <label className="label" htmlFor="service">
              {t.book.serviceLabel} <span className="text-red-500">*</span>
            </label>
            <select id="service" name="serviceId" required value={serviceId} onChange={(e) => setServiceId(e.target.value)} className="input">
              <option value="">—</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {locale === "hi" ? s.nameHi : s.nameEn}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-navy-50 p-4 text-sm text-navy-800 ring-1 ring-navy-100">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-leaf-600" />
          <span>{t.book.subtitle}</span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="name">
              {t.book.nameLabel} <span className="text-red-500">*</span>
            </label>
            <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className="input" />
          </div>
          <div>
            <label className="label" htmlFor="phone">
              {t.book.phoneLabel} <span className="text-red-500">*</span>
            </label>
            <input id="phone" name="phone" required inputMode="tel" pattern="[0-9+\s-]{10,16}" autoComplete="tel" className="input" placeholder="98765 43210" />
          </div>
          <div>
            <label className="label" htmlFor="date">
              {t.book.dateLabel}
            </label>
            <input id="date" name="preferredDate" type="date" min={todayIST()} required className="input" />
            <p className="mt-1 text-xs text-slate-500">{t.book.dateHint}</p>
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="description">
              {t.book.descriptionLabel}
            </label>
            <textarea id="description" name="description" rows={3} maxLength={600} className="input" placeholder={t.book.descriptionPlaceholder} />
            <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-500">
              <AlertTriangle size={13} className="mt-0.5 shrink-0 text-saffron-600" /> {t.book.sensitiveNote}
            </p>
          </div>
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

        <label className="mt-5 flex items-start gap-3 text-sm text-slate-700">
          <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-navy-800" />
          {t.book.consent}
        </label>

        <button type="submit" disabled={pending} className="btn btn-primary mt-6 w-full py-3.5 text-base sm:w-auto">
          {pending && <Loader2 size={18} className="animate-spin" />}
          {pending ? t.common.submitting : t.book.submit}
        </button>
        {errorText && (
          <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700" role="alert">
            {errorText}
          </p>
        )}
      </div>

      <aside className="space-y-4 lg:col-span-4">
        <div className="card p-5">
          <h3 className="flex items-center gap-2 font-extrabold text-navy-900">
            <CalendarCheck size={18} className="text-saffron-600" /> {t.home.howTitle}
          </h3>
          <ol className="mt-3 space-y-3 text-sm text-slate-600">
            {t.home.howSteps.map((s, i) => (
              <li key={s.title} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-800 text-xs font-extrabold text-white">{i + 1}</span>
                <span>
                  <strong className="block text-navy-900">{s.title}</strong>
                  {s.desc}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="card border-leaf-100 bg-leaf-50 p-5 text-sm text-leaf-800">
          <p className="flex items-start gap-2">
            <ShieldCheck size={18} className="mt-0.5 shrink-0" />
            <span>{t.common.noOtp} {t.book.sensitiveNote}</span>
          </p>
        </div>
        <div className="card p-5 text-sm text-slate-600">
          <p>{t.common.disclaimer}</p>
        </div>
      </aside>
    </form>
  );
}
