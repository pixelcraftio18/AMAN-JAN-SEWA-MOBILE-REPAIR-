"use client";

import { useTransition } from "react";

const DEFAULT = ["received", "processing", "ready", "completed", "cancelled"];

export function StatusSelect({ id, status, action, options = DEFAULT, name = "status" }: { id: string; status: string; action: (fd: FormData) => Promise<void>; options?: string[]; name?: string }) {
  const [pending, start] = useTransition();
  return (
    <select
      key={`${id}-${status}`}
      defaultValue={status}
      disabled={pending}
      aria-label="Status"
      onChange={(e) => {
        const fd = new FormData();
        fd.set("id", id);
        fd.set(name, e.target.value);
        start(() => action(fd));
      }}
      className="input !w-auto !py-1.5 !pr-6 text-xs font-semibold"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
