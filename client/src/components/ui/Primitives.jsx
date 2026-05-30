export function Button({
  as: Comp = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-9 px-4 text-sm",
    lg: "h-11 px-5 text-sm",
    icon: "size-9",
  };
  const variants = {
    primary: "bg-white text-slate-950 hover:bg-cyan-50 shadow-none",
    secondary: "bg-white/10 text-white hover:bg-white/15",
    outline: "border border-white/20 bg-white/5 text-white hover:bg-white/10",
    ghost: "text-white hover:bg-white/10",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  };
  return (
    <Comp
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export function Card({ className = "", ...props }) {
  return (
    <div
      className={`medicore-panel rounded-xl border border-white/12 text-white soft-pop ${className}`}
      {...props}
    />
  );
}

export function Input({ className = "", ...props }) {
  return (
    <input
      className={`h-11 w-full rounded-lg border border-white/16 bg-white/8 px-4 text-sm text-white outline-none transition placeholder:text-white/45 focus:border-white/45 focus:ring-2 focus:ring-white/15 ${className}`}
      {...props}
    />
  );
}

export function Select({ className = "", children, ...props }) {
  return (
    <select
      className={`h-11 w-full rounded-lg border border-white/16 bg-white/8 px-4 text-sm text-white outline-none focus:border-white/45 focus:ring-2 focus:ring-white/15 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

export function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={`min-h-[88px] w-full rounded-lg border border-white/16 bg-white/8 px-3 py-2 text-sm text-white outline-none placeholder:text-white/45 focus:border-white/45 focus:ring-2 focus:ring-white/15 ${className}`}
      {...props}
    />
  );
}

export function Field({ label, hint, error, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-white/75">{label}</span>
      {children}
      {error ? (
        <span className="text-[11px] text-destructive">{error}</span>
      ) : hint ? (
        <span className="text-[11px] text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  );
}

const TONES = {
  default: "bg-white/10 text-white/75",
  primary: "bg-cyan-200/15 text-cyan-100",
  success: "bg-emerald-300/15 text-emerald-100",
  warning: "bg-amber-300/18 text-amber-100",
  danger: "bg-destructive/10 text-destructive",
  accent: "bg-white/14 text-white",
};

export function Badge({ tone = "default", children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export const SEVERITY_TONE = {
  mild: "success",
  moderate: "primary",
  severe: "warning",
  critical: "danger",
};
