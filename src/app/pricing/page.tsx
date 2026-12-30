"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  Minus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { PRICING_CATEGORIES } from "@/data/marketing";
import { cn } from "@/lib/utils";

type PricingTab = keyof typeof PRICING_CATEGORIES;

interface MatrixRow {
  label: string;
  col1: string | boolean;
  col2: string | boolean;
  col3: string | boolean;
}

const COMPARISON_MATRICES: Record<PricingTab, { headers: [string, string, string]; rows: MatrixRow[] }> = {
  institute: {
    headers: ["Institute Starter", "Institute Growth", "Enterprise Academy"],
    rows: [
      { label: "Active Students", col1: "Up to 100", col2: "Up to 1,000", col3: "Unlimited" },
      { label: "IELTS & PTE Question Banks", col1: true, col2: true, col3: true },
      { label: "Batch & Student Assignments", col1: true, col2: true, col3: true },
      { label: "Custom Institute Logo & Colours", col1: true, col2: true, col3: true },
      { label: "Dedicated Subdomain (abc.quizora.com)", col1: false, col2: true, col3: true },
      { label: "CSV Result Exports & Analytics", col1: "Basic", col2: "Advanced", col3: "Multi-Branch" },
      { label: "Staff / Faculty Accounts", col1: "2 Admins", col2: "10 Admins", col3: "Unlimited" },
      { label: "Onboarding Support", col1: "Email", col2: "Priority", col3: "Dedicated Manager" },
    ],
  },
  ielts: {
    headers: ["IELTS Starter", "IELTS Complete", "IELTS Guided"],
    rows: [
      { label: "Academic & General Training", col1: true, col2: true, col3: true },
      { label: "Listening & Reading Sectionals", col1: true, col2: true, col3: true },
      { label: "Full-Length Timed Mock Tests", col1: "5 Mocks", col2: "20 Mocks", col3: "40 Mocks" },
      { label: "Writing Task 1 & 2 Library", col1: false, col2: true, col3: true },
      { label: "Speaking Cue Card Sets", col1: false, col2: true, col3: true },
      { label: "Demo Feedback Checklist UI", col1: false, col2: false, col3: true },
      { label: "Attempt History & Progress Log", col1: true, col2: true, col3: true },
    ],
  },
  pte: {
    headers: ["PTE Starter", "PTE Complete", "PTE Intensive"],
    rows: [
      { label: "Read Aloud & Repeat Sentence", col1: true, col2: true, col3: true },
      { label: "Fill in the Blanks & Re-order", col1: true, col2: true, col3: true },
      { label: "Full-Length PTE Mock Tests", col1: "5 Mocks", col2: "20 Mocks", col3: "40 Mocks" },
      { label: "Summarize Spoken / Written Text", col1: false, col2: true, col3: true },
      { label: "Write From Dictation Speed Packs", col1: false, col2: false, col3: true },
      { label: "Skill-Wise Score Trend Charts", col1: "Basic", col2: "Detailed", col3: "Detailed" },
      { label: "Timing History per Attempt", col1: true, col2: true, col3: true },
    ],
  },
};

const PRICING_FAQS = [
  {
    q: "Are these live prices or demo figures?",
    a: "All prices and annual discount calculations shown on this page are illustrative dummy figures for product preview purposes only. No live billing or payment checkout is active.",
  },
  {
    q: "Can coaching institutes run both IELTS and PTE on one plan?",
    a: "Yes. Every Institute Software plan supports both IELTS (Academic & General Training) and PTE Academic modules inside one unified management dashboard.",
  },
  {
    q: "What is included with a dedicated subdomain?",
    a: "On Growth and Enterprise plans, institutes can present students with a branded portal address such as abc.quizora.com featuring their own logo, colours, and tests.",
  },
  {
    q: "Can we upgrade as our student batches grow?",
    a: "Yes. Institutes can start with a smaller student limit and move to a higher tier or custom multi-branch setup as enrollments expand.",
  },
];

