"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  CheckCheck,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
} from "lucide-react";
import type { NotificationItem, StudentProfile } from "@/data/student-dashboard";
import { cn } from "@/lib/utils";

export interface StudentTopHeaderProps {
  title: string;
  student: StudentProfile;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkRead: (id: string) => void;
  onOpenMobileMenu: () => void;
  onProfileAction: (action: "profile" | "settings" | "logout") => void;
}

export function StudentTopHeader({
  title,
  student,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onMarkRead,
  onOpenMobileMenu,
  onProfileAction,
}: StudentTopHeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(target)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#E5EAF1]">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="md:hidden rounded-lg p-2 text-[#64748B] hover:bg-[#F5F7FA] cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-[#172033] truncate">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          {/* Top Header Search */}
          <div className="relative hidden sm:block w-56 lg:w-64">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tests or subjects..."
              aria-label="Search tests or subjects"
              className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] pl-9 pr-3 text-sm text-[#172033] placeholder:text-[#64748B] focus:bg-white focus:outline-none focus:border-[#3157C8] focus:ring-2 focus:ring-[#3157C8]/15 transition-colors"
            />
          </div>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v);
                setProfileOpen(false);
              }}
              className={cn(
                "relative inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                notifOpen
                  ? "border-[#3157C8]/30 bg-[#EFF3FC] text-[#3157C8]"
                  : "border-[#E5EAF1] bg-white text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#172033]"
              )}
              aria-label={`Notifications (${unreadCount} unread)`}
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#DC5555]" />
              )}
            </button>

            {notifOpen && (
              <div className="animate-fade-in-up absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-[#E5EAF1] bg-white shadow-lg overflow-hidden z-40">
                <div className="px-4 py-3 border-b border-[#E5EAF1] flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#172033]">
                    Notifications {unreadCount > 0 && `(${unreadCount})`}
                  </p>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#3157C8] hover:underline cursor-pointer"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="divide-y divide-[#E5EAF1] max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => onMarkRead(n.id)}
                      className={cn(
                        "w-full text-left px-4 py-3 hover:bg-[#F5F7FA] transition-colors cursor-pointer",
                        n.unread ? "bg-[#EFF3FC]/50" : "bg-white"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-[#172033]">{n.title}</p>
                        <span className="text-[10px] text-[#64748B] shrink-0">{n.timeAgo}</span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-1">{n.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <span className="hidden sm:block h-5 w-px bg-[#E5EAF1]" aria-hidden="true" />

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((v) => !v);
                setNotifOpen(false);
              }}
              className="flex items-center gap-2.5 rounded-lg px-2 py-1 hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <span className="h-8 w-8 rounded-full bg-[#3157C8] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {student.initials}
              </span>
              <span className="hidden sm:flex flex-col text-left leading-tight">
                <span className="text-xs font-semibold text-[#172033]">{student.name}</span>
                <span className="text-[11px] text-[#64748B]">{student.rollNumber}</span>
              </span>
              <ChevronDown className="hidden sm:block h-4 w-4 text-[#64748B]" />
            </button>

            {profileOpen && (
              <div className="animate-fade-in-up absolute right-0 mt-2 w-56 rounded-xl border border-[#E5EAF1] bg-white shadow-lg py-1.5 z-40">
                <div className="px-3.5 py-2 border-b border-[#E5EAF1]">
                  <p className="text-xs font-semibold text-[#172033]">{student.name}</p>
                  <p className="text-[11px] text-[#64748B] truncate">{student.email}</p>
                </div>
                <div className="p-1 space-y-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onProfileAction("profile");
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
                  >
                    <User className="h-3.5 w-3.5 text-[#64748B]" />
                    My Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onProfileAction("settings");
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
                  >
                    <Settings className="h-3.5 w-3.5 text-[#64748B]" />
                    Settings
                  </button>
                </div>
                <div className="p-1 border-t border-[#E5EAF1]">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onProfileAction("logout");
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#DC5555] hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
