"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLocale();
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="card max-w-md p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-saffron-50 text-saffron-600">
          <AlertTriangle size={24} />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-900">{t.common.error}</h1>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            {t.common.tryAgain}
          </button>
          <Link href="/" className="btn btn-outline">
            <Home size={16} />
            {t.notFound.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
