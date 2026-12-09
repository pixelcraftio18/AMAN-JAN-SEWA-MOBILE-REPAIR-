import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type {
  BookingStatus,
  BookingType,
  EnquiryKind,
  EnquiryStatus,
  GuideItem,
  NotificationChannel,
  NotificationStatus,
  ServiceCategory,
} from "@/lib/types";

const createdAt = () =>
  timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();
const sortOrder = () => integer("sort_order").notNull().default(0);
const active = () => boolean("active").notNull().default(true);
const stringList = (name: string) =>
  jsonb(name).$type<string[]>().notNull().default([]);
const guideItems = (name: string) =>
  jsonb(name).$type<GuideItem[]>().notNull().default([]);

/** Key/value store for business profile, opening hours, content and notification preferences. */
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: updatedAt(),
});

export const services = pgTable("services", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  category: text("category").$type<ServiceCategory>().notNull(),
  nameEn: text("name_en").notNull(),
  nameHi: text("name_hi").notNull(),
  summaryEn: text("summary_en").notNull().default(""),
  summaryHi: text("summary_hi").notNull().default(""),
  icon: text("icon").notNull().default("Smartphone"),
  price: integer("price"),
  priceNoteEn: text("price_note_en").notNull().default(""),
  priceNoteHi: text("price_note_hi").notNull().default(""),
  featured: boolean("featured").notNull().default(false),
  sortOrder: sortOrder(),
  active: active(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const repairBrands = pgTable("repair_brands", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  sortOrder: sortOrder(),
  active: active(),
});

export const repairIssues = pgTable("repair_issues", {
  id: uuid("id").defaultRandom().primaryKey(),
  nameEn: text("name_en").notNull(),
  nameHi: text("name_hi").notNull(),
  defaultPrice: integer("default_price").notNull().default(0),
  sortOrder: sortOrder(),
  active: active(),
});

export const bookings = pgTable(
  "bookings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    requestCode: text("request_code").notNull().unique(),
    type: text("type").$type<BookingType>().notNull(),
    serviceId: uuid("service_id").references(() => services.id, {
      onDelete: "set null",
    }),
    brandId: uuid("brand_id").references(() => repairBrands.id, {
      onDelete: "set null",
    }),
    issueId: uuid("issue_id").references(() => repairIssues.id, {
      onDelete: "set null",
    }),
    modelName: text("model_name"),
    customerName: text("customer_name").notNull(),
    phone: text("phone").notNull(),
    description: text("description").notNull().default(""),
    preferredDate: text("preferred_date"),
    status: text("status").$type<BookingStatus>().notNull().default("received"),
    estimatePrice: integer("estimate_price"),
    finalPrice: integer("final_price"),
    adminNote: text("admin_note"),
    source: text("source")
      .$type<"customer" | "admin">()
      .notNull()
      .default("customer"),
    statusUpdatedAt: timestamp("status_updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    index("bookings_status_idx").on(t.status),
    index("bookings_created_idx").on(t.createdAt),
  ],
);

export const bookingEvents = pgTable("booking_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  bookingId: uuid("booking_id")
    .notNull()
    .references(() => bookings.id, { onDelete: "cascade" }),
  fromStatus: text("from_status"),
  toStatus: text("to_status").notNull(),
  note: text("note"),
  changedBy: text("changed_by").notNull().default("system"),
  createdAt: createdAt(),
});

export const enquiries = pgTable("enquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  subject: text("subject").notNull().default(""),
  message: text("message").notNull(),
  kind: text("kind").$type<EnquiryKind>().notNull().default("enquiry"),
  status: text("status").$type<EnquiryStatus>().notNull().default("new"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const reviews = pgTable("reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  locality: text("locality").notNull().default(""),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull().default(""),
  approved: boolean("approved").notNull().default(false),
  createdAt: createdAt(),
});

export const officialLinks = pgTable("official_links", {
  id: uuid("id").defaultRandom().primaryKey(),
  category: text("category").notNull(),
  titleEn: text("title_en").notNull(),
  titleHi: text("title_hi").notNull(),
  descriptionEn: text("description_en").notNull().default(""),
  descriptionHi: text("description_hi").notNull().default(""),
  url: text("url").notNull(),
  sortOrder: sortOrder(),
  active: active(),
});

export const documentGuides = pgTable("document_guides", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  titleEn: text("title_en").notNull(),
  titleHi: text("title_hi").notNull(),
  summaryEn: text("summary_en").notNull().default(""),
  summaryHi: text("summary_hi").notNull().default(""),
  eligibilityEn: stringList("eligibility_en"),
  eligibilityHi: stringList("eligibility_hi"),
  documentsEn: guideItems("documents_en"),
  documentsHi: guideItems("documents_hi"),
  instructionsEn: stringList("instructions_en"),
  instructionsHi: stringList("instructions_hi"),
  warningsEn: stringList("warnings_en"),
  warningsHi: stringList("warnings_hi"),
  officialLinks: stringList("official_links"),
  lastVerified: text("last_verified").notNull(),
  sortOrder: sortOrder(),
  active: active(),
});

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    channel: text("channel").$type<NotificationChannel>().notNull(),
    event: text("event").notNull(),
    recipient: text("recipient").notNull().default(""),
    reference: text("reference").notNull().default(""),
    payload: jsonb("payload").$type<Record<string, unknown>>().notNull().default({}),
    status: text("status").$type<NotificationStatus>().notNull(),
    providerId: text("provider_id"),
    error: text("error"),
    createdAt: createdAt(),
  },
  (t) => [index("notifications_created_idx").on(t.createdAt)],
);

export const dailyReports = pgTable("daily_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  reportDate: text("report_date").notNull(),
  summary: jsonb("summary").$type<Record<string, unknown>>().notNull().default({}),
  status: text("status").notNull().default("pending"),
  recipient: text("recipient").notNull().default(""),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  error: text("error"),
  createdAt: createdAt(),
});

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull().default("Owner"),
  passwordHash: text("password_hash").notNull(),
  mustChangePassword: boolean("must_change_password").notNull().default(false),
  createdAt: createdAt(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
});

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: createdAt(),
});

export const chatLogs = pgTable("chat_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: text("session_id").notNull(),
  role: text("role").$type<"user" | "bot">().notNull(),
  message: text("message").notNull(),
  intent: text("intent"),
  createdAt: createdAt(),
});
