import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  active:       "bg-emerald-50 text-emerald-700 border-emerald-200",
  approved:     "bg-emerald-50 text-emerald-700 border-emerald-200",
  completed:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  placed:       "bg-emerald-50 text-emerald-700 border-emerald-200",
  present:      "bg-emerald-50 text-emerald-700 border-emerald-200",
  verified:     "bg-emerald-50 text-emerald-700 border-emerald-200",
  eligible:     "bg-emerald-50 text-emerald-700 border-emerald-200",
  accredited:   "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending:      "bg-amber-50 text-amber-700 border-amber-200",
  "in progress":"bg-amber-50 text-amber-700 border-amber-200",
  processing:   "bg-amber-50 text-amber-700 border-amber-200",
  open:         "bg-amber-50 text-amber-700 border-amber-200",
  scheduled:    "bg-violet-50 text-violet-700 border-violet-200",
  issued:       "bg-violet-50 text-violet-700 border-violet-200",
  rejected:     "bg-red-50 text-red-700 border-red-200",
  absent:       "bg-red-50 text-red-700 border-red-200",
  high:         "bg-red-50 text-red-700 border-red-200",
  inactive:     "bg-slate-50 text-slate-600 border-slate-200",
  draft:        "bg-slate-50 text-slate-600 border-slate-200",
  closed:       "bg-slate-50 text-slate-600 border-slate-200",
  returned:     "bg-slate-50 text-slate-600 border-slate-200",
  medium:       "bg-amber-50 text-amber-700 border-amber-200",
  low:          "bg-slate-50 text-slate-600 border-slate-200",
};

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const key = status.toLowerCase();
  const style = statusStyles[key] || "bg-slate-50 text-slate-600 border-slate-200";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-medium capitalize",
        style
      )}
    >
      {status}
    </span>
  );
}
