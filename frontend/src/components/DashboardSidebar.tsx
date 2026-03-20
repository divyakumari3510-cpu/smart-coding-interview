import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard, Building2, FileQuestion, CreditCard, Receipt,
  User, Briefcase, Users, Video, FileText, BarChart3,
  Code, BookOpen, Trophy, TrendingUp,
} from "lucide-react";

const adminLinks = [
  { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Companies", url: "/admin/companies", icon: Building2 },
  { title: "Questions", url: "/admin/questions", icon: FileQuestion },
  { title: "Plans", url: "/admin/plans", icon: CreditCard },
  { title: "Payments", url: "/admin/payments", icon: Receipt },
];

const companyLinks = [
  { title: "Dashboard", url: "/company/dashboard", icon: LayoutDashboard },
  { title: "Profile", url: "/company/profile", icon: User },
  { title: "Jobs", url: "/company/jobs", icon: Briefcase },
  { title: "Interviewers", url: "/company/interviewers", icon: Users },
  { title: "Interviews", url: "/company/interviews", icon: Video },
  { title: "Tests", url: "/company/tests", icon: FileText },
  { title: "Results", url: "/company/results", icon: BarChart3 },
];

const candidateLinks = [
  { title: "Dashboard", url: "/candidate/dashboard", icon: LayoutDashboard },
  { title: "Profile", url: "/candidate/profile", icon: User },
  { title: "Practice", url: "/candidate/practice", icon: BookOpen },
  { title: "Mock Test", url: "/candidate/mock", icon: Trophy },
  { title: "Results", url: "/candidate/result", icon: FileText },
  { title: "Performance", url: "/candidate/performance", icon: TrendingUp },
];

export const DashboardSidebar = () => {
  const { user } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const links = user?.role === "admin" ? adminLinks : user?.role === "company" ? companyLinks : candidateLinks;
  const roleLabel = user?.role === "admin" ? "Administration" : user?.role === "company" ? "Company Panel" : "Candidate Hub";

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="pt-2">
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className="text-sidebar-foreground/50 uppercase text-[10px] tracking-widest">{roleLabel}</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-sidebar-foreground/50 uppercase text-[10px] tracking-widest">Tools</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={location.pathname === "/code/run"}>
                    <NavLink to="/code/run" className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent transition-colors" activeClassName="bg-sidebar-accent text-sidebar-primary font-medium">
                      <Code className="h-4 w-4 shrink-0" />
                      <span className="text-sm">Code Editor</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
};
