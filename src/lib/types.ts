export type Locale = "en" | "hi";

export const TRACKED_STATUSES = ["received", "processing", "ready", "completed"] as const;
export type BookingStatus = (typeof TRACKED_STATUSES)[number] | "cancelled";

export type BookingType = "repair" | "digital";
export type ServiceCategory = "mobile" | "digital";
export type EnquiryKind = "enquiry" | "complaint" | "feedback";
export type EnquiryStatus = "new" | "read" | "resolved";
export type NotificationChannel = "whatsapp" | "email";
export type NotificationStatus = "sent" | "failed" | "skipped";

export interface HoursDay {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export interface NotifyPrefs {
  whatsappEnabled: boolean;
  emailEnabled: boolean;
  ownerWhatsapp: string;
  ownerEmail: string;
  onBooking: boolean;
  onEnquiry: boolean;
  onStatusChange: boolean;
  dailyReport: boolean;
}

export interface SiteSettings {
  businessNameEn: string;
  businessNameHi: string;
  taglineEn: string;
  taglineHi: string;
  phone: string;
  whatsapp: string;
  email: string;
  addressEn: string;
  addressHi: string;
  mapsUrl: string;
  hours: HoursDay[];
  heroTitleEn: string;
  heroTitleHi: string;
  heroSubtitleEn: string;
  heroSubtitleHi: string;
  aboutEn: string[];
  aboutHi: string[];
  announcementEn: string;
  announcementHi: string;
  lastVerified: string;
  notify: NotifyPrefs;
}

export interface GuideItem {
  label: string;
  note?: string;
}

export interface DocumentGuide {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  eligibilityEn: string[];
  eligibilityHi: string[];
  documentsEn: GuideItem[];
  documentsHi: GuideItem[];
  instructionsEn: string[];
  instructionsHi: string[];
  warningsEn: string[];
  warningsHi: string[];
  officialLinks: string[];
  lastVerified: string;
  sortOrder: number;
  active: boolean;
}

export interface OfficialLink {
  id: string;
  category: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  url: string;
  sortOrder: number;
  active: boolean;
}

export interface ServiceRow {
  id: string;
  slug: string;
  category: ServiceCategory;
  nameEn: string;
  nameHi: string;
  summaryEn: string;
  summaryHi: string;
  icon: string;
  price: number | null;
  priceNoteEn: string;
  priceNoteHi: string;
  featured: boolean;
  sortOrder: number;
  active: boolean;
}
