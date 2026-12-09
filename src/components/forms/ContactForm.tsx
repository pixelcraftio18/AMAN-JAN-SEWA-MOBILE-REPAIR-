"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { submitEnquiryAction, type ActionState } from "@/lib/actions/public";

export function ContactForm() {
  const { t } = useLocale();
  const [state, action, pending] = useActionState<ActionState, FormData>(submitEnquiryAction, { ok: false });
  const error = state.error
    ? state.error === "rate"
      ? t.book.errors.rate
      : state.error === "sensitive"
        ? t.book.errors.sensitive
        : state.error === "phone"
          ? t.book.errors.phone
          : t.common.error
    : null;

  if (state.ok) {
    return (
      <div className="card p-8 text-center" role="status">
        <CheckCircle2 size={44} className="mx-auto text-leaf-600" />
        <h3 className="mt-3 text-xl font-extrabold text-navy-900">{t.contact.successTitle}</h3>
        <p className="mt-2 text-slate-600">{t.contact.successBody}</p>
      </div>
    );
  }

  return (
    <form action={action} className="card p-5 sm:p-8">
      <h2 className="text-xl font-extrabold text-navy-900">{t.contact.formTitle}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="c-name">
            {t.contact.name} <span className="text-red-500">*</span>
          </label>
          <input id="c-name" name="name" required minLength={2} maxLength={80} autoComplete="name" className="input" />
        </div>
        <div>
          <label className="label" htmlFor="c-phone">
            {t.contact.phone} <span className="text-red-500">*</span>
          </label>
          <input id="c-phone" name="phone" required inputMode="tel" pattern="[0-9+\s-]{10,16}" autoComplete="tel" className="input" placeholder="98765 43210" />
        </div>
        <div>
          <label className="label" htmlFor="c-email">
            {t.contact.email} <span className="text-xs font-semibold text-slate-400">({t.common.optional})</span>
          </label>
          <input id="c-email" name="email" type="email" autoComplete="email" className="input" />
        </div>
        <div>
          <label className="label" htmlFor="c-kind">
            {t.contact.kind}
          </label>
          <select id="c-kind" name="kind" className="input">
            <option value="enquiry">{t.contact.kindEnquiry}</option>
            <option value="complaint">{t.contact.kindComplaint}</option>
            <option value="feedback">{t.contact.kindFeedback}</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="c-subject">
            {t.contact.subject}
          </label>
          <input id="c-subject" name="subject" maxLength={120} className="input" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="c-message">
            {t.contact.message} <span className="text-red-500">*</span>
          </label>
          <textarea id="c-message" name="message" required minLength={5} maxLength={1500} rows={4} className="input" placeholder={t.contact.messagePlaceholder} />
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button type="submit" disabled={pending} className="btn btn-primary mt-5 w-full sm:w-auto">
        {pending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {pending ? t.common.submitting : t.contact.submit}
      </button>
      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
