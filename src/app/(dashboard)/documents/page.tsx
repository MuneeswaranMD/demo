"use client";

import { FolderOpen, FileCheck, Archive, Shield } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { documents } from "@/lib/data/mock-data";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Document Management" description="Student & faculty documents, certificates, digital verification, and archive" icon={FolderOpen} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Documents" value="18,420" icon={FolderOpen} trend="Digitized records" />
        <KpiCard title="Verified" value="16,800" icon={FileCheck} trend="91.2% verified" />
        <KpiCard title="Pending Verification" value="1,620" icon={Shield} trend="Auto + manual review" />
        <KpiCard title="Archived" value="4,200" icon={Archive} trend="5+ years old" />
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="all">All Documents</TabsTrigger>
          <TabsTrigger value="student">Student Documents</TabsTrigger>
          <TabsTrigger value="faculty">Faculty Documents</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search documents..." addLabel="Upload Document" filters={[{ label: "Type", options: ["Student", "Faculty", "Certificate", "Accreditation"] }, { label: "Status", options: ["Verified", "Pending"] }]} />
          <DataTable
            columns={[
              { key: "name", header: "Document" },
              { key: "owner", header: "Owner" },
              { key: "type", header: "Type" },
              { key: "date", header: "Date" },
              { key: "status", header: "Status", status: true },
            ]}
            data={documents}
          />
        </TabsContent>

        <TabsContent value="student" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "name", header: "Document" },
              { key: "owner", header: "Student" },
              { key: "category", header: "Category" },
              { key: "status", header: "Verification", status: true },
            ]}
            data={[
              { name: "10th Marksheet", owner: "Arjun Reddy", category: "Academic", status: "Verified" },
              { name: "Aadhaar Card", owner: "Sneha Patel", category: "Identity", status: "Verified" },
              { name: "Internship Letter", owner: "Rahul Verma", category: "Experience", status: "Pending" },
            ]}
          />
        </TabsContent>

        <TabsContent value="faculty" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "name", header: "Document" },
              { key: "owner", header: "Faculty" },
              { key: "category", header: "Category" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { name: "PhD Certificate", owner: "Dr. Priya Sharma", category: "Qualification", status: "Verified" },
              { name: "NET Certificate", owner: "Prof. Ramesh Kumar", category: "Qualification", status: "Verified" },
              { name: "Experience Certificate", owner: "Prof. Meena", category: "Experience", status: "Verified" },
            ]}
          />
        </TabsContent>

        <TabsContent value="certificates" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "certificate", header: "Certificate" },
              { key: "recipient", header: "Recipient" },
              { key: "issued", header: "Issued On" },
              { key: "digitalId", header: "Digital ID" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { certificate: "Bonafide Certificate", recipient: "Arjun Reddy", issued: "Jul 10, 2025", digitalId: "VSBC-BON-2025-1042", status: "Issued" },
              { certificate: "Course Completion", recipient: "Sneha Patel", issued: "Jul 08, 2025", digitalId: "VSBC-CC-2025-0891", status: "Issued" },
              { certificate: "Internship Completion", recipient: "Kavya Nair", issued: "Jul 05, 2025", digitalId: "VSBC-INT-2025-0567", status: "Verified" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
