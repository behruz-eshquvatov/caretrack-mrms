export function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
        {label}
      </span>
      {children}
    </label>
  );
}

export function inputClass() {
  return "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-teal-400";
}

export function textareaClass() {
  return "min-h-24 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-teal-400";
}

export function Panel({ children, className = "" }) {
  return (
    <section
      className={`rounded-lg border border-slate-200 bg-white/90 p-4 shadow-sm shadow-slate-200/60 ${className}`}
    >
      {children}
    </section>
  );
}
