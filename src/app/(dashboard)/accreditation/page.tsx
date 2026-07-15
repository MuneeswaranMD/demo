"use client";

import { Award, Target, FileCheck, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { KpiCard } from "@/components/shared/kpi-card";
import { ProgressCard } from "@/components/shared/progress-card";
import { ModuleToolbar } from "@/components/shared/module-toolbar";
import { DataTable } from "@/components/shared/data-table";
import { ChartCard } from "@/components/shared/chart-card";
import { naacCriteria } from "@/lib/data/mock-data";
import { ResponsiveContainer, RadialBarChart, RadialBar, Legend, Tooltip } from "recharts";

const nbaData = [
  { criteria: "Program Curriculum", score: 90 },
  { criteria: "Faculty Quality", score: 88 },
  { criteria: "Student Performance", score: 85 },
  { criteria: "Infrastructure", score: 82 },
  { criteria: "Industry Connect", score: 91 },
];

export default function AccreditationPage() {
  const overallNaac = Math.round(naacCriteria.reduce((s, c) => s + c.score, 0) / naacCriteria.length);

  return (
    <div className="space-y-6">
      <PageHeader title="Accreditation (NAAC/NBA)" description="NAAC & NBA dashboards, IQAC, evidence repository, and criteria progress" icon={Award} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="NAAC Score" value={`${overallNaac}%`} icon={Award} trend="Target: A++ Grade" />
        <KpiCard title="NBA Programs" value="6/8" icon={Target} trend="CSE, ECE accredited" />
        <KpiCard title="Evidence Documents" value="2,480" icon={FileCheck} trend="IQAC repository" />
        <KpiCard title="Criteria Completed" value="85%" icon={BarChart3} trend="Peer visit prep" />
      </div>

      <Tabs defaultValue="naac" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="naac">NAAC Dashboard</TabsTrigger>
          <TabsTrigger value="nba">NBA Dashboard</TabsTrigger>
          <TabsTrigger value="iqac">IQAC</TabsTrigger>
          <TabsTrigger value="evidence">Evidence Repository</TabsTrigger>
        </TabsList>

        <TabsContent value="naac" className="space-y-4 animate-fade-in">
          <div className="grid gap-4 lg:grid-cols-2">
            <ProgressCard
              title="NAAC Criteria Progress"
              items={naacCriteria.map((c) => ({
                label: c.criteria,
                value: c.score,
                description: `Target: ${c.target}%`,
              }))}
            />
            <ChartCard title="NAAC Criteria Overview" description="Current achievement vs benchmarks">
              <ResponsiveContainer width="100%" height={320}>
                <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={naacCriteria.map((c) => ({ name: c.criteria.slice(0, 15), score: c.score, fill: "#1E40AF" }))}>
                  <RadialBar dataKey="score" cornerRadius={4} />
                  <Legend />
                  <Tooltip />
                </RadialBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </TabsContent>

        <TabsContent value="nba" className="space-y-4 animate-fade-in">
          <ProgressCard
            title="NBA Program-wise Accreditation"
            items={nbaData.map((c) => ({ label: c.criteria, value: c.score }))}
          />
          <DataTable
            columns={[
              { key: "program", header: "Program" },
              { key: "accreditation", header: "Accreditation" },
              { key: "validUntil", header: "Valid Until" },
              { key: "score", header: "Score" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { program: "B.E. CSE", accreditation: "NBA Tier-I", validUntil: "2027", score: "92%", status: "Accredited" },
              { program: "B.E. ECE", accreditation: "NBA Tier-I", validUntil: "2027", score: "88%", status: "Accredited" },
              { program: "B.E. MECH", accreditation: "NBA Tier-II", validUntil: "2026", score: "82%", status: "Accredited" },
              { program: "B.E. EEE", accreditation: "—", validUntil: "—", score: "78%", status: "In Progress" },
            ]}
          />
        </TabsContent>

        <TabsContent value="iqac" className="space-y-4 animate-fade-in">
          <DataTable
            columns={[
              { key: "meeting", header: "IQAC Meeting" },
              { key: "date", header: "Date" },
              { key: "agenda", header: "Key Agenda" },
              { key: "actionItems", header: "Action Items" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { meeting: "IQAC-2025-Q2", date: "Jul 10, 2025", agenda: "NAAC SSR Preparation", actionItems: 12, status: "Completed" },
              { meeting: "IQAC-2025-Q3", date: "Oct 05, 2025", agenda: "NBA Assessment Review", actionItems: 8, status: "Scheduled" },
              { meeting: "IQAC-2025-Q1", date: "Apr 15, 2025", agenda: "AQAR Submission", actionItems: 15, status: "Completed" },
            ]}
          />
        </TabsContent>

        <TabsContent value="evidence" className="space-y-4 animate-fade-in">
          <ModuleToolbar searchPlaceholder="Search evidence documents..." addLabel="Upload Evidence" filters={[{ label: "Criteria", options: ["Curricular", "Teaching", "Research", "Infrastructure"] }]} />
          <DataTable
            columns={[
              { key: "document", header: "Document" },
              { key: "criteria", header: "NAAC Criteria" },
              { key: "uploaded", header: "Uploaded" },
              { key: "verified", header: "Verified By" },
              { key: "status", header: "Status", status: true },
            ]}
            data={[
              { document: "Lab Infrastructure Photos", criteria: "Infrastructure", uploaded: "Jun 30, 2025", verified: "IQAC", status: "Verified" },
              { document: "Faculty Research Publications List", criteria: "Research", uploaded: "Jul 05, 2025", verified: "HOD CSE", status: "Verified" },
              { document: "Student Feedback Reports 2024-25", criteria: "Teaching-Learning", uploaded: "Jul 12, 2025", verified: "—", status: "Pending" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
