import { and, gte, lte, sql } from "drizzle-orm";
import { db } from "@/db";
import { bookings, enquiries, services } from "@/db/schema";
import { getSessionUser } from "@/lib/auth";
import { csvEscape } from "@/lib/utils";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Non-sensitive CSV export (no names, phones or emails). Owner only. */
export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const url = new URL(request.url);
  const from = url.searchParams.get("from") ?? "";
  const to = url.searchParams.get("to") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || from > to) {
    return NextResponse.json({ error: "invalid_range" }, { status: 400 });
  }
  const start = new Date(`${from}T00:00:00+05:30`);
  const end = new Date(`${to}T23:59:59+05:30`);
  const rows = await db
    .select({
      code: bookings.requestCode,
      type: bookings.type,
      status: bookings.status,
      serviceId: bookings.serviceId,
      estimate: bookings.estimatePrice,
      final: bookings.finalPrice,
      preferred: bookings.preferredDate,
      created: bookings.createdAt,
      updated: bookings.statusUpdatedAt,
    })
    .from(bookings)
    .where(and(gte(bookings.createdAt, start), lte(bookings.createdAt, end)))
    .orderBy(bookings.createdAt);
  const serviceRows = await db.select({ id: services.id, nameEn: services.nameEn }).from(services);
  const names = new Map(serviceRows.map((s) => [s.id, s.nameEn]));
  const enquiryCounts = await db
    .select({ kind: enquiries.kind, count: sql<number>`count(*)` })
    .from(enquiries)
    .where(and(gte(enquiries.createdAt, start), lte(enquiries.createdAt, end)))
    .groupBy(enquiries.kind);

  const lines: string[] = [["Request ID", "Type", "Service", "Status", "Estimate (INR)", "Final (INR)", "Preferred date", "Submitted (IST)", "Last status change (IST)"].map(csvEscape).join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.code,
        r.type,
        r.serviceId ? (names.get(r.serviceId) ?? "") : "",
        r.status,
        r.estimate ?? "",
        r.final ?? "",
        r.preferred ?? "",
        r.created.toISOString(),
        r.updated.toISOString(),
      ]
        .map(csvEscape)
        .join(","),
    );
  }
  lines.push("");
  for (const e of enquiryCounts) lines.push([csvEscape(`Enquiries (${e.kind})`), String(e.count)].join(","));
  const csv = lines.join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="amanjansewa-report-${from}-to-${to}.csv"`,
    },
  });
}
