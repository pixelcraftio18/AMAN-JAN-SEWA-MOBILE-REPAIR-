import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { getDict, isLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export type PageKey = Exclude<keyof ReturnType<typeof getDict>["meta"], "defaultTitle" | "defaultDescription">;

/** Reads active locale from ?lang= (forwarded by proxy via x-sp-locale) or sp_locale cookie. */
export async function readLocale(): Promise<Locale> {
  const h = await headers();
  const fromHeader = h.get("x-sp-locale");
  if (isLocale(fromHeader)) return fromHeader;
  const store = await cookies();
  const raw = store.get("sp_locale")?.value;
  return isLocale(raw) ? raw : "en";
}

export async function pageMeta(key: PageKey): Promise<Metadata> {
  const locale = await readLocale();
  const t = getDict(locale);
  const entry = t.meta[key];
  return { title: entry.title, description: entry.description };
}
