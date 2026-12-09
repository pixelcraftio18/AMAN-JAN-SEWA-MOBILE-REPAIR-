import type { ReactNode } from "react";

export function Card({ title, desc, actions, children, className }: { title: string; desc?: string; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-navy-100 bg-white p-5 shadow-soft ${className ?? ""}`}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">{title}</h2>
          {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      {children}
    </section>
  );
}

export function Stat({ label, value, hint, tone = "navy" }: { label: string; value: string | number; hint?: string; tone?: "navy" | "saffron" | "green" | "red" }) {
  const tones = {
    navy: "bg-navy-50 text-navy-800",
    saffron: "bg-saffron-50 text-saffron-700",
    green: "bg-leaf-50 text-leaf-700",
    red: "bg-red-50 text-red-700",
  };
  return (
    <div className={`rounded-2xl p-4 ${tones[tone]}`}>
      <p className="text-xs font-bold uppercase tracking-wider opacity-80">{label}</p>
      <p className="mt-1 text-3xl font-extrabold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs opacity-80">{hint}</p>}
    </div>
  );
}

export function Field({ label, name, defaultValue, type = "text", required, placeholder, hint, step, min }: { label: string; name: string; defaultValue?: string | number | null; type?: string; required?: boolean; placeholder?: string; hint?: string; step?: string; min?: string }) {
  return (
    <label className="block">
      <span className="label">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      <input name={name} type={type} defaultValue={defaultValue ?? ""} required={required} placeholder={placeholder} step={step} min={min} className="input !py-2 text-sm" />
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function TextArea({ label, name, defaultValue, rows = 4, hint, required }: { label: string; name: string; defaultValue?: string | null; rows?: number; hint?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="label">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      <textarea name={name} defaultValue={defaultValue ?? ""} rows={rows} required={required} className="input !py-2 text-sm" />
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function Check({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="flex items-start gap-2 text-sm text-navy-900">
      <input type="checkbox" name={name} defaultChecked={defaultChecked ?? false} className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-navy-800" />
      <span>
        {label}
        {hint && <span className="block text-xs text-slate-500">{hint}</span>}
      </span>
    </label>
  );
}

export function SelectField({ label, name, defaultValue, options }: { label: string; name: string; defaultValue?: string; options: Array<{ value: string; label: string }> }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select name={name} defaultValue={defaultValue} className="input !py-2 text-sm">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="scrollbar-thin overflow-x-auto rounded-xl border border-navy-100">
      <table className="w-full min-w-[720px] text-sm">
        <thead className="bg-navy-50 text-left text-xs font-bold uppercase tracking-wider text-navy-700">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3 py-2.5">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-navy-100">{children}</tbody>
      </table>
    </div>
  );
}

export const STATUS_TONE: Record<string, string> = {
  received: "bg-navy-50 text-navy-800",
  processing: "bg-saffron-50 text-saffron-700",
  ready: "bg-leaf-50 text-leaf-700",
  completed: "bg-slate-100 text-slate-700",
  cancelled: "bg-red-50 text-red-700",
  sent: "bg-leaf-50 text-leaf-700",
  failed: "bg-red-50 text-red-700",
  skipped: "bg-slate-100 text-slate-600",
  new: "bg-saffron-50 text-saffron-700",
  read: "bg-navy-50 text-navy-800",
  resolved: "bg-leaf-50 text-leaf-700",
  pending: "bg-slate-100 text-slate-600",
};

export function Pill({ value }: { value: string }) {
  return <span className={`chip ${STATUS_TONE[value] ?? "bg-slate-100 text-slate-700"}`}>{value}</span>;
}
