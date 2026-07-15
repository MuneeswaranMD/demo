"use client";

import { Bus, MapPin, Navigation, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { transportRoutes } from "@/lib/data/mock-data";

export default function TransportPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Transport Management" description="Vehicles, routes, GPS tracking, and student allocation" icon={Bus} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Vehicles" value="12" icon={Bus} trend="8 buses + 4 vans" />
        <KpiCard title="Routes" value="8" icon={MapPin} trend="Covering 45 km radius" />
        <KpiCard title="Students Using" value="280" icon={Users} trend="66% of day scholars" />
        <KpiCard title="GPS Tracked" value="100%" icon={Navigation} trend="Real-time monitoring" />
      </div>

      <Tabs defaultValue="routes" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="routes">Routes & Stops</TabsTrigger>
          <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
          <TabsTrigger value="allocation">Student Allocation</TabsTrigger>
          <TabsTrigger value="gps">GPS Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="routes" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search routes..." addLabel="Add Route" />
          <DataTable
            columns={[
              { key: "route", header: "Route" },
              { key: "vehicle", header: "Vehicle" },
              { key: "stops", header: "Stops" },
              { key: "students", header: "Students" },
              { key: "driver", header: "Driver" },
            ]}
            data={transportRoutes}
          />
        </TabsContent>

        <TabsContent value="vehicles" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "id", header: "Vehicle ID" },
              { key: "type", header: "Type" },
              { key: "capacity", header: "Capacity" },
              { key: "route", header: "Assigned Route" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { id: "VSBC-01", type: "Bus (52 seater)", capacity: 52, route: "Route 1", status: "Active" },
              { id: "VSBC-02", type: "Bus (52 seater)", capacity: 52, route: "Route 2", status: "Active" },
              { id: "VSBC-04", type: "Van (14 seater)", capacity: 14, route: "Route 4", status: "Active" },
              { id: "VSBC-05", type: "Bus (52 seater)", capacity: 52, route: "—", status: "Maintenance" },
            ]}
          />
        </TabsContent>

        <TabsContent value="allocation" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search student..." filters={[{ label: "Route", options: ["Route 1", "Route 2", "Route 3", "Route 4"] }]} showAdd={false} />
          <DataTable
            columns={[
              { key: "student", header: "Student" },
              { key: "route", header: "Route" },
              { key: "stop", header: "Pickup Stop" },
              { key: "time", header: "Pickup Time" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { student: "Arjun Reddy", route: "Route 1", stop: "City Center", time: "07:30 AM", status: "Active" },
              { student: "Divya Krishnan", route: "Route 3", stop: "Industrial Area", time: "07:15 AM", status: "Active" },
              { student: "Pooja Desai", route: "Route 2", stop: "Railway Station", time: "07:45 AM", status: "Active" },
            ]}
          />
        </TabsContent>

        <TabsContent value="gps" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2">
            {transportRoutes.map((r) => (
              <div key={r.route} className="rounded-xl border border-border/60 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-secondary">{r.vehicle}</h4>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">Live</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{r.route}</p>
                <div className="mt-4 flex h-24 items-center justify-center rounded-lg bg-muted/50">
                  <Navigation className="h-8 w-8 text-primary" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Last updated: 2 min ago · Speed: 42 km/h</p>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
