import { NextResponse } from "next/server";
import { isLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

function isHttpsRequest(request: Request) {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return new URL(request.url).protocol === "https:";
}

function attachCookie(response: NextResponse, lang: "en" | "hi", isHttps: boolean) {
  response.cookies.set("sp_locale", lang, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: isHttps ? "none" : "lax",
    secure: isHttps,
    partitioned: isHttps,
  });
}

/** Sets the language cookie via JSON POST (no proxy-host redirect issues). */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { lang?: string };
  const lang = isLocale(body.lang) ? body.lang : null;
  if (!lang) return NextResponse.json({ ok: false, error: "invalid_lang" }, { status: 400 });
  const response = NextResponse.json({ ok: true, locale: lang });
  attachCookie(response, lang, isHttpsRequest(request));
  return response;
}

/** Sets the language cookie and redirects back using the external request host. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const lang = url.searchParams.get("lang");
  const to = url.searchParams.get("redirect") ?? "/";
  const safeTo = to.startsWith("/") && !to.startsWith("//") ? to : "/";
  const isHttps = isHttpsRequest(request);
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host;
  const origin = `${isHttps ? "https" : "http"}://${host}`;
  const target = new URL(safeTo, origin);
  if (isLocale(lang)) target.searchParams.set("lang", lang);
  const response = NextResponse.redirect(target);
  if (isLocale(lang)) attachCookie(response, lang, isHttps);
  return response;
}
