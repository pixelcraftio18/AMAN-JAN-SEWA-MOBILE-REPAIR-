"use server";

import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import {
  adminUsers,
  bookingEvents,
  bookings,
  documentGuides,
  enquiries,
  notifications,
  officialLinks,
  repairBrands,
  repairIssues,
  reviews,
  services,
} from "@/db/schema";
import {
  clearLoginFailures,
  clientKey,
  createSession,
  destroySession,
  loginBlocked,
  recordLoginFailure,
  requireAdmin,
} from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createBookingRecord } from "@/lib/bookings";
import { notifyOwner, retryNotification, type NotifyInput } from "@/lib/notify";
import { getSettings, saveSettings } from "@/lib/settings";
import { sendDailyReport } from "@/lib/reports";
import { DAY_KEYS, findSensitivePattern, normalizePhone, todayISO } from "@/lib/utils";
import type { BookingStatus, HoursDay, NotifyPrefs, ServiceCategory, SiteSettings } from "@/lib/types";

export type AdminState = { ok: boolean; error?: string; message?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const int = (fd: FormData, key: string) => {
  const v = str(fd, key);
  if (v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : null;
};
const bool = (fd: FormData, key: string) => fd.get(key) === "on" || fd.get(key) === "true" || fd.get(key) === "1";
const lines = (value: string) =>
  value
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
const docLines = (value: string) =>
  lines(value).map((l) => {
    const [label, ...rest] = l.split("|");
    return { label: label.trim(), note: rest.join("|").trim() || undefined };
  });
const revalidateAll = () => revalidatePath("/", "layout");

/* ---------------------------------- auth ---------------------------------- */

export async function loginAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  const email = str(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const key = `login:${await clientKey()}`;
  if (loginBlocked(key)) return { ok: false, error: "Too many attempts. Please try again in a few minutes." };
  let user;
  try {
    [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  } catch {
    return { ok: false, error: "Database unavailable. Please try again." };
  }
  if (!user || !verifyPassword(password, user.passwordHash)) {
    recordLoginFailure(key);
    return { ok: false, error: "Incorrect email or password." };
  }
  clearLoginFailures(key);
  await createSession(user.id);
  await db.update(adminUsers).set({ lastLoginAt: new Date() }).where(eq(adminUsers.id, user.id));
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

export async function changePasswordAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  const user = await requireAdmin();
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (!verifyPassword(current, user.passwordHash)) return { ok: false, error: "Current password is incorrect." };
  if (next.length < 10) return { ok: false, error: "New password must be at least 10 characters." };
  if (next !== confirm) return { ok: false, error: "New passwords do not match." };
  await db
    .update(adminUsers)
    .set({ passwordHash: hashPassword(next), mustChangePassword: false })
    .where(eq(adminUsers.id, user.id));
  return { ok: true, message: "Password updated." };
}

/* -------------------------------- bookings -------------------------------- */

const STATUSES: BookingStatus[] = ["received", "processing", "ready", "completed", "cancelled"];

export async function updateBookingStatusAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id");
  const status = str(formData, "status") as BookingStatus;
  const note = str(formData, "note");
  if (!STATUSES.includes(status)) return;
  const [booking] = await db.select().from(bookings).where(eq(bookings.id, id)).limit(1);
  if (!booking) return;
  if (booking.status === status) return;
  const now = new Date();
  await db
    .update(bookings)
    .set({
      status,
      statusUpdatedAt: now,
      completedAt: status === "completed" ? now : null,
      updatedAt: now,
    })
    .where(eq(bookings.id, id));
  await db.insert(bookingEvents).values({
    bookingId: id,
    fromStatus: booking.status,
    toStatus: status,
    note: note || null,
    changedBy: "admin",
  });
  if (status !== "cancelled") {
    const code = booking.requestCode;
    const name = booking.customerName;
    const phone = booking.phone;
    after(() =>
      notifyOwner({
        event: "status",
        reference: code,
        title: `Request ${code} is now ${status}`,
        lines: [`Customer: ${name}, +91 ${phone}`, note ? `Note: ${note.slice(0, 200)}` : "Status updated from the admin dashboard"],
        siteUrl: `${(process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "")}/admin/bookings`,
      }).catch(() => undefined),
    );
  }
  revalidateAll();
}

export async function updateBookingDetailsAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const id = str(formData, "id");
  const phone = normalizePhone(str(formData, "phone"));
  if (!phone) return { ok: false, error: "Enter a valid 10-digit mobile number." };
  const preferredDate = str(formData, "preferredDate") || null;
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) return { ok: false, error: "Invalid date." };
  await db
    .update(bookings)
    .set({
      customerName: str(formData, "customerName"),
      phone,
      modelName: str(formData, "modelName") || null,
      preferredDate,
      estimatePrice: int(formData, "estimatePrice"),
      finalPrice: int(formData, "finalPrice"),
      adminNote: str(formData, "adminNote") || null,
      updatedAt: new Date(),
    })
    .where(eq(bookings.id, id));
  revalidateAll();
  return { ok: true, message: "Request details saved." };
}

