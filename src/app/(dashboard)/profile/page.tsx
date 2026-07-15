"use client";

import { User, Bell, Lock, LogOut, Mail, Phone, MapPin } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Manage your account, notifications, and security settings" icon={User} />

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="profile">My Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="password">Change Password</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="animate-fade-in">
          <Card className="border-border/60 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="flex flex-col items-center gap-4">
                  <Avatar className="h-28 w-28">
                    <AvatarFallback className="bg-primary text-3xl text-primary-foreground">RV</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm">Change Photo</Button>
                </div>
                <div className="flex-1 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-secondary">Dr. R. Venkatesh</h3>
                    <p className="text-muted-foreground">Principal — V.S.B. College of Engineering & Technical Campus</p>
                    <Badge className="mt-2 bg-primary">Super Admin</Badge>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { icon: Mail, label: "Email", value: "principal@vsbcetc.edu.in" },
                      { icon: Phone, label: "Phone", value: "+91 98765 00000" },
                      { icon: MapPin, label: "Office", value: "Admin Block, Room 101" },
                      { icon: User, label: "Employee ID", value: "VSBC-EMP-001" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3 rounded-lg border border-border/60 p-3">
                        <item.icon className="h-4 w-4 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">{item.label}</p>
                          <p className="text-sm font-medium">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button>Save Changes</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="animate-fade-in">
          <Card className="border-border/60 shadow-sm">
            <CardContent className="space-y-4 p-6">
              {[
                { title: "Admission Updates", desc: "New applications and approvals", enabled: true },
                { title: "Placement Alerts", desc: "Job drives and interview schedules", enabled: true },
                { title: "Attendance Reports", desc: "Daily attendance summaries", enabled: false },
                { title: "NAAC & Accreditation", desc: "IQAC meetings and evidence updates", enabled: true },
                { title: "System Alerts", desc: "Maintenance and security notifications", enabled: true },
              ].map((n) => (
                <div key={n.title} className="flex items-center justify-between rounded-lg border border-border/60 p-4">
                  <div>
                    <p className="font-medium text-secondary">{n.title}</p>
                    <p className="text-sm text-muted-foreground">{n.desc}</p>
                  </div>
                  <div className={`h-6 w-11 rounded-full p-0.5 transition-colors ${n.enabled ? "bg-primary" : "bg-muted"}`}>
                    <div className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${n.enabled ? "translate-x-5" : ""}`} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="password" className="animate-fade-in">
          <Card className="mx-auto max-w-md border-border/60 shadow-sm">
            <CardContent className="space-y-4 p-6">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" placeholder="Enter current password" />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" placeholder="Enter new password" />
              </div>
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <Input type="password" placeholder="Confirm new password" />
              </div>
              <div className="flex gap-2 pt-2">
                <Button className="gap-1.5"><Lock className="h-3.5 w-3.5" />Update Password</Button>
                <Button variant="outline" className="gap-1.5 text-destructive"><LogOut className="h-3.5 w-3.5" />Logout</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
