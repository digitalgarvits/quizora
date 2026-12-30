"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpenCheck,
  ClipboardList,
  CreditCard,
  Database,
  ExternalLink,
  GraduationCap,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { useApp } from "@/context/AppContext";
import { useInstituteEntitlements } from "@/lib/entitlements";
import type { UserRole } from "@/types";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon:
    | "dashboard"
    | "students"
    | "batches"
    | "questions"
    | "tests"
    | "assignments"
    | "results"
    | "activity"
    | "billing"
    | "analytics"
    | "settings";
}

const STUDENT_NAV: NavItem[] = [
  { label: "Dashboard", href: "/student", icon: "dashboard" },
  { label: "Explore Tests", href: "/student/tests", icon: "tests" },
  { label: "My Results", href: "/student/results", icon: "results" },
];

const INSTITUTE_NAV: NavItem[] = [
  { label: "Dashboard", href: "/institute", icon: "dashboard" },
  { label: "Students", href: "/institute/students", icon: "students" },
  { label: "Subscription & History", href: "/institute/billing", icon: "billing" },
  { label: "Complaints", href: "/institute/activity", icon: "activity" },
  { label: "Tests", href: "/institute/tests", icon: "tests" },
  { label: "Test Results", href: "/institute/results", icon: "results" },
  { label: "Settings", href: "/institute/branding", icon: "settings" },
];

function NavIcon({ name, className }: { name: NavItem["icon"]; className?: string }) {
  switch (name) {
    case "dashboard":
      return <LayoutDashboard className={className} />;
    case "students":
      return <Users className={className} />;
    case "batches":
      return <Layers className={className} />;
    case "questions":
      return <Database className={className} />;
    case "tests":
      return <ClipboardList className={className} />;
    case "assignments":
      return <BookOpenCheck className={className} />;
    case "results":
      return <BarChart3 className={className} />;
    case "activity":
      return <Inbox className={className} />;
    case "billing":
      return <CreditCard className={className} />;
    case "analytics":
      return <TrendingUp className={className} />;
    case "settings":
      return <Settings className={className} />;
  }
}

