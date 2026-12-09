import "dotenv/config";
import { eq, sql } from "drizzle-orm";
import { db } from "./index";
import {
  adminUsers,
  documentGuides,
  officialLinks,
  repairBrands,
  repairIssues,
  services,
  settings,
} from "./schema";
import { SEED_BRANDS, SEED_GUIDES, SEED_ISSUES, SEED_LINKS, SEED_SERVICES } from "./seed-data";
import { DEFAULT_SETTINGS, DEFAULT_NOTIFY } from "@/lib/settings";
import { hashPassword } from "@/lib/password";
import { todayISO } from "@/lib/utils";

/**
 * Idempotent seed: inserts defaults that are missing and never overwrites
 * the owner's edits unless SEED_FORCE=1 is set.
 *   npx tsx src/db/seed.ts
 */
async function main() {
  const force = process.env.SEED_FORCE === "1";
  const verified = todayISO();

  for (const [index, brand] of SEED_BRANDS.entries()) {
    await db
      .insert(repairBrands)
      .values({ name: brand, sortOrder: index })
      .onConflictDoNothing();
  }

  const existingIssues = await db.select().from(repairIssues);
  if (existingIssues.length === 0) {
    await db.insert(repairIssues).values(
      SEED_ISSUES.map((issue, index) => ({ ...issue, sortOrder: index })),
    );
  }

  for (const service of SEED_SERVICES) {
    await db
      .insert(services)
      .values({ ...service, price: service.price ?? null })
      .onConflictDoUpdate({
        target: services.slug,
        set: force
          ? { ...service, price: service.price ?? null, updatedAt: new Date() }
          : { updatedAt: sql`now()` },
      });
  }

  const existingLinks = await db.select().from(officialLinks);
  if (existingLinks.length === 0 || force) {
    for (const link of SEED_LINKS) {
      await db.insert(officialLinks).values({ ...link }).onConflictDoNothing();
    }
  }

  for (const guide of SEED_GUIDES) {
    await db
      .insert(documentGuides)
      .values({ ...guide, lastVerified: verified })
      .onConflictDoUpdate({
        target: documentGuides.slug,
        set: force ? { ...guide, lastVerified: verified } : { lastVerified: sql`${documentGuides.lastVerified}` },
      });
  }

  const existingSettings = await db.select({ key: settings.key }).from(settings);
  const keys = new Set(existingSettings.map((r) => r.key));
  const full: Record<string, unknown> = {
    ...DEFAULT_SETTINGS,
    notify: { ...DEFAULT_NOTIFY, ...DEFAULT_SETTINGS.notify },
  };
  for (const [key, value] of Object.entries(full)) {
    if (!keys.has(key)) {
      await db.insert(settings).values({ key, value }).onConflictDoNothing();
    }
  }

  const users = await db.select().from(adminUsers);
  if (users.length === 0) {
    const email = process.env.ADMIN_EMAIL ?? "admin@amanjansewa.in";
    const password = process.env.ADMIN_PASSWORD ?? "Owner@12345";
    await db.insert(adminUsers).values({
      email: email.toLowerCase(),
      name: "Owner",
      passwordHash: hashPassword(password),
      mustChangePassword: !process.env.ADMIN_PASSWORD,
    });
    console.log(
      process.env.ADMIN_PASSWORD
        ? `Admin account created for ${email}.`
        : `Admin account created for ${email} with the DEFAULT password (documented in README). Set ADMIN_PASSWORD before going live.`,
    );
  } else if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    await db
      .update(adminUsers)
      .set({ email: process.env.ADMIN_EMAIL.toLowerCase(), passwordHash: hashPassword(process.env.ADMIN_PASSWORD), mustChangePassword: false })
      .where(eq(adminUsers.id, users[0].id));
    console.log(`Admin credentials updated from ADMIN_EMAIL / ADMIN_PASSWORD for ${process.env.ADMIN_EMAIL}.`);
  }

  console.log("Seed complete.");
  process.exit(0);
}

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
