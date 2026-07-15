"use client";

import { BarChart3, Download, Users, ClipboardCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ChartCard } from "@/components/shared/chart-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { Button } from "@/components/ui/button";
import { departmentPerformance, attendanceTrend, placementStats } from "@/lib/data/mock-data";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const CHART_COLORS = ["#1E40AF", "#3B82F6", "#60A5FA", "#93C5FD", "#BFDBFE"];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Student, attendance, faculty, placement reports with interactive charts and export"
        icon={BarChart3}
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5"><Download className="h-3.5 w-3.5" />Export PDF</Button>
            <Button variant="outline" size="sm" className="gap-1.5"><Download className="h-3.5 w-3.5" />Export Excel</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Reports Generated" value="1,248" icon={BarChart3} trend="This academic year" />
        <KpiCard title="Student Reports" value="420" icon={Users} trend="Performance & attendance" />
        <KpiCard title="Attendance Reports" value="186" icon={ClipboardCheck} trend="Monthly + dept-wise" />
        <KpiCard title="Placement Reports" value="48" icon={Download} trend="Company-wise analytics" />
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="students">Student Reports</TabsTrigger>
          <TabsTrigger value="attendance">Attendance Reports</TabsTrigger>
          <TabsTrigger value="placement">Placement Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search reports..." showAdd={false} filters={[{ label: "Department", options: ["CSE", "ECE", "MECH", "All"] }, { label: "Period", options: ["Monthly", "Quarterly", "Annual"] }]} />
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <ChartCard title="Department Analytics">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={departmentPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="dept" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="score" fill="#1E40AF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Attendance Trend Report">
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={attendanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[85, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="attendance" stroke="#1E40AF" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </TabsContent>

        <TabsContent value="students" className="animate-fade-in">
          <ChartCard title="Student Strength by Department">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="dept" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#1E40AF" radius={[4, 4, 0, 0]} name="Students" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>

        <TabsContent value="attendance" className="animate-fade-in">
          <ChartCard title="Monthly Attendance Report">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis domain={[85, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="attendance" stroke="#1E40AF" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>

        <TabsContent value="placement" className="animate-fade-in">
          <ChartCard title="Placement Distribution">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={placementStats} dataKey="placed" nameKey="company" cx="50%" cy="50%" outerRadius={100} label>
                  {placementStats.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
