"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  ClipboardList,
  CreditCard,
  Database,
  Layers,
  LayoutDashboard,
  Menu,
  Palette,
  Receipt,
  Settings,
  ShieldCheck,
  TrendingUp,
  UserCircle2,
  Users,
  X,
} from "lucide-react";
import type { NavConfigItem } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

function SidebarIcon({ icon, className }: { icon: NavConfigItem["icon"]; className?: string }) {
  switch (icon) {
    case "dashboard":
      return <LayoutDashboard className={className} />;
    case "tests":
      return <ClipboardList className={className} />;
    case "results":
      return <BarChart3 className={className} />;
    case "profile":
      return <UserCircle2 className={className} />;
    case "questions":
      return <Database className={className} />;
    case "students":
      return <Users className={className} />;
    case "batches":
      return <Layers className={className} />;
    case "assignments":
      return <ClipboardList className={className} />;
    case "branding":
      return <Palette className={className} />;
    case "settings":
      return <Settings className={className} />;
    case "tenants":
      return <Building2 className={className} />;
    case "billing":
      return <CreditCard className={className} />;
    case "plans":
      return <Layers className={className} />;
    case "payments":
      return <Receipt className={className} />;
    case "analytics":
      return <TrendingUp className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
  }
}

function NavList({
  items,
  basePath,
  dark,
  accentColor,
  onNavigate,
}: {
  items: NavConfigItem[];
  basePath: string;
  dark: boolean;
  accentColor?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const isActive =
          item.href === basePath
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              dark
                ? isActive
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
                : isActive
                ? "bg-[var(--primary-soft)] text-[var(--foreground)]"
                : "text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            )}
            style={
              !dark && isActive && accentColor
                ? { color: accentColor, backgroundColor: `${accentColor}14` }
                : undefined
            }
          >
            <SidebarIcon
              icon={item.icon}
              className={cn(
                "h-4 w-4 shrink-0",
                dark
                  ? isActive
                    ? "text-white"
                    : "text-slate-500 group-hover:text-slate-300"
                  : isActive
                  ? ""
                  : "text-slate-400 group-hover:text-slate-600"
              )}
            />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function NavFallback({ items, dark }: { items: NavConfigItem[]; dark: boolean }) {
  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => (
        <div
          key={item.href}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium",
            dark ? "text-slate-400" : "text-[var(--muted-foreground)]"
          )}
        >
          <SidebarIcon icon={item.icon} className="h-4 w-4 shrink-0 opacity-70" />
          <span className="truncate">{item.label}</span>
        </div>
      ))}
    </nav>
  );
}

export interface DashboardFrameProps {
  brandSlot: React.ReactNode;
  sidebarMeta?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  navItems: NavConfigItem[];
  basePath: string;
  navLabel?: string;
  title: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
  darkSidebar?: boolean;
  accentColor?: string;
  children: React.ReactNode;
}

export function DashboardFrame({
  brandSlot,
  sidebarMeta,
  sidebarFooter,
  navItems,
  basePath,
  navLabel = "Workspace",
  title,
  subtitle,
  headerActions,
  darkSidebar = false,
  accentColor,
  children,
}: DashboardFrameProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div
      className={cn(
        "flex h-full flex-col",
        darkSidebar
          ? "bg-[var(--secondary)] text-white"
          : "bg-[var(--card)] text-[var(--foreground)]"
      )}
    >
      <div
        className={cn(
          "px-4 py-4 border-b",
          darkSidebar ? "border-white/10" : "border-[var(--border)]"
        )}
      >
        {brandSlot}
        {sidebarMeta && <div className="mt-3">{sidebarMeta}</div>}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <p
          className={cn(
            "px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider",
            darkSidebar ? "text-slate-500" : "text-[var(--muted-foreground)]"
          )}
        >
          {navLabel}
        </p>
        <Suspense fallback={<NavFallback items={navItems} dark={darkSidebar} />}>
          <NavList
            items={navItems}
            basePath={basePath}
            dark={darkSidebar}
            accentColor={accentColor}
            onNavigate={() => setMobileOpen(false)}
          />
        </Suspense>
      </div>

      {sidebarFooter && (
        <div
          className={cn(
            "p-3 border-t",
            darkSidebar ? "border-white/10" : "border-[var(--border)]"
          )}
        >
          {sidebarFooter}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--surface)] text-[var(--foreground)]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 z-30 border-r",
          darkSidebar ? "border-white/10" : "border-[var(--border)]"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-72 h-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "absolute top-3.5 right-3 rounded-lg p-1.5 z-10",
                darkSidebar
                  ? "text-slate-400 hover:bg-white/10"
                  : "text-slate-500 hover:bg-[var(--surface-muted)]"
              )}
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 border-b border-[var(--border)] bg-white/85 backdrop-blur-md">
          <Container size="full" className="h-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-lg p-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)]"
                aria-label="Open sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base font-semibold tracking-[-0.01em] text-[var(--foreground)] truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-[var(--muted-foreground)] truncate hidden sm:block">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">{headerActions}</div>
          </Container>
        </header>

        <main className="flex-1 py-6">
          <Container size="full">{children}</Container>
        </main>
      </div>
    </div>
  );
}
