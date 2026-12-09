import { and, count, eq, gte, lte, sql } from "drizzle-orm";
import type { AnyPgColumn } from "drizzle-orm/pg-core";
import { db } from "@/db";
import {
  bookings,
  dailyReports,
  enquiries,
  notifications,
  reviews,
} from "@/db/schema";
import { getSettings } from "@/lib/settings";
import { emailConfigured } from "@/lib/notify";
import { formatINR, todayISO } from "@/lib/utils";

export interface DailyReportSummary {
  date: string;
  enquiries: { total: number; newCount: number; resolved: number; complaints: number };
  bookings: { total: number; repair: number; digital: number; received: number; processing: number; ready: number; completed: number };
  pendingTotal: number;
  reviews: { submitted: number; awaitingApproval: number };
  notifications: { sent: number; failed: number; skipped: number };
}

export async function buildDailyReport(dateISO: string): Promise<DailyReportSummary> {
  const start = new Date(`${dateISO}T00:00:00+05:30`);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);

  const inRange = (column: AnyPgColumn) =>
    and(gte(column, start), lte(column, end));

  const [enq] = await db
    .select({ value: count() })
    .from(enquiries)
    .where(inRange(enquiries.createdAt));
  const [enqNew] = await db
    .select({ value: count() })
    .from(enquiries)
    .where(and(inRange(enquiries.createdAt), eq(enquiries.status, "new")));
  const [enqResolved] = await db
    .select({ value: count() })
    .from(enquiries)
    .where(and(inRange(enquiries.createdAt), eq(enquiries.status, "resolved")));
  const [enqComplaints] = await db
    .select({ value: count() })
    .from(enquiries)
    .where(and(inRange(enquiries.createdAt), eq(enquiries.kind, "complaint")));

  const bookingCounts = await db
    .select({ status: bookings.status, type: bookings.type, value: count() })
    .from(bookings)
    .where(inRange(bookings.createdAt))
    .groupBy(bookings.status, bookings.type);
  const bookingSummary = {
    total: 0, repair: 0, digital: 0, received: 0, processing: 0, ready: 0, completed: 0,
  };
  for (const row of bookingCounts) {
    bookingSummary.total += row.value;
    if (row.type === "repair") bookingSummary.repair += row.value;
    else bookingSummary.digital += row.value;
    if (row.status in bookingSummary) {
      bookingSummary[row.status as keyof typeof bookingSummary] += row.value;
    }
  }

  const [pending] = await db
    .select({ value: count() })
    .from(bookings)
    .where(sql`${bookings.status} in ('received','processing','ready')`);

  const [revSubmitted] = await db
    .select({ value: count() })
    .from(reviews)
    .where(inRange(reviews.createdAt));
  const [revPending] = await db
    .select({ value: count() })
    .from(reviews)
    .where(eq(reviews.approved, false));

  const notifRows = await db
    .select({ status: notifications.status, value: count() })
    .from(notifications)
    .where(inRange(notifications.createdAt))
    .groupBy(notifications.status);
  const notif = { sent: 0, failed: 0, skipped: 0 };
  for (const row of notifRows) {
    if (row.status in notif) notif[row.status as keyof typeof notif] += row.value;
  }

  return {
    date: dateISO,
    enquiries: {
      total: enq?.value ?? 0,
      newCount: enqNew?.value ?? 0,
      resolved: enqResolved?.value ?? 0,
      complaints: enqComplaints?.value ?? 0,
    },
    bookings: bookingSummary,
    pendingTotal: pending?.value ?? 0,
    reviews: { submitted: revSubmitted?.value ?? 0, awaitingApproval: revPending?.value ?? 0 },
    notifications: notif,
  };
}

export function reportLines(summary: DailyReportSummary) {
  return [
    `Date: ${summary.date}`,
    `Enquiries: ${summary.enquiries.total} (new ${summary.enquiries.newCount}, resolved ${summary.enquiries.resolved}, complaints ${summary.enquiries.complaints})`,
    `New bookings: ${summary.bookings.total} (repair ${summary.bookings.repair}, digital ${summary.bookings.digital})`,
    `New bookings by status: received ${summary.bookings.received}, processing ${summary.bookings.processing}, ready ${summary.bookings.ready}, completed ${summary.bookings.completed}`,
    `All open requests: ${summary.pendingTotal}`,
    `Reviews: ${summary.reviews.submitted} submitted, ${summary.reviews.awaitingApproval} awaiting approval`,
    `Notifications: ${summary.notifications.sent} sent, ${summary.notifications.failed} failed, ${summary.notifications.skipped} skipped`,
  ];
}

export async function sendDailyReport(dateISO = todayISO()) {
  const summary = await buildDailyReport(dateISO);
  const settings = await getSettings();
  const recipient = settings.notify.ownerEmail || settings.email;
  const [existing] = await db
    .select()
    .from(dailyReports)
    .where(eq(dailyReports.reportDate, dateISO))
    .limit(1);

  let status = "pending";
  let error: string | null = null;
  let providerId: string | null = null;

  if (!settings.notify.dailyReport) {
    status = "skipped";
    error = "Daily reports disabled in notification preferences.";
  } else if (!emailConfigured()) {
    status = "skipped";
    error = "SMTP not configured (SMTP_HOST, SMTP_PORT, SMTP_FROM).";
  } else if (!recipient.includes("@")) {
    status = "skipped";
    error = "Owner email missing in Settings.";
  } else {
    try {
      const { sendReportEmail } = await import("@/lib/mail");
      providerId = await sendReportEmail(recipient, summary);
      status = "sent";
    } catch (e) {
      status = "failed";
      error = e instanceof Error ? e.message.slice(0, 400) : String(e);
    }
  }

  const values = {
    summary: summary as unknown as Record<string, unknown>,
    status,
    recipient,
    error,
    sentAt: status === "sent" ? new Date() : null,
  };
  if (existing) {
    await db.update(dailyReports).set(values).where(eq(dailyReports.id, existing.id));
  } else {
    await db.insert(dailyReports).values({ reportDate: dateISO, ...values });
  }
  return { summary, status, error };
}

export function reportCsv(summary: DailyReportSummary) {
  const rows: Array<Array<string | number>> = [
    ["Section", "Metric", "Value"],
    ["Enquiries", "Total", summary.enquiries.total],
    ["Enquiries", "New", summary.enquiries.newCount],
    ["Enquiries", "Resolved", summary.enquiries.resolved],
    ["Enquiries", "Complaints", summary.enquiries.complaints],
    ["Bookings", "New today", summary.bookings.total],
    ["Bookings", "Repair", summary.bookings.repair],
    ["Bookings", "Digital service", summary.bookings.digital],
    ["Bookings", "Received", summary.bookings.received],
    ["Bookings", "Processing", summary.bookings.processing],
    ["Bookings", "Ready", summary.bookings.ready],
    ["Bookings", "Completed", summary.bookings.completed],
    ["Open requests", "All", summary.pendingTotal],
    ["Reviews", "Submitted", summary.reviews.submitted],
    ["Reviews", "Awaiting approval", summary.reviews.awaitingApproval],
    ["Notifications", "Sent", summary.notifications.sent],
    ["Notifications", "Failed", summary.notifications.failed],
    ["Notifications", "Skipped", summary.notifications.skipped],
  ];
  return rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
}

export function summaryBullet(summary: DailyReportSummary, key: "enquiries" | "bookings" | "pendingTotal") {
  if (key === "pendingTotal") return String(summary.pendingTotal);
  if (key === "enquiries") return String(summary.enquiries.total);
  return String(summary.bookings.total);
}

export const INR = formatINR;
