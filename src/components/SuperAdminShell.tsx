"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  ClipboardList,
  CreditCard,
  ExternalLink,
  Globe,
  Layers,
  LayoutDashboard,
  Menu,
  Receipt,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { cn } from "@/lib/utils";

interface SuperAdminNavItem {
  label: string;
  href: string;
  icon: "dashboard" | "institutes" | "plans" | "tests" | "billing" | "settings";
}

const SUPER_ADMIN_NAV: SuperAdminNavItem[] = [
  { label: "Dashboard", href: "/super-admin", icon: "dashboard" },
  { label: "Institutes", href: "/super-admin/institutes", icon: "institutes" },
  { label: "Plans", href: "/super-admin/plans", icon: "plans" },
  { label: "Tests", href: "/super-admin/tests", icon: "tests" },
  { label: "Billing History", href: "/super-admin/billing", icon: "billing" },
  { label: "Settings", href: "/super-admin/settings", icon: "settings" },
];

function SuperAdminNavIcon({
  name,
  className,
}: {
  name: SuperAdminNavItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "dashboard":
      return <LayoutDashboard className={className} />;
    case "institutes":
      return <Building2 className={className} />;
    case "plans":
      return <Layers className={className} />;
    case "tests":
      return <ClipboardList className={className} />;
    case "billing":
      return <Receipt className={className} />;
    case "settings":
      return <Settings className={className} />;
  }
}

function SuperAdminNavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {SUPER_ADMIN_NAV.map((item) => {
        const isActive =
          item.href === "/super-admin"
            ? pathname === "/super-admin"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-[#3157C8] text-white"
                : "text-blue-100/80 hover:bg-white/10 hover:text-white"
            )}
          >
            <SuperAdminNavIcon name={item.icon} className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SuperAdminNavFallback() {
  return (
    <nav className="space-y-1">
      {SUPER_ADMIN_NAV.map((item) => (
        <div
          key={item.href}
          className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-blue-100/70"
        >
          <SuperAdminNavIcon name={item.icon} className="h-4 w-4 shrink-0" />
          <span>{item.label}</span>
        </div>
      ))}
    </nav>
  );
}

export function SuperAdminShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebar = (
    <div className="flex h-full flex-col bg-[#0B1F4D] text-white">
      <div className="px-4 py-4 border-b border-white/10">
        <Link href="/super-admin" className="block">
          <QuizoraLogo size="sm" dark />
        </Link>
        <div className="mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-blue-100 font-semibold">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-300" />
            Super Admin (Owner)
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-blue-200/60">
          Platform Control
        </p>
        <Suspense fallback={<SuperAdminNavFallback />}>
          <SuperAdminNavLinks onNavigate={() => setMobileOpen(false)} />
        </Suspense>

        <div className="pt-5 mt-5 border-t border-white/10 space-y-1">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-blue-200/60">
            Quick Views
          </p>
          <Link
            href="/institute/branding"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            Institute Branding &amp; Domain
          </Link>
          <Link
            href="/institute/billing"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <CreditCard className="h-3.5 w-3.5" />
            Institute Billing View
          </Link>
          <Link
            href="/institute/activity"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Institute Activity Queue
          </Link>
          <Link
            href="/student"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Student Dashboard
          </Link>
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Public Website
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 p-3">
        <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2">
          <p className="text-xs font-semibold text-white truncate">Platform Owner</p>
          <p className="text-[11px] text-blue-200/70 truncate">owner@quizora.com</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#172033]">
      <aside className="hidden lg:flex lg:w-[244px] lg:flex-col lg:fixed lg:inset-y-0 z-30">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#0B1F4D]/50"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-[264px] max-w-[85vw] h-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 text-white p-1.5 rounded-lg hover:bg-white/10"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex-1 lg:pl-[244px] flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#E5EAF1]">
          <div className="px-4 sm:px-6 h-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-lg text-[#64748B] hover:bg-[#F5F7FA]"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold text-[#0B1F4D] truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-[#64748B] hidden sm:block truncate">{subtitle}</p>
                )}
              </div>
            </div>
            {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
