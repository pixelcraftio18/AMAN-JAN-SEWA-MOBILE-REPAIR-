import { NextResponse } from "next/server";
import { answerChat } from "@/lib/chat";
import { isLocale } from "@/lib/i18n";
import { randomUUID } from "crypto";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { message?: string; locale?: string; sessionId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const message = String(body.message ?? "").trim().slice(0, 500);
  if (!message) return NextResponse.json({ error: "empty" }, { status: 400 });
  const locale = isLocale(body.locale) ? body.locale : "en";
  const sessionId = String(body.sessionId ?? "").slice(0, 64) || randomUUID();
  try {
    const reply = await answerChat(message, locale, sessionId);
    return NextResponse.json({ ...reply, sessionId });
  } catch {
    return NextResponse.json(
      {
        text: locale === "hi" ? "क्षमा करें, अभी मैं उत्तर नहीं दे पा रहा। कृपया हमें कॉल करें।" : "Sorry, I could not answer that. Please call us.",
        intent: "error",
        links: [],
        sessionId,
      },
      { status: 200 },
    );
  }
}
