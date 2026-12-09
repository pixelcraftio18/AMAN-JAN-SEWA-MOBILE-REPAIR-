import Link from "next/link";
import { and, count, desc, eq, gte, sql } from "drizzle-orm";
import { ArrowRight, BellRing, CalendarCheck, CheckCircle2, Inbox, MessageSquareText, Send, TriangleAlert } from "lucide-react";
import { db } from "@/db";
import { bookings, dailyReports, enquiries, notifications, reviews } from "@/db/schema";
import { Card, Pill, Stat } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { sendDailyReportNowAction, updateBookingStatusAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { notificationReadiness, getSettings } from "@/lib/settings";
import { emailConfigured, whatsappConfigured } from "@/lib/notify";
import { formatDateTime, formatINR, todayISO } from "@/lib/utils";
import { StatusSelect } from "@/components/admin/StatusSelect";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  await requireAdmin();
  const settings = await getSettings();
  const readiness = notificationReadiness(settings.notify);
  const todayStart = new Date(`${todayISO()}T00:00:00+05:30`);
  const weekAgo = new Date(Date.now() - 7 * 24 * 3600 * 1000);
  const monthAgo = new Date(Date.now() - 30 * 24 * 3600 * 1000);

  const [enqToday, enqWeek, enqMonth, bookToday, bookWeek, bookMonth, pending, statusRows, failed, recentBookings, recentEnquiries, pendingReviews, lastReport] = await Promise.all([
    db.select({ value: count() }).from(enquiries).where(gte(enquiries.createdAt, todayStart)),
    db.select({ value: count() }).from(enquiries).where(gte(enquiries.createdAt, weekAgo)),
    db.select({ value: count() }).from(enquiries).where(gte(enquiries.createdAt, monthAgo)),
    db.select({ value: count() }).from(bookings).where(gte(bookings.createdAt, todayStart)),
    db.select({ value: count() }).from(bookings).where(gte(bookings.createdAt, weekAgo)),
    db.select({ value: count() }).from(bookings).where(gte(bookings.createdAt, monthAgo)),
    db.select({ value: count() }).from(bookings).where(sql`${bookings.status} in ('received','processing','ready')`),
    db.select({ status: bookings.status, value: count() }).from(bookings).groupBy(bookings.status),
    db.select({ value: count() }).from(notifications).where(and(eq(notifications.status, "failed"), gte(notifications.createdAt, weekAgo))),
    db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(6),
    db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(5),
    db.select({ value: count() }).from(reviews).where(eq(reviews.approved, false)),
    db.select().from(dailyReports).orderBy(desc(dailyReports.createdAt)).limit(1),
  ]);

  const daily = await Promise.all(
    Array.from({ length: 14 }, (_, i) => {
      const d = new Date(Date.now() - (13 - i) * 24 * 3600 * 1000);
      const start = new Date(d);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start.getTime() + 24 * 3600 * 1000);
      return Promise.all([
        db.select({ value: count() }).from(enquiries).where(and(gte(enquiries.createdAt, start), sql`${enquiries.createdAt} < ${end}`)),
        db.select({ value: count() }).from(bookings).where(and(gte(bookings.createdAt, start), sql`${bookings.createdAt} < ${end}`)),
      ]).then(([e, b]) => ({ date: start, enquiries: e[0]?.value ?? 0, bookings: b[0]?.value ?? 0 }));
    }),
  );
  const maxDaily = Math.max(1, ...daily.map((d) => Math.max(d.enquiries, d.bookings)));
  const lastReportRowFinal = lastReport[0] ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Overview</h1>
          <p className="text-sm text-slate-500">{formatDateTime(new Date(), "en")} · live data from your database</p>
        </div>
        <ActionForm action={sendDailyReportNowAction} submitLabel="Email today's report" submitClass="btn-sm" />
      </div>

      {!readiness.whatsappReady || !readiness.emailReady ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-saffron-200 bg-saffron-50 p-4 text-sm text-saffron-900">
          <TriangleAlert size={18} className="shrink-0" />
          <p>
            Notifications are <strong>not yet fully configured</strong>. Missing: {readiness.missing.join("; ")}. Delivery attempts are logged as “skipped” until these environment variables are set (see README).
          </p>
          <Link href="/admin/notifications" className="font-bold underline">
            Notification history
          </Link>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-leaf-100 bg-leaf-50 p-4 text-sm text-leaf-800">
          <CheckCircle2 size={18} /> WhatsApp {whatsappConfigured() ? "connected" : "not configured"} · Email {emailConfigured() ? "connected" : "not configured"} · recipient {settings.notify.ownerWhatsapp || settings.notify.ownerEmail || "not set"}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Enquiries today" value={enqToday[0]?.value ?? 0} hint={`${enqWeek[0]?.value ?? 0} this week · ${enqMonth[0]?.value ?? 0} this month`} />
        <Stat label="Bookings today" value={bookToday[0]?.value ?? 0} hint={`${bookWeek[0]?.value ?? 0} this week · ${bookMonth[0]?.value ?? 0} this month`} tone="saffron" />
        <Stat label="Open requests" value={pending[0]?.value ?? 0} hint="received · processing · ready" tone="green" />
        <Stat label="Needs attention" value={(failed[0]?.value ?? 0) + (pendingReviews[0]?.value ?? 0)} hint={`${failed[0]?.value ?? 0} failed notifications · ${pendingReviews[0]?.value ?? 0} reviews to approve`} tone="red" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card title="Last 14 days" desc="Enquiries and new booking requests per day" className="xl:col-span-2">
          <div className="flex h-48 items-end gap-1.5">
            {daily.map((d) => (
              <div key={d.date.toISOString()} className="flex flex-1 flex-col items-center gap-1" title={`${d.date.toLocaleDateString("en-IN")}: ${d.enquiries} enquiries, ${d.bookings} bookings`}>
                <div className="flex w-full flex-1 items-end justify-center gap-0.5">
                  <span className="w-2 rounded-t bg-navy-600" style={{ height: `${(d.enquiries / maxDaily) * 100}%` }} />
                  <span className="w-2 rounded-t bg-saffron-400" style={{ height: `${(d.bookings / maxDaily) * 100}%` }} />
                </div>
                <span className="text-[10px] text-slate-500">{d.date.getDate()}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded bg-navy-600" /> Enquiries
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded bg-saffron-400" /> Bookings
            </span>
          </div>
        </Card>
        <Card title="Requests by status" desc="All time">
          <ul className="space-y-2">
            {["received", "processing", "ready", "completed", "cancelled"].map((s) => (
              <li key={s} className="flex items-center justify-between rounded-lg bg-navy-50 px-3 py-2">
                <Pill value={s} />
                <span className="font-extrabold tabular-nums">{statusRows.find((r) => r.status === s)?.value ?? 0}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/admin/bookings" className="btn btn-outline btn-sm">
              <CalendarCheck size={14} /> Manage bookings
            </Link>
            <Link href="/admin/reviews" className="btn btn-outline btn-sm">
              Reviews ({pendingReviews[0]?.value ?? 0} pending)
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Recent booking requests" actions={<Link href="/admin/bookings" className="text-sm font-bold text-navy-700 hover:text-saffron-600">View all →</Link>}>
          <ul className="divide-y divide-navy-100">
            {recentBookings.length === 0 && <li className="py-6 text-center text-sm text-slate-500">No booking requests yet.</li>}
            {recentBookings.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-navy-900">
                    <span className="font-mono text-xs text-navy-600">{b.requestCode}</span> · {b.customerName} <span className="font-normal text-slate-500">+91 {b.phone}</span>
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {b.type === "repair" ? "Repair" : "Digital service"} · {b.modelName ? `${b.modelName} · ` : ""}{b.preferredDate ? `preferred ${b.preferredDate}` : "no date"} · {b.estimatePrice ? `est. ${formatINR(b.estimatePrice)}` : "no estimate"}
                  </p>
                </div>
                <StatusSelect id={b.id} status={b.status} action={updateBookingStatusAction} />
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Recent enquiries" actions={<Link href="/admin/enquiries" className="text-sm font-bold text-navy-700 hover:text-saffron-600">View all →</Link>}>
          <ul className="divide-y divide-navy-100">
            {recentEnquiries.length === 0 && <li className="py-6 text-center text-sm text-slate-500">No enquiries yet.</li>}
            {recentEnquiries.map((e) => (
              <li key={e.id} className="py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-bold text-navy-900">
                    <Inbox size={13} className="mr-1 inline text-slate-400" />
                    {e.name} <span className="font-normal text-slate-500">+91 {e.phone}</span>
                  </p>
                  <Pill value={e.status} />
                </div>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">{e.message}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Daily reports" desc="Emailed by the cron endpoint /api/cron/daily-report (CRON_SECRET). You can also send today's report now.">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <BellRing size={16} className="text-saffron-600" />
          {lastReportRowFinal ? (
            <span>
              Last run <strong>{lastReportRowFinal.reportDate}</strong> · <Pill value={lastReportRowFinal.status} /> {lastReportRowFinal.error && <span className="text-red-700">{lastReportRowFinal.error}</span>} {lastReportRowFinal.sentAt && `· sent ${formatDateTime(lastReportRowFinal.sentAt, "en")}`}
            </span>
          ) : (
            <span>No report has been generated yet.</span>
          )}
          <Link href="/admin/reports" className="ml-auto flex items-center gap-1 font-bold text-navy-700 hover:text-saffron-600">
            <Send size={14} /> Reports
          </Link>
          <Link href="/admin/notifications" className="flex items-center gap-1 font-bold text-navy-700 hover:text-saffron-600">
            <MessageSquareText size={14} /> Notifications <ArrowRight size={14} />
          </Link>
        </div>
      </Card>
    </div>
  );
}
