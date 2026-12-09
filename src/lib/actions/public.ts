"use server";

import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { enquiries, repairBrands, repairIssues, reviews, services } from "@/db/schema";
import { createBookingRecord } from "@/lib/bookings";
import { withinRateLimit } from "@/lib/auth";
import { notifyOwner } from "@/lib/notify";
import { findSensitivePattern, formatDate, normalizePhone } from "@/lib/utils";

export type ActionState = { ok: boolean; error?: string; field?: string; requestId?: string };

const uuidOrEmpty = z.union([z.string().uuid(), z.literal("")]);
const base = {
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(10).max(16),
  website: z.string().max(0).optional().default(""),
};

const bookingSchema = z.object({
  ...base,
  type: z.enum(["repair", "digital"]),
  serviceId: uuidOrEmpty.optional().default(""),
  brandId: uuidOrEmpty.optional().default(""),
  issueId: uuidOrEmpty.optional().default(""),
  modelName: z.string().trim().max(80).optional().default(""),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  description: z.string().trim().max(600).optional().default(""),
  consent: z.string().optional().default(""),
});

const enquirySchema = z.object({
  ...base,
  email: z.string().trim().email().max(120).optional().or(z.literal("")).default(""),
  kind: z.enum(["enquiry", "complaint", "feedback"]).default("enquiry"),
  subject: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(5).max(1500),
});

const reviewSchema = z.object({
  name: z.string().trim().min(2).max(80),
  website: z.string().max(0).optional().default(""),
  locality: z.string().trim().max(80).optional().default(""),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(3).max(800),
});

function todayIST() {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function siteUrl(path: string) {
  return `${(process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "")}${path}`;
}

export async function submitBookingAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = bookingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.path[0]?.toString() === "phone" ? "phone" : "invalid" };
  const data = parsed.data;
  if (data.website) return { ok: false, error: "rate" }; // honeypot filled by a bot
  if (!(await withinRateLimit(15))) return { ok: false, error: "rate" };
  if (!["on", "true", "yes"].includes(data.consent)) return { ok: false, error: "consent" };
  const phone = normalizePhone(data.phone);
  if (!phone) return { ok: false, error: "phone" };
  if (data.preferredDate < todayIST()) return { ok: false, error: "date" };
  if (findSensitivePattern(data.description)) return { ok: false, error: "sensitive" };

  let serviceName = "";
  let estimate: number | null = null;
  let typeLabel = "";

  if (data.type === "repair") {
    if (!data.brandId) return { ok: false, error: "brand" };
    if (!data.issueId) return { ok: false, error: "issue" };
    const [brand] = await db.select().from(repairBrands).where(eq(repairBrands.id, data.brandId)).limit(1);
    const [issue] = await db.select().from(repairIssues).where(eq(repairIssues.id, data.issueId)).limit(1);
    if (!brand || !issue) return { ok: false, error: "issue" };
    serviceName = `${issue.nameEn} — ${brand.name}${data.modelName ? ` ${data.modelName}` : ""}`;
    estimate = issue.defaultPrice || null;
    typeLabel = "Mobile repair";
  } else {
    if (!data.serviceId) return { ok: false, error: "service" };
    const [service] = await db.select().from(services).where(eq(services.id, data.serviceId)).limit(1);
    if (!service) return { ok: false, error: "service" };
    serviceName = service.nameEn;
    estimate = service.price ?? null;
    typeLabel = "Digital service";
  }

  let row;
  try {
    row = await createBookingRecord({
      type: data.type,
      serviceId: data.serviceId || null,
      brandId: data.brandId || null,
      issueId: data.issueId || null,
      modelName: data.modelName || null,
      customerName: data.name,
      phone,
      description: data.description,
      preferredDate: data.preferredDate,
      estimatePrice: estimate,
    });
  } catch {
    return { ok: false, error: "failed" };
  }

  const code = row.requestCode;
  after(() =>
    notifyOwner({
      event: "booking",
      reference: code,
      title: `New ${typeLabel} request ${code}`,
      lines: [
        `Service: ${serviceName}`,
        `Customer: ${data.name}, +91 ${phone}`,
        `Preferred date: ${formatDate(data.preferredDate, "en")}`,
        data.description ? `Notes: ${data.description.slice(0, 200)}` : "No notes provided",
      ],
      siteUrl: siteUrl("/admin/bookings"),
    }).catch(() => undefined),
  );

  revalidatePath("/admin/bookings");
  return { ok: true, requestId: code };
}

export async function submitEnquiryAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = enquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.path[0]?.toString() === "message" ? "message" : "invalid" };
  const data = parsed.data;
  if (data.website) return { ok: false, error: "rate" };
  if (!(await withinRateLimit(15))) return { ok: false, error: "rate" };
  const phone = normalizePhone(data.phone);
  if (!phone) return { ok: false, error: "phone" };
  if (findSensitivePattern(data.message)) return { ok: false, error: "sensitive" };

  try {
    const [row] = await db
      .insert(enquiries)
      .values({
        name: data.name,
        phone,
        email: data.email ?? "",
        subject: data.subject,
        message: data.message,
        kind: data.kind,
      })
      .returning();
    const reference = `ENQ-${row.id.slice(0, 8).toUpperCase()}`;
    after(() =>
      notifyOwner({
        event: data.kind === "complaint" ? "complaint" : "enquiry",
        reference,
        title: data.kind === "complaint" ? `New complaint ${reference}` : `New enquiry ${reference}`,
        lines: [
          `From: ${data.name}, +91 ${phone}${data.email ? `, ${data.email}` : ""}`,
          data.subject ? `Subject: ${data.subject}` : "Subject: (none)",
          `Message: ${data.message.slice(0, 240)}`,
        ],
        siteUrl: siteUrl("/admin/enquiries"),
      }).catch(() => undefined),
    );
  } catch {
    return { ok: false, error: "failed" };
  }
  revalidatePath("/admin/enquiries");
  return { ok: true };
}

export async function submitReviewAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = reviewSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: "invalid" };
  const data = parsed.data;
  if (data.website) return { ok: false, error: "rate" };
  if (!(await withinRateLimit(10))) return { ok: false, error: "rate" };
  if (findSensitivePattern(data.comment)) return { ok: false, error: "sensitive" };
  try {
    const [row] = await db
      .insert(reviews)
      .values({
        name: data.name,
        locality: data.locality ?? "",
        rating: data.rating,
        comment: data.comment,
        approved: false,
      })
      .returning();
    after(() =>
      notifyOwner({
        event: "review",
        reference: `REV-${row.id.slice(0, 8).toUpperCase()}`,
        title: "New customer review awaiting approval",
        lines: [`${data.name}${data.locality ? ` (${data.locality})` : ""} — ${data.rating}/5`, data.comment.slice(0, 240)],
        siteUrl: siteUrl("/admin/reviews"),
      }).catch(() => undefined),
    );
  } catch {
    return { ok: false, error: "failed" };
  }
  revalidatePath("/admin/reviews");
  revalidatePath("/", "layout");
  return { ok: true };
}
