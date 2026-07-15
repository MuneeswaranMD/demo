"use client";

import { Calendar, AlertTriangle, MapPin, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { timetable } from "@/lib/data/mock-data";

export default function TimetablePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Timetable Management" description="Faculty & student timetables, room allocation, and conflict detection" icon={Calendar} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Active Timetables" value="48" icon={Calendar} trend="All departments" />
        <KpiCard title="Rooms Allocated" value="86" icon={MapPin} trend="32 labs + 54 classrooms" />
        <KpiCard title="Conflicts Detected" value="2" icon={AlertTriangle} trend="Auto-resolved" trendUp={false} />
        <KpiCard title="Lab Sessions" value="124" icon={Clock} trend="Per week" />
      </div>

      <Tabs defaultValue="student" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="student">Student Timetable</TabsTrigger>
          <TabsTrigger value="faculty">Faculty Timetable</TabsTrigger>
          <TabsTrigger value="rooms">Room Allocation</TabsTrigger>
          <TabsTrigger value="conflicts">Conflict Detection</TabsTrigger>
        </TabsList>

        <TabsContent value="student" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search timetable..." filters={[{ label: "Class", options: ["CSE-A", "ECE-B", "MECH-A"] }, { label: "Semester", options: ["IV", "VI", "VIII"] }]} showAdd={false} />
          <DataTable
            columns={[
              { key: "day", header: "Day" },
              { key: "time", header: "Time" },
              { key: "subject", header: "Subject" },
              { key: "faculty", header: "Faculty" },
              { key: "room", header: "Room" },
            ]}
            data={timetable}
          />
        </TabsContent>

        <TabsContent value="faculty" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "faculty", header: "Faculty" },
              { key: "day", header: "Day" },
              { key: "time", header: "Time" },
              { key: "subject", header: "Subject" },
              { key: "room", header: "Room" },
            ]}
            data={timetable}
          />
        </TabsContent>

        <TabsContent value="rooms" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "room", header: "Room" },
              { key: "type", header: "Type" },
              { key: "capacity", header: "Capacity" },
              { key: "utilization", header: "Utilization" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { room: "CS-201", type: "Classroom", capacity: 60, utilization: "85%", status: "Active" },
              { room: "CS-Lab-1", type: "Computer Lab", capacity: 40, utilization: "92%", status: "Active" },
              { room: "EC-301", type: "Classroom", capacity: 55, utilization: "78%", status: "Active" },
              { room: "MECH-Workshop", type: "Workshop", capacity: 30, utilization: "65%", status: "Active" },
            ]}
          />
        </TabsContent>

        <TabsContent value="conflicts" className="animate-fade-in">
          <div className="space-y-3">
            {[
              { issue: "Room CS-201 double-booked on Monday 09:00", severity: "High", resolved: false },
              { issue: "Prof. Meena scheduled in two labs on Wednesday", severity: "Medium", resolved: true },
            ].map((c) => (
              <div key={c.issue} className="flex items-center justify-between rounded-lg border border-border/60 p-4">
                <div className="flex items-center gap-3">
                  <AlertTriangle className={`h-5 w-5 ${c.severity === "High" ? "text-red-500" : "text-amber-500"}`} />
                  <span className="text-sm font-medium">{c.issue}</span>
                </div>
                <Badge variant="outline" className={c.resolved ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}>
                  {c.resolved ? "Resolved" : "Pending"}
                </Badge>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
