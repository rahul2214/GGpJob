"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  LayoutDashboard,
  Search,
  Users,
  Star,
  LayoutGrid,
  ScanSearch,
  FileText,
  Coins,
  Gift,
  User,
  MessageSquareQuote,
  LogOut,
  PlusCircle,
  Briefcase,
  Mail,
  Trophy,
  MessageSquare,
  Wallet,
  Bell,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  Settings,
  Shield,
  UserCog,
  Database,
  BarChart2,
  Bookmark,
  BookOpen,
  KeyRound,
  Headphones,
  Info,
} from "lucide-react";
import { useUser } from "@/contexts/user-context";
import { supabase } from "@/lib/supabase-client";
import { cn } from "@/lib/utils";

// ── Nav configs per role ──────────────────────────────────────────────────
export const NAV_CONFIG: Record<string, NavSection[]> = {
  "Job Seeker": [
    {
      label: "Discover",
      items: [
        { icon: LayoutDashboard, label: "Dashboard", href: "/" },
        { icon: Search, label: "Jobs", href: "/jobs" },
        { icon: MessageSquare, label: "Communities", href: "/communities" },
        { icon: BookOpen, label: "Blogs", href: "/blog" },
      ],
    },
    {
      label: "My Space",
      items: [
        { icon: LayoutGrid, label: "My Applications", href: "/applications" },
        { icon: Bookmark, label: "Saved Jobs", href: "/jobs/saved" },
        { icon: ScanSearch, label: "ATS Checker", href: "/ats-score", badge: "Free" },
        { icon: FileText, label: "Resume Builder", href: "/resume-builder", badge: "Free" },
        { icon: Gift, label: "Refer & Earn", href: "/jobseeker/credits" },
      ],
    },
    {
      label: "Account",
      items: [
        { icon: User, label: "Profile", href: "/profile" },
        { icon: MessageSquareQuote, label: "Feedback", href: "/feedback" },
        {
          icon: Settings,
          label: "Settings",
          href: "/settings",
          subItems: [
            { icon: Headphones, label: "Support", href: "/settings/support" },
            { icon: KeyRound, label: "Change Password", href: "/settings/password" },
          ],
        },
        { icon: Info, label: "About", href: "/about" },
      ],
    },
  ],
  Recruiter: [
    {
      label: "Hiring",
      items: [
        { icon: LayoutDashboard, label: "Dashboard", href: "/" },
        { icon: PlusCircle, label: "Post a Job", href: "/jobs/post" },
        { icon: Briefcase, label: "My Postings", href: "/company/jobs" },
      ],
    },
    {
      label: "Account",
      items: [
        { icon: User, label: "Profile", href: "/profile" },
        { icon: MessageSquareQuote, label: "Feedback", href: "/feedback" },
        {
          icon: Settings,
          label: "Settings",
          href: "/settings",
          subItems: [
            { icon: Headphones, label: "Support", href: "/settings/support" },
            { icon: KeyRound, label: "Change Password", href: "/settings/password" },
          ],
        },
        { icon: Info, label: "About", href: "/about" },
      ],
    },
  ],
  Admin: [
    {
      label: "Admin Panel",
      items: [
        { icon: LayoutDashboard, label: "Overview", href: "/admin/dashboard" },
        { icon: Coins, label: "Revenue Dashboard", href: "/admin/revenue" },
        { icon: Mail, label: "Candidate CRM & AI Emails", href: "/admin/crm" },
        { icon: Users, label: "User Accounts", href: "/admin/users" },
        { icon: UserCog, label: "Deleted Accounts", href: "/admin/deleted-users" },
        { icon: MessageSquareQuote, label: "Feedback Center", href: "/admin/feedback" },
        { icon: MessageSquare, label: "Communities Admin", href: "/communities/admin" },
      ],
    },
    {
      label: "Operations Log",
      items: [
        { icon: Briefcase, label: "Jobs Moderation", href: "/admin/jobs" },
      ],
    },
    {
      label: "System Settings",
      items: [
        { icon: Coins, label: "Pricing Plans", href: "/admin/plans" },
        { icon: Database, label: "Skills Catalog", href: "/admin/skills" },
        { icon: PlusCircle, label: "Coupon Codes", href: "/admin/coupons" },
        { icon: LayoutGrid, label: "Employment Types", href: "/admin/employment-types" },
        { icon: BarChart2, label: "Experience Levels", href: "/admin/experience-levels" },
        { icon: Settings, label: "Workplace Settings", href: "/admin/workplace-types" },
      ],
    },
  ],
};