function computeDisplayPrice(rawPrice: string, annual: boolean): { display: string; annualNote?: string } {
  if (rawPrice === "Custom" || !rawPrice.startsWith("$")) {
    return { display: rawPrice };
  }
  const monthly = Number(rawPrice.replace("$", ""));
  if (Number.isNaN(monthly)) return { display: rawPrice };
  if (!annual) return { display: `$${monthly}` };
  const discounted = Math.round(monthly * 0.8);
  const savedPerYear = (monthly - discounted) * 12;
  return {
    display: `$${discounted}`,
    annualNote: `Billed $${discounted * 12}/yr (save $${savedPerYear}/yr)`,
  };
}

function MatrixCell({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ECFDF5] text-[#16A36A]">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="h-4 w-4 text-[#CBD5E1] inline" />;
  }
  return <span className="text-xs font-semibold text-[#172033]">{value}</span>;
}

export default function PricingPage() {
  const [tab, setTab] = useState<PricingTab>("institute");
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const tiers = PRICING_CATEGORIES[tab];
  const matrix = COMPARISON_MATRICES[tab];

  return (
    <PublicPageShell>
      {/* 1. Centered Executive Pricing Hero */}
      <section className="bg-[#F0F5FF] border-b border-[#DCE6F7] pb-24 pt-12 lg:pt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] mb-5"
          >
            <Link href="/" className="hover:text-[#0B1F4D]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#3157C8]">Pricing</span>
          </nav>

          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E0F5] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3157C8]">
              <Sparkles className="h-3.5 w-3.5" />
              Illustrative Demo Pricing
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1F4D]">
            Simple, Predictable Plans for{" "}
            <span className="text-[#3157C8]">IELTS &amp; PTE.</span>
          </h1>
          <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-2xl mx-auto">
            Choose a plan tailored for your coaching institute or individual exam preparation.
            Figures shown below are illustrative examples for frontend preview—no live billing is active.
          </p>

          {/* Controls: Audience Tabs + Billing Toggle */}
          <div className="mt-8 flex flex-col items-center gap-5">
            <div className="inline-flex flex-wrap justify-center rounded-xl border border-[#D4E0F5] bg-white p-1 shadow-xs gap-1">
              {(
                [
                  { key: "institute", label: "Institute Software" },
                  { key: "ielts", label: "IELTS Preparation" },
                  { key: "pte", label: "PTE Preparation" },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={cn(
                    "rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                    tab === item.key
                      ? "bg-[#0B1F4D] text-white"
                      : "text-[#475569] hover:text-[#0B1F4D]"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={cn(
                  "cursor-pointer transition-colors",
                  !annual ? "text-[#0B1F4D] font-bold" : "text-[#64748B]"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                role="switch"
                aria-checked={annual}
                aria-label="Toggle annual billing"
                onClick={() => setAnnual((v) => !v)}
                className={cn(
                  "relative h-6 w-11 rounded-full transition-colors cursor-pointer",
                  annual ? "bg-[#3157C8]" : "bg-[#CBD5E1]"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                    annual ? "left-[22px]" : "left-0.5"
                  )}
                />
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={cn(
                  "inline-flex items-center gap-2 cursor-pointer transition-colors",
                  annual ? "text-[#0B1F4D] font-bold" : "text-[#64748B]"
                )}
              >
                Annual
                <span className="rounded-full bg-[#ECFDF5] border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-[#16A36A]">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Elevated Pricing Cards overlapping Hero */}
      <section className="relative z-10 -mt-14 pb-16 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {tiers.map((tier) => {
              const priceInfo = computeDisplayPrice(tier.price, annual);
              return (
                <div
                  key={tier.name}
                  className={cn(
                    "relative rounded-2xl bg-white p-7 flex flex-col transition-all",
                    tier.featured
                      ? "border-2 border-[#3157C8] shadow-[0_24px_48px_-20px_rgba(49,87,200,0.3)] md:-translate-y-2"
                      : "border border-[#E5EAF1] shadow-[0_12px_30px_-18px_rgba(11,31,77,0.14)]"
                  )}
                >
                  {tier.featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#3157C8] px-3.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                      Most Popular
                    </span>
                  )}

                  <div className="space-y-1.5">
                    <h2 className="text-lg font-bold text-[#0B1F4D]">{tier.name}</h2>
                    <p className="text-xs text-[#64748B] leading-relaxed min-h-[34px]">
                      {tier.desc}
                    </p>
                  </div>

                  <div className="mt-5 pb-5 border-b border-[#E5EAF1]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold tracking-tight text-[#0B1F4D] tabular-nums">
                        {priceInfo.display}
                      </span>
                      {tier.period && (
                        <span className="text-xs font-medium text-[#64748B]">{tier.period}</span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[11px] font-medium text-[#16A36A] min-h-[16px]">
                      {priceInfo.annualNote ?? "Illustrative demo pricing"}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm text-[#334155] flex-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-0.5 h-4 w-4 rounded-full bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center shrink-0">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        <span className="text-[13px]">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={tier.href}
                    className={cn(
                      "mt-7 w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-colors",
                      tier.featured
                        ? "bg-[#3157C8] text-white hover:bg-[#2646A8]"
                        : "border border-[#E5EAF1] bg-[#F5F7FA] text-[#0B1F4D] hover:bg-[#EBF0F7]"
                    )}
                  >
                    {tier.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Trust Highlights */}
      <section className="py-10 bg-white border-y border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Transparent Demo Structure",
              desc: "Clear tier limits with zero hidden fees for batch assignments or mock exams.",
            },
            {
              icon: Globe,
              title: "Dedicated Institute Branding",
              desc: "Keep students inside your own logo, colour palette, and portal subdomain.",
            },
            {
              icon: Building2,
              title: "Scales Across Branches",
              desc: "Start with one IELTS/PTE cohort and expand smoothly as your institute grows.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="h-10 w-10 rounded-xl bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F4D]">{item.title}</h3>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Full Feature Comparison Matrix */}
      <section className="py-16 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Side-by-Side Comparison
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Compare All{" "}
              {tab === "institute"
                ? "Institute Software"
                : tab === "ielts"
                ? "IELTS Preparation"
                : "PTE Preparation"}{" "}
              Features
            </h2>
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] bg-white overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-xs uppercase tracking-wider text-[#64748B]">
                  <tr>
                    <th className="px-6 py-4 font-semibold min-w-[220px]">Feature</th>
                    <th className="px-6 py-4 font-semibold text-center text-[#0B1F4D]">
                      {matrix.headers[0]}
                    </th>
                    <th className="px-6 py-4 font-semibold text-center text-[#3157C8] bg-[#EFF3FC]/60">
                      {matrix.headers[1]}
                    </th>
                    <th className="px-6 py-4 font-semibold text-center text-[#0B1F4D]">
                      {matrix.headers[2]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF1]">
                  {matrix.rows.map((row) => (
                    <tr key={row.label} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="px-6 py-3.5 text-xs sm:text-sm font-medium text-[#172033]">
                        {row.label}
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <MatrixCell value={row.col1} />
                      </td>
                      <td className="px-6 py-3.5 text-center bg-[#EFF3FC]/30">
                        <MatrixCell value={row.col2} />
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <MatrixCell value={row.col3} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Multi-Branch Custom Banner */}
      <section className="py-14 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0B1F4D] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Multi-Branch Coaching Networks
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Need a Custom Enterprise Setup?
              </h2>
              <p className="text-sm text-blue-100/85">
                Get dedicated onboarding, multi-campus reporting, custom subdomains, and tailored
                student capacity for large IELTS &amp; PTE academies.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-blue-50"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4 text-[#3157C8]" />
              </Link>
              <Link
                href="/for-institutes"
                className="inline-flex items-center rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pricing FAQ */}
      <section className="py-14 bg-[#F5F7FA]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">FAQ</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Pricing Questions
            </h2>
          </div>
          <div className="divide-y divide-[#E5EAF1] rounded-2xl border border-[#E5EAF1] bg-white">
            {PRICING_FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0B1F4D] hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#64748B] shrink-0 transition-transform",
                        open && "rotate-180"
                      )}
                    />
                  </button>
                  {open && (
                    <p className="px-5 pb-4 text-sm text-[#64748B] leading-relaxed">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
