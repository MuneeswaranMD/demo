"use client";

import { Building2, Bed, Users, Wrench } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { hostelBlocks } from "@/lib/data/mock-data";

export default function HostelPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Hostel Management" description="Blocks, rooms, student allocation, visitors, and maintenance" icon={Building2} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Hostel Blocks" value="4" icon={Building2} trend="2 Boys + 2 Girls" />
        <KpiCard title="Total Rooms" value="360" icon={Bed} trend="96% occupied" />
        <KpiCard title="Residents" value="1,346" icon={Users} trend="Out of 1,440 capacity" />
        <KpiCard title="Maintenance Requests" value="18" icon={Wrench} trend="5 pending" trendUp={false} />
      </div>

      <Tabs defaultValue="blocks" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="blocks">Hostel Blocks</TabsTrigger>
          <TabsTrigger value="allocation">Student Allocation</TabsTrigger>
          <TabsTrigger value="visitors">Visitors</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        <TabsContent value="blocks" className="space-y-4 animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2">
            {hostelBlocks.map((b) => (
              <Card key={b.block} className="card-hover border-border/60 shadow-sm">
                <CardContent className="p-5">
                  <h4 className="font-semibold text-secondary">{b.block}</h4>
                  <p className="text-sm text-muted-foreground">Warden: {b.warden}</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Occupancy</span>
                      <span className="font-medium">{b.occupied}/{b.rooms} rooms</span>
                    </div>
                    <Progress value={(b.occupied / b.rooms) * 100} className="h-2" />
                    <p className="text-xs text-muted-foreground">Capacity: {b.capacity} students</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="allocation" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search student..." addLabel="Allocate Room" filters={[{ label: "Block", options: ["A-Block", "B-Block", "C-Block", "D-Block"] }]} />
          <DataTable
            columns={[
              { key: "student", header: "Student" },
              { key: "block", header: "Block" },
              { key: "room", header: "Room" },
              { key: "bed", header: "Bed" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { student: "Arjun Reddy", block: "A-Block", room: "A-204", bed: "2", status: "Active" },
              { student: "Sneha Patel", block: "C-Block", room: "C-112", bed: "1", status: "Active" },
              { student: "Rahul Verma", block: "B-Block", room: "B-305", bed: "3", status: "Active" },
            ]}
          />
        </TabsContent>

        <TabsContent value="visitors" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "visitor", header: "Visitor" },
              { key: "student", header: "Visiting" },
              { key: "date", header: "Date" },
              { key: "timeIn", header: "Time In" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { visitor: "R. Srinivas (Father)", student: "Arjun Reddy", date: "Jul 15, 2025", timeIn: "10:30 AM", status: "Approved" },
              { visitor: "Lakshmi Reddy (Mother)", student: "Sneha Patel", date: "Jul 14, 2025", timeIn: "2:00 PM", status: "Completed" },
            ]}
          />
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "id", header: "Request ID" },
              { key: "block", header: "Block/Room" },
              { key: "issue", header: "Issue" },
              { key: "priority", header: "Priority", status: true },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { id: "HM-042", block: "A-Block / A-204", issue: "Ceiling fan not working", priority: "Medium", status: "Open" },
              { id: "HM-041", block: "C-Block / C-112", issue: "Water leakage in bathroom", priority: "High", status: "In Progress" },
              { id: "HM-040", block: "B-Block / Common", issue: "WiFi router replacement", priority: "Low", status: "Completed" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