export type SubNavItem = {
  icon: React.ElementType;
  label: string;
  href: string;
  badge?: string;
};

export type NavItem = {
  icon: React.ElementType;
  label: string;
  href: string;
  badge?: string;
  exact?: boolean;
  subItems?: SubNavItem[];
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

// ── Sidebar Inner Content ─────────────────────────────────────────────────
function SidebarContent({
  collapsed,
  onClose,
}: {
  collapsed: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");
  const { user } = useUser();

  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const role = user?.role || "Job Seeker";
  let sections = NAV_CONFIG[role];
  if (!sections && (role === "Admin" || role === "Super Admin" || role.toLowerCase() === "admin" || role.toLowerCase() === "super admin" || role.toLowerCase().includes("admin"))) {
    sections = NAV_CONFIG["Admin"];
  }
  if (!sections && (role.toLowerCase() === "recruiter" || role.toLowerCase() === "employer" || role.toLowerCase() === "company")) {
    sections = NAV_CONFIG["Recruiter"];
  }
  if (!sections) {
    sections = NAV_CONFIG["Job Seeker"];
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    // Handle query params
    const [path] = href.split("?");
    return pathname === path || (path !== "/" && pathname.startsWith(path + "/"));
  };

  const isSubActive = (subHref: string) => {
    const [path, query] = subHref.split("?");
    if (query) {
      if (pathname !== path) return false;
      const tab = new URLSearchParams(query).get("tab");
      return currentTab === tab;
    }
    return pathname === path || (path !== "/" && pathname.startsWith(path + "/"));
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="flex flex-col h-full select-none">
      <div className={cn("flex items-center px-3.5 h-14 border-b border-slate-800 shrink-0", collapsed ? "justify-center" : "gap-2.5")}>
        <Link href="/" className="flex items-center gap-2" onClick={onClose}>
          <img src="/logo.png" alt="JobsDart" className="h-6 w-auto object-contain" />
          {!collapsed && (
            <span className="text-base font-bold text-white tracking-tight flex items-center">
              Jobs<span className="text-blue-400">Dart</span>
            </span>
          )}
        </Link>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 overflow-y-auto px-2 pb-3 space-y-4 mt-2 no-scrollbar">
        {sections.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-2.5 mb-1">
                {section.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                const hasSubItems = item.subItems && item.subItems.length > 0;
                const isExpanded = expandedItems[item.label] ?? false;

                if (hasSubItems) {
                  return (
                    <li key={item.label} className="space-y-0.5">
                      <div className="relative group flex items-center">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          title={collapsed ? item.label : undefined}
                          className={cn(
                            "flex items-center rounded-md transition-colors group relative flex-1",
                            collapsed ? "justify-center p-2 mx-1" : "gap-2.5 px-2.5 py-2",
                            active
                              ? "bg-blue-600/15 text-blue-300 border border-blue-500/30"
                              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
                          )}
                        >
                          {active && !collapsed && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 bg-blue-500 rounded-full" />
                          )}
                          <Icon className={cn("shrink-0 transition-colors", collapsed ? "w-4 h-4" : "w-4 h-4", active ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300")} />
                          {!collapsed && (
                            <span className="text-xs sm:text-sm font-medium leading-none">{item.label}</span>
                          )}

                          {collapsed && (
                            <div className="absolute left-full ml-2 z-50 hidden group-hover:flex flex-col bg-slate-900 text-slate-100 text-xs p-1.5 rounded-md border border-slate-700 min-w-[160px] space-y-0.5">
                              <span className="px-2 py-1 font-semibold text-blue-400 border-b border-slate-800 text-[10px] uppercase tracking-wider">
                                {item.label}
                              </span>
                              {item.subItems!.map((sub) => {
                                const SubIcon = sub.icon;
                                const subActive = isSubActive(sub.href);
                                return (
                                  <Link
                                    key={sub.href}
                                    href={sub.href}
                                    onClick={onClose}
                                    className={cn(
                                      "flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors",
                                      subActive
                                        ? "bg-blue-600/20 text-blue-300 font-semibold"
                                        : "text-slate-300 hover:text-white hover:bg-slate-800"
                                    )}
                                  >
                                    <SubIcon className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                                    <span>{sub.label}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </Link>

                        {!collapsed && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              toggleExpand(item.label);
                            }}
                            className="p-1.5 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors mr-1 shrink-0"
                            title={isExpanded ? "Collapse" : "Expand"}
                          >
                            <ChevronDown
                              className={cn(
                                "w-3.5 h-3.5 transition-transform duration-150",
                                isExpanded ? "rotate-0" : "-rotate-90"
                              )}
                            />
                          </button>
                        )}
                      </div>

                      {!collapsed && isExpanded && (
                        <ul className="ml-4 pl-2.5 py-0.5 space-y-0.5 border-l border-slate-800">
                          {item.subItems!.map((sub) => {
                            const SubIcon = sub.icon;
                            const subActive = isSubActive(sub.href);
                            return (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={onClose}
                                  className={cn(
                                    "flex items-center gap-2 px-2 py-1.5 rounded text-xs font-medium transition-colors group",
                                    subActive
                                      ? "bg-blue-600/20 text-blue-300 font-semibold border border-blue-500/20"
                                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                                  )}
                                >
                                  <SubIcon
                                    className={cn(
                                      "w-3.5 h-3.5 shrink-0 transition-colors",
                                      subActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"
                                    )}
                                  />
                                  <span>{sub.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "flex items-center rounded-md transition-colors group relative",
                        collapsed ? "justify-center p-2 mx-1" : "gap-2.5 px-2.5 py-2",
                        active
                          ? "bg-blue-600/15 text-blue-300 border border-blue-500/30"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
                      )}
                    >
                      {active && !collapsed && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 bg-blue-500 rounded-full" />
                      )}
                      <Icon className={cn("shrink-0 transition-colors", "w-4 h-4", active ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300")} />
                      {!collapsed && (
                        <>
                          <span className="text-xs sm:text-sm font-medium leading-none">{item.label}</span>
                          {item.badge && (
                            <span className="ml-auto text-[9px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}

                      {collapsed && (
                        <div className="absolute left-full ml-2 z-50 hidden group-hover:flex items-center whitespace-nowrap bg-slate-800 text-slate-100 text-xs font-medium px-2.5 py-1 rounded border border-slate-700">
                          {item.label}
                          {item.badge && (
                            <span className="ml-1.5 text-[9px] font-semibold bg-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded">{item.badge}</span>
                          )}
                        </div>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="shrink-0 border-t border-slate-800 p-2">
        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : undefined}
          className={cn(
            "w-full flex items-center rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors group border border-transparent hover:border-rose-500/20",
            collapsed ? "justify-center p-2" : "gap-2.5 px-2.5 py-2"
          )}
        >
          <LogOut className="w-4 h-4 shrink-0 transition-colors group-hover:text-rose-400" />
          {!collapsed && <span className="text-xs sm:text-sm font-medium">Logout</span>}
          {collapsed && (
            <div className="absolute left-full ml-2 z-50 hidden group-hover:flex items-center whitespace-nowrap bg-slate-800 text-slate-100 text-xs font-medium px-2.5 py-1 rounded border border-slate-700">
              Logout
            </div>
          )}
        </button>
      </div>
    </div>
  );
}

interface DashboardSidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function DashboardSidebar({ mobileOpen, onMobileClose, collapsed, onToggleCollapse }: DashboardSidebarProps) {
  return (
    <>
      <aside
        className={cn(
          "hidden lg:flex flex-col fixed top-0 left-0 bottom-0 z-40",
          "bg-slate-950",
          "border-r border-slate-800",
          "transition-all duration-200",
          collapsed ? "w-[64px]" : "w-60"
        )}
      >
        <SidebarContent collapsed={collapsed} />

        <button
          onClick={onToggleCollapse}
          className="absolute -right-3 top-[68px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-700 transition-colors z-50"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-40 bg-slate-900/60 lg:hidden"
              onClick={onMobileClose}
            />
            <motion.aside
              key="mobile-panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-60 bg-slate-950 border-r border-slate-800 lg:hidden"
            >
              <button
                onClick={onMobileClose}
                className="absolute right-3 top-3.5 w-7 h-7 flex items-center justify-center rounded-md bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors z-10"
              >
                <X className="w-4 h-4" />
              </button>
              <SidebarContent collapsed={false} onClose={onMobileClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
