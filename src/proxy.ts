import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "@/lib/i18n";

/**
 * Keeps Hindi/English language selection working reliably across desktop,
 * mobile, HTTPS reverse proxies and embedded preview iframes.
 */
export function proxy(request: NextRequest) {
  const param = request.nextUrl.searchParams.get("lang");
  if (!isLocale(param)) return NextResponse.next();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-sp-locale", param);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  const proto = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  const isHttps = proto === "https";

  response.cookies.set("sp_locale", param, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: isHttps ? "none" : "lax",
    secure: isHttps,
    partitioned: isHttps,
  });

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
