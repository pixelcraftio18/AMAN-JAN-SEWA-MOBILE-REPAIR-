import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { bookingEvents, bookings } from "@/db/schema";
import { generateRequestCode } from "@/lib/utils";
import type { BookingStatus, BookingType } from "@/lib/types";

export interface CreateBookingInput {
  type: BookingType;
  serviceId?: string | null;
  brandId?: string | null;
  issueId?: string | null;
  modelName?: string | null;
  customerName: string;
  phone: string;
  description?: string | null;
  preferredDate?: string | null;
  estimatePrice?: number | null;
  source?: "customer" | "admin";
}

export type BookingRow = typeof bookings.$inferSelect;

function isUniqueViolation(e: unknown) {
  return typeof e === "object" && e !== null && "code" in e && (e as { code?: string }).code === "23505";
}

export async function createBookingRecord(input: CreateBookingInput): Promise<BookingRow> {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const requestCode = generateRequestCode();
    try {
      const [row] = await db
        .insert(bookings)
        .values({
          requestCode,
          type: input.type,
          serviceId: input.serviceId ?? null,
          brandId: input.brandId ?? null,
          issueId: input.issueId ?? null,
          modelName: input.modelName ?? null,
          customerName: input.customerName,
          phone: input.phone,
          description: input.description ?? "",
          preferredDate: input.preferredDate ?? null,
          estimatePrice: input.estimatePrice ?? null,
          source: input.source ?? "customer",
        })
        .returning();
      await db.insert(bookingEvents).values({
        bookingId: row.id,
        fromStatus: null,
        toStatus: "received",
        note: input.source === "admin" ? "Created at the counter" : "Submitted from the website",
        changedBy: input.source ?? "customer",
      });
      return row;
    } catch (e) {
      if (isUniqueViolation(e)) continue;
      throw e;
    }
  }
  throw new Error("Could not generate a unique request code");
}

export async function listBookingEvents(bookingId: string) {
  return db
    .select()
    .from(bookingEvents)
    .where(eq(bookingEvents.bookingId, bookingId))
    .orderBy(desc(bookingEvents.createdAt));
}

export const STATUS_ORDER: BookingStatus[] = ["received", "processing", "ready", "completed"];

export function statusStep(status: BookingStatus) {
  return STATUS_ORDER.indexOf(status);
}
