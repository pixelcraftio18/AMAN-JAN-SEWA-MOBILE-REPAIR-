import nodemailer, { type Transporter } from "nodemailer";
import { db } from "@/db";
import { notifications } from "@/db/schema";
import { getSettings } from "@/lib/settings";
import type { NotifyPrefs } from "@/lib/types";

/**
 * Owner notifications.
 *
 * WhatsApp  -> Meta WhatsApp Business Cloud API. Requires a pre-approved
 *             template and the env vars WHATSAPP_ACCESS_TOKEN,
 *             WHATSAPP_PHONE_NUMBER_ID (+ optional WHATSAPP_TEMPLATE_NAME,
 *             WHATSAPP_TEMPLATE_LANG, WHATSAPP_API_VERSION).
 * Email     -> SMTP relay. Requires SMTP_HOST, SMTP_PORT, SMTP_FROM
 *             (+ optional SMTP_USER, SMTP_PASS, SMTP_SECURE).
 *
 * Nothing is simulated: when a channel is not configured or disabled the
 * delivery is recorded as "skipped" with the reason, and failures are
 * recorded as "failed" so they appear in the admin notification history.
 */

export interface NotifyInput {
  event: "booking" | "enquiry" | "complaint" | "status" | "review";
  reference: string;
  title: string;
  lines: string[];
  siteUrl?: string;
}

interface DeliveryOutcome {
  status: "sent" | "failed" | "skipped";
  providerId?: string;
  error?: string;
}

export interface NotificationResult extends DeliveryOutcome {
  channel: "whatsapp" | "email";
  recipient: string;
}

const EVENT_FLAG: Record<NotifyInput["event"], keyof NotifyPrefs> = {
  booking: "onBooking",
  enquiry: "onEnquiry",
  complaint: "onEnquiry",
  status: "onStatusChange",
  review: "onEnquiry",
};

export function whatsappConfigured() {
  return Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID,
  );
}

export function emailConfigured() {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_FROM,
  );
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string) {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out`)), ms);
    promise.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e: unknown) => {
        clearTimeout(timer);
        reject(e instanceof Error ? e : new Error(String(e)));
      },
    );
  });
}

function errorMessage(e: unknown) {
  if (e instanceof Error) return e.message.slice(0, 400);
  return String(e).slice(0, 400);
}

async function sendWhatsApp(
  to: string,
  input: NotifyInput,
): Promise<DeliveryOutcome> {
  if (!whatsappConfigured()) {
    return {
      status: "skipped",
      error:
        "WhatsApp Business API not configured (WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID).",
    };
  }
  const recipient = to.replace(/\D/g, "");
  if (recipient.length < 10) {
    return { status: "skipped", error: "Owner WhatsApp number missing in Settings." };
  }
  const template = process.env.WHATSAPP_TEMPLATE_NAME ?? "owner_alert";
  const lang = process.env.WHATSAPP_TEMPLATE_LANG ?? "en";
  const version = process.env.WHATSAPP_API_VERSION ?? "v21.0";
  const params = [input.title, ...input.lines]
    .slice(0, 4)
    .map((line) => ({ type: "text", text: line.replace(/\s+/g, " ").slice(0, 80) }));
  const response = await withTimeout(
    fetch(
      `https://graph.facebook.com/${version}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: recipient,
          type: "template",
          template: {
            name: template,
            language: { code: lang },
            components: [{ type: "body", parameters: params }],
          },
        }),
        cache: "no-store",
      },
    ),
    15000,
    "WhatsApp API",
  );
  const body = (await response.json().catch(() => ({}))) as {
    messages?: Array<{ id: string }>;
    error?: { message?: string };
  };
  if (!response.ok) {
    return { status: "failed", error: body.error?.message ?? `HTTP ${response.status}` };
  }
  return { status: "sent", providerId: body.messages?.[0]?.id };
}

let transporter: Transporter | null = null;

function getTransporter() {
  if (!emailConfigured()) return null;
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT);
    const hasAuth = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number.isNaN(port) ? 587 : port,
      secure: process.env.SMTP_SECURE === "1" || port === 465,
      ...(hasAuth
        ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } }
        : {}),
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
  }
  return transporter;
}

