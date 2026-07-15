interface ProgressItem {
  label: string;
  value: number;
  description?: string;
}

interface ProgressCardProps {
  title: string;
  items: ProgressItem[];
}

export function ProgressCard({ title, items }: ProgressCardProps) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200 hover:shadow-md">
      <div className="px-6 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
        <h3 className="text-sm font-semibold text-[#1F2937]">{title}</h3>
      </div>
      <div className="space-y-5 p-6">
        {items.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#374151]">{item.label}</span>
              <span className="font-bold text-[#F4B400]">{item.value}%</span>
            </div>
            {/* Custom golden yellow progress bar */}
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${item.value}%`, background: "linear-gradient(90deg, #F4B400, #FBBF24)" }}
              />
            </div>
            {item.description && (
              <p className="text-xs text-[#9CA3AF]">{item.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
