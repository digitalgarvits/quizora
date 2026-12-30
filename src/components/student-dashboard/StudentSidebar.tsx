"use client";

import React from "react";
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Compass,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Trophy,
  User,
  X,
} from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { cn } from "@/lib/utils";

export type StudentMenuKey =
  | "dashboard"
  | "training"
  | "explore"
  | "my-tests"
  | "ranking"
  | "statistics"
  | "profile"
  | "settings"
  | "logout";

interface MenuItem {
  key: StudentMenuKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const MAIN_MENU: MenuItem[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "training", label: "Training", icon: BookOpen },
  { key: "explore", label: "Explore Tests", icon: Compass },
  { key: "my-tests", label: "My Tests", icon: ClipboardCheck },
  { key: "ranking", label: "My Ranking", icon: Trophy },
  { key: "statistics", label: "Statistics", icon: BarChart3 },
];

const ACCOUNT_MENU: MenuItem[] = [
  { key: "profile", label: "Profile", icon: User },
  { key: "settings", label: "Settings", icon: Settings },
  { key: "logout", label: "Logout", icon: LogOut },
];

export interface StudentSidebarProps {
  activeKey: StudentMenuKey;
  onSelect: (key: StudentMenuKey) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  instituteName?: string;
  instituteCode?: string;
}

export function StudentSidebar({
  activeKey,
  onSelect,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  instituteName = "Global IELTS & PTE Academy",
  instituteCode = "GIP2026",
}: StudentSidebarProps) {
  const renderSection = (title: string, items: MenuItem[], isMobile = false) => (
    <div className="space-y-1">
      {(!collapsed || isMobile) && (
        <p className="px-3 mb-2 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
          {title}
        </p>
      )}
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeKey === item.key;
        const isLogout = item.key === "logout";
        return (
          <button
            key={item.key}
            type="button"
            title={collapsed && !isMobile ? item.label : undefined}
            onClick={() => {
              onSelect(item.key);
              if (isMobile) onCloseMobile();
            }}
            className={cn(
              "group relative w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
              collapsed && !isMobile ? "justify-center px-2" : "",
              isActive
                ? "bg-[#EFF3FC] text-[#3157C8]"
                : isLogout
                ? "text-[#64748B] hover:bg-red-50 hover:text-[#DC5555]"
                : "text-[#475569] hover:bg-[#F5F7FA] hover:text-[#172033]"
            )}
          >
            {isActive && (!collapsed || isMobile) && (
              <span
                className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[#3157C8]"
                aria-hidden="true"
              />
            )}
            <Icon
              className={cn(
                "h-4 w-4 shrink-0",
                isActive
                  ? "text-[#3157C8]"
                  : isLogout
                  ? "text-[#64748B] group-hover:text-[#DC5555]"
                  : "text-[#64748B] group-hover:text-[#172033]"
              )}
            />
            {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "hidden md:flex md:flex-col md:fixed md:inset-y-0 md:left-0 z-30 bg-white border-r border-[#E5EAF1] transition-[width] duration-200",
          collapsed ? "md:w-[72px]" : "md:w-[236px]"
        )}
      >
        <div
          className={cn(
            "h-16 flex items-center border-b border-[#E5EAF1] px-4",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          <QuizoraLogo size="sm" iconOnly={collapsed} />
          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#172033] transition-colors cursor-pointer"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {renderSection("Learning", MAIN_MENU)}
          <div className="border-t border-[#E5EAF1] pt-4">
            {renderSection("Account", ACCOUNT_MENU)}
          </div>
        </div>

        {collapsed ? (
          <div className="p-3 border-t border-[#E5EAF1] flex justify-center">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="rounded-lg p-2 text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#172033] transition-colors cursor-pointer"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="p-3 border-t border-[#E5EAF1]">
            <div className="rounded-lg bg-[#F5F7FA] border border-[#E5EAF1] px-3 py-2">
              <p className="text-[11px] font-medium text-[#172033] truncate">{instituteName}</p>
              <p className="text-[10px] font-mono text-[#64748B]">Code: {instituteCode}</p>
            </div>
          </div>
        )}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-[#172033]/40"
          onClick={onCloseMobile}
          role="dialog"
          aria-modal="true"
        >
          <aside
            className="w-[264px] max-w-[85vw] h-full bg-white border-r border-[#E5EAF1] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-4 border-b border-[#E5EAF1] flex items-center justify-between">
              <QuizoraLogo size="sm" showTagline />
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F5F7FA]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
              {renderSection("Learning", MAIN_MENU, true)}
              <div className="border-t border-[#E5EAF1] pt-4">
                {renderSection("Account", ACCOUNT_MENU, true)}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
