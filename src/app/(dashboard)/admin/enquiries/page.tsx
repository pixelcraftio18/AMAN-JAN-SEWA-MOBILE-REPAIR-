import { desc, eq, sql } from "drizzle-orm";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { Card, Pill, Table } from "@/components/admin/ui";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { deleteEnquiryAction, setEnquiryStatusAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminEnquiries({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const filter = ["new", "read", "resolved"].includes(status ?? "") ? status : "all";
  const rows = await db
    .select()
    .from(enquiries)
    .where(filter === "all" ? sql`true` : eq(enquiries.status, filter as "new"))
    .orderBy(desc(enquiries.createdAt))
    .limit(300);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Enquiries, complaints & feedback</h1>
        <p className="text-sm text-slate-500">Each new message triggers an owner notification (when channels are configured).</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {["all", "new", "read", "resolved"].map((f) => (
          <Link key={f} href={`/admin/enquiries${f === "all" ? "" : `?status=${f}`}`} className={`chip ${f === filter ? "bg-navy-800 text-white" : "bg-white text-navy-800 ring-1 ring-navy-200 hover:bg-navy-50"}`}>
            {f}
          </Link>
        ))}
      </div>
      <Table head={["Received", "From", "Type", "Message", "Status", ""]}>
        {rows.length === 0 && (
          <tr>
            <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
              No messages.
            </td>
          </tr>
        )}
        {rows.map((e) => (
          <tr key={e.id} className="align-top">
            <td className="px-3 py-2.5 text-xs text-slate-500">{formatDateTime(e.createdAt, "en")}</td>
            <td className="px-3 py-2.5 text-xs">
              <div className="font-bold text-navy-900">{e.name}</div>
              <div>+91 {e.phone}</div>
              {e.email && <div className="text-navy-600">{e.email}</div>}
            </td>
            <td className="px-3 py-2.5">
              <Pill value={e.kind === "complaint" ? "failed" : e.kind === "feedback" ? "sent" : "new"} />
              <div className="mt-1 text-xs capitalize">{e.kind}</div>
            </td>
            <td className="max-w-[22rem] px-3 py-2.5 text-xs">
              {e.subject && <div className="font-bold text-navy-900">{e.subject}</div>}
              <div className="text-slate-700">{e.message}</div>
            </td>
            <td className="px-3 py-2.5">
              <StatusSelect id={e.id} status={e.status} action={setEnquiryStatusAction} options={["new", "read", "resolved"]} />
            </td>
            <td className="px-3 py-2.5">
              <form action={deleteEnquiryAction}>
                <input type="hidden" name="id" value={e.id} />
                <button type="submit" className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={15} /></button>
              </form>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
