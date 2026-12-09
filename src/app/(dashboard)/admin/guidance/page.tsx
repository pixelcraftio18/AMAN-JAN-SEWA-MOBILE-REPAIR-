import { asc } from "drizzle-orm";
import Link from "next/link";
import { CalendarCheck, Pencil, Plus, Trash2 } from "lucide-react";
import { db } from "@/db";
import { documentGuides, officialLinks } from "@/db/schema";
import { Card, Check, Field, Table, TextArea } from "@/components/admin/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { Dialog } from "@/components/admin/Dialog";
import { deleteGuideAction, deleteLinkAction, saveGuideAction, saveLinkAction, verifyGuidesAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const list = (v: string[]) => v.join("\n");
const docs = (v: { label: string; note?: string }[]) => v.map((d) => (d.note ? `${d.label} | ${d.note}` : d.label)).join("\n");

function GuideForm({ g }: { g?: typeof documentGuides.$inferSelect }) {
  return (
    <ActionForm action={saveGuideAction} closeDialogId={g ? `guide-${g.id}` : "guide-new"} className="grid gap-3 sm:grid-cols-2" submitLabel="Save guide">
      {g && <input type="hidden" name="id" value={g.id} />}
      <Field name="slug" label="Slug" defaultValue={g?.slug} required />
      <Field name="lastVerified" label="Last verified (YYYY-MM-DD)" defaultValue={g?.lastVerified} required />
      <Field name="titleEn" label="Title (English)" defaultValue={g?.titleEn} required />
      <Field name="titleHi" label="Title (Hindi)" defaultValue={g?.titleHi} />
      <TextArea name="summaryEn" label="Summary (English)" defaultValue={g?.summaryEn} rows={3} />
      <TextArea name="summaryHi" label="Summary (Hindi)" defaultValue={g?.summaryHi} rows={3} />
      <TextArea name="eligibilityEn" label="Eligibility (English) — one per line" defaultValue={list(g?.eligibilityEn ?? [])} />
      <TextArea name="eligibilityHi" label="Eligibility (Hindi) — one per line" defaultValue={list(g?.eligibilityHi ?? [])} />
      <TextArea name="documentsEn" label="Checklist (English) — label | note per line" defaultValue={docs(g?.documentsEn ?? [])} />
      <TextArea name="documentsHi" label="Checklist (Hindi) — label | note per line" defaultValue={docs(g?.documentsHi ?? [])} />
      <TextArea name="instructionsEn" label="Steps (English) — one per line" defaultValue={list(g?.instructionsEn ?? [])} />
      <TextArea name="instructionsHi" label="Steps (Hindi) — one per line" defaultValue={list(g?.instructionsHi ?? [])} />
      <TextArea name="warningsEn" label="Warnings (English) — one per line" defaultValue={list(g?.warningsEn ?? [])} />
      <TextArea name="warningsHi" label="Warnings (Hindi) — one per line" defaultValue={list(g?.warningsHi ?? [])} />
      <Field name="officialLinks" label="Official link categories (comma-separated)" defaultValue={(g?.officialLinks ?? []).join(", ")} hint="e.g. pan-protean, pan-utiitsl, uidai, edistrict" />
      <Field name="sortOrder" label="Sort order" type="number" defaultValue={g?.sortOrder ?? 0} />
      <Check name="active" label="Active" defaultChecked={g?.active ?? true} />
    </ActionForm>
  );
}

function LinkForm({ l }: { l?: typeof officialLinks.$inferSelect }) {
  return (
    <ActionForm action={saveLinkAction} closeDialogId={l ? `link-${l.id}` : "link-new"} className="grid gap-3 sm:grid-cols-2" submitLabel="Save link">
      {l && <input type="hidden" name="id" value={l.id} />}
      <Field name="category" label="Category key (e.g. pan-protean, uidai, edistrict)" defaultValue={l?.category} required />
      <Field name="url" label="Official URL (https)" defaultValue={l?.url} required />
      <Field name="titleEn" label="Title (English)" defaultValue={l?.titleEn} required />
      <Field name="titleHi" label="Title (Hindi)" defaultValue={l?.titleHi} />
      <TextArea name="descriptionEn" label="Description (English)" defaultValue={l?.descriptionEn} rows={2} />
      <TextArea name="descriptionHi" label="Description (Hindi)" defaultValue={l?.descriptionHi} rows={2} />
      <Field name="sortOrder" label="Sort order" type="number" defaultValue={l?.sortOrder ?? 0} />
      <Check name="active" label="Active" defaultChecked={l?.active ?? true} />
    </ActionForm>
  );
}

export default async function AdminGuidance() {
  await requireAdmin();
  const [guides, links] = await Promise.all([db.select().from(documentGuides).orderBy(asc(documentGuides.sortOrder)), db.select().from(officialLinks).orderBy(asc(officialLinks.sortOrder))]);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Document guidance & official links</h1>
          <p className="text-sm text-slate-500">Checklists are sourced from official portals. Update the last-verified date whenever you re-check them.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ActionForm action={verifyGuidesAction} submitLabel="Mark all verified today" submitClass="btn-outline" />
          <Dialog id="guide-new" wide title="New guide" trigger={<span className="btn btn-primary btn-sm"><Plus size={16} /> New guide</span>}>
            <GuideForm />
          </Dialog>
          <Dialog id="link-new" wide title="New official link" trigger={<span className="btn btn-primary btn-sm"><Plus size={16} /> New link</span>}>
            <LinkForm />
          </Dialog>
        </div>
      </div>
      <Card title="Document guides">
        <Table head={["Guide", "Last verified", "Links", "Active", "Order", ""]}>
          {guides.map((g) => (
            <tr key={g.id}>
              <td className="px-3 py-2.5">
                <div className="font-bold text-navy-900">{g.titleEn}</div>
                <Link href={`/documents?service=${g.slug}`} target="_blank" className="text-xs text-navy-600 underline-offset-2 hover:underline">
                  /documents?service={g.slug}
                </Link>
              </td>
              <td className="px-3 py-2.5">{g.lastVerified}</td>
              <td className="px-3 py-2.5 text-xs">{g.officialLinks.join(", ") || "—"}</td>
              <td className="px-3 py-2.5">{g.active ? "Yes" : "No"}</td>
              <td className="px-3 py-2.5">{g.sortOrder}</td>
              <td className="px-3 py-2.5">
                <div className="flex gap-2">
                  <Dialog id={`guide-${g.id}`} wide title={`Edit ${g.titleEn}`} trigger={<span className="btn btn-outline btn-sm"><Pencil size={13} /> Edit</span>}>
                    <GuideForm g={g} />
                  </Dialog>
                  <form action={deleteGuideAction} onSubmit={(e) => !window.confirm("Delete this guide?") && e.preventDefault()}>
                    <input type="hidden" name="id" value={g.id} />
                    <button type="submit" className="rounded-lg p-1.5 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={14} /></button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
      <Card title="Official links" desc="Every link opens in a new tab on the public website.">
        <Table head={["Category", "Title", "URL", "Active", ""]}>
          {links.map((l) => (
            <tr key={l.id}>
              <td className="px-3 py-2.5 font-mono text-xs">{l.category}</td>
              <td className="px-3 py-2.5 font-bold text-navy-900">{l.titleEn}</td>
              <td className="max-w-[18rem] truncate px-3 py-2.5 text-xs text-navy-600">
                <CalendarCheck size={12} className="mr-1 inline" />
                {l.url}
              </td>
              <td className="px-3 py-2.5">{l.active ? "Yes" : "No"}</td>
              <td className="px-3 py-2.5">
                <div className="flex gap-2">
                  <Dialog id={`link-${l.id}`} wide title={`Edit ${l.titleEn}`} trigger={<span className="btn btn-outline btn-sm"><Pencil size={13} /> Edit</span>}>
                    <LinkForm l={l} />
                  </Dialog>
                  <form action={deleteLinkAction}>
                    <input type="hidden" name="id" value={l.id} />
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
