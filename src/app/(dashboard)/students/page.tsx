"use client";

import { Users, Award, Briefcase, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { students } from "@/lib/data/mock-data";

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Management"
        description="Comprehensive student directory with profiles, academics, and mentorship tracking"
        icon={Users}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Students" value="4,250" icon={Users} trend="Across 12 departments" />
        <KpiCard title="Avg. CGPA" value="8.24" icon={Award} trend="+0.15 this semester" />
        <KpiCard title="Internships" value="680" icon={Briefcase} trend="Active this year" />
        <KpiCard title="Certificates" value="1,420" icon={FileText} trend="Issued this year" />
      </div>

      <Tabs defaultValue="directory" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="directory">Student Directory</TabsTrigger>
          <TabsTrigger value="profile">Student Profile</TabsTrigger>
          <TabsTrigger value="academic">Academic Details</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search by name, ID, department..." addLabel="Add Student" filters={[{ label: "Department", options: ["CSE", "ECE", "EEE", "MECH", "CIVIL", "IT"] }, { label: "Year", options: ["I", "II", "III", "IV"] }]} />
          <DataTable
            columns={[
              { key: "id", header: "Student ID" },
              { key: "name", header: "Name" },
              { key: "dept", header: "Department" },
              { key: "year", header: "Year" },
              { key: "cgpa", header: "CGPA" },
              { key: "mentor", header: "Mentor" },
              { key: "status", header: "Status", status: true },
            ]}
            data={students}
          />
        </TabsContent>

        <TabsContent value="profile" className="animate-fade-in">
          <Card className="border-border/60 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="flex flex-col items-center gap-3">
                  <Avatar className="h-24 w-24">
                    <AvatarFallback className="bg-primary text-2xl text-primary-foreground">AR</AvatarFallback>
                  </Avatar>
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-secondary">Arjun Reddy</h3>
                    <p className="text-sm text-muted-foreground">VSBC2021CSE001</p>
                  </div>
                </div>
                <div className="grid flex-1 gap-4 sm:grid-cols-2">
                  {[
                    { label: "Personal Information", items: [["Email", "arjun.reddy@vsbcetc.edu.in"], ["Phone", "+91 98765 43210"], ["DOB", "15 Mar 2003"], ["Blood Group", "O+"]] },
                    { label: "Parent Information", items: [["Father", "R. Srinivas Reddy"], ["Mother", "Lakshmi Reddy"], ["Contact", "+91 98765 00001"], ["Address", "Hyderabad, Telangana"]] },
                    { label: "Academic Details", items: [["Department", "CSE"], ["Year/Sem", "IV / VIII"], ["CGPA", "8.72"], ["Attendance", "94%"]] },
                    { label: "Mentor & Medical", items: [["Mentor", "Dr. Priya Sharma"], ["Projects", "Smart Campus IoT"], ["Internship", "Microsoft India"], ["Medical", "No conditions"]] },
                  ].map((section) => (
                    <div key={section.label} className="rounded-lg border border-border/60 p-4">
                      <h4 className="mb-3 text-sm font-semibold text-primary">{section.label}</h4>
                      <div className="space-y-2">
                        {section.items.map(([k, v]) => (
                          <div key={k} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{k}</span>
                            <span className="font-medium text-secondary">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="academic" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { subject: "Data Structures", grade: "A+", credits: 4, attendance: 96 },
              { subject: "DBMS", grade: "A", credits: 4, attendance: 92 },
              { subject: "Operating Systems", grade: "A", credits: 4, attendance: 94 },
              { subject: "Computer Networks", grade: "B+", credits: 3, attendance: 88 },
            ].map((s) => (
              <Card key={s.subject} className="border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-secondary">{s.subject}</h4>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-sm font-bold text-primary">{s.grade}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.credits} Credits</p>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs">
                      <span>Attendance</span>
                      <span className="font-medium">{s.attendance}%</span>
                    </div>
                    <Progress value={s.attendance} className="mt-1 h-1.5" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search documents..." showAdd={false} />
          <DataTable
            columns={[
              { key: "name", header: "Document" },
              { key: "type", header: "Type" },
              { key: "date", header: "Uploaded" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { name: "10th Marksheet", type: "Academic", date: "Jun 2021", status: "Verified" },
              { name: "12th Marksheet", type: "Academic", date: "Jun 2021", status: "Verified" },
              { name: "Aadhaar Card", type: "Identity", date: "Jun 2021", status: "Verified" },
              { name: "Internship Certificate", type: "Certificate", date: "Jul 2025", status: "Pending" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
