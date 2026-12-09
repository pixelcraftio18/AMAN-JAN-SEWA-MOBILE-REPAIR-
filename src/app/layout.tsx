import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/500.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "./globals.css";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { getDict } from "@/lib/i18n";
import { readLocale } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = getDict(await readLocale());
  return {
    title: { default: t.meta.defaultTitle, template: "%s · Aman Jan Sewa" },
    description: t.meta.defaultDescription,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await readLocale();
  return (
    <html lang={locale}>
      <body className="min-h-screen overflow-x-hidden bg-white font-sans text-navy-950 antialiased">
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
