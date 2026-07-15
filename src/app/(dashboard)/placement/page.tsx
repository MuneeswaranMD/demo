"use client";

import { Briefcase, Building, TrendingUp, IndianRupee } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { ChartCard } from "@/components/shared/chart-card";
import { placements, placementStats } from "@/lib/data/mock-data";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function PlacementPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Placement Management" description="Companies, job drives, interviews, and placement analytics" icon={Briefcase} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Students Placed" value="320" icon={Briefcase} trend="75.3% placement rate" />
        <KpiCard title="Companies Visited" value="48" icon={Building} trend="12 this month" />
        <KpiCard title="Highest Package" value="₹24 LPA" icon={IndianRupee} trend="Amazon SDE" />
        <KpiCard title="Average Package" value="₹5.2 LPA" icon={TrendingUp} trend="+12% vs last year" />
      </div>

      <Tabs defaultValue="drives" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="drives">Job Drives</TabsTrigger>
          <TabsTrigger value="companies">Companies</TabsTrigger>
          <TabsTrigger value="interviews">Interview Schedule</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
        </TabsList>

        <TabsContent value="drives" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search drives..." addLabel="Schedule Drive" filters={[{ label: "Status", options: ["Scheduled", "Completed", "Open"] }]} />
          <DataTable
            columns={[
              { key: "company", header: "Company" },
              { key: "role", header: "Role" },
              { key: "package", header: "Package" },
              { key: "eligible", header: "Eligible" },
              { key: "placed", header: "Placed" },
              { key: "date", header: "Drive Date" },
            ]}
            data={placements}
          />
        </TabsContent>

        <TabsContent value="companies" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "company", header: "Company" },
              { key: "sector", header: "Sector" },
              { key: "visits", header: "Visits" },
              { key: "hired", header: "Total Hired" },
              { key: "status", header: "MOU Status", status: true },
            ]}
            data={[
              { company: "TCS", sector: "IT Services", visits: 8, hired: 420, status: "Active" },
              { company: "Infosys", sector: "IT Services", visits: 6, hired: 380, status: "Active" },
              { company: "Amazon", sector: "Product", visits: 3, hired: 28, status: "Active" },
              { company: "L&T", sector: "Core Engineering", visits: 4, hired: 85, status: "Active" },
            ]}
          />
        </TabsContent>

        <TabsContent value="interviews" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "student", header: "Student" },
              { key: "company", header: "Company" },
              { key: "round", header: "Round" },
              { key: "date", header: "Date & Time" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { student: "Arjun Reddy", company: "Amazon", round: "Technical - 2", date: "Jul 18, 10:00 AM", status: "Scheduled" },
              { student: "Aditya Joshi", company: "Microsoft", round: "HR", date: "Jul 17, 2:00 PM", status: "Completed" },
              { student: "Kavya Nair", company: "L&T", round: "Technical - 1", date: "Jul 19, 11:00 AM", status: "Scheduled" },
            ]}
          />
        </TabsContent>

        <TabsContent value="statistics" className="animate-fade-in">
          <ChartCard title="Placement by Company" description="Students placed in current academic year">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={placementStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="company" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="placed" fill="#1E40AF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
