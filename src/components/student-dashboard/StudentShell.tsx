"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StudentSidebar, type StudentMenuKey } from "./StudentSidebar";
import { StudentTopHeader } from "./StudentTopHeader";
import { useApp } from "@/context/AppContext";
import {
  INITIAL_NOTIFICATIONS,
  STUDENT_PROFILE,
  type NotificationItem,
  type StudentProfile,
} from "@/data/student-dashboard";
import { cn } from "@/lib/utils";

const NAV_ROUTES: Record<Exclude<StudentMenuKey, "logout">, string> = {
  dashboard: "/student",
  training: "/student/training",
  explore: "/student/tests",
  "my-tests": "/student/my-tests",
  ranking: "/student/ranking",
  statistics: "/student/results",
  profile: "/student/profile",
  settings: "/student/settings",
};

export interface StudentShellProps {
  activeKey: StudentMenuKey;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  children: React.ReactNode;
}

export function StudentShell({
  activeKey,
  title,
  subtitle,
  actions,
  searchQuery,
  onSearchChange,
  children,
}: StudentShellProps) {
  const router = useRouter();
  const { institute, currentUser, users, batches, logout, notify } = useApp();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internalSearch, setInternalSearch] = useState("");
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const studentUser = useMemo(
    () =>
      (currentUser && currentUser.role === "student"
        ? currentUser
        : users.find((u) => u.role === "student")) || null,
    [currentUser, users]
  );

  const headerProfile: StudentProfile = useMemo(() => {
    if (!studentUser) return STUDENT_PROFILE;
    const batch = batches.find((b) => b.id === studentUser.batchId);
    return {
      name: studentUser.name,
      email: studentUser.email,
      initials: studentUser.avatarInitials || "ST",
      batch: batch?.name || STUDENT_PROFILE.batch,
      rollNumber: studentUser.rollNumber || STUDENT_PROFILE.rollNumber,
    };
  }, [studentUser, batches]);

  const handleSelectNav = (key: StudentMenuKey) => {
    if (key === "logout") {
      logout();
      notify("Signed out", "Returning to the student login screen.", "info");
      router.push("/login?role=student");
      return;
    }
    const href = NAV_ROUTES[key];
    if (href) {
      router.push(href);
    }
  };

  const handleSearch = (val: string) => {
    if (onSearchChange) {
      onSearchChange(val);
    } else {
      setInternalSearch(val);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172033] overflow-x-hidden">
      <StudentSidebar
        activeKey={activeKey}
        onSelect={handleSelectNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        instituteName={institute.name}
        instituteCode={institute.shortCode}
      />

      <div
        className={cn(
          "flex flex-col min-h-screen transition-[padding-left] duration-200",
          sidebarCollapsed ? "md:pl-[72px]" : "md:pl-[236px]"
        )}
      >
        <StudentTopHeader
          title={title}
          student={headerProfile}
          searchQuery={searchQuery ?? internalSearch}
          onSearchChange={handleSearch}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
          }
          onMarkRead={(id) =>
            setNotifications((prev) =>
              prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
            )
          }
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onProfileAction={handleSelectNav}
        />

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1440px] w-full mx-auto">
          {(subtitle || actions) && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              {subtitle ? (
                <p className="text-xs sm:text-sm text-[#64748B]">{subtitle}</p>
              ) : (
                <span />
              )}
              {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
