import { Card } from "../ui/Primitives";

export default function StatCard({ label, value, delta, icon: Icon, tone = "primary" }) {
  const tones = {
    primary: "bg-cyan-100 text-cyan-800",
    success: "bg-emerald-100 text-emerald-800",
    warning: "bg-amber-100 text-amber-800",
    accent: "bg-slate-100 text-slate-700",
  };
  return (
    <Card className="p-5 smooth-enter">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm font-bold text-slate-500">{label}</div>
          <div className="mt-2 text-4xl font-black tracking-tight">{value}</div>
          {delta && <div className="mt-1.5 text-[11px] font-medium text-teal-700">{delta}</div>}
        </div>
        <div className={`grid size-11 place-items-center rounded-xl ${tones[tone]}`}>
          {Icon && <Icon className="size-5" />}
        </div>
      </div>
    </Card>
  );
}
