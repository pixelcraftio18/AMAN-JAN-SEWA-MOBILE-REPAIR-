import { asc } from "drizzle-orm";
import { Pencil, Plus } from "lucide-react";
import { db } from "@/db";
import { services } from "@/db/schema";
import { Check, Field, Pill, SelectField, Table, TextArea } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { deleteServiceAction, saveServiceAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

const ICONS = ["Smartphone", "BatteryCharging", "Plug", "Settings2", "Droplets", "Camera", "Volume2", "Signal", "Layers", "HardDrive", "Thermometer", "CreditCard", "FilePenLine", "Fingerprint", "ReceiptIndianRupee", "ScrollText", "Home", "FileText", "Vote", "Globe", "GraduationCap", "Printer", "Palette", "Headphones", "Speaker", "ShieldCheck", "IdCard", "Landmark", "Stamp", "Sparkles"];

function ServiceForm({ s }: { s?: typeof services.$inferSelect }) {
  return (
    <ActionForm action={saveServiceAction} closeDialogId={s ? `svc-${s.id}` : "svc-new"} className="grid gap-3 sm:grid-cols-2" submitLabel="Save service">
      {s && <input type="hidden" name="id" value={s.id} />}
      <Field name="slug" label="Slug (URL key)" defaultValue={s?.slug} required placeholder="display-replacement" />
      <SelectField name="category" label="Category" defaultValue={s?.category ?? "mobile"} options={[{ value: "mobile", label: "Mobile repairing" }, { value: "digital", label: "Jan Seva Kendra / digital" }]} />
      <Field name="nameEn" label="Name (English)" defaultValue={s?.nameEn} required />
      <Field name="nameHi" label="Name (Hindi)" defaultValue={s?.nameHi} />
      <TextArea name="summaryEn" label="Summary (English)" defaultValue={s?.summaryEn} rows={2} />
      <TextArea name="summaryHi" label="Summary (Hindi)" defaultValue={s?.summaryHi} rows={2} />
      <Field name="price" label="Price (₹, blank = on request)" type="number" min="0" defaultValue={s?.price ?? ""} />
      <SelectField name="icon" label="Icon" defaultValue={s?.icon} options={ICONS.map((i) => ({ value: i, label: i }))} />
      <Field name="priceNoteEn" label="Price note (English)" defaultValue={s?.priceNoteEn} />
      <Field name="priceNoteHi" label="Price note (Hindi)" defaultValue={s?.priceNoteHi} />
      <Field name="sortOrder" label="Sort order" type="number" defaultValue={s?.sortOrder ?? 0} />
      <div className="flex flex-wrap gap-4 sm:col-span-2">
        <Check name="featured" label="Show on home page" defaultChecked={s?.featured} />
        <Check name="active" label="Active" defaultChecked={s?.active ?? true} />
      </div>
    </ActionForm>
  );
}

export default async function AdminServices() {
  await requireAdmin();
  const rows = await db.select().from(services).orderBy(asc(services.sortOrder));
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Services & prices</h1>
          <p className="text-sm text-slate-500">Prices shown on the website are edited here. Government/portal fees are separate.</p>
        </div>
        <Dialog id="svc-new" wide title="New service" trigger={<span className="btn btn-primary btn-sm"><Plus size={16} /> New service</span>}>
          <ServiceForm />
        </Dialog>
      </div>
      <Table head={["Service", "Category", "Price", "Home", "Active", "Order", ""]}>
        {rows.map((s) => (
          <tr key={s.id}>
            <td className="px-3 py-2.5">
              <div className="font-bold text-navy-900">{s.nameEn}</div>
              <div className="text-xs text-slate-500">{s.nameHi}</div>
            </td>
            <td className="px-3 py-2.5">
              <Pill value={s.category} />
            </td>
            <td className="px-3 py-2.5 font-bold">{s.price ? formatINR(s.price) : "on request"}</td>
            <td className="px-3 py-2.5">{s.featured ? "★" : "—"}</td>
            <td className="px-3 py-2.5">{s.active ? "Yes" : "No"}</td>
            <td className="px-3 py-2.5">{s.sortOrder}</td>
            <td className="px-3 py-2.5">
              <div className="flex gap-2">
                <Dialog id={`svc-${s.id}`} wide title={`Edit ${s.nameEn}`} trigger={<span className="btn btn-outline btn-sm"><Pencil size={13} /> Edit</span>}>
                  <ServiceForm s={s} />
                </Dialog>
                <form action={deleteServiceAction}>
                  <input type="hidden" name="id" value={s.id} />
                  <button type="submit" className="rounded-lg px-2 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50">Deactivate</button>
                </form>
              </div>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
