import {
  LayoutDashboard,
  UserPlus,
  Users,
  GraduationCap,
  UserCog,
  ClipboardCheck,
  Calendar,
  BookOpen,
  FileText,
  Briefcase,
  Library,
  Building2,
  Bus,
  PartyPopper,
  FlaskConical,
  Award,
  MessageSquare,
  FolderOpen,
  Headphones,
  BarChart3,
  Settings,
  User,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Admission Management", href: "/admission", icon: UserPlus },
  { title: "Student Management", href: "/students", icon: Users },
  { title: "Academic Management", href: "/academic", icon: GraduationCap },
  { title: "Faculty Management", href: "/faculty", icon: UserCog },
  { title: "Attendance Management", href: "/attendance", icon: ClipboardCheck },
  { title: "Timetable Management", href: "/timetable", icon: Calendar },
  { title: "Learning Management", href: "/lms", icon: BookOpen },
  { title: "Examination Management", href: "/examination", icon: FileText },
  { title: "Placement Management", href: "/placement", icon: Briefcase },
  { title: "Library Management", href: "/library", icon: Library },
  { title: "Hostel Management", href: "/hostel", icon: Building2 },
  { title: "Transport Management", href: "/transport", icon: Bus },
  { title: "Events & Activities", href: "/events", icon: PartyPopper },
  { title: "Research & Innovation", href: "/research", icon: FlaskConical },
  { title: "Accreditation (NAAC/NBA)", href: "/accreditation", icon: Award },
  { title: "Communication", href: "/communication", icon: MessageSquare },
  { title: "Document Management", href: "/documents", icon: FolderOpen },
  { title: "Helpdesk", href: "/helpdesk", icon: Headphones },
  { title: "Reports & Analytics", href: "/reports", icon: BarChart3 },
  { title: "Administration", href: "/administration", icon: Settings },
  { title: "Profile", href: "/profile", icon: User },
];

export const COLLEGE_NAME = "VSBCETC Campus Management System";
export const COLLEGE_SHORT = "VSBCETC";
export const COLLEGE_FULL = "V.S.B. College of Engineering & Technical Campus";
