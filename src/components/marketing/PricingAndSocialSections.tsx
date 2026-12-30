"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { DEMO_TESTIMONIALS, IELTS_PTE_FAQS } from "@/data/marketing";
import { cn } from "@/lib/utils";

export function PricingAndSocialSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* SECTION 11: Demo Testimonials */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Demo Testimonials (Illustrative Only)
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Built for IELTS &amp; PTE Learners and Educators.
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              These entries are placeholder demo examples and not verified customer reviews.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {DEMO_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded border border-[#3157C8]/25 bg-[#EFF3FC] px-2 py-0.5 text-[10px] font-semibold text-[#3157C8]">
                      {item.exam}
                    </span>
                    <span className="rounded border border-[#E5EAF1] bg-[#F5F7FA] px-2 py-0.5 text-[10px] font-medium text-[#64748B]">
                      Demo Entry
                    </span>
                  </div>
                  <p className="text-sm text-[#172033] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#E5EAF1]">
                  <span className="h-9 w-9 rounded-full bg-[#F5F7FA] border border-[#E5EAF1] text-[#3157C8] text-xs font-semibold flex items-center justify-center shrink-0">
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#172033] truncate">{item.author}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{item.meta}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: FAQ */}
      <section id="faq" className="py-16 lg:py-20 bg-white scroll-mt-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">FAQ</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              IELTS &amp; PTE Platform Questions
            </h2>
          </div>

          <div className="divide-y divide-[#E5EAF1] rounded-xl border border-[#E5EAF1] bg-white">
            {IELTS_PTE_FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[#172033] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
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
                    <div className="px-5 pb-4 text-sm text-[#64748B] leading-relaxed">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
