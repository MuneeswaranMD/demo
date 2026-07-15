"use client";

import { FlaskConical, FileText, Lightbulb, IndianRupee } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { researchProjects } from "@/lib/data/mock-data";

export default function ResearchPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Research & Innovation" description="Research projects, publications, patents, grants, and innovation cell" icon={FlaskConical} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Active Projects" value="28" icon={FlaskConical} trend="₹4.2 Cr funding" />
        <KpiCard title="Publications" value="486" icon={FileText} trend="48 this year" />
        <KpiCard title="Patents Filed" value="12" icon={Lightbulb} trend="5 granted" />
        <KpiCard title="Grants Received" value="₹6.8 Cr" icon={IndianRupee} trend="DST, SERB, DRDO" />
      </div>

      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="projects">Research Projects</TabsTrigger>
          <TabsTrigger value="publications">Publications</TabsTrigger>
          <TabsTrigger value="patents">Patents</TabsTrigger>
          <TabsTrigger value="innovation">Innovation Cell</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search projects..." addLabel="New Project" filters={[{ label: "Department", options: ["CSE", "ECE", "EEE", "MECH"] }]} />
          <DataTable
            columns={[
              { key: "title", header: "Project Title" },
              { key: "pi", header: "Principal Investigator" },
              { key: "dept", header: "Department" },
              { key: "funding", header: "Funding" },
              { key: "status", header: "Status", status: true },
            ]}
            data={researchProjects}
          />
        </TabsContent>

        <TabsContent value="publications" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "title", header: "Paper Title" },
              { key: "authors", header: "Authors" },
              { key: "journal", header: "Journal/Conference" },
              { key: "year", header: "Year" },
              { key: "index", header: "Index" },
            ]}
            data={[
              { title: "Deep Learning for IoT Anomaly Detection", authors: "Dr. Priya Sharma et al.", journal: "IEEE Transactions", year: "2025", index: "Scopus" },
              { title: "Novel 5G MIMO Antenna Design", authors: "Prof. Ramesh Kumar et al.", journal: "IET Microwaves", year: "2025", index: "SCI" },
              { title: "Solar Cell Efficiency using Perovskite", authors: "Dr. Anitha Devi et al.", journal: "Renewable Energy", year: "2024", index: "SCI" },
            ]}
          />
        </TabsContent>

        <TabsContent value="patents" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "title", header: "Patent Title" },
              { key: "inventors", header: "Inventors" },
              { key: "filed", header: "Filed On" },
              { key: "number", header: "Patent No." },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { title: "Smart Attendance System using RFID", inventors: "Dr. Priya Sharma", filed: "Jan 2023", number: "IN202301234", status: "Granted" },
              { title: "Energy Harvesting Circuit", inventors: "Dr. Anitha Devi", filed: "Mar 2024", number: "IN202405678", status: "Pending" },
            ]}
          />
        </TabsContent>

        <TabsContent value="innovation" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "startup", header: "Startup / Innovation" },
              { key: "founders", header: "Founders" },
              { key: "sector", header: "Sector" },
              { key: "incubated", header: "Incubated" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { startup: "AgriSense IoT", founders: "Arjun Reddy, Team", sector: "AgriTech", incubated: "VSBCETC IIC", status: "Active" },
              { startup: "EduLearn AI", founders: "Sneha Patel, Team", sector: "EdTech", incubated: "VSBCETC IIC", status: "Active" },
              { startup: "RoboAssist", founders: "Final Year MECH", sector: "Robotics", incubated: "DST NIDHI", status: "In Progress" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