function SidebarNavLinks({
  items,
  basePath,
  onNavigate,
}: {
  items: NavItem[];
  basePath: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-0.5">
      {items.map((item) => {
        const cleanHref = item.href.split("?")[0].split("#")[0];
        const isExactMatch =
          cleanHref === basePath ? pathname === cleanHref : pathname === cleanHref;
        const showActive =
          isExactMatch && !item.href.includes("?") && !item.href.includes("#");

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              showActive
                ? "bg-[#EFF3FC] text-[#3157C8]"
                : "text-[#475569] hover:bg-[#F5F7FA] hover:text-[#172033]"
            )}
          >
            {showActive && (
              <span
                className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[#3157C8]"
                aria-hidden="true"
              />
            )}
            <NavIcon
              name={item.icon}
              className={cn(
                "h-4 w-4 shrink-0",
                showActive ? "text-[#3157C8]" : "text-[#64748B] group-hover:text-[#172033]"
              )}
            />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function NavLinksFallback({ items }: { items: NavItem[] }) {
  return (
    <nav className="flex flex-col gap-0.5">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#475569]"
        >
          <NavIcon name={item.icon} className="h-4 w-4 shrink-0 text-[#64748B]" />
          <span>{item.label}</span>
        </div>
      ))}
    </nav>
  );
}

export function PortalShell({
  role,
  title,
  subtitle,
  actions,
  children,
}: {
  role: UserRole;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { institute, currentUser, users, logout, login } = useApp();
  const entitlements = useInstituteEntitlements(institute.shortCode);
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = role === "institute" ? INSTITUTE_NAV : STUDENT_NAV;
  const basePath = role === "institute" ? "/institute" : "/student";

  const activeAccount =
    currentUser && currentUser.role === role
      ? currentUser
      : users.find((u) => u.role === role) || null;

  const handleSignOut = () => {
    logout();
    router.push("/login");
  };

  const handleSwitchPortal = () => {
    const nextRole: UserRole = role === "institute" ? "student" : "institute";
    const nextEmail =
      nextRole === "institute" ? "admin@globalieltsprep.edu" : "rahul@student.quizora.app";
    login(nextEmail, nextRole);
    router.push(nextRole === "institute" ? "/institute" : "/student");
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="px-4 py-4 border-b border-[#E5EAF1]">
        <Link href="/" className="block">
          <QuizoraLogo size="sm" />
        </Link>
        <div className="mt-3 rounded-lg bg-[#F5F7FA] border border-[#E5EAF1] px-2.5 py-2">
          <p className="text-xs font-semibold text-[#172033] truncate">{institute.name}</p>
          <div className="flex items-center justify-between gap-2 mt-0.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#64748B]">
              {role === "institute" ? (
                <>
                  <ShieldCheck className="h-3 w-3 text-[#3157C8]" />
                  Institute Console
                </>
              ) : (
                <>
                  <GraduationCap className="h-3 w-3 text-[#3157C8]" />
                  Student Portal
                </>
              )}
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">{institute.shortCode}</span>
          </div>
          {role === "institute" && entitlements.plan && (
            <div className="mt-1.5 pt-1.5 border-t border-[#E5EAF1] flex items-center justify-between text-[10px]">
              <span className="text-[#64748B]">Active Plan</span>
              <Link
                href="/institute/billing"
                className="font-semibold text-[#3157C8] hover:underline"
              >
                {entitlements.plan.name}
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 mb-2 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
          Management
        </p>
        <Suspense fallback={<NavLinksFallback items={navItems} />}>
          <SidebarNavLinks
            items={navItems}
            basePath={basePath}
            onNavigate={() => setMobileOpen(false)}
          />
        </Suspense>

        <div className="mt-6 pt-4 border-t border-[#E5EAF1] space-y-0.5">
          <p className="px-3 mb-2 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
            Switch Workspace
          </p>
          <button
            type="button"
            onClick={handleSwitchPortal}
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#475569] hover:bg-[#F5F7FA] hover:text-[#172033] transition-colors cursor-pointer"
          >
            <BookOpenCheck className="h-4 w-4 text-[#3157C8]" />
            {role === "institute" ? "Student Dashboard" : "Institute Dashboard"}
          </button>
          <Link
            href="/"
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#475569] hover:bg-[#F5F7FA] hover:text-[#172033] transition-colors"
          >
            <ExternalLink className="h-4 w-4 text-[#64748B]" />
            Public Website
          </Link>
        </div>
      </div>

      <div className="border-t border-[#E5EAF1] p-3">
        <div className="flex items-center gap-2.5 rounded-lg bg-[#F5F7FA] border border-[#E5EAF1] p-2">
          <div className="h-8 w-8 rounded-full bg-[#3157C8] text-white flex items-center justify-center text-xs font-semibold shrink-0">
            {activeAccount?.avatarInitials || (role === "institute" ? "AD" : "ST")}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#172033] truncate">
              {activeAccount?.name || (role === "institute" ? "Institute Admin" : "Student User")}
            </p>
            <p className="text-[11px] text-[#64748B] truncate">
              {activeAccount?.email || "admin@quizora.app"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-md p-1.5 text-[#64748B] hover:text-[#DC5555] hover:bg-red-50 transition-colors cursor-pointer"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#172033]">
      <aside className="hidden lg:flex lg:w-[240px] lg:flex-col lg:fixed lg:inset-y-0 border-r border-[#E5EAF1] z-30">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#172033]/40"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-[264px] max-w-[85vw] h-full bg-white shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-3.5 right-3 rounded-lg p-1.5 text-[#64748B] hover:bg-[#F5F7FA]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 lg:pl-[240px] flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white border-b border-[#E5EAF1]">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-lg p-2 text-[#64748B] hover:bg-[#F5F7FA]"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-semibold text-[#172033] tracking-[-0.015em] truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-[#64748B] truncate hidden sm:block">{subtitle}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">{actions}</div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1440px] w-full mx-auto">
          {role === "institute" && !entitlements.isApproved ? (
            <div className="max-w-lg mx-auto my-12 rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-sm space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-[#0B1F4D]">
                {entitlements.isPending
                  ? "Pending Super Admin Approval"
                  : `Account ${entitlements.inst?.status || "Restricted"}`}
              </h2>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Your institute portal (<strong>{institute.name}</strong> ·{" "}
                <span className="font-mono">{institute.shortCode}</span>) is currently{" "}
                <strong>{entitlements.inst?.status || "pending"}</strong>. Once the Quizora Super
                Admin approves your account, all features included in your purchased plan will
                unlock automatically.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <Link
                  href="/super-admin/institutes"
                  className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2646A8]"
                >
                  Open Super Admin to Approve →
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F5F7FA] cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
