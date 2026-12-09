import { db } from "@/db";
import { settings } from "@/db/schema";
import { todayISO } from "@/lib/utils";
import type { HoursDay, NotifyPrefs, SiteSettings } from "@/lib/types";

export const DEFAULT_HOURS: HoursDay[] = [
  { day: "mon", open: "10:00", close: "20:00", closed: false },
  { day: "tue", open: "10:00", close: "20:00", closed: false },
  { day: "wed", open: "10:00", close: "20:00", closed: false },
  { day: "thu", open: "10:00", close: "20:00", closed: false },
  { day: "fri", open: "10:00", close: "20:00", closed: false },
  { day: "sat", open: "10:00", close: "20:00", closed: false },
  { day: "sun", open: "10:00", close: "20:00", closed: false },
];

export const DEFAULT_NOTIFY: NotifyPrefs = {
  whatsappEnabled: true,
  emailEnabled: true,
  ownerWhatsapp: process.env.OWNER_WHATSAPP ?? "7068835028",
  ownerEmail: process.env.OWNER_EMAIL ?? "chauhanaman5028@gmail.com",
  onBooking: true,
  onEnquiry: true,
  onStatusChange: true,
  dailyReport: true,
};

/**
 * Default business profile for Aman Jan Sewa and Mobile Repair (Lucknow, UP).
 * Editable anytime from Admin → Settings.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  businessNameEn: "Aman Jan Sewa and Mobile Repair",
  businessNameHi: "अमन जन सेवा एंड मोबाइल रिपेयर",
  taglineEn: "Mobile Repairing · Mobile Accessories · Jan Seva Kendra",
  taglineHi: "मोबाइल मरम्मत · मोबाइल एक्सेसरीज़ · जन सेवा केंद्र",
  phone: "+91 70688 35028",
  whatsapp: "7068835028",
  email: "chauhanaman5028@gmail.com",
  addressEn:
    "CHAUHAN MARKET, CHAURAHA, Chandrika Devi Rd, near GCRG COLLEGE, Bakshi Ka Talab, Parvatpur, LUCKNOW, Uttar Pradesh 226101",
  addressHi:
    "चौहान मार्केट, चौराहा, चंद्रिका देवी रोड, GCRG कॉलेज के पास, बख्शी का तालाब, पर्वतपुर, लखनऊ, उत्तर प्रदेश 226101",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=CHAUHAN+MARKET,+CHAURAHA,+Chandrika+Devi+Rd,+near+GCRG+COLLEGE,+Bakshi+Ka+Talab,+Parvatpur,+Lucknow,+Uttar+Pradesh+226101",
  hours: DEFAULT_HOURS,
  heroTitleEn:
    "Mobile repairs, accessories & Jan Seva Kendra — all under one roof.",
  heroTitleHi:
    "मोबाइल मरम्मत, एक्सेसरीज़ और जन सेवा केंद्र — सब एक ही छत के नीचे।",
  heroSubtitleEn:
    "From display and battery replacement and top-brand mobile accessories to PAN, income, caste & domicile certificate assistance and black-and-white or colour photocopy — open all 7 days near GCRG College, Bakshi Ka Talab, Lucknow.",
  heroSubtitleHi:
    "डिस्प्ले व बैटरी बदलने और टॉप-ब्रांड मोबाइल एक्सेसरीज़ से लेकर पैन, आय, जाति एवं निवास प्रमाण पत्र सहायता तथा ब्लैक-एंड-व्हाइट व रंगीन फोटोकॉपी तक — GCRG कॉलेज के पास, बख्शी का तालाब, लखनऊ में पूरे 7 दिन खुला।",
  aboutEn: [
    "Aman Jan Sewa and Mobile Repair is your trusted neighbourhood centre at Chauhan Market, Chauraha, Chandrika Devi Road, near GCRG College, Bakshi Ka Talab, Lucknow — bringing together honest mobile repairing, quality mobile accessories and friendly Jan Seva Kendra citizen services.",
    "On the mobile side we repair displays, batteries, charging ports, software faults and other hardware issues, and stock a wide range of mobile accessories — mobile phone covers, custom mobile skins, tempered glasses, fast chargers, earphones of all top brands and Bluetooth speakers.",
    "On the Jan Seva Kendra side we help prepare and submit PAN card, income, caste and domicile certificates, voter ID and passport applications, along with both black-and-white and colour photocopy, printing, scanning, lamination and passport-size photos. We are a private service centre — official portals belong to their respective government departments, and we never ask for your OTP or Aadhaar number on this website.",
  ],
  aboutHi: [
    "अमन जन सेवा एंड मोबाइल रिपेयर, चौहान मार्केट, चौराहा, चंद्रिका देवी रोड, GCRG कॉलेज के पास, बख्शी का तालाब, लखनऊ का एक विश्वसनीय सेवा केंद्र है — जहाँ ईमानदार मोबाइल मरम्मत, बेहतरीन मोबाइल एक्सेसरीज़ और आसान जन सेवा केंद्र सेवाएँ एक साथ मिलती हैं।",
    "मोबाइल सेक्शन में हम डिस्प्ले, बैटरी, चार्जिंग पोर्ट, सॉफ्टवेयर और अन्य हार्डवेयर मरम्मत करते हैं, साथ ही सभी प्रकार की मोबाइल एक्सेसरीज़ — मोबाइल फोन कवर, मोबाइल स्किन, टेम्पर्ड ग्लास, फास्ट चार्जर, सभी टॉप ब्रांड्स के ईयरफोन और ब्लूटूथ स्पीकर भी उपलब्ध हैं।",
    "जन सेवा केंद्र में हम पैन कार्ड, आय, जाति एवं निवास प्रमाण पत्र, मतदाता पहचान पत्र और पासपोर्ट आवेदन में सहायता करते हैं, साथ ही ब्लैक-एंड-व्हाइट और रंगीन (कलर) फोटोकॉपी, प्रिंटिंग, स्कैनिंग, लेमिनेशन और पासपोर्ट फोटो की सुविधा उपलब्ध है। हम एक निजी सेवा केंद्र हैं — आधिकारिक पोर्टल संबंधित सरकारी विभागों के हैं, और हम इस वेबसाइट पर कभी भी आपका OTP या आधार नंबर नहीं मांगते।",
  ],
  announcementEn:
    "Open all 7 days (10:00–20:00) · We never ask for your OTP, Aadhaar number or document scans on this website.",
  announcementHi:
    "पूरे 7 दिन खुला (10:00–20:00) · हम इस वेबसाइट पर कभी भी आपका OTP, आधार नंबर या दस्तावेज़ स्कैन नहीं मांगते।",
  lastVerified: todayISO(),
  notify: DEFAULT_NOTIFY,
};

function isHoursDay(v: unknown): v is HoursDay {
  if (!v || typeof v !== "object") return false;
  const d = v as Record<string, unknown>;
  return (
    typeof d.day === "string" &&
    typeof d.open === "string" &&
    typeof d.close === "string" &&
    typeof d.closed === "boolean"
  );
}

/** The pg driver may hand back numeric-looking JSON strings as numbers, so coerce by the default's type. */
function coerceLike(defaultValue: unknown, value: unknown): unknown {
  if (typeof defaultValue === "string") return typeof value === "string" ? value : String(value);
  if (typeof defaultValue === "boolean") return value === true || value === "true" || value === 1;
  if (typeof defaultValue === "number") {
    const n = Number(value);
    return Number.isFinite(n) ? n : defaultValue;
  }
  return value;
}

