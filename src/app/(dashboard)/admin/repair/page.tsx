import { asc } from "drizzle-orm";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { db } from "@/db";
import { repairBrands, repairIssues } from "@/db/schema";
import { Card, Check, Field, Table } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { deleteBrandAction, deleteIssueAction, saveBrandAction, saveIssueAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminRepair() {
  await requireAdmin();
  const [brands, issues] = await Promise.all([db.select().from(repairBrands).orderBy(asc(repairBrands.sortOrder)), db.select().from(repairIssues).orderBy(asc(repairIssues.sortOrder))]);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Mobile repair pricing</h1>
        <p className="text-sm text-slate-500">Starting estimates per issue and the brand list used by the booking form. Final quotes are confirmed after inspection.</p>
      </div>
      <Card title="Issues & starting prices" actions={<Dialog id="issue-new" title="New issue" trigger={<span className="btn btn-primary btn-sm"><Plus size={16} /> New issue</span>}><IssueForm /></Dialog>}>
        <Table head={["Issue (English)", "Issue (Hindi)", "Starting price", "Active", "Order", ""]}>
          {issues.map((i) => (
            <tr key={i.id}>
              <td className="px-3 py-2.5 font-bold text-navy-900">{i.nameEn}</td>
              <td className="px-3 py-2.5">{i.nameHi}</td>
              <td className="px-3 py-2.5 font-extrabold text-saffron-700">{i.defaultPrice ? formatINR(i.defaultPrice) : "quote after inspection"}</td>
              <td className="px-3 py-2.5">{i.active ? "Yes" : "No"}</td>
              <td className="px-3 py-2.5">{i.sortOrder}</td>
              <td className="px-3 py-2.5">
                <div className="flex gap-2">
                  <Dialog id={`issue-${i.id}`} title={`Edit ${i.nameEn}`} trigger={<span className="btn btn-outline btn-sm"><Pencil size={13} /> Edit price</span>}>
                    <IssueForm i={i} />
                  </Dialog>
                  <form action={deleteIssueAction} onSubmit={(e) => !window.confirm("Delete this issue?") && e.preventDefault()}>
                    <input type="hidden" name="id" value={i.id} />
                    <button type="submit" className="rounded-lg p-1.5 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={14} /></button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
      <Card title="Phone brands" actions={<Dialog id="brand-new" title="New brand" trigger={<span className="btn btn-primary btn-sm"><Plus size={16} /> New brand</span>}><BrandForm /></Dialog>}>
        <Table head={["Brand", "Active", "Order", ""]}>
          {brands.map((b) => (
            <tr key={b.id}>
              <td className="px-3 py-2.5 font-bold text-navy-900">{b.name}</td>
              <td className="px-3 py-2.5">{b.active ? "Yes" : "No"}</td>
              <td className="px-3 py-2.5">{b.sortOrder}</td>
              <td className="px-3 py-2.5">
                <div className="flex gap-2">
                  <Dialog id={`brand-${b.id}`} title={`Edit ${b.name}`} trigger={<span className="btn btn-outline btn-sm"><Pencil size={13} /> Edit</span>}>
                    <BrandForm b={b} />
                  </Dialog>
                  <form action={deleteBrandAction}>
                    <input type="hidden" name="id" value={b.id} />
                    <button type="submit" className="rounded-lg p-1.5 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={14} /></button>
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

function IssueForm({ i }: { i?: typeof repairIssues.$inferSelect }) {
  return (
    <ActionForm action={saveIssueAction} closeDialogId={i ? `issue-${i.id}` : "issue-new"} className="grid gap-3" submitLabel="Save issue">
      {i && <input type="hidden" name="id" value={i.id} />}
      <Field name="nameEn" label="Issue (English)" defaultValue={i?.nameEn} required />
      <Field name="nameHi" label="Issue (Hindi)" defaultValue={i?.nameHi} />
      <Field name="defaultPrice" label="Starting price (₹, 0 = quote after inspection)" type="number" min="0" defaultValue={i?.defaultPrice ?? 0} required />
      <Field name="sortOrder" label="Sort order" type="number" defaultValue={i?.sortOrder ?? 0} />
      <Check name="active" label="Active" defaultChecked={i?.active ?? true} />
    </ActionForm>
  );
}

function BrandForm({ b }: { b?: typeof repairBrands.$inferSelect }) {
  return (
    <ActionForm action={saveBrandAction} closeDialogId={b ? `brand-${b.id}` : "brand-new"} className="grid gap-3" submitLabel="Save brand">
      {b && <input type="hidden" name="id" value={b.id} />}
      <Field name="name" label="Brand name" defaultValue={b?.name} required />
      <Field name="sortOrder" label="Sort order" type="number" defaultValue={b?.sortOrder ?? 0} />
      <Check name="active" label="Active" defaultChecked={b?.active ?? true} />
    </ActionForm>
  );
}
