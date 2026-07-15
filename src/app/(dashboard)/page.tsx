"use client";

import {
  Users,
  UserCog,
  Building2,
  ClipboardCheck,
  Briefcase,
  FlaskConical,
  FileText,
  Calendar,
  Bell,
  Activity,
  GraduationCap,
  Download,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ChartCard } from "@/components/shared/chart-card";
import {
  studentStrengthData,
  departmentPerformance,
  attendanceTrend,
  placementStats,
  academicCalendar,
  notifications,
  recentActivities,
} from "@/lib/data/mock-data";

// VSB golden yellow chart palette
const CHART_COLORS = ["#F4B400", "#F59E0B", "#FBBF24", "#FCD34D", "#FDE68A", "#1F2937"];

export default function DashboardPage() {
  const strengthChart = studentStrengthData.map((d) => ({
    year: d.year,
    total: d.cse + d.ece + d.eee + d.mech + d.civil,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome back, Dr. Venkatesh. Here's your institutional overview for VSBCETC."
        icon={GraduationCap}
        actions={
          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 text-sm font-medium text-[#374151] transition-colors hover:border-[#F4B400] hover:text-[#F4B400] focus-visible:outline-none"
          >
            <Download className="h-4 w-4" />
            Download Report
          </button>
        }
      />

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Students" value="4,250" icon={Users} trend="+8.2% from last year" delay={0} />
        <KpiCard title="Faculty" value="210" icon={UserCog} trend="+12 new hires" delay={50} />
        <KpiCard title="Departments" value="12" icon={Building2} trend="All NAAC accredited" delay={100} />
        <KpiCard title="Attendance Today" value="95%" icon={ClipboardCheck} trend="+2.1% vs yesterday" delay={150} />
        <KpiCard title="Placements" value="320" icon={Briefcase} trend="75.3% placement rate" delay={200} />
        <KpiCard title="Internships" value="680" icon={FlaskConical} trend="+15% this semester" delay={250} />
        <KpiCard title="Research Papers" value="48" icon={FileText} trend="12 published this year" delay={300} />
        <KpiCard title="Upcoming Events" value="6" icon={Calendar} trend="Next: TechFest 2025" delay={350} />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Student Strength" description="Year-wise enrollment growth">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={strengthChart}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F4B400" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#F4B400" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
              <Area type="monotone" dataKey="total" stroke="#F4B400" fill="url(#colorTotal)" strokeWidth={2.5} dot={{ fill: "#F4B400", strokeWidth: 0, r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Department Performance" description="Academic excellence index by department">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={departmentPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis dataKey="dept" type="category" tick={{ fontSize: 12, fill: "#6B7280" }} width={45} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
              <Bar dataKey="score" fill="#F4B400" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Attendance Trend" description="Monthly average attendance percentage">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis domain={[85, 100]} tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
              <Line type="monotone" dataKey="attendance" stroke="#F4B400" strokeWidth={2.5} dot={{ fill: "#F4B400", strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: "#F4B400" }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Placement Statistics" description="Students placed by company">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={placementStats}
                dataKey="placed"
                nameKey="company"
                cx="50%"
                cy="50%"
                outerRadius={95}
                innerRadius={40}
                label={({ company, placed }: any) => `${placed}`}
                labelLine={false}
              >
                {placementStats.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "12px", color: "#6B7280" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Bottom row: Calendar, Notifications, Activities */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Academic Calendar */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200 hover:shadow-md">
          <div className="flex items-center gap-2 px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
            <Calendar className="h-4 w-4 text-[#F4B400]" />
            <h3 className="text-sm font-semibold text-[#1F2937]">Academic Calendar</h3>
          </div>
          <div className="space-y-2 p-4">
            {academicCalendar.map((item) => (
              <div
                key={item.event}
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#FFFBEB]/60"
              >
                <div className="min-w-[72px] text-xs font-semibold text-[#F4B400]">{item.date}</div>
                <div>
                  <p className="text-sm font-medium text-[#1F2937]">{item.event}</p>
                  <span className="mt-1 inline-block rounded-md bg-[#F4B400]/10 px-2 py-0.5 text-[10px] font-medium text-[#92400E]">
                    {item.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200 hover:shadow-md">
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#F4B400]" />
              <h3 className="text-sm font-semibold text-[#1F2937]">Notifications</h3>
            </div>
            <span className="rounded-full bg-[#F4B400] px-2 py-0.5 text-[10px] font-bold text-[#1F2937]">
              5 New
            </span>
          </div>
          <div className="space-y-2 p-4">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-[#F3F4F6] p-3 transition-colors hover:bg-[#FFFBEB]/60"
              >
                <p className="text-sm font-medium text-[#1F2937]">{n.title}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="rounded-md bg-[#F4B400]/10 px-2 py-0.5 text-[10px] font-medium text-[#92400E]">
                    {n.type}
                  </span>
                  <span className="text-xs text-[#9CA3AF]">{n.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200 hover:shadow-md">
          <div className="flex items-center gap-2 px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
            <Activity className="h-4 w-4 text-[#F4B400]" />
            <h3 className="text-sm font-semibold text-[#1F2937]">Recent Activities</h3>
          </div>
          <div className="space-y-2 p-4">
            {recentActivities.map((a, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#FFFBEB]/60"
              >
                {/* Golden dot */}
                <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F4B400]" />
                <div>
                  <p className="text-sm font-medium text-[#1F2937]">{a.action}</p>
                  <p className="text-xs text-[#9CA3AF]">
                    {a.user} · {a.module} · {a.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
