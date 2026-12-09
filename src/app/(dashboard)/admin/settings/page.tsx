import { Check, Field, TextArea } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { Card } from "@/components/admin/ui";
import { changePasswordAction, saveBusinessAction, saveHoursAction, saveNotifyAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { getSettings, notificationReadiness } from "@/lib/settings";
import { DAY_KEYS } from "@/lib/utils";
import { emailConfigured, whatsappConfigured } from "@/lib/notify";

export const dynamic = "force-dynamic";

const DAY_LABELS: Record<string, string> = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };

export default async function AdminSettings() {
  const user = await requireAdmin();
  const s = await getSettings();
  const readiness = notificationReadiness(s.notify);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Settings</h1>
        <p className="text-sm text-slate-500">Business profile, opening hours, notification preferences and security. Changes go live immediately.</p>
      </div>

      <Card title="Business profile & website content">
        <ActionForm action={saveBusinessAction} className="grid gap-4 sm:grid-cols-2" submitLabel="Save business details">
          <Field name="businessNameEn" label="Business name (English)" defaultValue={s.businessNameEn} required />
          <Field name="businessNameHi" label="Business name (Hindi)" defaultValue={s.businessNameHi} />
          <Field name="taglineEn" label="Tagline (English)" defaultValue={s.taglineEn} />
          <Field name="taglineHi" label="Tagline (Hindi)" defaultValue={s.taglineHi} />
          <Field name="phone" label="Display phone" defaultValue={s.phone} required />
          <Field name="whatsapp" label="WhatsApp number (10 digits)" defaultValue={s.whatsapp} required />
          <Field name="email" label="Public email" defaultValue={s.email} type="email" />
          <Field name="mapsUrl" label="Google Maps link (directions)" defaultValue={s.mapsUrl} />
          <Field name="addressEn" label="Address (English)" defaultValue={s.addressEn} required />
          <Field name="addressHi" label="Address (Hindi)" defaultValue={s.addressHi} />
          <Field name="heroTitleEn" label="Home title (English)" defaultValue={s.heroTitleEn} />
          <Field name="heroTitleHi" label="Home title (Hindi)" defaultValue={s.heroTitleHi} />
          <TextArea name="heroSubtitleEn" label="Home subtitle (English)" defaultValue={s.heroSubtitleEn} rows={2} />
          <TextArea name="heroSubtitleHi" label="Home subtitle (Hindi)" defaultValue={s.heroSubtitleHi} rows={2} />
          <TextArea name="aboutEn" label="About paragraphs (English) — one per line" defaultValue={s.aboutEn.join("\n")} />
          <TextArea name="aboutHi" label="About paragraphs (Hindi) — one per line" defaultValue={s.aboutHi.join("\n")} />
          <TextArea name="announcementEn" label="Announcement bar (English)" defaultValue={s.announcementEn} rows={2} />
          <TextArea name="announcementHi" label="Announcement bar (Hindi)" defaultValue={s.announcementHi} rows={2} />
          <Field name="lastVerified" label="Document guidance last verified (YYYY-MM-DD)" defaultValue={s.lastVerified} required />
        </ActionForm>
      </Card>

      <Card title="Opening hours" desc="Used on the home page, contact page, footer and the chat assistant.">
        <ActionForm action={saveHoursAction} className="grid gap-3" submitLabel="Save opening hours">
          {DAY_KEYS.map((d) => {
            const h = s.hours.find((x) => x.day === d);
            return (
              <div key={d} className="grid grid-cols-2 items-center gap-3 rounded-xl bg-navy-50 p-3 sm:grid-cols-4">
                <span className="text-sm font-bold text-navy-900">{DAY_LABELS[d]}</span>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name={`${d}-closed`} defaultChecked={h?.closed ?? false} className="h-4 w-4 accent-navy-800" /> Closed
                </label>
                <Field name={`${d}-open`} label="Opens" type="time" defaultValue={h?.open ?? "10:00"} />
                <Field name={`${d}-close`} label="Closes" type="time" defaultValue={h?.close ?? "20:00"} />
              </div>
            );
          })}
        </ActionForm>
      </Card>

      <Card title="Owner notifications" desc="Preferences apply to bookings, enquiries, complaints, reviews and status changes. Credentials live in environment variables, never in the database.">
        <div className="mb-4 grid gap-2 text-sm sm:grid-cols-2">
          <p className={`rounded-xl p-3 ${whatsappConfigured() ? "bg-leaf-50 text-leaf-800" : "bg-saffron-50 text-saffron-900"}`}>
            WhatsApp Business API: {whatsappConfigured() ? "credentials present" : "not configured"} — requires WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID and an approved template (WHATSAPP_TEMPLATE_NAME, default “owner_alert”).
          </p>
          <p className={`rounded-xl p-3 ${emailConfigured() ? "bg-leaf-50 text-leaf-800" : "bg-saffron-50 text-saffron-900"}`}>
            Email (SMTP): {emailConfigured() ? "credentials present" : "not configured"} — requires SMTP_HOST, SMTP_PORT, SMTP_FROM (+ SMTP_USER, SMTP_PASS).
          </p>
          {!readiness.missing.length && <p className="rounded-xl bg-leaf-50 p-3 text-leaf-800 sm:col-span-2">All notification channels are configured. Unset channels are logged as “skipped”.</p>}
        </div>
        <ActionForm action={saveNotifyAction} className="grid gap-4 sm:grid-cols-2" submitLabel="Save notification preferences">
          <Field name="ownerWhatsapp" label="Owner WhatsApp number" defaultValue={s.notify.ownerWhatsapp} hint="Falls back to the business WhatsApp number when empty." />
          <Field name="ownerEmail" label="Owner email" defaultValue={s.notify.ownerEmail} type="email" hint="Also receives the daily report." />
          <div className="grid gap-2 sm:col-span-2">
            <Check name="whatsappEnabled" label="Enable WhatsApp notifications" defaultChecked={s.notify.whatsappEnabled} />
            <Check name="emailEnabled" label="Enable email notifications" defaultChecked={s.notify.emailEnabled} />
            <Check name="onBooking" label="Notify on new booking / service request" defaultChecked={s.notify.onBooking} />
            <Check name="onEnquiry" label="Notify on enquiries, complaints and reviews" defaultChecked={s.notify.onEnquiry} />
            <Check name="onStatusChange" label="Notify on status changes" defaultChecked={s.notify.onStatusChange} />
            <Check name="dailyReport" label="Email a daily report (via cron endpoint)" defaultChecked={s.notify.dailyReport} />
          </div>
        </ActionForm>
      </Card>

      <Card title="Security" desc={`Signed in as ${user.email}. Sessions last 7 days.`}>
        <ActionForm action={changePasswordAction} className="grid gap-4 sm:grid-cols-3" submitLabel="Update password" submitClass="sm:col-span-3 sm:w-auto">
          <Field name="current" label="Current password" type="password" required />
          <Field name="next" label="New password (min. 10 characters)" type="password" required />
          <Field name="confirm" label="Confirm new password" type="password" required />
        </ActionForm>
        <p className="mt-3 text-xs text-slate-500">Environment: ADMIN_EMAIL / ADMIN_PASSWORD (seed), CRON_SECRET (daily report), COOKIE_SECURE=always when serving over HTTPS.</p>
      </Card>
    </div>
  );
}
