"use client";

import { GraduationCap, BookOpen, Layers, Target } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { ProgressCard } from "@/components/shared/progress-card";
import { courses, departments } from "@/lib/data/mock-data";

export default function AcademicPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Academic Management"
        description="Departments, programs, curriculum, and Outcome Based Education (OBE) framework"
        icon={GraduationCap}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Departments" value="12" icon={GraduationCap} />
        <KpiCard title="Programs" value="18" icon={BookOpen} trend="UG + PG" />
        <KpiCard title="Courses" value="342" icon={Layers} trend="Theory + Lab" />
        <KpiCard title="OBE Compliance" value="94%" icon={Target} trend="NBA aligned" />
      </div>

      <Tabs defaultValue="departments" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="courses">Courses & Subjects</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="obe">OBE Mapping</TabsTrigger>
        </TabsList>

        <TabsContent value="departments" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search departments..." addLabel="Add Department" />
          <DataTable
            columns={[
              { key: "name", header: "Department" },
              { key: "hod", header: "HOD" },
              { key: "programs", header: "Programs" },
              { key: "faculty", header: "Faculty" },
              { key: "students", header: "Students" },
            ]}
            data={departments.slice(0, 8).map((d, i) => ({
              name: d,
              hod: ["Dr. Priya Sharma", "Prof. Ramesh Kumar", "Dr. Anitha Devi", "Prof. Suresh Babu", "Dr. Lakshmi", "Prof. Meena", "Dr. Rajan", "Prof. Devi"][i],
              programs: i < 6 ? 2 : 1,
              faculty: 15 + i * 2,
              students: 280 + i * 35,
            }))}
          />
        </TabsContent>

        <TabsContent value="courses" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search courses..." addLabel="Add Course" filters={[{ label: "Department", options: ["CSE", "ECE", "MECH"] }, { label: "Semester", options: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"] }]} />
          <DataTable
            columns={[
              { key: "code", header: "Code" },
              { key: "name", header: "Course Name" },
              { key: "dept", header: "Department" },
              { key: "credits", header: "Credits" },
              { key: "semester", header: "Semester" },
              { key: "type", header: "Type" },
            ]}
            data={courses}
          />
        </TabsContent>

        <TabsContent value="curriculum" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2">
            <ProgressCard
              title="B.E. CSE — Curriculum Coverage"
              items={[
                { label: "Semester I-II (Basic Sciences)", value: 100 },
                { label: "Semester III-IV (Core CSE)", value: 92 },
                { label: "Semester V-VI (Electives)", value: 85 },
                { label: "Semester VII-VIII (Projects)", value: 78 },
              ]}
            />
            <ProgressCard
              title="Credit Distribution"
              items={[
                { label: "Theory Courses", value: 65, description: "142 credits" },
                { label: "Practical / Lab", value: 20, description: "44 credits" },
                { label: "Humanities & Ethics", value: 8, description: "18 credits" },
                { label: "Project & Internship", value: 7, description: "16 credits" },
              ]}
            />
          </div>
        </TabsContent>

        <TabsContent value="obe" className="animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2">
            <ProgressCard
              title="Course Outcomes (CO) Mapping"
              items={[
                { label: "CS401 - Data Structures", value: 95 },
                { label: "CS402 - DBMS", value: 92 },
                { label: "CS405 - Operating Systems", value: 88 },
                { label: "CS406 - Computer Networks", value: 90 },
              ]}
            />
            <ProgressCard
              title="Program Outcomes (PO) Achievement"
              items={[
                { label: "PO1 - Engineering Knowledge", value: 92 },
                { label: "PO2 - Problem Analysis", value: 89 },
                { label: "PO3 - Design & Development", value: 87 },
                { label: "PO12 - Life-long Learning", value: 94 },
              ]}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
