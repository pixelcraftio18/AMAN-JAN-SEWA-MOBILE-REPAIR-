"use client";

import { X } from "lucide-react";

export function Dialog({ id, trigger, title, children, wide }: { id: string; trigger: React.ReactNode; title: string; children: React.ReactNode; wide?: boolean }) {
  const open = () => (document.getElementById(id) as HTMLDialogElement | null)?.showModal();
  const close = () => (document.getElementById(id) as HTMLDialogElement | null)?.close();
  const width = wide ? "880px" : "560px";
  return (
    <>
      <span onClick={open} className="inline-flex cursor-pointer">
        {trigger}
      </span>
      <dialog id={id} className="m-auto max-h-[92vh] rounded-2xl p-0 text-navy-950 shadow-2xl backdrop:bg-navy-900/60" style={{ width: `min(96vw, ${width})` }}>
        <div className="flex items-center justify-between border-b border-navy-100 px-5 py-3">
          <h3 className="text-base font-extrabold">{title}</h3>
          <button type="button" onClick={close} className="rounded-lg p-1.5 text-slate-500 hover:bg-navy-50" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="scrollbar-thin max-h-[80vh] overflow-y-auto p-5">{children}</div>
      </dialog>
    </>
  );
}
