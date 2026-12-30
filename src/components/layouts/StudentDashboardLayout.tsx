"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { Badge } from "@/components/ui/Badge";
import { DEFAULT_TENANT } from "@/config/tenants";
import { STUDENT_NAV_ITEMS } from "@/config/navigation";
import type { TenantConfig } from "@/types/tenant";
import { DashboardFrame } from "./DashboardFrame";

export interface StudentDashboardLayoutProps {
  tenant?: TenantConfig;
  title?: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export function StudentDashboardLayout({
  tenant = DEFAULT_TENANT,
  title = "Student Workspace",
  subtitle,
  headerActions,
  children,
}: StudentDashboardLayoutProps) {
  return (
    <DashboardFrame
      brandSlot={
        <Link href="/" className="block">
          <QuizoraLogo size="sm" showTagline />
        </Link>
      }
      sidebarMeta={
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--foreground)] truncate">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
            <span className="truncate">{tenant.name}</span>
          </span>
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 font-mono">
            {tenant.shortCode}
          </Badge>
        </div>
      }
      sidebarFooter={
        <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] px-3 py-2 text-xs text-[var(--muted-foreground)]">
          Student Portal · Foundation
        </div>
      }
      navItems={STUDENT_NAV_ITEMS}
      basePath="/student"
      navLabel="Student Portal"
      title={title}
      subtitle={subtitle ?? tenant.name}
      headerActions={headerActions}
      accentColor={tenant.branding.primaryColor}
    >
      {children}
    </DashboardFrame>
  );
}
