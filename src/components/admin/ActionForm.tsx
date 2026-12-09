"use client";

import { useActionState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import type { AdminState } from "@/lib/actions/admin";

type Action = (prev: AdminState, formData: FormData) => Promise<AdminState>;

export function ActionForm({ action, children, className, closeDialogId, submitLabel, submitClass }: { action: Action; children?: React.ReactNode; className?: string; closeDialogId?: string; submitLabel?: string; submitClass?: string }) {
  const [state, formAction, pending] = useActionState<AdminState, FormData>(action, { ok: false });
  useEffect(() => {
    if (state.ok && closeDialogId) (document.getElementById(closeDialogId) as HTMLDialogElement | null)?.close();
  }, [state, closeDialogId]);
  return (
    <form action={formAction} className={className}>
      {children}
      {submitLabel && (
        <button type="submit" disabled={pending} className={`btn btn-primary ${submitClass ?? ""}`}>
          {pending && <Loader2 size={16} className="animate-spin" />}
          {pending ? "Saving…" : submitLabel}
        </button>
      )}
      {state.error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{state.error}</p>}
      {state.message && !state.error && <p className="mt-3 rounded-lg bg-leaf-50 px-3 py-2 text-sm font-semibold text-leaf-700">{state.message}</p>}
    </form>
  );
}
