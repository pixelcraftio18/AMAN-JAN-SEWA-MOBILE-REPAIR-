import Link from "next/link";
import { Download, Send } from "lucide-react";
import { Card, Stat } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { sendDailyReportNowAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { buildDailyReport, reportLines } from "@/lib/reports";
import { todayISO } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminReports({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  await requireAdmin();
  const { date } = await searchParams;
  const dateISO = /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") ? (date as string) : todayISO();
  const summary = await buildDailyReport(dateISO);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Reports & export</h1>
        <p className="text-sm text-slate-500">Daily summaries and a non-sensitive CSV export (no names, phones or emails).</p>
      </div>
      <form className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 shadow-soft">
        <label className="block">
          <span className="label">Report date</span>
          <input type="date" name="date" defaultValue={dateISO} className="input !py-2 text-sm" />
        </label>
        <button type="submit" className="btn btn-outline btn-sm">Show</button>
        <Link href={`/api/admin/export?from=${dateISO}&to=${dateISO}`} className="btn btn-primary btn-sm"><Download size={14} /> CSV for {dateISO}</Link>
      </form>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Enquiries" value={summary.enquiries.total} hint={`${summary.enquiries.newCount} new · ${summary.enquiries.complaints} complaints · ${summary.enquiries.resolved} resolved`} />
        <Stat label="New bookings" value={summary.bookings.total} hint={`${summary.bookings.repair} repair · ${summary.bookings.digital} digital`} tone="saffron" />
        <Stat label="Completed today" value={summary.bookings.completed} hint={`${summary.bookings.processing} processing · ${summary.bookings.ready} ready`} tone="green" />
        <Stat label="Open requests" value={summary.pendingTotal} hint={`${summary.reviews.awaitingApproval} reviews pending`} tone="red" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title={`Daily email report — ${dateISO}`} desc="The same summary is emailed by the daily cron endpoint.">
          <ul className="space-y-2 text-sm text-slate-700">
            {reportLines(summary).map((l) => (
              <li key={l} className="rounded-lg bg-navy-50 px-3 py-2">
                {l}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ActionForm action={sendDailyReportNowAction} submitLabel="Email today's report now" submitClass="btn-sm" />
            <Link href="/admin/notifications" className="btn btn-outline btn-sm"><Send size={14} /> Delivery history</Link>
          </div>
        </Card>
        <Card title="Custom range export" desc="Downloads a CSV of request codes, services, statuses and prices — never customer contact details.">
          <form action="/api/admin/export" method="get" target="_blank" className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="label">From</span>
              <input type="date" name="from" required defaultValue={dateISO.slice(0, 8) + "01"} className="input !py-2 text-sm" />
            </label>
            <label className="block">
              <span className="label">To</span>
              <input type="date" name="to" required defaultValue={dateISO} className="input !py-2 text-sm" />
            </label>
            <button type="submit" className="btn btn-primary btn-sm sm:col-span-2 sm:w-auto"><Download size={14} /> Download CSV</button>
          </form>
        </Card>
      </div>
    </div>
  );
}
