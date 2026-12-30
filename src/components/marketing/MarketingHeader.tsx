"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  GraduationCap,
  Headphones,
  Menu,
  Mic,
  X,
} from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { INITIAL_WEBSITE_SETTINGS } from "@/data/platform-seed";
import { loadWebsiteSettings } from "@/lib/platform-store";
import { cn } from "@/lib/utils";

const MAIN_LINKS = [
  { label: "Features", href: "/features" },
  { label: "For Institutes", href: "/for-institutes" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

function DesktopHeaderInner() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"exams" | "login" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerText, setBannerText] = useState<string | null>(
    INITIAL_WEBSITE_SETTINGS.announcementEnabled
      ? INITIAL_WEBSITE_SETTINGS.announcementText
      : null
  );
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const ws = loadWebsiteSettings();
      setBannerText(ws.announcementEnabled && ws.announcementText.trim() ? ws.announcementText : null);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isExamsActive = pathname === "/ielts" || pathname === "/pte";

  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full">
      {/* Announcement Strip (Managed by Super Admin → Settings) */}
      {bannerText && (
        <div className="bg-[#0B1F4D] text-white text-[11px] sm:text-xs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center gap-3 relative">
            <p className="truncate pr-6">
              <span className="font-semibold text-blue-200 mr-1.5">New:</span>
              {bannerText}
            </p>
            <button
              type="button"
              onClick={() => setBannerText(null)}
              className="absolute right-3 sm:right-6 p-1 text-blue-200 hover:text-white cursor-pointer"
              aria-label="Dismiss announcement"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div className="border-b border-[#E5EAF1]/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Left: Brand Logo (replaces redundant "Home" link) */}
          <Link href="/" className="shrink-0" aria-label="Quizora Home">
            <QuizoraLogo size="md" />
          </Link>

          {/* Center: Clean 5-Item Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 text-[13.5px] font-medium"
          >
            {/* Combined Exams Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === "exams" ? null : "exams"))}
                aria-expanded={openMenu === "exams"}
                className={cn(
                  "inline-flex items-center gap-1 rounded-lg px-3 py-2 transition-colors cursor-pointer whitespace-nowrap",
                  isExamsActive || openMenu === "exams"
                    ? "text-[#3157C8] bg-[#EFF3FC]/80 font-semibold"
                    : "text-[#334155] hover:text-[#0B1F4D] hover:bg-[#F5F7FA]"
                )}
              >
                Exams
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-150",
                    openMenu === "exams" && "rotate-180"
                  )}
                />
              </button>

              {openMenu === "exams" && (
                <div className="animate-fade-in-up absolute left-0 mt-2.5 w-[340px] rounded-2xl border border-[#DCE6F7] bg-white p-2.5 shadow-xl shadow-slate-900/10 z-50">
                  <Link
                    href="/ielts"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-start gap-3 rounded-xl p-3 hover:bg-[#F0F5FF] transition-colors"
                  >
                    <span className="h-9 w-9 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center shrink-0">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1F4D]">IELTS Preparation</p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Academic &amp; General Training — L, R, W, S mocks
                      </p>
                    </div>
                  </Link>
                  <Link
                    href="/pte"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-start gap-3 rounded-xl p-3 hover:bg-[#F0F5FF] transition-colors"
                  >
                    <span className="h-9 w-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <Mic className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1F4D]">PTE Academic</p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Computer-delivered Speaking, Writing, Reading &amp; Listening
                      </p>
                    </div>
                  </Link>
                  <div className="mt-1.5 pt-2 border-t border-[#E5EAF1]">
                    <Link
                      href="/for-institutes"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#3157C8] hover:bg-[#EFF3FC] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Headphones className="h-3.5 w-3.5" />
                        See White-Label Institute Tools
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {MAIN_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 transition-colors whitespace-nowrap",
                    active
                      ? "text-[#3157C8] bg-[#EFF3FC]/80 font-semibold"
                      : "text-[#334155] hover:text-[#0B1F4D] hover:bg-[#F5F7FA]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: 2 Crisp Actions (Login Menu + Primary CTA) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === "login" ? null : "login"))}
                aria-expanded={openMenu === "login"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap",
                  openMenu === "login"
                    ? "border-[#3157C8]/40 bg-[#EFF3FC] text-[#3157C8]"
                    : "border-[#E5EAF1] bg-white text-[#172033] hover:bg-[#F5F7FA]"
                )}
              >
                Login
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 text-[#64748B] transition-transform duration-150",
                    openMenu === "login" && "rotate-180 text-[#3157C8]"
                  )}
                />
              </button>

              {openMenu === "login" && (
                <div className="animate-fade-in-up absolute right-0 mt-2.5 w-64 rounded-2xl border border-[#DCE6F7] bg-white p-2 shadow-xl shadow-slate-900/10 z-50">
                  <Link
                    href="/login?role=student"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-start gap-2.5 rounded-xl p-2.5 hover:bg-[#F5F7FA] transition-colors"
                  >
                    <span className="h-8 w-8 rounded-lg bg-[#F5F7FA] border border-[#E5EAF1] text-[#172033] flex items-center justify-center shrink-0">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1F4D]">Student Login</p>
                      <p className="text-[11px] text-[#64748B]">Account issued by your institute</p>
                    </div>
                  </Link>
                  <Link
                    href="/login?role=institute"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-start gap-2.5 rounded-xl p-2.5 hover:bg-[#EFF3FC] transition-colors"
                  >
                    <span className="h-8 w-8 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center shrink-0">
                      <Building2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#0B1F4D]">Institute Login</p>
                      <p className="text-[11px] text-[#64748B]">Manage students &amp; portal</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/login?role=institute&mode=register"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2646A8] transition-colors shadow-xs whitespace-nowrap"
            >
              Register Institute
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden rounded-lg p-2 text-[#334155] hover:bg-[#F5F7FA] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#E5EAF1] bg-white px-4 sm:px-6 py-4 space-y-4 shadow-lg">
          <div className="space-y-1">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
              Exams
            </p>
            <Link
              href="/ielts"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#EFF3FC]"
            >
              <BookOpen className="h-4 w-4 text-[#3157C8]" />
              IELTS Preparation
            </Link>
            <Link
              href="/pte"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#EFF3FC]"
            >
              <Mic className="h-4 w-4 text-teal-600" />
              PTE Academic
            </Link>
          </div>

          <div className="space-y-1 pt-2 border-t border-[#E5EAF1]">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
              Platform
            </p>
            {MAIN_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm font-medium",
                  pathname === item.href
                    ? "bg-[#EFF3FC] text-[#3157C8] font-semibold"
                    : "text-[#172033] hover:bg-[#F5F7FA]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-2 pt-3 border-t border-[#E5EAF1]">
            <Link
              href="/login?role=student"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-[#E5EAF1] py-2.5 text-center text-xs font-semibold text-[#172033]"
            >
              Student Login
            </Link>
            <Link
              href="/login?role=institute"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-[#3157C8]/25 bg-[#EFF3FC] py-2.5 text-center text-xs font-semibold text-[#3157C8]"
            >
              Institute Login
            </Link>
            <Link
              href="/login?role=institute&mode=register"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#3157C8] py-2.5 text-center text-xs font-semibold text-white"
            >
              Register Institute
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF1] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" aria-label="Quizora Home">
          <QuizoraLogo size="md" />
        </Link>
        <div className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#334155]">
          <Link href="/ielts">Exams</Link>
          <Link href="/features">Features</Link>
          <Link href="/for-institutes">For Institutes</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="hidden lg:flex items-center gap-2">
          <Link
            href="/login?role=student"
            className="rounded-lg border border-[#E5EAF1] px-3.5 py-2 text-[13px] font-semibold text-[#172033]"
          >
            Login
          </Link>
          <Link
            href="/login?role=institute&mode=register"
            className="rounded-lg bg-[#3157C8] px-4 py-2 text-[13px] font-semibold text-white"
          >
            Register Institute
          </Link>
        </div>
      </div>
    </header>
  );
}

export function MarketingHeader() {
  return (
    <Suspense fallback={<HeaderFallback />}>
      <DesktopHeaderInner />
    </Suspense>
  );
}
