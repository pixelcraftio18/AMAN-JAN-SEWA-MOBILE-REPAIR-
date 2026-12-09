import { NextResponse } from "next/server";
import { sendDailyReport } from "@/lib/reports";
import { todayISO } from "@/lib/utils";

export const dynamic = "force-dynamic";

/**
 * Daily owner report. Schedule with any cron service, e.g.:
 *   0 21 * * *  curl -fsS "https://your-domain/api/cron/daily-report?secret=$CRON_SECRET"
 * Requires CRON_SECRET to match. Delivery is real SMTP (or recorded as skipped).
 */
export async function GET(request: Request) {
  const secret = new URL(request.url).searchParams.get("secret");
  if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const result = await sendDailyReport(todayISO());
  return NextResponse.json({ status: result.status, error: result.error, summary: result.summary });
}