export async function createBookingAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const type = str(formData, "type") as "repair" | "digital";
  const phone = normalizePhone(str(formData, "phone"));
  const name = str(formData, "customerName");
  if (!phone) return { ok: false, error: "Enter a valid mobile number." };
  if (name.length < 2) return { ok: false, error: "Enter the customer name." };
  const preferredDate = str(formData, "preferredDate") || null;
  const description = str(formData, "description");
  if (findSensitivePattern(description)) return { ok: false, error: "Remove Aadhaar/PAN/OTP details from the notes." };
  const serviceId = str(formData, "serviceId") || null;
  let serviceName = type === "repair" ? "Mobile repair" : "Service request";
  let estimate: number | null = null;
  if (serviceId) {
    const [service] = await db.select().from(services).where(eq(services.id, serviceId)).limit(1);
    if (service) {
      serviceName = service.nameEn;
      estimate = service.price ?? null;
    }
  }
  const row = await createBookingRecord({
    type,
    serviceId,
    customerName: name,
    phone,
    description,
    preferredDate,
    estimatePrice: estimate,
    source: "admin",
  });
  void serviceName;
  revalidateAll();
  return { ok: true, message: `Request ${row.requestCode} created.` };
}

export async function deleteBookingAction(formData: FormData) {
  await requireAdmin();
  await db.delete(bookings).where(eq(bookings.id, str(formData, "id")));
  revalidateAll();
}

/* -------------------------------- services -------------------------------- */

export async function saveServiceAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const id = str(formData, "id");
  const slug = str(formData, "slug").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const values = {
    slug,
    category: (str(formData, "category") === "digital" ? "digital" : "mobile") as ServiceCategory,
    nameEn: str(formData, "nameEn"),
    nameHi: str(formData, "nameHi"),
    summaryEn: str(formData, "summaryEn"),
    summaryHi: str(formData, "summaryHi"),
    icon: str(formData, "icon") || "Smartphone",
    price: int(formData, "price"),
    priceNoteEn: str(formData, "priceNoteEn"),
    priceNoteHi: str(formData, "priceNoteHi"),
    featured: bool(formData, "featured"),
    active: bool(formData, "active"),
    sortOrder: int(formData, "sortOrder") ?? 0,
  };
  if (!slug || !values.nameEn) return { ok: false, error: "Slug and English name are required." };
  try {
    if (id) {
      await db.update(services).set({ ...values, updatedAt: new Date() }).where(eq(services.id, id));
    } else {
      await db.insert(services).values(values);
    }
  } catch {
    return { ok: false, error: "Could not save — is the slug already in use?" };
  }
  revalidateAll();
  return { ok: true, message: "Service saved." };
}

export async function deleteServiceAction(formData: FormData) {
  await requireAdmin();
  await db.update(services).set({ active: false }).where(eq(services.id, str(formData, "id")));
  revalidateAll();
}

export async function saveBrandAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const id = str(formData, "id");
  const name = str(formData, "name");
  if (!name) return { ok: false, error: "Brand name required." };
  const values = { name, active: bool(formData, "active"), sortOrder: int(formData, "sortOrder") ?? 0 };
  if (id) await db.update(repairBrands).set(values).where(eq(repairBrands.id, id));
  else await db.insert(repairBrands).values(values);
  revalidateAll();
  return { ok: true, message: "Brand saved." };
}

export async function deleteBrandAction(formData: FormData) {
  await requireAdmin();
  await db.delete(repairBrands).where(eq(repairBrands.id, str(formData, "id")));
  revalidateAll();
}

export async function saveIssueAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const id = str(formData, "id");
  const values = {
    nameEn: str(formData, "nameEn"),
    nameHi: str(formData, "nameHi") || str(formData, "nameEn"),
    defaultPrice: int(formData, "defaultPrice") ?? 0,
    active: bool(formData, "active"),
    sortOrder: int(formData, "sortOrder") ?? 0,
  };
  if (!values.nameEn) return { ok: false, error: "Issue name required." };
  if (id) await db.update(repairIssues).set(values).where(eq(repairIssues.id, id));
  else await db.insert(repairIssues).values(values);
  revalidateAll();
  return { ok: true, message: "Issue and price saved." };
}

