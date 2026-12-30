"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { cn } from "@/lib/utils";

const IELTS_LINKS = [
  { label: "IELTS Overview", href: "/ielts", desc: "Academic & General Training tracks" },
  { label: "Listening", href: "/ielts#modules", desc: "Sections 1–4 & form completion" },
  { label: "Reading", href: "/ielts#modules", desc: "Passages, TFNG & matching headings" },
  { label: "Writing", href: "/ielts#modules", desc: "Task 1 & Task 2 practice library" },
  { label: "Speaking", href: "/ielts#modules", desc: "Parts 1, 2 Cue Card & Part 3" },
  { label: "Sample Listening Mock", href: "/student/listening/ielts-listen-cam-style-1", desc: "Try computer-delivered mock UI" },
];

const PTE_LINKS = [
  { label: "PTE Academic Overview", href: "/pte", desc: "Full computer-based prep structure" },
  { label: "Speaking Tasks", href: "/pte#modules", desc: "Read Aloud, Repeat Sentence, DI" },
  { label: "Writing Tasks", href: "/pte#modules", desc: "Summarize Written Text & Essay" },
  { label: "Reading Tasks", href: "/pte#modules", desc: "FIB, MCQ & Re-order Paragraphs" },
  { label: "Listening Tasks", href: "/pte#modules", desc: "SST, HIW & Write From Dictation" },
];

function DesktopNavLinks() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"ielts" | "pte" | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const linkClass = (href: string) =>
    cn(
      "transition-colors whitespace-nowrap",
      pathname === href
        ? "text-[#3157C8] font-semibold"
        : "text-[#475569] hover:text-[#0B1F4D]"
    );

  return (
    <nav ref={navRef} className="hidden xl:flex items-center gap-5 text-[13px] font-medium">
      <Link href="/" className={linkClass("/")}>
        Home
      </Link>

      {/* IELTS Dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === "ielts" ? null : "ielts"))}
          className={cn(
            "inline-flex items-center gap-1 transition-colors cursor-pointer",
            pathname === "/ielts" || openMenu === "ielts"
              ? "text-[#3157C8] font-semibold"
              : "text-[#475569] hover:text-[#0B1F4D]"
          )}
          aria-expanded={openMenu === "ielts"}
        >
          IELTS
          <ChevronDown
            className={cn("h-3.5 w-3.5 transition-transform", openMenu === "ielts" && "rotate-180")}
          />
        </button>
        {openMenu === "ielts" && (
          <div className="animate-fade-in-up absolute left-0 mt-3 w-72 rounded-xl border border-[#DCE6F7] bg-white p-2 shadow-xl z-50">
            {IELTS_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpenMenu(null)}
                className="block rounded-lg px-3 py-2 hover:bg-[#F0F5FF] transition-colors"
              >
                <p className="text-xs font-semibold text-[#0B1F4D]">{item.label}</p>
                <p className="text-[11px] text-[#64748B]">{item.desc}</p>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* PTE Dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === "pte" ? null : "pte"))}
          className={cn(
            "inline-flex items-center gap-1 transition-colors cursor-pointer",
            pathname === "/pte" || openMenu === "pte"
              ? "text-[#3157C8] font-semibold"
              : "text-[#475569] hover:text-[#0B1F4D]"
          )}
          aria-expanded={openMenu === "pte"}
        >
          PTE
          <ChevronDown
            className={cn("h-3.5 w-3.5 transition-transform", openMenu === "pte" && "rotate-180")}
          />
        </button>
        {openMenu === "pte" && (
          <div className="animate-fade-in-up absolute left-0 mt-3 w-72 rounded-xl border border-[#DCE6F7] bg-white p-2 shadow-xl z-50">
            {PTE_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpenMenu(null)}
                className="block rounded-lg px-3 py-2 hover:bg-[#F0F5FF] transition-colors"
              >
                <p className="text-xs font-semibold text-[#0B1F4D]">{item.label}</p>
                <p className="text-[11px] text-[#64748B]">{item.desc}</p>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Link href="/features" className={linkClass("/features")}>
        Features
      </Link>
      <Link href="/for-institutes" className={linkClass("/for-institutes")}>
        For Institutes
      </Link>
      <Link href="/pricing" className={linkClass("/pricing")}>
        Pricing
      </Link>
      <Link href="/contact" className={linkClass("/contact")}>
        Contact
      </Link>
    </nav>
  );
}

function DesktopNavFallback() {
  return (
    <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#475569]">
      <Link href="/">Home</Link>
      <Link href="/ielts">IELTS</Link>
      <Link href="/pte">PTE</Link>
      <Link href="/features">Features</Link>
      <Link href="/for-institutes">For Institutes</Link>
      <Link href="/pricing">Pricing</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

export function MarketingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF1] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Quizora Home">
          <QuizoraLogo size="md" />
        </Link>

        <Suspense fallback={<DesktopNavFallback />}>
          <DesktopNavLinks />
        </Suspense>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <Link
            href="/login?role=student"
            className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA] transition-colors whitespace-nowrap"
          >
            Student Login
          </Link>
          <Link
            href="/login?role=institute"
            className="rounded-lg border border-[#3157C8]/25 bg-[#EFF3FC] px-3 py-2 text-xs font-medium text-[#3157C8] hover:bg-[#E1E8FA] transition-colors whitespace-nowrap"
          >
            Institute Login
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] transition-colors whitespace-nowrap"
          >
            Book Demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="xl:hidden rounded-lg p-2 text-[#475569] hover:bg-[#F5F7FA] cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E5EAF1] bg-white px-4 sm:px-6 py-4 space-y-4">
          <div className="grid sm:grid-cols-2 gap-1 text-sm font-medium text-[#172033]">
            {[
              { label: "Home", href: "/" },
              { label: "IELTS Preparation", href: "/ielts" },
              { label: "PTE Academic", href: "/pte" },
              { label: "Platform Features", href: "/features" },
              { label: "For Institutes", href: "/for-institutes" },
              { label: "Pricing", href: "/pricing" },
              { label: "Contact & FAQ", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#F0F5FF] hover:text-[#3157C8]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="grid sm:grid-cols-3 gap-2 pt-3 border-t border-[#E5EAF1]">
            <Link
              href="/login?role=student"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-[#E5EAF1] py-2.5 text-center text-xs font-medium text-[#172033]"
            >
              Student Login
            </Link>
            <Link
              href="/login?role=institute"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-[#3157C8]/25 bg-[#EFF3FC] py-2.5 text-center text-xs font-medium text-[#3157C8]"
            >
              Institute Login
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#3157C8] py-2.5 text-center text-xs font-semibold text-white"
            >
              Book Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
