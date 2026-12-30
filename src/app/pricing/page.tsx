"use client";

import React, { useEffect, useState } from "react";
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
import { INITIAL_SUBSCRIPTION_PLANS } from "@/data/platform-seed";
import { loadPlans } from "@/lib/platform-store";
import type { SubscriptionPlanDef } from "@/types/platform";
import { cn } from "@/lib/utils";

const PRICING_FAQS = [
  {
    q: "Can individual students purchase a plan directly from Quizora?",
    a: "No. Quizora licenses white-label examination software exclusively to coaching institutes. Once approved by Super Admin, each institute purchases a plan and adds/manages its own students inside its branded portal.",
  },
  {
    q: "Are both IELTS and PTE included in every Institute plan?",
    a: "Yes. Every plan created by Quizora supports IELTS Academic, IELTS General Training, and PTE Academic mock tests, batches, student fee tracking, and complaints.",
  },
  {
    q: "How do subdomain and custom domain branding work?",
    a: "Plans with Subdomain enabled let you launch on yourinstitute.quizora.com. Plans with Custom Domain enabled let you connect your own web address (e.g., portal.youracademy.com) with your logo and brand colours.",
  },
  {
    q: "Are these live prices or demo figures?",
    a: "Prices shown are pulled from the Super Admin plan catalog for demonstration purposes. No live billing or payment checkout is active in Step 1.",
  },
  {
    q: "What happens after our institute registers?",
    a: "Your institute signup enters a Super Admin approval queue. Once approved, you unlock your white-label portal with the exact limits and features of your purchased plan.",
  },
];

