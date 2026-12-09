import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { Pencil, Plus } from "lucide-react";
import { db } from "@/db";
import { bookings, repairBrands, repairIssues, services } from "@/db/schema";
import { Card, Field, Pill, SelectField, Table, TextArea } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { createBookingAction, deleteBookingAction, updateBookingDetailsAction, updateBookingStatusAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { formatDateTime, formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

const FILTERS = ["all", "received", "processing", "ready", "completed", "cancelled"];

export default async function AdminBookings({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  await requireAdmin();
  const params = await searchParams;
  const status = FILTERS.includes(params.status ?? "") ? params.status : "all";
  const q = (params.q ?? "").trim().toUpperCase();

  const rows = await db
    .select()
    .from(bookings)
    .where(status !== "all" ? eq(bookings.status, status as never) : sql`true`)
    .orderBy(desc(bookings.createdAt))
    .limit(300);
  const list = q ? rows.filter((r) => r.requestCode.includes(q) || r.customerName.toUpperCase().includes(q) || r.phone.includes(q.replace(/\D/g, ""))) : rows;
  const [serviceRows, brands, issues] = await Promise.all([
    db.select().from(services).orderBy(services.sortOrder),
    db.select().from(repairBrands).orderBy(repairBrands.sortOrder),
    db.select().from(repairIssues).orderBy(repairIssues.sortOrder),
  ]);
  const serviceName = (id: string | null) => serviceRows.find((s) => s.id === id)?.nameEn ?? "—";
  const label = (b: typeof rows[number]) =>
    b.type === "repair"
      ? `${issues.find((i) => i.id === b.issueId)?.nameEn ?? "Repair"}${brands.find((x) => x.id === b.brandId) ? ` · ${brands.find((x) => x.id === b.brandId)?.name}` : ""}${b.modelName ? ` ${b.modelName}` : ""}`
      : serviceName(b.serviceId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Bookings & service requests</h1>
          <p className="text-sm text-slate-500">{list.length} shown · status changes are timestamped and can notify the owner.</p>
        </div>
        <Dialog
          id="new-booking"
          wide
          title="Create a request for a walk-in customer"
          trigger={
            <span className="btn btn-primary btn-sm">
              <Plus size={16} /> New request
            </span>
          }
        >
          <ActionForm action={createBookingAction} closeDialogId="new-booking" className="grid gap-3 sm:grid-cols-2" submitLabel="Create request">
            <SelectField name="type" label="Type" options={[{ value: "repair", label: "Mobile repair" }, { value: "digital", label: "Digital / government service" }]} />
            <label className="block">
              <span className="label">Service (digital)</span>
              <select name="serviceId" defaultValue="" className="input !py-2 text-sm">
                <option value="">—</option>
                {serviceRows.filter((s) => s.category === "digital" && s.active).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nameEn}
                  </option>
                ))}
              </select>
            </label>
            <Field name="customerName" label="Customer name" required />
            <Field name="phone" label="Mobile number" required placeholder="10-digit" />
            <Field name="preferredDate" label="Preferred date" type="date" />
            <Field name="estimatePrice" label="Estimate (₹)" type="number" step="1" min="0" />
            <label className="block sm:col-span-2">
              <span className="label">Notes</span>
              <textarea name="description" rows={3} className="input !py-2 text-sm" />
            </label>
          </ActionForm>
        </Dialog>
      </div>

      <Card title="All requests" desc="Use the status menu to move a request; every change is timestamped.">
        <form className="mb-4 flex flex-wrap gap-2" method="get">
          {FILTERS.map((f) => (
            <Link key={f} href={`/admin/bookings${f === "all" ? "" : `?status=${f}`}`} className={`chip ${f === status ? "bg-navy-800 text-white" : "bg-white text-navy-800 ring-1 ring-navy-200 hover:bg-navy-50"}`}>
              {f}
            </Link>
          ))}
          <input name="q" defaultValue={params.q ?? ""} placeholder="Search ID, name or phone" className="input ml-auto !w-64 !py-1.5 text-sm" />
          <button className="btn btn-outline btn-sm" type="submit">
            Search
          </button>
        </form>
        <Table head={["Request", "Service / device", "Customer", "Preferred", "Estimate / final", "Status", "Updated", ""]}>
          {list.length === 0 && (
            <tr>
              <td colSpan={8} className="py-8 text-center text-sm text-slate-500">
                No requests match this filter.
              </td>
            </tr>
          )}
          {list.map((b) => (
            <tr key={b.id} className="align-top">
              <td className="px-3 py-2.5 font-mono text-xs font-bold text-navy-800">
                {b.requestCode}
                <div className="mt-1 flex gap-1">
                  <Pill value={b.type} />
                  <Pill value={b.source} />
                </div>
              </td>
              <td className="px-3 py-2.5 text-xs">{label(b)}</td>
              <td className="px-3 py-2.5 text-xs">
                <div className="font-bold text-navy-900">{b.customerName}</div>
                <div className="text-slate-500">+91 {b.phone}</div>
                {b.description && <div className="mt-1 line-clamp-2 max-w-[16rem] text-slate-600">{b.description}</div>}
              </td>
              <td className="px-3 py-2.5 text-xs">{b.preferredDate ?? "—"}</td>
              <td className="px-3 py-2.5 text-xs">
                {b.estimatePrice ? formatINR(b.estimatePrice) : "—"}
                <div className="text-slate-500">{b.finalPrice ? formatINR(b.finalPrice) : ""}</div>
              </td>
              <td className="px-3 py-2.5">
                <StatusSelect id={b.id} status={b.status} action={updateBookingStatusAction} />
              </td>
              <td className="px-3 py-2.5 text-xs text-slate-500">{formatDateTime(b.statusUpdatedAt, "en")}</td>
              <td className="px-3 py-2.5">
                <div className="flex flex-wrap gap-2">
                  <Dialog
                    id={`edit-${b.id}`}
                    title={`Edit ${b.requestCode}`}
                    trigger={
                      <span className="btn btn-outline btn-sm">
                        <Pencil size={13} /> Edit
                      </span>
                    }
                  >
                    <ActionForm action={updateBookingDetailsAction} closeDialogId={`edit-${b.id}`} className="grid gap-3 sm:grid-cols-2" submitLabel="Save details">
                      <input type="hidden" name="id" value={b.id} />
                      <Field name="customerName" label="Customer name" defaultValue={b.customerName} required />
                      <Field name="phone" label="Mobile number" defaultValue={b.phone} required />
                      <Field name="modelName" label="Phone model" defaultValue={b.modelName} />
                      <Field name="preferredDate" label="Preferred date" type="date" defaultValue={b.preferredDate ?? ""} />
                      <Field name="estimatePrice" label="Estimate (₹)" type="number" min="0" defaultValue={b.estimatePrice ?? ""} />
                      <Field name="finalPrice" label="Final price (₹)" type="number" min="0" defaultValue={b.finalPrice ?? ""} />
                      <label className="block sm:col-span-2">
                        <span className="label">Internal note</span>
                        <textarea name="adminNote" rows={3} defaultValue={b.adminNote ?? ""} className="input !py-2 text-sm" />
                      </label>
                    </ActionForm>
                  </Dialog>
                  <form action={deleteBookingAction} onSubmit={(e) => !window.confirm(`Delete ${b.requestCode}?`) && e.preventDefault()}>
                    <input type="hidden" name="id" value={b.id} />
                    <button type="submit" className="rounded-lg px-2 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50">
                      Delete
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
