"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentType } from "react";
import { ExternalLink, LogOut, Menu, X, type LucideProps } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { logoutAction } from "@/lib/actions/admin";
import { cx } from "@/lib/utils";

export function AdminShell({ nav, user, children }: { nav: Array<{ href: string; label: string; icon: ComponentType<LucideProps> }>; user: { name: string; email: string; mustChangePassword: boolean }; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const links = (
    <>
      {nav.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          onClick={() => setOpen(false)}
          className={cx("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition", active(n.href) ? "bg-white text-navy-900 shadow-soft" : "text-navy-100 hover:bg-white/10 hover:text-white")}
        >
          <n.icon size={17} />
          {n.label}
        </Link>
      ))}
    </>
  );
  return (
    <div className="min-h-screen bg-navy-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-navy-900 p-4 lg:flex">
        <Link href="/" className="flex items-center gap-3 px-2 py-3">
          <Logo className="h-10 w-10" />
          <span className="leading-tight">
            <span className="block text-sm font-extrabold text-white">Aman Jan Sewa</span>
            <span className="block text-[11px] text-navy-200">Owner dashboard</span>
          </span>
        </Link>
        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto">{links}</nav>
        <div className="space-y-2 border-t border-white/10 pt-3">
          <Link href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-navy-100 hover:bg-white/10">
            <ExternalLink size={16} /> View website
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-navy-100 hover:bg-white/10">
              <LogOut size={16} /> Sign out
            </button>
          </form>
          <p className="px-3 text-xs text-navy-300">
            {user.name} · {user.email}
          </p>
        </div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-navy-100 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <Logo className="h-9 w-9" />
          <span className="text-sm font-extrabold text-navy-900">Aman Jan Sewa · Owner</span>
          <button type="button" onClick={() => setOpen((v) => !v)} className="ml-auto rounded-lg p-2 text-navy-900" aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>
        {open && (
          <nav className="space-y-1 border-b border-navy-100 bg-white p-3 lg:hidden">
            {links}
          </nav>
        )}
        <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
