"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AppSidebar } from "./app-sidebar";

interface AppHeaderProps {
  title?: string;
}

export function AppHeader({ title }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white/95 px-4 backdrop-blur-sm lg:px-6">
      {/* Mobile menu trigger */}
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#6B7280] transition-colors hover:bg-[#F9FAFB] hover:text-[#1F2937] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]">
            <Menu className="h-4 w-4" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0 bg-[#1F2937] border-0">
            <AppSidebar />
          </SheetContent>
        </Sheet>
        {title && (
          <h1 className="hidden text-lg font-semibold text-[#1F2937] sm:block">{title}</h1>
        )}
      </div>

      {/* Search bar */}
      <div className="relative hidden max-w-sm flex-1 md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
        <Input
          placeholder="Search students, faculty, courses..."
          className="h-9 rounded-xl border-[#E5E7EB] bg-[#F9FAFB] pl-9 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] transition-all focus:bg-white focus:border-[#F4B400] focus:ring-[#F4B400]/20"
        />
      </div>

      {/* Right: bell + user */}
      <div className="flex items-center gap-2">
        {/* Bell notification */}
        <button
          type="button"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#6B7280] transition-colors hover:bg-[#F9FAFB] hover:text-[#1F2937] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
        >
          <Bell className="h-4 w-4" />
          {/* Golden notification dot */}
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F4B400] ring-2 ring-white" />
        </button>

        {/* User dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm transition-colors hover:bg-[#F9FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="rounded-xl bg-[#F4B400] text-xs font-bold text-[#1F2937]">
                DR
              </AvatarFallback>
            </Avatar>
            <div className="hidden text-left md:block">
              <p className="text-sm font-semibold text-[#1F2937] leading-tight">Dr. R. Venkatesh</p>
              <p className="text-[10px] text-[#9CA3AF] leading-tight">Principal</p>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl border-[#E5E7EB] shadow-lg">
            <DropdownMenuLabel className="text-[#1F2937] font-semibold">My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="rounded-lg text-[#374151] focus:bg-[#FFFBEB] focus:text-[#92400E]">Profile</DropdownMenuItem>
            <DropdownMenuItem className="rounded-lg text-[#374151] focus:bg-[#FFFBEB] focus:text-[#92400E]">Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="rounded-lg text-red-600 focus:bg-red-50 focus:text-red-700">Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

