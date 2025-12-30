import {
  LayoutDashboard,
  Building2,
  Users,
  Settings,
  FileText,
  Shield,
  ClipboardCheck,
  FileCheck,
  AlertTriangle,
  BarChart3,
  Target,
  Database,
  Package,
  Tags,
  ClipboardList,
  Search,
  BookOpen,
  History,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  children?: Omit<NavItem, "children" | "icon">[];
}

export interface NavSection {
  title: string;
  icon: LucideIcon;
  items: NavItem[];
}

export const navigation: NavSection[] = [
  {
    title: "Organization",
    icon: Building2,
    items: [
      { title: "Dashboard", href: "/organization/dashboard", icon: LayoutDashboard },
      { title: "Profile", href: "/organization/profile", icon: Building2 },
      { title: "Context", href: "/organization/context", icon: FileText },
      { title: "Users", href: "/organization/users", icon: Users },
      { title: "Process", href: "/organization/process", icon: ClipboardCheck },
      { title: "Settings", href: "/organization/settings", icon: Settings },
      { title: "Reports", href: "/organization/reports", icon: BarChart3 },
    ],
  },
  {
    title: "Compliance",
    icon: Shield,
    items: [
      { title: "Framework", href: "/compliance/framework", icon: BookOpen },
      { title: "Control", href: "/compliance/control", icon: ClipboardCheck },
      { title: "Governance", href: "/compliance/governance", icon: FileCheck },
      { title: "Evidence", href: "/compliance/evidence", icon: FileText },
      { title: "Exceptions", href: "/compliance/exceptions", icon: AlertTriangle },
      { title: "KPI", href: "/compliance/kpi", icon: Target },
      { title: "Reports", href: "/compliance/reports", icon: BarChart3 },
      { title: "Master Data", href: "/compliance/master-data", icon: Database },
    ],
  },
  {
    title: "Asset Management",
    icon: Package,
    items: [
      { title: "Inventory", href: "/assets/inventory", icon: Package },
      { title: "Classification", href: "/assets/classification", icon: Tags },
      { title: "Settings", href: "/assets/settings", icon: Settings },
      { title: "Reports", href: "/assets/reports", icon: BarChart3 },
    ],
  },
  {
    title: "Risk Management",
    icon: AlertTriangle,
    items: [
      { title: "Dashboard", href: "/risk/dashboard", icon: LayoutDashboard },
      { title: "Risk Register", href: "/risk/register", icon: ClipboardList },
      { title: "Assessment", href: "/risk/assessment", icon: Search },
      { title: "Response", href: "/risk/response", icon: Shield },
      { title: "Settings", href: "/risk/settings", icon: Settings },
      { title: "Reports", href: "/risk/reports", icon: BarChart3 },
    ],
  },
  {
    title: "Internal Audit",
    icon: ClipboardCheck,
    items: [
      { title: "Dashboard", href: "/audit/dashboard", icon: LayoutDashboard },
      { title: "Risk Identification", href: "/audit/risk-identification", icon: Search },
      { title: "Register", href: "/audit/register", icon: ClipboardList },
      { title: "Settings", href: "/audit/settings", icon: Settings },
    ],
  },
];

export const bottomNavigation: NavItem[] = [
  { title: "Audit Logs", href: "/audit-logs", icon: History },
];
