"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Globe,
  Palette,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { BRANDED_COACHING_PORTALS } from "@/data/marketing";
import { cn } from "@/lib/utils";

const INSTITUTE_PILLARS = [
  {
    icon: Users,
    title: "Student & Batch Operations",
    desc: "Keep learners organized across Academic, General, and PTE cohorts effortlessly.",
    items: [
      "Student management & roster",
      "Batch management & schedules",
      "Batch-wise test assignments",
      "Specific individual student assign",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "IELTS & PTE Test Management",
    desc: "Build, edit, duplicate, publish, or remove practice tests whenever trainers need.",
    items: [
      "IELTS question bank",
      "PTE question bank",
      "Unified IELTS & PTE test builder",
      "Audio & map picture attachments",
    ],
  },
  {
    icon: Palette,
    title: "Branding & Performance Analytics",
    desc: "Deliver an independent branded experience backed by clean performance reporting.",
    items: [
      "Custom institute logo & colours",
      "Dedicated institute subdomain",
      "Result management & CSV exports",
      "Skill-wise performance analytics",
    ],
  },
];

const PREVIEW_THEMES = [
  {
    id: "global",
    name: "Global IELTS & PTE",
    initials: "GI",
    subdomain: "global.quizora.com",
    color: "#3157C8",
    soft: "#EFF3FC",
    students: "1,240",
    tests: "42 Active Mocks",
  },
  {
    id: "crown",
    name: "Crown English Prep",
    initials: "CE",
    subdomain: "crown.quizora.com",
    color: "#16A36A",
    soft: "#ECFDF5",
    students: "920",
    tests: "54 Active Mocks",
  },
  {
    id: "horizon",
    name: "Horizon Abroad Hub",
    initials: "HA",
    subdomain: "horizon.quizora.com",
    color: "#0B1F4D",
    soft: "#EEF2F7",
    students: "680",
    tests: "29 Active Mocks",
  },
];

export default function ForInstitutesPage() {
  const [selectedId, setSelectedId] = useState(PREVIEW_THEMES[0].id);
  const preview = PREVIEW_THEMES.find((t) => t.id === selectedId) ?? PREVIEW_THEMES[0];

  return (
    <PublicPageShell>
      {/* 1. Split Hero with Live White-Label Switcher Card */}
      <section className="bg-[#F0F5FF] border-b border-[#DCE6F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] mb-6"
          >
            <Link href="/" className="hover:text-[#0B1F4D]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#3157C8]">For Institutes</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E0F5] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3157C8]">
                <ShieldCheck className="h-3.5 w-3.5" />
                White-Label Coaching Software
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1F4D]">
                Run Your IELTS &amp; PTE Institute{" "}
                <span className="text-[#3157C8]">Under Your Own Brand.</span>
              </h1>
              <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Give students a dedicated branded portal with your logo, colours, and subdomain
                while your trainers create tests, manage batches, and track every result from one
                dashboard.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/institute"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors"
                >
                  Open Institute CMS Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-slate-50 transition-colors"
                >
                  Book a Free Demo
                </Link>
              </div>
            </div>

            {/* Interactive Live Branding Preview */}
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-2xl border-2 border-white bg-white shadow-[0_22px_50px_-22px_rgba(11,31,77,0.28)] overflow-hidden">
                <div className="border-b border-[#E5EAF1] bg-[#F8FAFC] px-4 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#E5EAF1] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0B1F4D]">
                    <Globe className="h-3 w-3" style={{ color: preview.color }} />
                    {preview.subdomain}
                  </span>
                  <span className="text-[10px] font-semibold text-[#16A36A]">Live Preview</span>
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-11 w-11 rounded-xl text-white text-sm font-bold flex items-center justify-center shadow-sm transition-colors"
                        style={{ backgroundColor: preview.color }}
                      >
                        {preview.initials}
                      </span>
                      <div>
                        <p className="text-base font-bold text-[#0B1F4D]">{preview.name}</p>
                        <p className="text-xs text-[#64748B]">Branded Student Portal</p>
                      </div>
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{ backgroundColor: preview.soft, color: preview.color }}
                    >
                      {preview.students} students
                    </span>
                  </div>

                  <div
                    className="rounded-xl border border-[#E5EAF1] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
                    style={{ backgroundColor: preview.soft }}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#0B1F4D]">Welcome to {preview.name}</p>
                      <p className="text-[11px] text-[#475569] mt-0.5">{preview.tests} ready to enroll</p>
                    </div>
                    <span
                      className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors shrink-0"
                      style={{ backgroundColor: preview.color }}
                    >
                      Start Mock Test →
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 text-center text-[11px]">
                    {["IELTS Academic", "IELTS General", "PTE Academic"].map((label) => (
                      <div key={label} className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] py-2 font-medium text-[#172033]">
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Switcher Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="text-[11px] font-medium text-[#64748B]">Switch sample brand:</span>
                {PREVIEW_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedId(t.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer bg-white",
                      selectedId === t.id
                        ? "border-[#0B1F4D] text-[#0B1F4D] shadow-xs"
                        : "border-[#D4E0F5] text-[#64748B] hover:text-[#0B1F4D]"
                    )}
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                    {t.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark Navy Value Strip */}
      <section className="bg-[#0B1F4D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Globe, value: "Subdomain", label: "abc.quizora.com branding" },
            { icon: UserCheck, value: "Granular", label: "Assign batches or 1 student" },
            { icon: ClipboardCheck, value: "IELTS & PTE", label: "Dedicated exam structures" },
            { icon: BarChart3, value: "CSV Reports", label: "Export scores & progress" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-start gap-3">
                <span className="h-10 w-10 rounded-lg bg-white/10 text-blue-200 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-lg font-bold">{stat.value}</p>
                  <p className="text-xs text-blue-200/85 mt-0.5">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Grouped Capabilities Bento */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Complete Institute Toolkit
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Organized Around Your Daily Coaching Operations
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {INSTITUTE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#E5EAF1] bg-[#F5F7FA] p-6 space-y-4"
                >
                  <span className="h-11 w-11 rounded-xl bg-white border border-[#E5EAF1] text-[#3157C8] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B1F4D]">{pillar.title}</h3>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{pillar.desc}</p>
                  </div>
                  <ul className="space-y-2.5 pt-2 border-t border-[#E5EAF1] text-sm text-[#172033]">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-[#16A36A] shrink-0" />
                        <span className="text-[13px] font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. White-Label Subdomain Examples */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Branded Portals
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              One Platform, Separate Institute Experiences
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {BRANDED_COACHING_PORTALS.map((portal) => (
              <div key={portal.id} className="rounded-2xl border border-[#E5EAF1] bg-white overflow-hidden">
                <div className="border-b border-[#E5EAF1] bg-[#F8FAFC] px-4 py-2.5 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0B1F4D]">
                    <Globe className="h-3.5 w-3.5 text-[#3157C8]" />
                    {portal.subdomain}
                  </span>
                  <span className="text-[11px] text-[#64748B]">Isolated Tenant</span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-11 w-11 rounded-xl text-white text-sm font-bold flex items-center justify-center shrink-0"
                      style={{ backgroundColor: portal.primaryColor }}
                    >
                      {portal.initials}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0B1F4D]">{portal.name}</h3>
                      <p className="text-xs text-[#64748B]">{portal.tagline}</p>
                    </div>
                  </div>
                  <div className="rounded-xl p-4 border border-[#E5EAF1]" style={{ backgroundColor: portal.softBg }}>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="font-semibold text-[#0B1F4D]">{portal.students} Students</span>
                      <span className="font-bold" style={{ color: portal.primaryColor }}>{portal.tests}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {portal.sampleTracks.map((t) => (
                        <div key={t} className="rounded-lg bg-white border border-[#E5EAF1] px-3 py-2 text-[11px] font-medium text-[#172033]">
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 3-Step Onboarding & Partner CTA */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Launch Your Portal in Three Steps
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { num: "01", title: "Configure Branding", desc: "Add your institute name, logo, colours, and institute code inside Branding Studio." },
                { num: "02", title: "Create Tests & Batches", desc: "Build IELTS & PTE mock tests, add audio/maps, and assign to batches or specific students." },
                { num: "03", title: "Track & Export Results", desc: "Monitor completion rates, review skill analytics, and export CSV reports anytime." },
              ].map((s) => (
                <div key={s.num} className="rounded-2xl border border-[#E5EAF1] bg-[#F5F7FA] p-6 space-y-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#3157C8] text-xs font-bold font-mono text-white">
                    {s.num}
                  </span>
                  <h3 className="text-base font-bold text-[#0B1F4D]">{s.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B1F4D] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                <CheckCircle2 className="h-4 w-4 text-[#34D399]" /> Ready to Go Live
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Partner With Quizora for Your Institute
              </h3>
              <p className="text-sm text-blue-100/85">
                Schedule a demo walkthrough or explore the live Institute CMS right now.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-blue-50"
              >
                Book Free Demo <ArrowRight className="h-4 w-4 text-[#3157C8]" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
