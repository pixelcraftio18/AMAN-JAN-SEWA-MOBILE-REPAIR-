import { desc, eq, sql } from "drizzle-orm";
import Link from "next/link";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { db } from "@/db";
import { dailyReports, notifications } from "@/db/schema";
import { Card, Pill, Table } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { retryNotificationAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { getSettings, notificationReadiness } from "@/lib/settings";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminNotifications({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const filter = ["sent", "failed", "skipped"].includes(status ?? "") ? status : "all";
  const settings = await getSettings();
  const readiness = notificationReadiness(settings.notify);
  const rows = await db
    .select()
    .from(notifications)
    .where(filter === "all" ? sql`true` : eq(notifications.status, filter as "sent"))
    .orderBy(desc(notifications.createdAt))
    .limit(150);
  const reports = await db.select().from(dailyReports).orderBy(desc(dailyReports.createdAt)).limit(14);
  const failed = rows.filter((r) => r.status === "failed");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Notification history</h1>
          <p className="text-sm text-slate-500">Every owner notification attempt is logged: sent, failed or skipped (with the reason).</p>
        </div>
        <Link href="/admin/settings" className="btn btn-outline btn-sm">Preferences</Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {(["whatsapp", "email", "recipient"] as const).map((k) => {
          const ok = k === "recipient" ? readiness.recipientReady : readiness[`${k}Ready` as "whatsappReady" | "emailReady"];
          return (
            <div key={k} className={`rounded-2xl p-4 text-sm ${ok ? "bg-leaf-50 text-leaf-800" : "bg-saffron-50 text-saffron-900"}`}>
              <p className="text-xs font-bold uppercase tracking-wider">{k}</p>
              <p className="mt-1 font-extrabold">{ok ? "Configured" : "Not configured"}</p>
              {!ok && <p className="mt-1 text-xs">{k === "whatsapp" ? "Needs WHATSAPP_ACCESS_TOKEN and WHATSAPP_PHONE_NUMBER_ID (+ approved template)." : k === "email" ? "Needs SMTP_HOST, SMTP_PORT, SMTP_FROM." : "Set owner WhatsApp / email in Settings."}</p>}
            </div>
          );
        })}
      </div>

      {failed.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <TriangleAlert size={18} className="mt-0.5 shrink-0" />
          <p>
            {failed.length} failed delivery attempt(s) in this view. Fix the credentials or template, then use <strong>Retry</strong> to re-send. Failures never block the customer's request.
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {["all", "sent", "failed", "skipped"].map((f) => (
          <Link key={f} href={`/admin/notifications${f === "all" ? "" : `?status=${f}`}`} className={`chip ${f === filter ? "bg-navy-800 text-white" : "bg-white text-navy-800 ring-1 ring-navy-200 hover:bg-navy-50"}`}>
            {f}
          </Link>
        ))}
      </div>

      <Table head={["When", "Channel", "Event", "Reference", "Recipient", "Status", "Detail", ""]}>
        {rows.length === 0 && (
          <tr>
            <td colSpan={8} className="py-8 text-center text-sm text-slate-500">
              No notifications yet — they are created when bookings, enquiries or status changes happen.
            </td>
          </tr>
        )}
        {rows.map((n) => (
          <tr key={n.id} className="align-top">
            <td className="px-3 py-2.5 text-xs text-slate-500">{formatDateTime(n.createdAt, "en")}</td>
            <td className="px-3 py-2.5 capitalize">{n.channel}</td>
            <td className="px-3 py-2.5">{n.event}</td>
            <td className="px-3 py-2.5 font-mono text-xs">{n.reference}</td>
            <td className="px-3 py-2.5 text-xs">{n.recipient || "—"}</td>
            <td className="px-3 py-2.5">
              <Pill value={n.status} />
            </td>
            <td className="max-w-[20rem] px-3 py-2.5 text-xs text-slate-600">
              {(n.payload as { title?: string })?.title}
              {n.error && <div className="mt-1 text-red-700">{n.error}</div>}
              {n.providerId && <div className="text-slate-400">id: {n.providerId}</div>}
            </td>
            <td className="px-3 py-2.5">
              {n.status !== "sent" && (
                <ActionForm action={retryNotificationAction} submitLabel="Retry" submitClass="btn-sm btn-outline">
                  <input type="hidden" name="id" value={n.id} />
                </ActionForm>
              )}
            </td>
          </tr>
        ))}
      </Table>

      <Card title="Daily reports" desc="Sent by the cron endpoint /api/cron/daily-report (protected by CRON_SECRET); you can also trigger today's report from the overview.">
        <Table head={["Date", "Status", "Recipient", "Sent at", "Detail"]}>
          {reports.length === 0 && (
            <tr>
              <td colSpan={5} className="py-6 text-center text-sm text-slate-500">
                No daily report has been generated yet.
              </td>
            </tr>
          )}
          {reports.map((r) => (
            <tr key={r.id}>
              <td className="px-3 py-2 font-bold">{r.reportDate}</td>
              <td className="px-3 py-2">
                <Pill value={r.status} />
              </td>
              <td className="px-3 py-2 text-xs">{r.recipient || "—"}</td>
              <td className="px-3 py-2 text-xs">{r.sentAt ? formatDateTime(r.sentAt, "en") : "—"}</td>
              <td className="px-3 py-2 text-xs text-slate-600">{r.error ?? <RefreshCw size={13} className="inline" />}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
