"use client";

import { Library, BookOpen, RotateCcw, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { libraryBooks } from "@/lib/data/mock-data";

export default function LibraryPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Library Management" description="Book catalogue, digital library, issue/return, and reservations" icon={Library} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Books" value="42,500" icon={BookOpen} trend="18,200 titles" />
        <KpiCard title="Books Issued" value="1,248" icon={Library} trend="Currently borrowed" />
        <KpiCard title="Digital Resources" value="8,420" icon={Search} trend="E-books & journals" />
        <KpiCard title="Returns Today" value="86" icon={RotateCcw} trend="12 overdue" trendUp={false} />
      </div>

      <Tabs defaultValue="catalogue" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="catalogue">Book Catalogue</TabsTrigger>
          <TabsTrigger value="issue">Issue Books</TabsTrigger>
          <TabsTrigger value="return">Return Books</TabsTrigger>
          <TabsTrigger value="digital">Digital Library</TabsTrigger>
        </TabsList>

        <TabsContent value="catalogue" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search books by title, author, ISBN..." addLabel="Add Book" filters={[{ label: "Category", options: ["Programming", "Algorithms", "AI/ML", "Electronics"] }]} />
          <DataTable
            columns={[
              { key: "isbn", header: "ISBN" },
              { key: "title", header: "Title" },
              { key: "author", header: "Author" },
              { key: "category", header: "Category" },
              { key: "available", header: "Available" },
              { key: "total", header: "Total Copies" },
            ]}
            data={libraryBooks}
          />
        </TabsContent>

        <TabsContent value="issue" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "student", header: "Student" },
              { key: "book", header: "Book" },
              { key: "issued", header: "Issued On" },
              { key: "due", header: "Due Date" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { student: "Arjun Reddy", book: "Introduction to Algorithms", issued: "Jul 01, 2025", due: "Jul 15, 2025", status: "Issued" },
              { student: "Sneha Patel", book: "Effective Java", issued: "Jul 05, 2025", due: "Jul 19, 2025", status: "Issued" },
              { student: "Rahul Verma", book: "Digital Electronics", issued: "Jun 28, 2025", due: "Jul 12, 2025", status: "Returned" },
            ]}
          />
        </TabsContent>

        <TabsContent value="return" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Scan barcode or search..." showAdd={false} />
          <DataTable
            columns={[
              { key: "student", header: "Student" },
              { key: "book", header: "Book" },
              { key: "returned", header: "Returned On" },
              { key: "fine", header: "Fine" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { student: "Rahul Verma", book: "Digital Electronics", returned: "Jul 14, 2025", fine: "₹0", status: "Returned" },
              { student: "Vikram Singh", book: "Artificial Intelligence", returned: "Jul 13, 2025", fine: "₹50", status: "Returned" },
            ]}
          />
        </TabsContent>

        <TabsContent value="digital" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "title", header: "Resource" },
              { key: "type", header: "Type" },
              { key: "publisher", header: "Publisher" },
              { key: "access", header: "Access" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { title: "IEEE Xplore Digital Library", type: "Journals", publisher: "IEEE", access: "Campus-wide", status: "Active" },
              { title: "Springer E-Book Collection", type: "E-Books", publisher: "Springer", access: "Campus-wide", status: "Active" },
              { title: "NPTEL Video Lectures", type: "Videos", publisher: "IIT/MHRD", access: "Open", status: "Active" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
