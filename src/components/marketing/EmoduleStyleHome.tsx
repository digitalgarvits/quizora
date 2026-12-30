"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Globe,
  GraduationCap,
  Headphones,
  Layers,
  Mic,
  ShieldCheck,
} from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { cn } from "@/lib/utils";

type HeroTrack = "ielts-a" | "ielts-g" | "pte" | "institute";

const HERO_TRACK_INFO: Record<
  HeroTrack,
  { label: string; summary: string; cta: string; href: string }
> = {
  "ielts-a": {
    label: "IELTS Academic",
    summary: "Listening, Reading, Writing & Speaking sectional practice plus full mocks.",
    cta: "Explore IELTS",
    href: "/ielts",
  },
  "ielts-g": {
    label: "IELTS General",
    summary: "Everyday Reading passages, letter writing Task 1, essays & Speaking cues.",
    cta: "Explore IELTS",
    href: "/ielts",
  },
  pte: {
    label: "PTE Academic",
    summary: "Practice Read Aloud, Repeat Sentence, Describe Image, FIB, Re-order & WFD.",
    cta: "Explore PTE",
    href: "/pte",
  },
  institute: {
    label: "Coaching Institute",
    summary: "Launch your branded portal with custom logo, subdomain, batches & test builder.",
    cta: "For Institutes",
    href: "/for-institutes",
  },
};

