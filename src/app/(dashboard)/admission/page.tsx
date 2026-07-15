"use client";

import { UserPlus, FileCheck, UserCheck, XCircle, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { admissions } from "@/lib/data/mock-data";

const timeline = [
  { step: "Application Submitted", date: "Jul 08, 2025", status: "Completed" },
  { step: "Document Upload", date: "Jul 09, 2025", status: "Completed" },
  { step: "Verification", date: "Jul 10, 2025", status: "In Progress" },
  { step: "Interview", date: "Jul 15, 2025", status: "Pending" },
  { step: "Final Approval", date: "Jul 20, 2025", status: "Pending" },
];

export default function AdmissionPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admission Management"
        description="Manage online applications, verification, and student registration for AY 2025-26"
        icon={UserPlus}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Online Applications" value="1,248" icon={UserPlus} trend="+156 this week" />
        <KpiCard title="Pending Verification" value="89" icon={Clock} trend="12 urgent" trendUp={false} />
        <KpiCard title="Approved Students" value="892" icon={UserCheck} trend="71.5% approval rate" />
        <KpiCard title="Rejected Applications" value="67" icon={XCircle} trend="5.4% rejection rate" trendUp={false} />
      </div>

      <Tabs defaultValue="applications" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="applications">Online Applications</TabsTrigger>
          <TabsTrigger value="verification">Document Verification</TabsTrigger>
          <TabsTrigger value="registration">Student Registration</TabsTrigger>
          <TabsTrigger value="timeline">Application Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="applications" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search applications..." addLabel="New Application" filters={[{ label: "Program", options: ["CSE", "ECE", "MECH", "EEE", "CIVIL"] }, { label: "Status", options: ["Pending", "Approved", "Rejected"] }]} />
          <DataTable
            columns={[
              { key: "id", header: "Application ID" },
              { key: "name", header: "Applicant Name" },
              { key: "program", header: "Program" },
              { key: "score", header: "Entrance Score" },
              { key: "date", header: "Applied On" },
              { key: "status", header: "Status", status: true },
            ]}
            data={admissions}
          />
        </TabsContent>

        <TabsContent value="verification" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search documents..." showAdd={false} />
          <DataTable
            columns={[
              { key: "id", header: "Application ID" },
              { key: "name", header: "Applicant" },
              { key: "program", header: "Program" },
              { key: "status", header: "Verification", status: true },
            ]}
            data={admissions.filter((a) => a.status === "Pending").map((a) => ({ ...a, status: "Pending" }))}
          />
        </TabsContent>

        <TabsContent value="registration" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search registered students..." addLabel="Register Student" />
          <DataTable
            columns={[
              { key: "id", header: "Application ID" },
              { key: "name", header: "Student Name" },
              { key: "program", header: "Program" },
              { key: "date", header: "Registration Date" },
              { key: "status", header: "Status", status: true },
            ]}
            data={admissions.filter((a) => a.status === "Approved")}
          />
        </TabsContent>

        <TabsContent value="timeline" className="animate-fade-in">
          <Card className="border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Sample Application Timeline — APP2025002</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeline.map((item, i) => (
                  <div key={item.step} className="flex items-center gap-4">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${item.status === "Completed" ? "bg-primary text-white" : item.status === "In Progress" ? "bg-amber-100 text-amber-700" : "bg-muted text-muted-foreground"}`}>
                      {i + 1}
                    </div>
                    <div className="flex-1 rounded-lg border border-border/60 p-3">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-secondary">{item.step}</p>
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
