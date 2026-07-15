"use client";

import { BookOpen, FileText, Video, MessageSquare } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { lmsMaterials } from "@/lib/data/mock-data";

export default function LmsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Learning Management" description="Study materials, assignments, quizzes, videos, and discussion forums" icon={BookOpen} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Study Materials" value="1,248" icon={BookOpen} trend="342 courses" />
        <KpiCard title="Assignments" value="186" icon={FileText} trend="42 pending review" />
        <KpiCard title="Course Videos" value="520" icon={Video} trend="128 hrs content" />
        <KpiCard title="Forum Posts" value="3,420" icon={MessageSquare} trend="Active discussions" />
      </div>

      <Tabs defaultValue="materials" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="materials">Study Materials</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="quizzes">Quizzes & Tests</TabsTrigger>
          <TabsTrigger value="forum">Discussion Forum</TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search materials..." addLabel="Upload Material" filters={[{ label: "Course", options: ["CS401", "CS402", "EC301"] }, { label: "Type", options: ["PDF", "Video", "PPT"] }]} />
          <DataTable
            columns={[
              { key: "title", header: "Title" },
              { key: "course", header: "Course" },
              { key: "type", header: "Type" },
              { key: "uploaded", header: "Uploaded" },
              { key: "downloads", header: "Downloads" },
            ]}
            data={lmsMaterials}
          />
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "title", header: "Assignment" },
              { key: "course", header: "Course" },
              { key: "due", header: "Due Date" },
              { key: "submitted", header: "Submissions" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { title: "DBMS Assignment - 2", course: "CS402", due: "Jul 20, 2025", submitted: "58/60", status: "Open" },
              { title: "DSA Problem Set - 3", course: "CS401", due: "Jul 18, 2025", submitted: "55/60", status: "Open" },
              { title: "OS Case Study", course: "CS405", due: "Jul 15, 2025", submitted: "60/60", status: "Closed" },
            ]}
          />
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "title", header: "Quiz" },
              { key: "course", header: "Course" },
              { key: "questions", header: "Questions" },
              { key: "duration", header: "Duration" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { title: "CN Quiz - Module 1", course: "CS406", questions: 20, duration: "30 min", status: "Open" },
              { title: "DBMS Online Test", course: "CS402", questions: 50, duration: "60 min", status: "Scheduled" },
              { title: "DSA Weekly Quiz", course: "CS401", questions: 15, duration: "20 min", status: "Completed" },
            ]}
          />
        </TabsContent>

        <TabsContent value="forum" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "topic", header: "Topic" },
              { key: "course", header: "Course" },
              { key: "author", header: "Author" },
              { key: "replies", header: "Replies" },
              { key: "lastActivity", header: "Last Activity" },
            ]}
            data={[
              { topic: "Normalization doubts in DBMS", course: "CS402", author: "Arjun Reddy", replies: 12, lastActivity: "2 hours ago" },
              { topic: "Best approach for BST problems?", course: "CS401", author: "Sneha Patel", replies: 8, lastActivity: "5 hours ago" },
              { topic: "OS scheduling algorithms explained", course: "CS405", author: "Dr. Priya Sharma", replies: 24, lastActivity: "1 day ago" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
