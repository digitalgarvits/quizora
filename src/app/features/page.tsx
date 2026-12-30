"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  GraduationCap,
  Headphones,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { cn } from "@/lib/utils";

const SKILL_BARS = [
  { label: "Listening", score: "7.5", pct: 82, note: "Strong form & note accuracy" },
  { label: "Reading", score: "7.0", pct: 76, note: "Practice True/False/Not Given" },
  { label: "Writing", score: "6.5", pct: 68, note: "Demo feedback rubric preview" },
  { label: "Speaking", score: "7.0", pct: 74, note: "Demo fluency checklist preview" },
];

export default function FeaturesPage() {
  const [runnerTab, setRunnerTab] = useState<"ielts" | "pte">("ielts");

  return (
    <PublicPageShell>
      {/* 1. Split Hero with Dashboard Visual */}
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
            <span className="text-[#3157C8]">Platform Features</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E0F5] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3157C8]">
                <Layers className="h-3.5 w-3.5" />
                Quizora Platform Capabilities
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1F4D]">
                Every Tool Needed for Modern{" "}
                <span className="text-[#3157C8]">IELTS &amp; PTE</span> Testing.
              </h1>
              <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-xl">
                From a calm computer-delivered exam runner to a teacher-friendly test builder and
                skill-wise reporting—Quizora keeps everything organized in one workspace.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/login?role=institute&mode=register"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors"
                >
                  Register Your Institute
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-slate-50 transition-colors"
                >
                  View Institute Plans
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border-2 border-white bg-white shadow-[0_22px_50px_-22px_rgba(11,31,77,0.28)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/quizora-hero-laptop.jpg"
                  alt="Quizora platform dashboard preview on laptop"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div className="hidden sm:flex items-center gap-2.5 rounded-xl bg-[#0B1F4D] text-white px-4 py-2.5 shadow-lg absolute -bottom-4 left-5">
                <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
                <span className="text-xs font-semibold">IELTS &amp; PTE Ready · Multi-Tenant</span>
              </div>
            </div>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-10 pt-6 border-t border-[#DCE6F7] flex flex-wrap gap-2">
            {[
              { label: "Exam Runner", href: "#exam-runner" },
              { label: "Teacher Test Studio", href: "#test-builder" },
              { label: "Analytics & Reports", href: "#analytics" },
              { label: "Three-Portal Architecture", href: "#portals" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg border border-[#D4E0F5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F4D] hover:border-[#3157C8] hover:text-[#3157C8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Exam Runner Preview */}
      <section id="exam-runner" className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Computer-Delivered Interface
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1F4D]">
              Practise Like the Real Examination.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              Give students a distraction-free test screen built specifically around IELTS and PTE
              pacing—with live countdown timer, Part 1–4 navigator, and instant submission records.
            </p>
            <ul className="space-y-2.5 text-sm text-[#334155]">
              {[
                "Full-length IELTS & PTE mock exams",
                "Sectional & question-wise practice drills",
                "Audio playback bar with speed control",
                "Map / diagram picture labelling & inline blanks",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A36A] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE6F7] bg-[#F5F8FF] p-3 shadow-[0_14px_34px_-20px_rgba(11,31,77,0.18)]">
              <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
                <div className="border-b border-[#E5EAF1] bg-[#F8FAFC] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-white p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setRunnerTab("ielts")}
                      className={cn(
                        "rounded-md px-3.5 py-1.5 transition-colors cursor-pointer",
                        runnerTab === "ielts"
                          ? "bg-[#3157C8] text-white"
                          : "text-[#64748B] hover:text-[#0B1F4D]"
                      )}
                    >
                      IELTS Mock Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setRunnerTab("pte")}
                      className={cn(
                        "rounded-md px-3.5 py-1.5 transition-colors cursor-pointer",
                        runnerTab === "pte"
                          ? "bg-[#3157C8] text-white"
                          : "text-[#64748B] hover:text-[#0B1F4D]"
                      )}
                    >
                      PTE Mock Preview
                    </button>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#0B1F4D]">
                    <Clock className="h-3.5 w-3.5 text-[#3157C8]" />
                    {runnerTab === "ielts" ? "58:42" : "44:15"}
                  </span>
                </div>

                {runnerTab === "ielts" ? (
                  <div className="p-5 grid sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-7 rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-4 space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#3157C8]">
                        IELTS Academic · Reading Passage 2
                      </span>
                      <p className="text-xs font-bold text-[#0B1F4D]">
                        Urban Green Corridors and City Microclimates
                      </p>
                      <p className="text-[11px] text-[#64748B] leading-relaxed">
                        Recent urban planning studies indicate that interconnected tree-lined
                        corridors measurably lower afternoon temperatures compared with isolated
                        city parks.
                      </p>
                    </div>
                    <div className="sm:col-span-5 rounded-xl border border-[#E5EAF1] bg-white p-4 space-y-2.5">
                      <p className="text-xs font-bold text-[#0B1F4D]">Q14 · True / False / NG</p>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="rounded-lg border border-[#3157C8] bg-[#EFF3FC] px-3 py-1.5 font-semibold text-[#3157C8]">
                          TRUE
                        </div>
                        <div className="rounded-lg border border-[#E5EAF1] px-3 py-1.5 text-[#64748B]">
                          FALSE
                        </div>
                        <div className="rounded-lg border border-[#E5EAF1] px-3 py-1.5 text-[#64748B]">
                          NOT GIVEN
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 grid sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-7 rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-4 space-y-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#3157C8]">
                        PTE Academic · Speaking: Read Aloud
                      </span>
                      <p className="text-[11px] text-[#172033] leading-relaxed">
                        &ldquo;Modern language labs combine structured audio prompts with visual
                        timing cues so candidates build calm, consistent delivery.&rdquo;
                      </p>
                      <div className="flex justify-between text-[11px] pt-1">
                        <span className="text-[#64748B]">Prep timer: 40 sec</span>
                        <span className="font-semibold text-[#16A36A]">Demo Prompt</span>
                      </div>
                    </div>
                    <div className="sm:col-span-5 rounded-xl border border-[#E5EAF1] bg-white p-4 space-y-2 text-[11px]">
                      <p className="text-xs font-bold text-[#0B1F4D]">Task Queue</p>
                      <div className="flex justify-between rounded-lg bg-[#ECFDF5] px-2.5 py-1.5 font-semibold text-[#16A36A]">
                        <span>Read Aloud</span>
                        <span>Done</span>
                      </div>
                      <div className="flex justify-between rounded-lg bg-[#EFF3FC] px-2.5 py-1.5 font-semibold text-[#3157C8]">
                        <span>Repeat Sentence</span>
                        <span>Active</span>
                      </div>
                      <div className="flex justify-between rounded-lg bg-[#F5F7FA] px-2.5 py-1.5 text-[#64748B]">
                        <span>Write From Dictation</span>
                        <span>Next</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Teacher Test Studio Spotlight */}
      <section id="test-builder" className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Unified Teacher Test Studio
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Build, Edit, Delete &amp; Assign Tests in Minutes.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Headphones,
                title: "Audio & Blanks",
                desc: "Attach MP3 recordings and build inline form/note completion questions with synonym answer keys.",
              },
              {
                icon: ImageIcon,
                title: "Maps & Pictures",
                desc: "Upload floor plans or diagrams for IELTS Part 2 map labelling and visual MCQ questions.",
              },
              {
                icon: UserCheck,
                title: "Targeted Assignments",
                desc: "Assign any test to an entire batch or search and select specific individual students.",
              },
              {
                icon: FileSpreadsheet,
                title: "Reports & CSV Export",
                desc: "Review submission breakdowns, score distributions, and export spreadsheet reports in one click.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-3">
                  <span className="h-10 w-10 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-sm font-bold text-[#0B1F4D]">{item.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Performance & Evaluation Preview */}
      <section id="analytics" className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 rounded-2xl border border-[#E5EAF1] bg-[#F5F7FA] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[#0B1F4D]">Sample Skill Performance Report</p>
                <p className="text-[11px] text-[#64748B]">IELTS Academic Mock #04</p>
              </div>
              <span className="rounded-full border border-[#E5EAF1] bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#64748B]">
                Demo UI Only
              </span>
            </div>

            <div className="space-y-3.5 rounded-xl border border-[#E5EAF1] bg-white p-4">
              {SKILL_BARS.map((skill) => (
                <div key={skill.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#0B1F4D]">{skill.label}</span>
                    <span className="font-bold text-[#3157C8] tabular-nums">Demo: {skill.score}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EEF2F6] overflow-hidden">
                    <div className="h-full rounded-full bg-[#3157C8]" style={{ width: `${skill.pct}%` }} />
                  </div>
                  <p className="text-[11px] text-[#64748B]">{skill.note}</p>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-[#FFFBEB] p-3 text-[11px] text-[#92400E]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#E5A12B]" />
              <span>
                Writing and Speaking feedback views are demo UI previews only. Automated or faculty
                evaluation connects in the backend phase.
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Analytics &amp; Evaluation
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1F4D]">
              Understand Your Performance. Improve Your Score.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              Every completed test feeds structured skill breakdowns so students know what to
              revise next and trainers can monitor batch readiness.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {[
                { icon: BarChart3, label: "Skill-wise accuracy charts" },
                { icon: CheckCircle2, label: "Instant answer key review" },
                { icon: Clock, label: "Time taken per mock exam" },
                { icon: FileSpreadsheet, label: "Downloadable CSV reports" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-2.5 rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] px-3.5 py-2.5 text-xs font-semibold text-[#0B1F4D]">
                    <Icon className="h-4 w-4 text-[#3157C8] shrink-0" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Three-Portal Role Architecture */}
      <section id="portals" className="py-16 lg:py-20 bg-[#F5F7FA] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Role-Separated Architecture
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Three Dedicated Workspaces in One Platform
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Building2,
                title: "Institute Admin Portal",
                desc: "Manage students, tuition fees, assigned tests, complaints, results, and custom white-label domain settings.",
                href: "/login?role=institute&mode=register",
                cta: "Register Your Institute",
              },
              {
                icon: GraduationCap,
                title: "Branded Student Experience",
                desc: "Your students log in strictly through accounts you issue — with your logo, colours, and mock tests.",
                href: "/for-institutes",
                cta: "See White-Label Branding",
              },
              {
                icon: ShieldCheck,
                title: "Plan-Based Governance",
                desc: "Every institute account is verified and approved before launch, with features unlocked per purchased plan.",
                href: "/pricing",
                cta: "Compare Institute Plans",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5EAF1] bg-white p-6 flex flex-col justify-between gap-5 hover:border-[#3157C8]/40 transition-colors"
                >
                  <div className="space-y-3">
                    <span className="h-11 w-11 rounded-xl bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-[#0B1F4D]">{item.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3157C8] hover:underline"
                  >
                    {item.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Banner */}
          <div className="rounded-2xl bg-[#0B1F4D] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl font-bold">Ready to See Quizora in Action?</h3>
              <p className="text-sm text-blue-100/85">
                Explore pricing plans or schedule a guided walkthrough for your IELTS &amp; PTE institute.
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
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
