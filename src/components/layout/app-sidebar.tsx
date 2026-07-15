"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems, COLLEGE_SHORT, COLLEGE_FULL } from "@/lib/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { GraduationCap } from "lucide-react";

interface AppSidebarProps {
  onNavigate?: () => void;
}

export function AppSidebar({ onNavigate }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col bg-[#1F2937]" style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Logo / Brand */}
      <div className="flex h-16 items-center gap-3 px-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4B400] shadow-sm">
          <GraduationCap className="h-5 w-5 text-[#1F2937]" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white leading-tight">{COLLEGE_SHORT}</p>
          <p className="truncate text-[10px] leading-tight" style={{ color: "#9CA3AF" }}>Campus ERP</p>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-3">
        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-[#F4B400] text-[#1F2937] font-semibold shadow-sm"
                    : "text-[#9CA3AF] hover:text-white"
                )}
                style={
                  !isActive
                    ? { "--hover-bg": "rgba(255,255,255,0.07)" } as React.CSSProperties
                    : undefined
                }
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.07)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "";
                  }
                }}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-150",
                    isActive
                      ? "text-[#1F2937]"
                      : "text-[#6B7280] group-hover:text-white"
                  )}
                />
                <span className="truncate">{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer info */}
      <div className="p-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="rounded-xl px-3 py-3" style={{ background: "rgba(244,180,0,0.1)" }}>
          <p className="text-xs font-semibold" style={{ color: "#F4B400" }}>Academic Year 2025–26</p>
          <p className="mt-0.5 text-[10px]" style={{ color: "#9CA3AF" }}>Semester II · Odd Term</p>
        </div>
      </div>
    </aside>
  );
}
