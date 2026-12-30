"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { Badge } from "@/components/ui/Badge";
import { SUPER_ADMIN_NAV_ITEMS } from "@/config/navigation";
import { DashboardFrame } from "./DashboardFrame";

export interface SuperAdminLayoutProps {
  title?: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export function SuperAdminLayout({
  title = "Super Admin Console",
  subtitle = "Multi-tenant platform operations",
  headerActions,
  children,
}: SuperAdminLayoutProps) {
  return (
    <DashboardFrame
      darkSidebar
      brandSlot={
        <Link href="/" className="block">
          <QuizoraLogo size="sm" dark />
        </Link>
      }
      sidebarMeta={
        <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
            Platform Ops
          </span>
          <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-200 border-indigo-400/20 text-[10px] px-1.5 py-0">
            Super Admin
          </Badge>
        </div>
      }
      sidebarFooter={
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
          Quizora Control Plane · v1.0
        </div>
      }
      navItems={SUPER_ADMIN_NAV_ITEMS}
      basePath="/super-admin"
      navLabel="Platform"
      title={title}
      subtitle={subtitle}
      headerActions={headerActions}
    >
      {children}
    </DashboardFrame>
  );
}
