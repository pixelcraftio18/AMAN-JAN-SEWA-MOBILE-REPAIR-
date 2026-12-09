"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

export default function NotFound() {
  const { t } = useLocale();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="card max-w-md p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-50 text-navy-700">
          <Compass size={24} />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-900">{t.notFound.title}</h1>
        <p className="mt-2 text-slate-600">{t.notFound.body}</p>
        <Link href="/" className="btn btn-primary mt-6">
          {t.notFound.home}
        </Link>
      </div>
    </div>
  );
}