function emailHtml(input: NotifyInput) {
  const rows = input.lines
    .map(
      (line) =>
        `<tr><td style="padding:6px 0;color:#1f2937;font-size:15px;line-height:1.6">${escapeHtml(line)}</td></tr>`,
    )
    .join("");
  const link = input.siteUrl
    ? `<p style="margin-top:20px"><a href="${escapeHtml(input.siteUrl)}" style="background:#0f2b5c;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;display:inline-block">Open admin dashboard</a></p>`
    : "";
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
    <div style="background:#0f2b5c;padding:18px 24px;color:#ffffff;font-size:18px;font-weight:700">${escapeHtml(input.title)}</div>
    <table style="width:100%;padding:8px 24px;border-collapse:collapse"><tr><td style="padding:10px 0;color:#6b7280;font-size:13px;text-transform:uppercase;letter-spacing:.06em">Reference ${escapeHtml(input.reference)}</td></tr>${rows}</table>
    <div style="padding:0 24px 24px">${link}</div>
  </div>`;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendEmail(to: string, input: NotifyInput): Promise<DeliveryOutcome> {
  if (!emailConfigured()) {
    return {
      status: "skipped",
      error: "SMTP not configured (SMTP_HOST, SMTP_PORT, SMTP_FROM).",
    };
  }
  if (!to.includes("@")) {
    return { status: "skipped", error: "Owner email missing in Settings." };
  }
  const transport = getTransporter();
  if (!transport) return { status: "skipped", error: "SMTP not configured." };
  const info = await withTimeout(
    transport.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject: `${input.title} — ${input.reference}`,
      text: [input.title, `Reference: ${input.reference}`, "", ...input.lines].join("\n"),
      html: emailHtml(input),
    }),
    20000,
    "SMTP",
  );
  return { status: "sent", providerId: info.messageId };
}

export async function notifyOwner(input: NotifyInput): Promise<NotificationResult[]> {
  const settings = await getSettings();
  const prefs = settings.notify;
  const flag = EVENT_FLAG[input.event];
  const eventEnabled = Boolean(prefs[flag]);
  const results: NotificationResult[] = [];

  const waRecipient = prefs.ownerWhatsapp || settings.whatsapp;
  let wa: DeliveryOutcome;
  if (!prefs.whatsappEnabled) {
    wa = { status: "skipped", error: "WhatsApp disabled in notification preferences." };
  } else if (!eventEnabled) {
    wa = { status: "skipped", error: `Notifications for "${input.event}" disabled in preferences.` };
  } else {
    try {
      wa = await sendWhatsApp(waRecipient, input);
    } catch (e) {
      wa = { status: "failed", error: errorMessage(e) };
    }
  }
  results.push({ channel: "whatsapp", recipient: waRecipient, ...wa });

  const mailRecipient = prefs.ownerEmail || settings.email;
  let mail: DeliveryOutcome;
  if (!prefs.emailEnabled) {
    mail = { status: "skipped", error: "Email disabled in notification preferences." };
  } else if (!eventEnabled) {
    mail = { status: "skipped", error: `Notifications for "${input.event}" disabled in preferences.` };
  } else {
    try {
      mail = await sendEmail(mailRecipient, input);
    } catch (e) {
      mail = { status: "failed", error: errorMessage(e) };
    }
  }
  results.push({ channel: "email", recipient: mailRecipient, ...mail });

  try {
    await db.insert(notifications).values(
      results.map((r) => ({
        channel: r.channel,
        event: input.event,
        recipient: r.recipient,
        reference: input.reference,
        payload: { title: input.title, lines: input.lines },
        status: r.status,
        providerId: r.providerId ?? null,
        error: r.error ?? null,
      })),
    );
  } catch {
    // The notification log must never break the customer-facing request.
  }
  return results;
}

/** Re-sends a previously failed notification from the admin history. */
export async function retryNotification(id: string, input: NotifyInput) {
  const settings = await getSettings();
  const prefs = settings.notify;
  const outcomes: NotificationResult[] = [];
  if (whatsappConfigured() && prefs.whatsappEnabled) {
    try {
      outcomes.push({
        channel: "whatsapp",
        recipient: prefs.ownerWhatsapp || settings.whatsapp,
        ...(await sendWhatsApp(prefs.ownerWhatsapp || settings.whatsapp, input)),
      });
    } catch (e) {
      outcomes.push({ channel: "whatsapp", recipient: prefs.ownerWhatsapp, status: "failed", error: errorMessage(e) });
    }
  }
  if (emailConfigured() && prefs.emailEnabled) {
    try {
      outcomes.push({
        channel: "email",
        recipient: prefs.ownerEmail || settings.email,
        ...(await sendEmail(prefs.ownerEmail || settings.email, input)),
      });
    } catch (e) {
      outcomes.push({ channel: "email", recipient: prefs.ownerEmail, status: "failed", error: errorMessage(e) });
    }
  }
  if (outcomes.length === 0) {
    outcomes.push({
      channel: "email",
      recipient: "",
      status: "skipped",
      error: "No notification channel is configured and enabled.",
    });
  }
  await db
    .insert(notifications)
    .values(
      outcomes.map((r) => ({
        channel: r.channel,
        event: input.event,
        recipient: r.recipient,
        reference: input.reference,
        payload: { title: input.title, lines: input.lines, retryOf: id },
        status: r.status,
        providerId: r.providerId ?? null,
        error: r.error ?? null,
      })),
    )
    .catch(() => undefined);
  return outcomes;
}
