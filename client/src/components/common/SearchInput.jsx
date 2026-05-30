import { Search } from "lucide-react";

export default function SearchInput(props) {
  return (
    <label className="relative block">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        size={18}
      />
      <input
        {...props}
        className={`h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition focus:border-teal-400 ${props.className || ""}`}
      />
    </label>
  );
}
