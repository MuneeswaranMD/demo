import { cn } from "@/lib/utils";

interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export function ChartCard({ title, description, children, className, action }: ChartCardProps) {
  return (
    <div className={cn("rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200 hover:shadow-md", className)}>
      <div className="flex flex-row items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
        <div>
          <h3 className="text-sm font-semibold text-[#1F2937]">{title}</h3>
          {description && (
            <p className="mt-0.5 text-xs text-[#9CA3AF]">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}
