"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";
import { StatusBadge } from "./status-badge";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  status?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  showActions?: boolean;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  showActions = true,
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-0" style={{ background: "#F9FAFB" }}>
              {columns.map((col) => (
                <TableHead
                  key={String(col.key)}
                  className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF] py-3"
                >
                  {col.header}
                </TableHead>
              ))}
              {showActions && (
                <TableHead className="text-right text-xs font-semibold uppercase tracking-wide text-[#9CA3AF] py-3">
                  Actions
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, i) => (
              <TableRow
                key={i}
                className="border-[#F3F4F6] transition-colors hover:bg-[#FFFBEB]/60"
              >
                {columns.map((col) => (
                  <TableCell key={String(col.key)} className="py-3 text-sm text-[#374151]">
                    {col.render
                      ? col.render(row)
                      : col.status
                        ? <StatusBadge status={String(row[col.key as keyof T])} />
                        : String(row[col.key as keyof T] ?? "")}
                  </TableCell>
                ))}
                {showActions && (
                  <TableCell className="text-right py-3">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#F4B400] transition-colors hover:bg-[#F4B400]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
