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
  Headphones,
  Layers,
  Mic,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { cn } from "@/lib/utils";

type HeroTrack = "whitelabel" | "ielts" | "pte" | "students";

const HERO_TRACK_INFO: Record<
  HeroTrack,
  { label: string; summary: string; cta: string; href: string }
> = {
  whitelabel: {
    label: "White-Label",
    summary: "Launch on your own subdomain or custom domain with your logo and brand colour theme.",
    cta: "See Branding",
    href: "/for-institutes",
  },
  ielts: {
    label: "IELTS Suite",
    summary: "Academic & General Training mock tests across Listening, Reading, Writing & Speaking.",
    cta: "Explore IELTS",
    href: "/ielts",
  },
  pte: {
    label: "PTE Suite",
    summary: "Computer-based drills for Read Aloud, Repeat Sentence, Describe Image, FIB & WFD.",
    cta: "Explore PTE",
    href: "/pte",
  },
  students: {
    label: "Student Ops",
    summary: "Add students, track tuition fees, assign tests, resolve complaints, and view results.",
    cta: "View Features",
    href: "/features",
  },
};

export function EmoduleStyleHome() {
  const [heroTrack, setHeroTrack] = useState<HeroTrack>("whitelabel");
  const activeHero = HERO_TRACK_INFO[heroTrack];

  return (
    <PublicPageShell>
      {/* 1. Asymmetric B2B SaaS Hero */}
      <section className="relative bg-[#F0F5FF] border-b border-[#DCE6F7] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#D4E0F5] px-3.5 py-1 text-xs font-semibold text-[#3157C8]">
                <span className="h-2 w-2 rounded-full bg-[#16A36A]" />
                B2B White-Label Software for Coaching Institutes
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0B1F4D]">
                Launch Your Own{" "}
                <span className="text-[#3157C8]">IELTS &amp; PTE</span> Coaching Platform.
              </h1>

              <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Quizora is built exclusively for coaching institutes. Purchase a plan, connect your
                own domain and logo, and manage all your students, fees, tests, complaints, and
                results under one roof.
              </p>

              {/* Primary B2B CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/login?role=institute&mode=register"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3157C8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors shadow-sm"
                >
                  Register Your Institute
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0B1F4D] hover:bg-slate-50 transition-colors"
                >
                  View Institute Plans
                </Link>
              </div>

              {/* Interactive Capability Selector */}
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
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#EFF3FC] border border-[#3157C8]/20 px-3.5 py-2 text-xs font-semibold text-[#3157C8] hover:bg-[#3157C8] hover:text-white transition-colors"
                  >
                    {activeHero.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  Institute-Only Licensing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  Custom Domain &amp; Branding
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  Manage Unlimited Batches
                </span>
              </div>
            </div>

            {/* Right Layered Photography Collage */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border-2 border-white shadow-[0_24px_60px_-24px_rgba(11,31,77,0.3)] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/quizora-hero-laptop.jpg"
                  alt="Quizora white-label IELTS and PTE institute dashboard"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <div className="hidden sm:flex items-center gap-3 rounded-xl bg-white border border-[#DCE6F7] p-2.5 shadow-xl max-w-[270px] -mt-12 ml-4 relative z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/quizora-students-study.jpg"
                  alt="Institute students taking mock examinations"
                  className="h-14 w-16 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#0B1F4D] truncate">
                    Branded Student Portal
                  </p>
                  <p className="text-[10px] text-[#64748B]">portal.youracademy.com</p>
                </div>
              </div>

              <div className="hidden sm:block absolute -top-4 right-4 rounded-xl bg-[#0B1F4D] text-white px-4 py-3 shadow-lg">
                <p className="text-[10px] uppercase tracking-wider text-blue-200 font-medium">
                  Owner Approved
                </p>
                <p className="text-base font-bold leading-tight mt-0.5">White-Label SaaS</p>
                <p className="text-[10px] text-emerald-300 mt-0.5">Your Logo · Your Students</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Navy Platform Strip */}
      <section className="bg-[#0B1F4D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "B2B Only", label: "Licensed Exclusively to Institutes", icon: Building2 },
            { value: "White-Label", label: "Custom Domain, Logo & Colours", icon: Globe },
            { value: "IELTS & PTE", label: "Dedicated English Exam Engine", icon: Headphones },
            { value: "Full Control", label: "Students, Fees, Tests & Results", icon: Users },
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

      {/* 3. How the Institute-First Model Works */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              How Quizora Works
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1F4D]">
              We Equip Your Institute. You Manage Your Students.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#0B1F4D] bg-[#0B1F4D] text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-blue-200">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                  Step 1 · Institute Onboarding
                </p>
                <h3 className="text-xl font-bold">Register, Get Approved &amp; Choose a Plan</h3>
                <p className="text-sm text-blue-100/90 leading-relaxed">
                  Only coaching institutes can sign up on Quizora. After approval by our Super
                  Admin, select your plan and brand your portal with your logo, colour theme,
                  subdomain, or custom domain.
                </p>
                <ul className="space-y-2 text-sm text-blue-50 pt-2">
                  {[
                    "Features & student limits unlock per purchased plan",
                    "Receive master IELTS & PTE tests from Super Admin",
                    "Connect portal.youracademy.com with zero Quizora branding",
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
                  href="/login?role=institute&mode=register"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-blue-50"
                >
                  Register Institute <ArrowRight className="h-4 w-4 text-[#3157C8]" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  View Plans
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCE6F7] bg-[#F5F8FF] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#3157C8] text-white">
                  <Users className="h-5 w-5" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3157C8]">
                  Step 2 · Student Management
                </p>
                <h3 className="text-xl font-bold text-[#0B1F4D]">
                  Onboard &amp; Manage Every Student Privately
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Students never sign up publicly. Your institute adds students, manages tuition
                  fees, assigns mock tests, resolves complaints, and reviews every student&apos;s
                  scorecard inside your isolated portal.
                </p>
                <ul className="space-y-2 text-sm text-[#172033] pt-2">
                  {[
                    "Add students, organize batches & record fee balances",
                    "View results strictly for students on your institute list",
                    "Receive & resolve student complaints automatically",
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
                  href="/for-institutes"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8]"
                >
                  Explore Institute Tools <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login?role=institute"
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-slate-50"
                >
                  Institute Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Explore Software Modules */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Included in Your Software
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1F4D]">
              Everything Your Coaching Institute Needs
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: BookOpen,
                title: "IELTS Exam Engine",
                desc: "Academic & General modules across Listening, Reading, Writing & Speaking.",
                href: "/ielts",
              },
              {
                icon: Mic,
                title: "PTE Academic Engine",
                desc: "Complete task breakdown for Speaking, Writing, Reading & Listening.",
                href: "/pte",
              },
              {
                icon: Layers,
                title: "Platform Features",
                desc: "See the test builder, fees tracker, complaints queue & result analytics.",
                href: "/features",
              },
              {
                icon: CreditCard,
                title: "Institute Plans",
                desc: "Compare B2B SaaS plans, student capacities & white-label domain features.",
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
                    Learn More{" "}
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Concise Final B2B CTA Band */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0B1F4D] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to Launch Your Branded Exam Portal?
              </h2>
              <p className="text-sm text-blue-100/85">
                Apply for an institute account, get approved by our team, and start onboarding your
                IELTS &amp; PTE students today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/login?role=institute&mode=register"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-blue-50"
              >
                Register Institute <ArrowRight className="h-4 w-4 text-[#3157C8]" />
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
      </section>
    </PublicPageShell>
  );
}
