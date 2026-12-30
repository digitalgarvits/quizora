"use client";

import React from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { DEFAULT_TENANT } from "@/config/tenants";
import { INSTITUTE_NAV_ITEMS } from "@/config/navigation";
import type { TenantConfig } from "@/types/tenant";
import { DashboardFrame } from "./DashboardFrame";

export interface InstituteDashboardLayoutProps {
  tenant?: TenantConfig;
  title?: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export function InstituteDashboardLayout({
  tenant = DEFAULT_TENANT,
  title = "Institute Dashboard",
  subtitle,
  headerActions,
  children,
}: InstituteDashboardLayoutProps) {
  return (
    <DashboardFrame
      brandSlot={
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <span
            className="h-8 w-8 rounded-lg text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm"
            style={{ backgroundColor: tenant.branding.primaryColor }}
          >
            {tenant.branding.logoText}
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold tracking-[-0.01em] text-[var(--foreground)] truncate">
              {tenant.name}
            </span>
            <span className="block text-[10px] text-[var(--muted-foreground)] truncate font-mono">
              {tenant.domain}
            </span>
          </span>
        </Link>
      }
      sidebarMeta={
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted-foreground)]">
            <Building2 className="h-3.5 w-3.5" />
            Institute CMS
          </span>
          <Badge variant="primary" className="text-[10px] px-1.5 py-0">
            {tenant.plan}
          </Badge>
        </div>
      }
      sidebarFooter={
        <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] px-3 py-2 text-xs text-[var(--muted-foreground)]">
          Powered by <span className="font-semibold text-[var(--foreground)]">Quizora</span>
        </div>
      }
      navItems={INSTITUTE_NAV_ITEMS}
      basePath="/institute"
      navLabel="Institute Management"
      title={title}
      subtitle={subtitle ?? `${tenant.name} · ${tenant.shortCode}`}
      headerActions={headerActions}
      accentColor={tenant.branding.primaryColor}
    >
      {children}
    </DashboardFrame>
  );
}
