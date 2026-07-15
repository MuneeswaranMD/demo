"use client";

import { FileText, Calendar, Award, ScrollText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { exams } from "@/lib/data/mock-data";

export default function ExaminationPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Examination Management" description="Exam schedules, assessments, results, grade books, and transcripts" icon={FileText} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Scheduled Exams" value="86" icon={Calendar} trend="This semester" />
        <KpiCard title="Internal Assessments" value="24" icon={FileText} trend="IA-I in progress" />
        <KpiCard title="Results Published" value="12" icon={Award} trend="Previous semester" />
        <KpiCard title="Hall Tickets Issued" value="1,842" icon={ScrollText} trend="Semester exams" />
      </div>

      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="schedule">Exam Schedule</TabsTrigger>
          <TabsTrigger value="internal">Internal Assessment</TabsTrigger>
          <TabsTrigger value="results">Results & Grades</TabsTrigger>
          <TabsTrigger value="transcript">Transcript & CGPA</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search exams..." addLabel="Schedule Exam" filters={[{ label: "Type", options: ["Internal", "Practical", "Semester"] }]} />
          <DataTable
            columns={[
              { key: "code", header: "Exam Code" },
              { key: "subject", header: "Subject" },
              { key: "date", header: "Date" },
              { key: "type", header: "Type" },
              { key: "status", header: "Status", status: true },
            ]}
            data={exams}
          />
        </TabsContent>

        <TabsContent value="internal" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "subject", header: "Subject" },
              { key: "class", header: "Class" },
              { key: "maxMarks", header: "Max Marks" },
              { key: "avgScore", header: "Avg Score" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { subject: "Data Structures", class: "CSE-A IV", maxMarks: 50, avgScore: 38.5, status: "Completed" },
              { subject: "DBMS", class: "CSE-A IV", maxMarks: 50, avgScore: "—", status: "Scheduled" },
              { subject: "Digital Signal Processing", class: "ECE-B V", maxMarks: 50, avgScore: 35.2, status: "Completed" },
            ]}
          />
        </TabsContent>

        <TabsContent value="results" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "id", header: "Student ID" },
              { key: "name", header: "Name" },
              { key: "semester", header: "Semester" },
              { key: "sgpa", header: "SGPA" },
              { key: "result", header: "Result", status: true },
            ]}
            data={[
              { id: "VSBC2021CSE001", name: "Arjun Reddy", semester: "VII", sgpa: "9.2", result: "Pass" },
              { id: "VSBC2022ECE045", name: "Sneha Patel", semester: "V", sgpa: "9.5", result: "Pass" },
              { id: "VSBC2021MECH078", name: "Kavya Nair", semester: "VII", sgpa: "8.8", result: "Pass" },
            ]}
          />
        </TabsContent>

        <TabsContent value="transcript" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search student for transcript..." showAdd={false} />
          <DataTable
            columns={[
              { key: "id", header: "Student ID" },
              { key: "name", header: "Name" },
              { key: "cgpa", header: "CGPA" },
              { key: "credits", header: "Credits Earned" },
              { key: "status", header: "Transcript", status: true },
            ]}
            data={[
              { id: "VSBC2021CSE001", name: "Arjun Reddy", cgpa: "8.72", credits: "156/160", status: "Issued" },
              { id: "VSBC2022ECE045", name: "Sneha Patel", cgpa: "9.01", credits: "120/160", status: "Available" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
