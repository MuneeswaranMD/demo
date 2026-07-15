"use client";

import { MessageSquare, Mail, Smartphone, Bell } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { communications } from "@/lib/data/mock-data";

export default function CommunicationPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Communication" description="Announcements, circulars, email, SMS, WhatsApp, and push notifications" icon={MessageSquare} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Announcements" value="156" icon={MessageSquare} trend="This semester" />
        <KpiCard title="Emails Sent" value="12,400" icon={Mail} trend="98.2% delivery rate" />
        <KpiCard title="SMS Sent" value="8,620" icon={Smartphone} trend="Bulk + individual" />
        <KpiCard title="Push Notifications" value="24,800" icon={Bell} trend="Mobile app users" />
      </div>

      <Tabs defaultValue="announcements" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="circulars">Circulars</TabsTrigger>
          <TabsTrigger value="channels">Multi-Channel</TabsTrigger>
          <TabsTrigger value="compose">Compose</TabsTrigger>
        </TabsList>

        <TabsContent value="announcements" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search announcements..." addLabel="New Announcement" />
          <DataTable
            columns={[
              { key: "title", header: "Title" },
              { key: "channel", header: "Channel" },
              { key: "recipients", header: "Recipients" },
              { key: "date", header: "Date" },
              { key: "status", header: "Status", status: true },
            ]}
            data={communications}
          />
        </TabsContent>

        <TabsContent value="circulars" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "ref", header: "Circular No." },
              { key: "subject", header: "Subject" },
              { key: "issuedBy", header: "Issued By" },
              { key: "date", header: "Date" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { ref: "VSBC/CIR/2025/042", subject: "Revised Academic Calendar", issuedBy: "Registrar", date: "Jul 10, 2025", status: "Active" },
              { ref: "VSBC/CIR/2025/041", subject: "Placement Registration Guidelines", issuedBy: "Placement Cell", date: "Jul 08, 2025", status: "Active" },
              { ref: "VSBC/CIR/2025/040", subject: "Hostel Timing Revision", issuedBy: "Warden Office", date: "Jul 05, 2025", status: "Active" },
            ]}
          />
        </TabsContent>

        <TabsContent value="channels" className="space-y-4 animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { channel: "Email", icon: Mail, sent: "12,400", rate: "98.2%" },
              { channel: "SMS", icon: Smartphone, sent: "8,620", rate: "99.1%" },
              { channel: "WhatsApp", icon: MessageSquare, sent: "5,240", rate: "97.5%" },
              { channel: "Push Notifications", icon: Bell, sent: "24,800", rate: "94.8%" },
            ].map((c) => (
              <div key={c.channel} className="rounded-xl border border-border/60 bg-white p-5 shadow-sm card-hover">
                <c.icon className="h-8 w-8 text-primary" />
                <h4 className="mt-3 font-semibold text-secondary">{c.channel}</h4>
                <p className="text-2xl font-bold text-primary">{c.sent}</p>
                <p className="text-xs text-muted-foreground">Delivery rate: {c.rate}</p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="compose" className="animate-fade-in">
          <div className="mx-auto max-w-2xl rounded-xl border border-border/60 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-secondary">Compose Message</h3>
            <div className="space-y-4">
              {["Recipients (All Students / Faculty / Custom)", "Subject", "Message Body", "Channels: Email, SMS, WhatsApp, Push"].map((field) => (
                <div key={field} className="rounded-lg border border-border/60 p-3 text-sm text-muted-foreground">{field}</div>
              ))}
              <div className="flex gap-2">
                <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">Send Now</button>
                <button className="rounded-lg border border-border px-4 py-2 text-sm font-medium">Schedule</button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
