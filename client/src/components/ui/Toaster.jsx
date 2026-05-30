// Minimal toast system. Usage: import { toast } from "@/components/ui/Toaster"
import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const listeners = new Set();
let counter = 0;

export const toast = {
  success: (msg) => emit({ kind: "success", msg }),
  error: (msg) => emit({ kind: "error", msg }),
  info: (msg) => emit({ kind: "info", msg }),
};

function emit(t) {
  const id = ++counter;
  listeners.forEach((l) => l({ id, ...t }));
}

const ICONS = { success: CheckCircle2, error: AlertCircle, info: Info };
const TONES = {
  success: "border-success/30 bg-success/10 text-success",
  error: "border-destructive/30 bg-destructive/10 text-destructive",
  info: "border-primary/30 bg-primary/10 text-primary",
};

export default function Toaster() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fn = (t) => {
      setItems((s) => [...s, t]);
      setTimeout(() => setItems((s) => s.filter((x) => x.id !== t.id)), 3500);
    };
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, []);

  return (
    <div className="fixed top-4 right-4 z-[100] space-y-2 w-[320px]">
      {items.map((t) => {
        const Icon = ICONS[t.kind];
        return (
          <div
            key={t.id}
            className={`flex items-start gap-2.5 rounded-lg border p-3 bg-card shadow-lg animate-in slide-in-from-right-2 ${TONES[t.kind]}`}
          >
            <Icon className="size-4 mt-0.5 shrink-0" />
            <div className="flex-1 text-xs text-foreground">{t.msg}</div>
            <button
              onClick={() => setItems((s) => s.filter((x) => x.id !== t.id))}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
