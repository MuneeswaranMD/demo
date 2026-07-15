"use client";

import { Headphones, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { helpdeskTickets } from "@/lib/data/mock-data";

export default function HelpdeskPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Helpdesk" description="IT support, maintenance, academic queries, and service ticket management" icon={Headphones} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Open Tickets" value="24" icon={Headphones} trend="Avg resolution: 4.2 hrs" />
        <KpiCard title="In Progress" value="12" icon={Clock} trend="Being handled" />
        <KpiCard title="Resolved Today" value="18" icon={CheckCircle} trend="96% satisfaction" />
        <KpiCard title="High Priority" value="5" icon={AlertCircle} trend="Needs attention" trendUp={false} />
      </div>

      <Tabs defaultValue="tickets" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="tickets">All Tickets</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="categories">By Category</TabsTrigger>
          <TabsTrigger value="create">Raise Ticket</TabsTrigger>
        </TabsList>

        <TabsContent value="tickets" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search tickets..." addLabel="New Ticket" filters={[{ label: "Category", options: ["IT Support", "Maintenance", "Academic", "Transport"] }, { label: "Priority", options: ["High", "Medium", "Low"] }]} />
          <DataTable
            columns={[
              { key: "id", header: "Ticket ID" },
              { key: "subject", header: "Subject" },
              { key: "category", header: "Category" },
              { key: "priority", header: "Priority", status: true },
              { key: "raised", header: "Raised On" },
              { key: "status", header: "Status", status: true },
            ]}
            data={helpdeskTickets}
          />
        </TabsContent>

        <TabsContent value="open" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "id", header: "Ticket ID" },
              { key: "subject", header: "Subject" },
              { key: "category", header: "Category" },
              { key: "priority", header: "Priority", status: true },
              { key: "status", header: "Status", status: true },
            ]}
            data={helpdeskTickets.filter((t) => t.status === "Open" || t.status === "In Progress")}
          />
        </TabsContent>

        <TabsContent value="categories" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { category: "IT Support", open: 8, avgTime: "2.5 hrs" },
              { category: "Maintenance", open: 6, avgTime: "6.0 hrs" },
              { category: "Academic", open: 4, avgTime: "1.0 hr" },
              { category: "Transport", open: 3, avgTime: "4.0 hrs" },
            ].map((c) => (
              <div key={c.category} className="rounded-xl border border-border/60 bg-white p-5 shadow-sm card-hover">
                <h4 className="font-semibold text-secondary">{c.category}</h4>
                <p className="mt-2 text-3xl font-bold text-primary">{c.open}</p>
                <p className="text-xs text-muted-foreground">Open tickets · Avg: {c.avgTime}</p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="create" className="animate-fade-in">
          <div className="mx-auto max-w-2xl rounded-xl border border-border/60 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-secondary">Raise a Support Ticket</h3>
            <div className="space-y-4">
              {["Category (IT / Maintenance / Academic / Transport)", "Subject", "Description", "Priority (High / Medium / Low)", "Attach File (optional)"].map((field) => (
                <div key={field} className="rounded-lg border border-border/60 p-3 text-sm text-muted-foreground">{field}</div>
              ))}
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">Submit Ticket</button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
