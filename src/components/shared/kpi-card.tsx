import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  className?: string;
  delay?: number;
}

export function KpiCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp = true,
  className,
  delay = 0,
}: KpiCardProps) {
  return (
    <div
      className={cn(
        "animate-slide-up rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-px",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2 min-w-0 flex-1 pr-3">
          <p className="text-xs font-medium uppercase tracking-wide text-[#9CA3AF]">{title}</p>
          <p className="text-3xl font-bold tracking-tight text-[#1F2937]">{value}</p>
          {trend && (
            <div className="flex items-center gap-1.5 text-xs">
              {trendUp ? (
                <TrendingUp className="h-3 w-3 text-emerald-500 shrink-0" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 shrink-0" />
              )}
              <span className={cn("truncate", trendUp ? "text-emerald-600" : "text-red-600")}>{trend}</span>
            </div>
          )}
        </div>
        {/* Golden yellow icon container */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F4B400]/10">
          <Icon className="h-5 w-5 text-[#F4B400]" />
        </div>
      </div>
    </div>
  );
}
