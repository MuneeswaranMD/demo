"use client";

import { ClipboardCheck, QrCode, Fingerprint, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { ChartCard } from "@/components/shared/chart-card";
import { attendanceToday, attendanceTrend } from "@/lib/data/mock-data";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from "recharts";

export default function AttendancePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Attendance Management" description="QR, biometric, and analytics-driven attendance tracking" icon={ClipboardCheck} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Today's Attendance" value="95%" icon={ClipboardCheck} trend="4,038 / 4,250 present" />
        <KpiCard title="QR Scans Today" value="3,842" icon={QrCode} trend="90.4% via QR" />
        <KpiCard title="Biometric Entries" value="1,205" icon={Fingerprint} trend="Faculty + Staff" />
        <KpiCard title="Monthly Average" value="93.2%" icon={BarChart3} trend="+1.8% vs last month" />
      </div>

      <Tabs defaultValue="today" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="today">Today's Attendance</TabsTrigger>
          <TabsTrigger value="qr">QR Attendance</TabsTrigger>
          <TabsTrigger value="faculty">Faculty Attendance</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search class..." showAdd={false} filters={[{ label: "Department", options: ["CSE", "ECE", "MECH"] }]} />
          <DataTable
            columns={[
              { key: "class", header: "Class" },
              { key: "present", header: "Present" },
              { key: "total", header: "Total" },
              { key: "percentage", header: "Percentage", render: (r) => `${r.percentage}%` },
              { key: "faculty", header: "Faculty" },
            ]}
            data={attendanceToday}
          />
        </TabsContent>

        <TabsContent value="qr" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-3">
            {["CSE Block - Gate A", "ECE Block - Gate B", "Main Auditorium"].map((loc) => (
              <div key={loc} className="flex flex-col items-center rounded-xl border border-border/60 bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-lg bg-muted">
                  <QrCode className="h-16 w-16 text-primary" />
                </div>
                <h4 className="font-semibold text-secondary">{loc}</h4>
                <p className="mt-1 text-sm text-muted-foreground">Active · 342 scans today</p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="faculty" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "name", header: "Faculty" },
              { key: "dept", header: "Department" },
              { key: "checkIn", header: "Check-in" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { name: "Dr. Priya Sharma", dept: "CSE", checkIn: "08:45 AM", status: "Present" },
              { name: "Prof. Ramesh Kumar", dept: "ECE", checkIn: "09:02 AM", status: "Present" },
              { name: "Prof. Meena", dept: "IT", checkIn: "—", status: "Absent" },
              { name: "Dr. Anitha Devi", dept: "EEE", checkIn: "08:30 AM", status: "Present" },
            ]}
          />
        </TabsContent>

        <TabsContent value="analytics" className="animate-fade-in">
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard title="Department-wise Attendance">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={attendanceToday}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="class" tick={{ fontSize: 10 }} />
                  <YAxis domain={[80, 100]} />
                  <Tooltip />
                  <Bar dataKey="percentage" fill="#1E40AF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Monthly Attendance Trend">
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
      </Tabs>
    </div>
  );
}
