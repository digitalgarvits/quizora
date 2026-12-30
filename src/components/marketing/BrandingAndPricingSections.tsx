"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Globe } from "lucide-react";
import { BRANDED_COACHING_PORTALS, PRICING_CATEGORIES } from "@/data/marketing";
import { cn } from "@/lib/utils";

type PricingTab = keyof typeof PRICING_CATEGORIES;

export function BrandingAndPricingSections() {
  const [pricingTab, setPricingTab] = useState<PricingTab>("ielts");
  const tiers = PRICING_CATEGORIES[pricingTab];

  return (
    <>
      {/* SECTION 9: Custom Institute Branding */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              White-Label Coaching Portals
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Your Institute. Your Students. Your Own Branded Platform.
            </h2>
            <p className="mt-2 text-[15px] text-[#64748B]">
              Each IELTS and PTE coaching institute operates its own branded portal with separate
              students, batches, tests, colours, logo, and subdomain.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {BRANDED_COACHING_PORTALS.map((portal) => (
              <div
                key={portal.id}
                className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden"
              >
                <div className="border-b border-[#E5EAF1] bg-[#F8FAFC] px-4 py-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#172033]">
                    <Globe className="h-3.5 w-3.5 text-[#64748B]" />
                    {portal.subdomain}
                  </span>
                  <span className="text-[10px] font-medium text-[#64748B]">Dedicated Subdomain</span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-10 w-10 rounded-lg text-white text-xs font-bold flex items-center justify-center shrink-0"
                      style={{ backgroundColor: portal.primaryColor }}
                    >
                      {portal.initials}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#172033]">{portal.name}</h3>
                      <p className="text-xs text-[#64748B]">{portal.tagline}</p>
                    </div>
                  </div>

                  <div
                    className="rounded-lg border border-[#E5EAF1] p-4 space-y-2.5"
                    style={{ backgroundColor: portal.softBg }}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#172033]">Active Exam Catalogue</span>
                      <span className="font-semibold" style={{ color: portal.primaryColor }}>
                        {portal.tests}
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {portal.sampleTracks.map((track) => (
                        <div
                          key={track}
                          className="rounded-md border border-[#E5EAF1] bg-white px-3 py-2 text-[11px] font-medium text-[#172033]"
                        >
                          {track}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span>{portal.students} enrolled students</span>
                    <span className="font-medium text-[#172033]">Custom Logo &amp; Theme</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Pricing (IELTS / PTE / Institute Software) */}
      <section id="pricing" className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
                Illustrative Dummy Pricing
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
                Plans for Students &amp; Coaching Institutes
              </h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Example pricing tiers displayed for product preview only—no live payment checkout.
              </p>
            </div>

            <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-1 self-start">
              {(
                [
                  { key: "ielts", label: "IELTS Preparation" },
                  { key: "pte", label: "PTE Preparation" },
                  { key: "institute", label: "Institute Software" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setPricingTab(tab.key)}
                  className={cn(
                    "rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer",
                    pricingTab === tab.key
                      ? "bg-[#3157C8] text-white"
                      : "text-[#475569] hover:text-[#172033]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  "rounded-xl bg-white p-6 flex flex-col border",
                  tier.featured
                    ? "border-[#3157C8] ring-1 ring-[#3157C8]/20"
                    : "border-[#E5EAF1]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#172033]">{tier.name}</h3>
                  {tier.featured && (
                    <span className="rounded border border-[#3157C8]/25 bg-[#EFF3FC] px-2 py-0.5 text-[10px] font-semibold text-[#3157C8]">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#64748B]">{tier.desc}</p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-3xl font-semibold text-[#172033] tabular-nums">
                    {tier.price}
                  </span>
                  {tier.period && <span className="text-xs text-[#64748B]">{tier.period}</span>}
                </div>
                <p className="text-[11px] text-[#64748B] mt-0.5">Illustrative pricing</p>

                <ul className="mt-5 pt-5 border-t border-[#E5EAF1] space-y-2.5 text-sm text-[#475569] flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#16A36A] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.href}
                  className={cn(
                    "mt-6 w-full rounded-lg py-2.5 text-center text-sm font-semibold transition-colors",
                    tier.featured
                      ? "bg-[#3157C8] text-white hover:bg-[#2646A8]"
                      : "border border-[#E5EAF1] bg-white text-[#172033] hover:bg-[#F5F7FA]"
                  )}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