export async function deleteIssueAction(formData: FormData) {
  await requireAdmin();
  await db.delete(repairIssues).where(eq(repairIssues.id, str(formData, "id")));
  revalidateAll();
}

/* ------------------------------- guidance -------------------------------- */

export async function saveGuideAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const id = str(formData, "id");
  const slug = str(formData, "slug").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const lastVerified = str(formData, "lastVerified") || todayISO();
  if (!slug || !str(formData, "titleEn")) return { ok: false, error: "Slug and English title required." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastVerified)) return { ok: false, error: "Last-verified date must be YYYY-MM-DD." };
  const values = {
    slug,
    titleEn: str(formData, "titleEn"),
    titleHi: str(formData, "titleHi") || str(formData, "titleEn"),
    summaryEn: str(formData, "summaryEn"),
    summaryHi: str(formData, "summaryHi") || str(formData, "summaryEn"),
    eligibilityEn: lines(str(formData, "eligibilityEn")),
    eligibilityHi: lines(str(formData, "eligibilityHi")),
    documentsEn: docLines(str(formData, "documentsEn")),
    documentsHi: docLines(str(formData, "documentsHi")),
    instructionsEn: lines(str(formData, "instructionsEn")),
    instructionsHi: lines(str(formData, "instructionsHi")),
    warningsEn: lines(str(formData, "warningsEn")),
    warningsHi: lines(str(formData, "warningsHi")),
    officialLinks: str(formData, "officialLinks").split(",").map((s) => s.trim()).filter(Boolean),
    lastVerified,
    sortOrder: int(formData, "sortOrder") ?? 0,
    active: bool(formData, "active"),
  };
  try {
    if (id) await db.update(documentGuides).set(values).where(eq(documentGuides.id, id));
    else await db.insert(documentGuides).values(values);
  } catch {
    return { ok: false, error: "Could not save — is the slug already in use?" };
  }
  revalidateAll();
  return { ok: true, message: "Guide saved." };
}

export async function deleteGuideAction(formData: FormData) {
  await requireAdmin();
  await db.delete(documentGuides).where(eq(documentGuides.id, str(formData, "id")));
  revalidateAll();
}

export async function verifyGuidesAction(): Promise<AdminState> {
  await requireAdmin();
  const today = todayISO();
  await db.update(documentGuides).set({ lastVerified: today });
  await saveSettings({ lastVerified: today });
  revalidateAll();
  return { ok: true, message: "All guides marked verified today." };
}

export async function saveLinkAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const id = str(formData, "id");
  const url = str(formData, "url");
  if (!/^https:\/\/[^\s]+$/.test(url)) return { ok: false, error: "Enter an official https:// URL." };
  const values = {
    category: str(formData, "category"),
    titleEn: str(formData, "titleEn"),
    titleHi: str(formData, "titleHi") || str(formData, "titleEn"),
    descriptionEn: str(formData, "descriptionEn"),
    descriptionHi: str(formData, "descriptionHi") || str(formData, "descriptionEn"),
    url,
    sortOrder: int(formData, "sortOrder") ?? 0,
    active: bool(formData, "active"),
  };
  if (!values.category || !values.titleEn) return { ok: false, error: "Category and title required." };
  if (id) await db.update(officialLinks).set(values).where(eq(officialLinks.id, id));
  else await db.insert(officialLinks).values(values);
  revalidateAll();
  return { ok: true, message: "Link saved." };
}

export async function deleteLinkAction(formData: FormData) {
  await requireAdmin();
  await db.delete(officialLinks).where(eq(officialLinks.id, str(formData, "id")));
  revalidateAll();
}

/* ------------------------------ reviews/enquiries ------------------------------ */

export async function setReviewAction(formData: FormData) {
  await requireAdmin();
  await db
    .update(reviews)
    .set({ approved: str(formData, "approve") === "1" })
    .where(eq(reviews.id, str(formData, "id")));
  revalidateAll();
}

export async function deleteReviewAction(formData: FormData) {
  await requireAdmin();
  await db.delete(reviews).where(eq(reviews.id, str(formData, "id")));
  revalidateAll();
}

export async function setEnquiryStatusAction(formData: FormData) {
  await requireAdmin();
  const status = str(formData, "status");
  if (!["new", "read", "resolved"].includes(status)) return;
  await db
    .update(enquiries)
    .set({ status: status as "new" | "read" | "resolved", updatedAt: new Date() })
    .where(eq(enquiries.id, str(formData, "id")));
  revalidateAll();
}