function computePrice(monthly: number, annual: boolean): { display: string; note?: string } {
  if (!annual) return { display: `$${monthly}` };
  const discounted = Math.round(monthly * 0.8);
  const saved = (monthly - discounted) * 12;
  return {
    display: `$${discounted}`,
    note: `Billed $${discounted * 12}/yr (save $${saved}/yr)`,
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
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(
    INITIAL_SUBSCRIPTION_PLANS.filter((p) => p.status === "Active")
  );
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const active = loadPlans().filter((p) => p.status === "Active");
      if (active.length > 0) setPlans(active);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <PublicPageShell>
      {/* 1. Centered B2B Institute Pricing Hero */}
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
            <span className="text-[#3157C8]">Institute Plans</span>
          </nav>

          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E0F5] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3157C8]">
              <Sparkles className="h-3.5 w-3.5" />
              B2B Software for Coaching Institutes Only
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1F4D]">
            White-Label SaaS Plans for{" "}
            <span className="text-[#3157C8]">IELTS &amp; PTE Institutes.</span>
          </h1>
          <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-2xl mx-auto">
            We sell Quizora exclusively to coaching institutes. Pick a plan created by our platform
            owner, get approved, and manage all your students, fees, tests, and results under your
            own brand.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 text-xs sm:text-sm font-medium bg-white border border-[#D4E0F5] rounded-xl px-4 py-2 shadow-xs">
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
      </section>

      {/* 2. Elevated Live Institute Plan Cards */}
      <section className="relative z-10 -mt-14 pb-16 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "grid gap-6 items-stretch",
              plans.length === 2 ? "md:grid-cols-2 max-w-4xl mx-auto" : "md:grid-cols-3"
            )}
          >
            {plans.map((plan, idx) => {
              const featured = idx === 1 || (plans.length === 1 && idx === 0);
              const priceInfo = computePrice(plan.priceMonthly, annual);
              return (
                <div
                  key={plan.id}
                  className={cn(
                    "relative rounded-2xl bg-white p-7 flex flex-col justify-between transition-all",
                    featured
                      ? "border-2 border-[#3157C8] shadow-[0_24px_48px_-20px_rgba(49,87,200,0.3)] md:-translate-y-2"
                      : "border border-[#E5EAF1] shadow-[0_12px_30px_-18px_rgba(11,31,77,0.14)]"
                  )}
                >
                  {featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#3157C8] px-3.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <div className="space-y-1.5">
                      <h2 className="text-lg font-bold text-[#0B1F4D]">{plan.name}</h2>
                      <p className="text-xs text-[#64748B]">
                        Up to {plan.maxStudents.toLocaleString()} students ·{" "}
                        {plan.maxTests.toLocaleString()} tests
                      </p>
                    </div>

                    <div className="mt-5 pb-5 border-b border-[#E5EAF1]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-bold tracking-tight text-[#0B1F4D] tabular-nums">
                          {priceInfo.display}
                        </span>
                        <span className="text-xs text-[#64748B]">/ month</span>
                      </div>
                      {priceInfo.note && (
                        <p className="mt-1 text-[11px] font-medium text-[#16A36A]">
                          {priceInfo.note}
                        </p>
                      )}
                    </div>

                    <ul className="mt-5 space-y-2.5 text-xs text-[#334155]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#16A36A] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                      <li className="flex items-start gap-2">
                        <Check
                          className={cn(
                            "h-4 w-4 shrink-0 mt-0.5",
                            plan.customSubdomain ? "text-[#16A36A]" : "text-[#CBD5E1]"
                          )}
                        />
                        <span className={!plan.customSubdomain ? "text-[#94A3B8] line-through" : ""}>
                          Free Quizora Subdomain
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check
                          className={cn(
                            "h-4 w-4 shrink-0 mt-0.5",
                            plan.customDomainAllowed ? "text-[#16A36A]" : "text-[#CBD5E1]"
                          )}
                        />
                        <span
                          className={
                            !plan.customDomainAllowed ? "text-[#94A3B8] line-through" : ""
                          }
                        >
                          Custom Domain (White-Label)
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check
                          className={cn(
                            "h-4 w-4 shrink-0 mt-0.5",
                            plan.analyticsExportsAllowed ? "text-[#16A36A]" : "text-[#CBD5E1]"
                          )}
                        />
                        <span
                          className={
                            !plan.analyticsExportsAllowed ? "text-[#94A3B8] line-through" : ""
                          }
                        >
                          CSV Exports &amp; Analytics
                        </span>
                      </li>
                    </ul>
                  </div>

                  <Link
                    href="/login?role=institute&mode=register"
                    className={cn(
                      "mt-7 w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-colors",
                      featured
                        ? "bg-[#3157C8] text-white hover:bg-[#2646A8]"
                        : "bg-[#F0F5FF] text-[#0B1F4D] border border-[#D4E0F5] hover:bg-[#E1E8FA]"
                    )}
                  >
                    Register Institute
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-center text-xs text-[#64748B]">
            Demo notice: plans sync directly from Super Admin → Plans. No live payment gateway is
            connected yet.
          </p>
        </div>
      </section>

      {/* 3. Feature Comparison Table (Generated dynamically from Super Admin plans) */}
      <section className="py-16 bg-[#F5F7FA] border-y border-[#E5EAF1]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Compare Institute Features
            </h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              Every plan includes IELTS &amp; PTE exam management. Higher tiers unlock scaling limits
              and white-label domain capabilities.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] bg-white overflow-x-auto shadow-xs">
            <table className="w-full text-sm text-left min-w-[600px]">
              <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1]">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} className="px-6 py-4 text-center text-xs font-bold text-[#0B1F4D]">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] text-xs">
                <tr>
                  <td className="px-6 py-3.5 font-medium text-[#172033]">Maximum Students</td>
                  {plans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      <MatrixCell value={p.maxStudents.toLocaleString()} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-[#172033]">Maximum Tests</td>
                  {plans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      <MatrixCell value={p.maxTests.toLocaleString()} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-[#172033]">
                    IELTS &amp; PTE Test Management
                  </td>
                  {plans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      <MatrixCell value={true} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-[#172033]">
                    Student Fees &amp; Complaints Desk
                  </td>
                  {plans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      <MatrixCell value={true} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-[#172033]">
                    Free Subdomain (name.quizora.com)
                  </td>
                  {plans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      <MatrixCell value={p.customSubdomain} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-[#172033]">
                    Custom Domain (portal.youracademy.com)
                  </td>
                  {plans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      <MatrixCell value={Boolean(p.customDomainAllowed)} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium text-[#172033]">
                    CSV Exports &amp; Analytics
                  </td>
                  {plans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      <MatrixCell value={Boolean(p.analyticsExportsAllowed)} />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Trust Highlights */}
      <section className="py-12 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Building2,
              title: "Institute-Only Licensing",
              desc: "We partner directly with coaching centres. You own the relationship with your students.",
            },
            {
              icon: ShieldCheck,
              title: "Super Admin Approval",
              desc: "Every new institute signup is verified and approved before portal access is enabled.",
            },
            {
              icon: Globe,
              title: "White-Label Ready",
              desc: "Upload your logo, pick your brand colours, and launch on your subdomain or custom domain.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <span className="h-9 w-9 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F4D]">{item.title}</h3>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Pricing FAQ */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1F4D] text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#E5EAF1] bg-[#F8FAFC] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#0B1F4D] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#64748B] shrink-0 transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-[#475569] leading-relaxed">{faq.a}</div>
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
