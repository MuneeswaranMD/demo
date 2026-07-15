"use client";

import { UserCog, BookOpen, Award, Calendar } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { faculty } from "@/lib/data/mock-data";

export default function FacultyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Faculty Management"
        description="Faculty directory, qualifications, workload, research, and performance tracking"
        icon={UserCog}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Faculty" value="210" icon={UserCog} trend="18 Professors" />
        <KpiCard title="Publications" value="486" icon={BookOpen} trend="48 this year" />
        <KpiCard title="PhD Holders" value="78" icon={Award} trend="37% of faculty" />
        <KpiCard title="On Leave" value="8" icon={Calendar} trend="3 medical, 5 casual" trendUp={false} />
      </div>

      <Tabs defaultValue="directory" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="directory">Faculty Directory</TabsTrigger>
          <TabsTrigger value="profile">Faculty Profile</TabsTrigger>
          <TabsTrigger value="workload">Workload</TabsTrigger>
          <TabsTrigger value="research">Research</TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search faculty..." addLabel="Add Faculty" filters={[{ label: "Department", options: ["CSE", "ECE", "EEE", "MECH"] }, { label: "Designation", options: ["Professor", "Associate Prof.", "Assistant Prof."] }]} />
          <DataTable
            columns={[
              { key: "id", header: "ID" },
              { key: "name", header: "Name" },
              { key: "dept", header: "Department" },
              { key: "designation", header: "Designation" },
              { key: "experience", header: "Experience" },
              { key: "publications", header: "Publications" },
              { key: "status", header: "Status", status: true },
            ]}
            data={faculty}
          />
        </TabsContent>

        <TabsContent value="profile" className="animate-fade-in">
          <Card className="border-border/60 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="flex flex-col items-center gap-3">
                  <Avatar className="h-24 w-24">
                    <AvatarFallback className="bg-primary text-2xl text-primary-foreground">PS</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-bold text-secondary">Dr. Priya Sharma</h3>
                  <p className="text-sm text-muted-foreground">Professor & HOD — CSE</p>
                </div>
                <div className="grid flex-1 gap-4 sm:grid-cols-2">
                  {[
                    { label: "Qualification", items: [["PhD", "IIT Madras — CSE"], ["M.Tech", "NIT Warangal"], ["B.Tech", "JNTU Hyderabad"]] },
                    { label: "Experience", items: [["Total", "18 Years"], ["At VSBCETC", "12 Years"], ["Industry", "4 Years (Microsoft)"]] },
                    { label: "Research", items: [["Publications", "42 Papers"], ["Patents", "3 Granted"], ["Projects", "5 Active (₹1.2 Cr)"]] },
                    { label: "Performance", items: [["Teaching", "4.8/5.0"], ["Research", "Excellent"], ["Admin", "HOD since 2020"]] },
                  ].map((s) => (
                    <div key={s.label} className="rounded-lg border border-border/60 p-4">
                      <h4 className="mb-3 text-sm font-semibold text-primary">{s.label}</h4>
                      {s.items.map(([k, v]) => (
                        <div key={k} className="flex justify-between py-1 text-sm">
                          <span className="text-muted-foreground">{k}</span>
                          <span className="font-medium">{v}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workload" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {faculty.map((f) => (
              <Card key={f.id} className="border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-secondary">{f.name}</h4>
                  <p className="text-xs text-muted-foreground">{f.dept} — {f.designation}</p>
                  <div className="mt-3 space-y-2">
                    <div>
                      <div className="flex justify-between text-xs"><span>Teaching Hours</span><span>18/20 hrs</span></div>
                      <Progress value={90} className="mt-1 h-1.5" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs"><span>Lab Sessions</span><span>6/8 hrs</span></div>
                      <Progress value={75} className="mt-1 h-1.5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="research" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "name", header: "Faculty" },
              { key: "dept", header: "Department" },
              { key: "publications", header: "Publications" },
              { key: "status", header: "Research Status", status: true },
            ]}
            data={faculty.map((f) => ({ ...f, status: f.publications > 30 ? "Active" : "In Progress" }))}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