export async function deleteEnquiryAction(formData: FormData) {
  await requireAdmin();
  await db.delete(enquiries).where(eq(enquiries.id, str(formData, "id")));
  revalidateAll();
}

/* -------------------------------- settings -------------------------------- */

export async function saveBusinessAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const whatsapp = normalizePhone(str(formData, "whatsapp"));
  if (!whatsapp) return { ok: false, error: "Enter a valid WhatsApp mobile number." };
  const lastVerified = str(formData, "lastVerified") || todayISO();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastVerified)) return { ok: false, error: "Last-verified date must be YYYY-MM-DD." };
  await saveSettings({
    businessNameEn: str(formData, "businessNameEn"),
    businessNameHi: str(formData, "businessNameHi") || str(formData, "businessNameEn"),
    taglineEn: str(formData, "taglineEn"),
    taglineHi: str(formData, "taglineHi") || str(formData, "taglineEn"),
    phone: str(formData, "phone"),
    whatsapp,
    email: str(formData, "email"),
    addressEn: str(formData, "addressEn"),
    addressHi: str(formData, "addressHi") || str(formData, "addressEn"),
    mapsUrl: str(formData, "mapsUrl") || "https://www.google.com/maps",
    heroTitleEn: str(formData, "heroTitleEn"),
    heroTitleHi: str(formData, "heroTitleHi") || str(formData, "heroTitleEn"),
    heroSubtitleEn: str(formData, "heroSubtitleEn"),
    heroSubtitleHi: str(formData, "heroSubtitleHi") || str(formData, "heroSubtitleEn"),
    aboutEn: lines(str(formData, "aboutEn")),
    aboutHi: lines(str(formData, "aboutHi")),
    announcementEn: str(formData, "announcementEn"),
    announcementHi: str(formData, "announcementHi") || str(formData, "announcementEn"),
    lastVerified,
  } satisfies Partial<SiteSettings>);
  revalidateAll();
  return { ok: true, message: "Business details saved." };
}

export async function saveHoursAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const hours: HoursDay[] = DAY_KEYS.map((day) => {
    const closed = bool(formData, `${day}-closed`);
    const open = str(formData, `${day}-open`) || "10:00";
    const close = str(formData, `${day}-close`) || "20:00";
    return { day, open, close, closed };
  });
  await saveSettings({ hours });
  revalidateAll();
  return { ok: true, message: "Opening hours saved." };
}

export async function saveNotifyAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const current = await getSettings();
  const whatsapp = str(formData, "ownerWhatsapp");
  if (whatsapp && !normalizePhone(whatsapp)) return { ok: false, error: "Owner WhatsApp number is invalid." };
  const notify: NotifyPrefs = {
    ...current.notify,
    whatsappEnabled: bool(formData, "whatsappEnabled"),
    emailEnabled: bool(formData, "emailEnabled"),
    ownerWhatsapp: whatsapp ? (normalizePhone(whatsapp) ?? whatsapp) : "",
    ownerEmail: str(formData, "ownerEmail"),
    onBooking: bool(formData, "onBooking"),
    onEnquiry: bool(formData, "onEnquiry"),
    onStatusChange: bool(formData, "onStatusChange"),
    dailyReport: bool(formData, "dailyReport"),
  };
  await saveSettings({ notify });
  revalidateAll();
  return { ok: true, message: "Notification preferences saved." };
}

/* ------------------------------ notifications ------------------------------ */

export async function sendDailyReportNowAction(): Promise<AdminState> {
  await requireAdmin();
  const result = await sendDailyReport(todayISO());
  if (result.status === "sent") return { ok: true, message: "Daily report emailed." };
  return { ok: false, error: result.error ?? `Report not sent (${result.status}).` };
}

export async function retryNotificationAction(_prev: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const id = str(formData, "id");
  const [n] = await db.select().from(notifications).where(eq(notifications.id, id)).limit(1);
  if (!n) return { ok: false, error: "Notification not found." };
  const payload = (n.payload ?? {}) as { title?: string; lines?: string[] };
  const input: NotifyInput = {
    event: n.event as NotifyInput["event"],
    reference: n.reference,
    title: payload.title ?? n.event,
    lines: payload.lines ?? [],
  };
  const outcomes = await retryNotification(id, input);
  const failed = outcomes.filter((o) => o.status !== "sent");
  if (failed.length === 0) return { ok: true, message: "Notification re-sent." };
  return { ok: false, error: failed.map((f) => f.error ?? f.status).join(" ") };
}