function normalizeNotify(partial: Record<string, unknown>): Partial<NotifyPrefs> {
  const out: Partial<NotifyPrefs> = {};
  for (const key of Object.keys(DEFAULT_NOTIFY) as Array<keyof NotifyPrefs>) {
    if (partial[key] === undefined) continue;
    out[key] = coerceLike(DEFAULT_NOTIFY[key], partial[key]) as never;
  }
  return out;
}

export function normalizeSettings(raw: Record<string, unknown>): SiteSettings {
  const out: SiteSettings = {
    ...DEFAULT_SETTINGS,
    hours: DEFAULT_SETTINGS.hours.map((h) => ({ ...h })),
    notify: { ...DEFAULT_NOTIFY, ...DEFAULT_SETTINGS.notify },
  };
  const keys = Object.keys(DEFAULT_SETTINGS) as Array<keyof SiteSettings>;
  for (const key of keys) {
    const value = raw[key];
    if (value === undefined || value === null) continue;
    if (key === "notify") {
      if (value && typeof value === "object") {
        out.notify = { ...out.notify, ...normalizeNotify(value as Record<string, unknown>) };
      }
      continue;
    }
    if (key === "hours") {
      if (Array.isArray(value)) {
        const valid = value.filter(isHoursDay);
        if (valid.length === 7) out.hours = valid;
      }
      continue;
    }
    if (key === "aboutEn" || key === "aboutHi") {
      if (Array.isArray(value)) {
        out[key] = value.filter((p) => typeof p === "string") as string[];
      }
      continue;
    }
    (out as unknown as Record<string, unknown>)[key] = coerceLike(DEFAULT_SETTINGS[key], value);
  }
  return out;
}

export async function getSettings(): Promise<SiteSettings> {
  try {
    const rows = await db.select().from(settings);
    const raw: Record<string, unknown> = {};
    for (const row of rows) raw[row.key] = row.value;
    return normalizeSettings(raw);
  } catch {
    return normalizeSettings({});
  }
}

export async function saveSettings(patch: Partial<SiteSettings>) {
  for (const [key, value] of Object.entries(patch)) {
    if (!(key in DEFAULT_SETTINGS) || value === undefined) continue;
    await db
      .insert(settings)
      .values({ key, value })
      .onConflictDoUpdate({
        target: settings.key,
        set: { value, updatedAt: new Date() },
      });
  }
}

export function notificationReadiness(prefs: NotifyPrefs) {
  const whatsappReady = Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID,
  );
  const emailReady = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_FROM,
  );
  const recipientReady = Boolean(prefs.ownerWhatsapp || prefs.ownerEmail);
  return {
    whatsappReady,
    emailReady,
    recipientReady,
    missing: [
      ...(!whatsappReady ? ["WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID"] : []),
      ...(!emailReady ? ["SMTP_HOST, SMTP_PORT, SMTP_FROM"] : []),
      ...(!recipientReady ? ["Owner WhatsApp / email in Settings"] : []),
    ],
  };
}
