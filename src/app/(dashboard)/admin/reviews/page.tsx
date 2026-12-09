import { desc, eq } from "drizzle-orm";
import { Check, Trash2 } from "lucide-react";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { Card } from "@/components/admin/ui";
import { deleteReviewAction, setReviewAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";
import { Stars } from "@/components/ui";

export const dynamic = "force-dynamic";

async function List({ approved }: { approved: boolean }) {
  const rows = await db.select().from(reviews).where(eq(reviews.approved, approved)).orderBy(desc(reviews.createdAt)).limit(200);
  return (
    <ul className="divide-y divide-navy-100">
      {rows.length === 0 && <li className="py-6 text-center text-sm text-slate-500">Nothing here.</li>}
      {rows.map((r) => (
        <li key={r.id} className="flex flex-wrap items-start gap-3 py-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-navy-900">{r.name}</span>
              {r.locality && <span className="text-xs text-slate-500">· {r.locality}</span>}
              <Stars value={r.rating} />
              <span className="text-xs text-slate-400">{formatDateTime(r.createdAt, "en")}</span>
            </div>
            <p className="mt-1 text-sm text-slate-700">{r.comment}</p>
          </div>
          <div className="flex gap-2">
            <form action={setReviewAction}>
              <input type="hidden" name="id" value={r.id} />
              <input type="hidden" name="approve" value={approved ? "0" : "1"} />
              <button type="submit" className={`btn btn-sm ${approved ? "btn-outline" : "btn-green"}`}>
                <Check size={14} /> {approved ? "Unpublish" : "Approve & publish"}
              </button>
            </form>
            <form action={deleteReviewAction}>
              <input type="hidden" name="id" value={r.id} />
              <button type="submit" className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={15} /></button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function AdminReviews() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-900">Customer reviews</h1>
        <p className="text-sm text-slate-500">Reviews appear on the home page only after you approve them. Nothing is pre-populated.</p>
      </div>
      <Card title="Awaiting approval">
        <List approved={false} />
      </Card>
      <Card title="Published">
        <List approved={true} />
      </Card>
    </div>
  );
}
