import type { Metadata } from "next";
import Link from "next/link";
import { KeyRound, LogIn, ShieldCheck } from "lucide-react";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { loginAction } from "@/lib/actions/admin";
import { ActionForm } from "@/components/admin/ActionForm";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = { title: "Owner login", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/admin");
  let defaultAccount = false;
  try {
    const rows = await db.select({ mustChange: adminUsers.mustChangePassword }).from(adminUsers).limit(5);
    defaultAccount = rows.some((r) => r.mustChange) && !process.env.ADMIN_PASSWORD;
  } catch {
    defaultAccount = false;
  }
  return (
    <div className="hero-pattern flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-up">
        <Link href="/" className="mb-6 flex items-center justify-center gap-3 text-white">
          <Logo className="h-11 w-11" />
          <span className="leading-tight">
            <span className="block text-base font-extrabold">Aman Jan Sewa</span>
            <span className="block text-xs text-navy-200">Owner dashboard · Mobile Repair & Jan Seva Kendra</span>
          </span>
        </Link>
        <div className="card p-6 sm:p-8">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-white">
            <KeyRound size={20} />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-navy-900">Owner sign in</h1>
          <p className="mt-1 text-sm text-slate-600">Manage bookings, prices, document guidance, reviews, notifications and website content.</p>
          <ActionForm action={loginAction} className="mt-5 space-y-4" submitLabel="Sign in" submitClass="w-full">
            <label className="block">
              <span className="label">Email</span>
              <input name="email" type="email" required autoComplete="username" className="input" placeholder="owner@example.com" />
            </label>
            <label className="block">
              <span className="label">Password</span>
              <input name="password" type="password" required autoComplete="current-password" className="input" />
            </label>
          </ActionForm>
          {defaultAccount && (
            <p className="mt-4 rounded-xl bg-saffron-50 p-3 text-xs leading-relaxed text-saffron-900 ring-1 ring-saffron-200">
              First-time setup: the seed created <strong>admin@amanjansewa.in</strong> with the default password <strong>Owner@12345</strong> because ADMIN_PASSWORD is not set. Change it after signing in and set ADMIN_EMAIL / ADMIN_PASSWORD before going live.
            </p>
          )}
          <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={14} className="text-leaf-600" /> Sessions are HttpOnly; passwords are scrypt-hashed; login attempts are rate-limited.
          </p>
          <Link href="/" className="mt-4 flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-saffron-600">
            <LogIn size={14} /> Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
