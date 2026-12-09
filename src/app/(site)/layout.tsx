import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ChatbotWidget } from "@/components/chat/ChatbotWidget";
import { getSettings } from "@/lib/settings";
import { readLocale } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [locale, settings] = await Promise.all([readLocale(), getSettings()]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header
        phone={settings.phone}
        whatsapp={settings.whatsapp}
        businessNameEn={settings.businessNameEn}
        businessNameHi={settings.businessNameHi}
        announcement={locale === "en" ? settings.announcementEn : settings.announcementHi}
      />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} locale={locale} />
      <FloatingActions settings={settings} locale={locale} />
      <ChatbotWidget />
    </div>
  );
}
