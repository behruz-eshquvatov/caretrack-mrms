import { Inbox } from "lucide-react";

export default function EmptyState({ icon: Icon = Inbox, title, message, action }) {
  return (
    <div className="px-6 py-16 text-center text-white">
      <div className="mx-auto grid size-12 place-items-center rounded-full bg-white/10 text-white/60">
        <Icon className="size-5" />
      </div>
      <h3 className="mt-4 text-sm font-semibold">{title}</h3>
      {message && <p className="mx-auto mt-1 max-w-sm text-xs text-white/55">{message}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