export function EmoduleStyleHome() {
  const [heroTrack, setHeroTrack] = useState<HeroTrack>("ielts-a");
  const activeHero = HERO_TRACK_INFO[heroTrack];

  return (
    <PublicPageShell>
      {/* 1. Asymmetric Flagship Hero */}
      <section className="relative bg-[#F0F5FF] border-b border-[#DCE6F7] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#D4E0F5] px-3.5 py-1 text-xs font-semibold text-[#3157C8]">
                <span className="h-2 w-2 rounded-full bg-[#16A36A]" />
                IELTS &amp; PTE Preparation &amp; White-Label Software
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0B1F4D]">
                The Complete Online Platform for{" "}
                <span className="text-[#3157C8]">IELTS &amp; PTE</span> Success.
              </h1>

              <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Give students computer-delivered mock tests, sectional drills, and clear progress
                tracking—while coaching institutes manage batches, tests, and branding from one
                unified platform.
              </p>

              {/* Interactive Quick Track Selector */}
              <div className="rounded-2xl bg-white border border-[#D4E0F5] p-4 shadow-[0_12px_32px_-16px_rgba(11,31,77,0.18)] space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {(Object.keys(HERO_TRACK_INFO) as HeroTrack[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setHeroTrack(key)}
                      className={cn(
                        "rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-colors cursor-pointer",
                        heroTrack === key
                          ? "bg-[#0B1F4D] text-white"
                          : "bg-[#F5F7FA] text-[#475569] hover:text-[#0B1F4D]"
                      )}
                    >
                      {HERO_TRACK_INFO[key].label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-[#475569] leading-relaxed">{activeHero.summary}</p>
                  <Link
                    href={activeHero.href}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] transition-colors"
                  >
                    {activeHero.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  IELTS Academic &amp; General
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  PTE Academic Tasks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  Branded Subdomains
                </span>
              </div>
            </div>

            {/* Right Layered Photography Collage */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border-2 border-white shadow-[0_24px_60px_-24px_rgba(11,31,77,0.3)] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/quizora-hero-laptop.jpg"
                  alt="Quizora IELTS and PTE online examination dashboard"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="hidden sm:flex items-center gap-3 rounded-xl bg-white border border-[#DCE6F7] p-2.5 shadow-xl max-w-[270px] -mt-12 ml-4 relative z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/quizora-students-study.jpg"
                  alt="Students practising IELTS and PTE"
                  className="h-14 w-16 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#0B1F4D] truncate">Live Exam Interface</p>
                  <p className="text-[10px] text-[#64748B]">Listening · Reading · Writing · Speaking</p>
                </div>
              </div>

              <div className="hidden sm:block absolute -top-4 right-4 rounded-xl bg-[#0B1F4D] text-white px-4 py-3 shadow-lg">
                <p className="text-[10px] uppercase tracking-wider text-blue-200 font-medium">
                  Demo Band Report
                </p>
                <p className="text-xl font-bold leading-tight mt-0.5 tabular-nums">7.5 / 9.0</p>
                <p className="text-[10px] text-emerald-300 mt-0.5">Instant objective tracking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Navy Platform Strip */}
      <section className="bg-[#0B1F4D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "IELTS & PTE", label: "Dedicated English Exam Focus", icon: Headphones },
            { value: "4 Modules", label: "Listening, Reading, Writing, Speaking", icon: Layers },
            { value: "White-Label", label: "Custom Logo, Colour & Subdomain", icon: Globe },
            { value: "3 Portals", label: "Student, Institute & Super Admin", icon: Building2 },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-start gap-3">
                <span className="h-10 w-10 rounded-lg bg-white/10 text-blue-200 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-lg font-bold tracking-tight">{stat.value}</p>
                  <p className="text-xs text-blue-200/90 mt-0.5">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Choose Your Experience */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Two Experiences. One Platform.
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1F4D]">
              Designed for Students and Coaching Institutes
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#DCE6F7] bg-[#F5F8FF] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157C8] text-white">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-bold text-[#0B1F4D]">For IELTS &amp; PTE Students</h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Practise in a calm computer-delivered exam workspace with timed sectional drills,
                  full-length mock tests, and instant answer keys.
                </p>
                <ul className="space-y-2 text-sm text-[#172033] pt-2">
                  {[
                    "Explore IELTS Academic, General & PTE mock tests",
                    "Track score history and weak-area progress charts",
                    "Attempt exams smoothly on desktop, tablet, or mobile",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#16A36A] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/student"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8]"
                >
                  Open Student Portal <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login?role=student"
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-slate-50"
                >
                  Student Login
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0B1F4D] bg-[#0B1F4D] text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-blue-200">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-bold">For Coaching Institutes</h3>
                <p className="text-sm text-blue-100/90 leading-relaxed">
                  Launch a white-label IELTS &amp; PTE portal under your own logo, brand colour,
                  and subdomain—manage batches, build tests, and monitor results effortlessly.
                </p>
                <ul className="space-y-2 text-sm text-blue-50 pt-2">
                  {[
                    "Create, edit, duplicate & delete IELTS and PTE tests anytime",
                    "Assign exams to entire batches or specific students",
                    "Custom institute branding with dedicated subdomain URLs",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#34D399] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/for-institutes"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-blue-50"
                >
                  Explore Institute Software <ArrowRight className="h-4 w-4 text-[#3157C8]" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Book Free Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Explore Dedicated Pages Directory */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Explore Quizora
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1F4D]">
              Dedicated Pages for Every Module &amp; Team
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: BookOpen,
                title: "IELTS Preparation",
                desc: "Academic vs General comparison, 4 modules & sample Listening mock.",
                href: "/ielts",
              },
              {
                icon: Mic,
                title: "PTE Academic",
                desc: "Complete task breakdown across Speaking, Writing, Reading & Listening.",
                href: "/pte",
              },
              {
                icon: Layers,
                title: "Platform Features",
                desc: "Interactive mock test runner preview, reports & 3-role architecture.",
                href: "/features",
              },
              {
                icon: CreditCard,
                title: "Plans & Pricing",
                desc: "Illustrative tiers for coaching institutes, IELTS & PTE students.",
                href: "/pricing",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group rounded-xl border border-[#E5EAF1] bg-white p-6 hover:border-[#3157C8]/40 hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="h-10 w-10 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-bold text-[#0B1F4D] group-hover:text-[#3157C8] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">{card.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3157C8]">
                    Visit Page <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Concise Final CTA Band */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0B1F4D] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to Launch Your IELTS &amp; PTE Portal?
              </h2>
              <p className="text-sm text-blue-100/85">
                Schedule a walkthrough for your coaching institute or sign in as a student to try
                our mock tests.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-blue-50"
              >
                Book Free Demo <ArrowRight className="h-4 w-4 text-[#3157C8]" />
              </Link>
              <Link
                href="/login?role=student"
                className="inline-flex items-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Student Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
