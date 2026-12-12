"use client";

import { BrandMark } from "@/components/BrandMark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase,
  ChevronDown,
  ChevronRight,
  UserCheck,
  Calendar,
  Building2,
  ShieldCheck,
  Mail,
  BarChart3,
} from "lucide-react";
import { useState } from "react";


export interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  allowedRoles?: string[];
  children?: Omit<NavItem, 'children'>[];
}

const navConfig: NavItem[] = [
  { 
    name: "Dashboard", 
    href: "/dashboard", 
    icon: LayoutDashboard,
    allowedRoles: ["EMPLOYEE", "MANAGER", "HR_ADMIN", "IT_ADMIN", "ORG_ADMIN"]
  },
  
  // EMPLOYEE SPECIFIC ROUTES
  { name: "My Profile", href: "/dashboard/employee/profile", icon: Users, allowedRoles: ["EMPLOYEE"] },
  { name: "Attendance", href: "/dashboard/employee/attendance", icon: Calendar, allowedRoles: ["EMPLOYEE"] },
  { name: "My Leave", href: "/dashboard/employee/leave", icon: Calendar, allowedRoles: ["EMPLOYEE"] },
  { name: "My Tickets", href: "/dashboard/employee/tickets", icon: LayoutDashboard, allowedRoles: ["EMPLOYEE"] },
  { name: "My Assets", href: "/dashboard/employee/assets", icon: Briefcase, allowedRoles: ["EMPLOYEE"] },
  { name: "Access Requests", href: "/dashboard/employee/access", icon: ShieldCheck, allowedRoles: ["EMPLOYEE"] },
  { name: "Knowledge", href: "/dashboard/employee/knowledge", icon: Building2, allowedRoles: ["EMPLOYEE"] },

  // HR ADMIN ROUTES
  { 
    name: "HR Admin", 
    href: "/dashboard/hr", 
    icon: Users,
    allowedRoles: ["HR_ADMIN"],
    children: [
      { name: "Employees", href: "/dashboard/hr/employees", icon: Users, allowedRoles: ["HR_ADMIN"] },
      { name: "Departments", href: "/dashboard/hr/departments", icon: Building2, allowedRoles: ["HR_ADMIN"] },
      { name: "Attendance", href: "/dashboard/hr/attendance", icon: UserCheck, allowedRoles: ["HR_ADMIN"] },
      { name: "Leave", href: "/dashboard/hr/leave", icon: Calendar, allowedRoles: ["HR_ADMIN"] },
      { name: "Leave Policies", href: "/dashboard/hr/policies/leave", icon: ShieldCheck, allowedRoles: ["HR_ADMIN"] },
      { name: "Onboarding", href: "/dashboard/hr/onboarding", icon: UserCheck, allowedRoles: ["HR_ADMIN"] },
      { name: "Offboarding", href: "/dashboard/hr/offboarding", icon: UserCheck, allowedRoles: ["HR_ADMIN"] },
      { name: "Analytics", href: "/dashboard/hr/analytics", icon: BarChart3, allowedRoles: ["HR_ADMIN"] },
    ]
  },

  // IT ADMIN ROUTES
  {
    name: "IT Admin",
    href: "/dashboard/it",
    icon: LayoutDashboard,
    allowedRoles: ["IT_ADMIN"],
    children: [
      { name: "Tickets", href: "/dashboard/it/tickets", icon: LayoutDashboard, allowedRoles: ["IT_ADMIN"] },
      { name: "Assets", href: "/dashboard/it/assets", icon: Briefcase, allowedRoles: ["IT_ADMIN"] },
    ]
  },

  // ORG ADMIN ROUTES
  { 
    name: "Organization", 
    href: "/dashboard/organization", 
    icon: Building2,
    allowedRoles: ["ORG_ADMIN"],
    children: [
      { name: "Overview", href: "/dashboard/organization/overview", icon: BarChart3, allowedRoles: ["ORG_ADMIN"] },
      { name: "Employees", href: "/dashboard/organization/employees", icon: Users, allowedRoles: ["ORG_ADMIN"] },
      { name: "Invitations", href: "/dashboard/organization/invitations", icon: Mail, allowedRoles: ["ORG_ADMIN"] },
      { name: "Analytics", href: "/dashboard/organization/analytics", icon: BarChart3, allowedRoles: ["ORG_ADMIN"] },
    ]
  },
  
  // CROSS-ROLE ROUTES
  {
    name: "Workflows",
    href: "/dashboard/workflows",
    icon: Briefcase,
    allowedRoles: ["ORG_ADMIN"],
  },
  {
    name: "Notifications",
    href: "/dashboard/notifications",
    icon: Mail,
    allowedRoles: ["EMPLOYEE", "MANAGER", "HR_ADMIN", "IT_ADMIN", "ORG_ADMIN"]
  },
  {
    name: "AI Assistant",
    href: "/dashboard/chat",
    icon: Briefcase,
    allowedRoles: ["EMPLOYEE", "MANAGER", "HR_ADMIN", "IT_ADMIN", "ORG_ADMIN"],
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: ShieldCheck,
    allowedRoles: ["EMPLOYEE", "MANAGER", "HR_ADMIN", "IT_ADMIN", "ORG_ADMIN"]
  }
];


export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const visible = (item: NavItem) =>
    !item.allowedRoles?.length || user?.roles?.some(role => item.allowedRoles?.includes(role));

  const renderLink = (item: NavItem) => {
    const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href + "/"));
    return (
      <li key={item.href}>
        <Link href={item.href} onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
          }`}>
          <item.icon className="size-4 shrink-0" aria-hidden="true" />
          {item.name}
        </Link>
      </li>
    );
  };

  return (
    <aside className={`w-[232px] max-w-full shrink-0 bg-surface border-r border-border flex-col h-full ${onNavigate ? "flex" : "hidden md:flex"}`}>
      <div className="h-16 shrink-0 px-5 flex items-center gap-3">
        <BrandMark />
        <div className="min-w-0">
          <div className="font-bold tracking-tight text-lg">WorkPilot</div>
          <p className="truncate text-xs text-muted-foreground">{user?.domain || "Workspace"}</p>
        </div>
      </div>
      <nav aria-label="Workspace" className="flex-1 overflow-y-auto overscroll-contain py-5">
        <ul className="space-y-1 px-3">
          {navConfig.filter(visible).map(item => {
            if (!item.children) return renderLink(item);
            const open = expanded[item.href] ?? pathname.startsWith(item.href);
            const Chevron = open ? ChevronDown : ChevronRight;
            return (
              <li key={item.href}>
                <button type="button" aria-expanded={open}
                  onClick={() => setExpanded(prev => ({ ...prev, [item.href]: !open }))}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-surface-hover">
                  <item.icon className="size-4" aria-hidden="true" />
                  {item.name}
                  <Chevron className="ml-auto size-4" aria-hidden="true" />
                </button>
                {open && (
                  <ul className="ml-5 border-l border-border pl-1">
                    {item.children.filter(visible).map(renderLink)}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
