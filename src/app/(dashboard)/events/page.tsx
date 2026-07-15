"use client";

import { PartyPopper, Trophy, Code, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { events } from "@/lib/data/mock-data";

export default function EventsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Events & Activities" description="Technical events, workshops, sports, hackathons, and clubs" icon={PartyPopper} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Events This Year" value="48" icon={PartyPopper} trend="6 upcoming" />
        <KpiCard title="Participants" value="4,200" icon={Users} trend="Across all events" />
        <KpiCard title="Hackathons" value="6" icon={Code} trend="2 this semester" />
        <KpiCard title="Sports Teams" value="12" icon={Trophy} trend="Inter-college level" />
      </div>

      <Tabs defaultValue="events" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="events">All Events</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
          <TabsTrigger value="sports">Sports</TabsTrigger>
          <TabsTrigger value="clubs">Clubs</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search events..." addLabel="Create Event" filters={[{ label: "Type", options: ["Technical", "Workshop", "Sports", "Hackathon"] }]} />
          <DataTable
            columns={[
              { key: "name", header: "Event" },
              { key: "type", header: "Type" },
              { key: "date", header: "Date" },
              { key: "participants", header: "Participants" },
              { key: "status", header: "Status", status: true },
            ]}
            data={events}
          />
        </TabsContent>

        <TabsContent value="technical" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "name", header: "Event" },
              { key: "organizer", header: "Organizer" },
              { key: "date", header: "Date" },
              { key: "status", header: "Status", status: true },
            ]}
            data={events.filter((e) => ["Technical", "Workshop", "Hackathon", "Seminar"].includes(e.type)).map((e) => ({ ...e, organizer: "CSE Dept / IEEE" }))}
          />
        </TabsContent>

        <TabsContent value="sports" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "sport", header: "Sport" },
              { key: "team", header: "Team" },
              { key: "coach", header: "Coach" },
              { key: "nextMatch", header: "Next Match" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { sport: "Cricket", team: "VSBCETC XI", coach: "Prof. Kumar", nextMatch: "Aug 25, 2025", status: "Scheduled" },
              { sport: "Football", team: "VSBCETC FC", coach: "Mr. Ravi", nextMatch: "Aug 18, 2025", status: "Scheduled" },
              { sport: "Basketball", team: "VSBCETC BC", coach: "Mrs. Anitha", nextMatch: "Jul 28, 2025", status: "Completed" },
            ]}
          />
        </TabsContent>

        <TabsContent value="clubs" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "club", header: "Club" },
              { key: "members", header: "Members" },
              { key: "coordinator", header: "Coordinator" },
              { key: "activities", header: "Activities/Year" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { club: "Coding Club", members: 120, coordinator: "Dr. Priya Sharma", activities: 24, status: "Active" },
              { club: "Robotics Club", members: 85, coordinator: "Prof. Suresh Babu", activities: 18, status: "Active" },
              { club: "IEEE Student Branch", members: 200, coordinator: "Prof. Ramesh Kumar", activities: 32, status: "Active" },
              { club: "Drama & Cultural", members: 65, coordinator: "Mrs. Geetha", activities: 12, status: "Active" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
