import { BarChart3, BellRing, BookOpenCheck, CalendarCheck, FileSearch, MessageSquareText, Settings, ShieldAlert, Smartphone, Star, Store } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { BackButton } from "@/components/layout/BackButton";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin", label: "Overview", icon: BarChart3 },
  { href: "/admin/bookings", label: "Bookings & Requests", icon: CalendarCheck },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquareText },
  { href: "/admin/services", label: "Services & Prices", icon: Store },
  { href: "/admin/repair", label: "Repair Pricing", icon: Smartphone },
  { href: "/admin/guidance", label: "Documents & Links", icon: BookOpenCheck },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/notifications", label: "Notifications", icon: BellRing },
  { href: "/admin/reports", label: "Reports & Export", icon: FileSearch },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return (
    <AdminShell nav={NAV} user={{ name: user.name, email: user.email, mustChangePassword: user.mustChangePassword }}>
      {user.mustChangePassword && (
        <div className="mb-4 flex items-start gap-3 rounded-xl border border-saffron-200 bg-saffron-50 p-4 text-sm text-saffron-900">
          <ShieldAlert size={18} className="mt-0.5 shrink-0" />
          <p>
            You are signed in with the default owner password. Change it now in <a href="/admin/settings" className="font-bold underline">Settings → Security</a>, and set <code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code> in your environment for production.
          </p>
        </div>
      )}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <BackButton tone="link" fallbackHref="/" />
        <a href="/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-navy-600 underline-offset-4 hover:text-saffron-600 hover:underline">
          View website →
        </a>
      </div>
      {children}
    </AdminShell>
  );
}
