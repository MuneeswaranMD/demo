"use client";

import { Settings, Users, Shield, Activity } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { ProgressCard } from "@/components/shared/progress-card";
import { adminUsers } from "@/lib/data/mock-data";

export default function AdministrationPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Administration" description="Users, roles, permissions, audit logs, settings, and system configuration" icon={Settings} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="System Users" value="248" icon={Users} trend="12 roles defined" />
        <KpiCard title="Active Sessions" value="86" icon={Activity} trend="Real-time" />
        <KpiCard title="Roles & Permissions" value="12" icon={Shield} trend="RBAC enabled" />
        <KpiCard title="Audit Logs" value="42,800" icon={Settings} trend="Last 90 days" />
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search users..." addLabel="Add User" filters={[{ label: "Role", options: ["Principal", "HOD", "Faculty", "Admin"] }]} />
          <DataTable
            columns={[
              { key: "name", header: "Name" },
              { key: "role", header: "Role" },
              { key: "email", header: "Email" },
              { key: "lastLogin", header: "Last Login" },
              { key: "status", header: "Status", status: true },
            ]}
            data={adminUsers}
          />
        </TabsContent>

        <TabsContent value="roles" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "role", header: "Role" },
              { key: "users", header: "Users" },
              { key: "permissions", header: "Permissions" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { role: "Super Admin", users: 3, permissions: "Full Access", status: "Active" },
              { role: "Principal", users: 1, permissions: "Institutional Overview", status: "Active" },
              { role: "HOD", users: 12, permissions: "Department Management", status: "Active" },
              { role: "Faculty", users: 210, permissions: "Teaching & LMS", status: "Active" },
              { role: "Student", users: 4250, permissions: "Student Portal", status: "Active" },
            ]}
          />
        </TabsContent>

        <TabsContent value="audit" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "timestamp", header: "Timestamp" },
              { key: "user", header: "User" },
              { key: "action", header: "Action" },
              { key: "module", header: "Module" },
              { key: "ip", header: "IP Address" },
            ]}
            data={[
              { timestamp: "Jul 15, 10:42 AM", user: "Dr. R. Venkatesh", action: "Viewed Dashboard", module: "Dashboard", ip: "192.168.1.10" },
              { timestamp: "Jul 15, 10:38 AM", user: "Admin Office", action: "Updated User Role", module: "Administration", ip: "192.168.1.25" },
              { timestamp: "Jul 15, 10:15 AM", user: "Dr. Priya Sharma", action: "Uploaded Material", module: "LMS", ip: "192.168.2.15" },
              { timestamp: "Jul 15, 09:55 AM", user: "Placement Cell", action: "Scheduled Drive", module: "Placement", ip: "192.168.1.30" },
            ]}
          />
        </TabsContent>

        <TabsContent value="settings" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2">
            <ProgressCard
              title="System Health"
              items={[
                { label: "Server Uptime", value: 99 },
                { label: "Database Performance", value: 96 },
                { label: "Backup Status", value: 100, description: "Last backup: Today 02:00 AM" },
                { label: "Storage Used", value: 68, description: "1.36 TB / 2 TB" },
              ]}
            />
            <div className="rounded-xl border border-border/60 bg-white p-5 shadow-sm">
              <h4 className="font-semibold text-secondary">System Configuration</h4>
              <div className="mt-4 space-y-3">
                {[
                  ["Academic Year", "2025-26"],
                  ["Institution Code", "VSBCETC-001"],
                  ["NAAC Cycle", "Cycle 3"],
                  ["Timezone", "Asia/Kolkata (IST)"],
                  ["Email Server", "smtp.vsbcetc.edu.in"],
                  ["SMS Gateway", "Enabled"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-border/40 pb-2 text-sm">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
