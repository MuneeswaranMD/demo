"use client";

import { Download, Filter, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ModuleToolbarProps {
  searchPlaceholder?: string;
  showAdd?: boolean;
  addLabel?: string;
  filters?: { label: string; options: string[] }[];
}

export function ModuleToolbar({
  searchPlaceholder = "Search...",
  showAdd = true,
  addLabel = "Add New",
  filters = [],
}: ModuleToolbarProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {/* Search */}
        <div className="relative min-w-[200px] flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <Input
            placeholder={searchPlaceholder}
            className="h-9 rounded-xl border-[#E5E7EB] bg-[#F9FAFB] pl-9 text-sm placeholder:text-[#9CA3AF] focus:border-[#F4B400] focus:ring-[#F4B400]/20"
          />
        </div>
        {/* Filter dropdowns */}
        {filters.map((filter) => (
          <Select key={filter.label}>
            <SelectTrigger className="h-9 w-[140px] rounded-xl border-[#E5E7EB] bg-[#F9FAFB] text-sm text-[#374151] focus:border-[#F4B400]">
              <SelectValue placeholder={filter.label} />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-[#E5E7EB]">
              {filter.options.map((opt) => (
                <SelectItem key={opt} value={opt.toLowerCase().replace(/\s/g, "-")} className="rounded-lg text-[#374151] focus:bg-[#FFFBEB] focus:text-[#92400E]">
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ))}
        {/* Filter button */}
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm font-medium text-[#374151] transition-colors hover:border-[#F4B400] hover:text-[#F4B400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
        >
          <Filter className="h-3.5 w-3.5" />
          Filters
        </button>
      </div>
      <div className="flex items-center gap-2">
        {/* Export button */}
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm font-medium text-[#374151] transition-colors hover:border-[#F4B400] hover:text-[#F4B400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
        >
          <Download className="h-3.5 w-3.5" />
          Export
        </button>
        {/* Add button — golden yellow primary */}
        {showAdd && (
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#F4B400] px-4 text-sm font-semibold text-[#1F2937] shadow-sm transition-all hover:bg-[#E6A700] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
          >
            <Plus className="h-3.5 w-3.5" />
            {addLabel}
          </button>
        )}
      </div>
    </div>
  );
}
