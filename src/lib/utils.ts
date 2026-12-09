import { randomBytes } from "crypto";
import type { HoursDay, Locale } from "@/lib/types";

export const SHOP_ADDRESS_QUERY =
  "CHAUHAN MARKET, CHAURAHA, Chandrika Devi Rd, near GCRG COLLEGE, Bakshi Ka Talab, Parvatpur, Lucknow, Uttar Pradesh 226101";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Normalises an Indian mobile number to 10 digits. Returns null when invalid. */
export function normalizePhone(input: string): string | null {
  let digits = String(input ?? "").replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function toE164(digits: string) {
  const d = String(digits ?? "").replace(/\D/g, "");
  return d.length === 10 ? `+91${d}` : `+${d}`;
}

export function telHref(phone: string | number) {
  const raw = String(phone ?? "").replace(/[^\d+]/g, "");
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "tel:+917068835028";
  if (digits.length === 10) return `tel:+91${digits}`;
  return `tel:${raw.startsWith("+") ? raw : `+${digits}`}`;
}

export function whatsappHref(number: string | number, text?: string) {
  let digits = String(number ?? "").replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
  const withCode =
    digits.length === 10 ? `91${digits}` : digits.length >= 11 ? digits : "917068835028";
  return `https://wa.me/${withCode}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** Direct Google Maps turn-by-turn directions URL for mobile and desktop. */
export function mapsDirectionsUrl(address?: string, fallbackUrl?: string) {
  if (fallbackUrl && /google\.com\/maps\/dir/i.test(fallbackUrl)) return fallbackUrl;
  const dest = (address ?? "").trim() || SHOP_ADDRESS_QUERY;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
}

/** Direct Google Maps search/view link. */
export function mapsSearchUrl(address?: string) {
  const q = (address ?? "").trim() || SHOP_ADDRESS_QUERY;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/** Embeddable Google Maps iframe URL centred on the shop location. */
export function mapsEmbedUrl(address?: string, locale: Locale = "en") {
  const q = (address ?? "").trim() || SHOP_ADDRESS_QUERY;
  const hl = locale === "hi" ? "hi" : "en";
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=${hl}&z=16&output=embed`;
}

export function formatINR(amount: number | null | undefined) {
  if (amount === null || amount === undefined) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateTime(
  value: string | Date | null | undefined,
  locale: Locale,
) {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(d);
}

export function formatDate(
  value: string | Date | null | undefined,
  locale: Locale,
) {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(d);
}

export function maskName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0]} ${parts[parts.length - 1][0]}.`;
  if (parts.length === 1 && parts[0].length > 2)
    return `${parts[0].slice(0, 2)}***`;
  return "Customer";
}

export function maskPhone(phone: string) {
  const digits = String(phone ?? "").replace(/\D/g, "");
  const local = digits.length > 10 ? digits.slice(-10) : digits;
  if (local.length < 4) return "••••••";
  return `${local.slice(0, 2)}•••••${local.slice(-3)}`;
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateRequestCode(prefix = "AJ") {
  const bytes = randomBytes(6);
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `${prefix}-${code}`;
}

/** Blocks visitors from accidentally pasting Aadhaar numbers, PANs or OTPs into free-text fields. */
export function findSensitivePattern(text: string): string | null {
  if (/\b\d{4}\s\d{4}\s\d{4}\b/.test(text) || /\d{12}/.test(text)) return "aadhaar";
  if (/\b[A-Z]{5}\d{4}[A-Z]\b/.test(text)) return "pan";
  if (/otp\s*(is|was|:)?\s*\d{4,6}/i.test(text)) return "otp";
  return null;
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

function istDate(now = new Date()) {
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 5.5 * 60 * 60 * 1000);
}

export function todayKey(now = new Date()) {
  const d = istDate(now);
  return DAY_KEYS[(d.getDay() + 6) % 7];
}

export function minutesOfDay(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function isOpenNow(hours: HoursDay[], now = new Date()) {
  const d = istDate(now);
  const today = hours.find((h) => h.day === DAY_KEYS[(d.getDay() + 6) % 7]);
  if (!today || today.closed) return false;
  const current = d.getHours() * 60 + d.getMinutes();
  return (
    current >= minutesOfDay(today.open) && current < minutesOfDay(today.close)
  );
}

export function hoursForToday(hours: HoursDay[], now = new Date()) {
  return hours.find((h) => h.day === todayKey(now)) ?? null;
}

export function formatHourRange(day: HoursDay) {
  if (day.closed) return "";
  return `${day.open}–${day.close}`;
}

export function todayISO(now = new Date()) {
  const d = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return d.toISOString().slice(0, 10);
}

export function csvEscape(value: string | number | null | undefined) {
  const s = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}
