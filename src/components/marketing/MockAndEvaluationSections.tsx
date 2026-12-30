"use client";

import React, { useState } from "react";
import { Check, Clock, AlertCircle } from "lucide-react";
import { MOCK_PLATFORM_POINTS } from "@/data/marketing";
import { cn } from "@/lib/utils";

const SKILL_DEMO_BARS = [
  { label: "Listening", score: "7.5", pct: 82, note: "Strong detail accuracy" },
  { label: "Reading", score: "7.0", pct: 76, note: "Improve True/False/Not Given" },
  { label: "Writing", score: "6.5", pct: 68, note: "Demo feedback checklist" },
  { label: "Speaking", score: "7.0", pct: 74, note: "Demo fluency rubric" },
];

export function MockAndEvaluationSections() {
  const [previewTab, setPreviewTab] = useState<"ielts" | "pte">("ielts");

  return (
    <>
      {/* SECTION 5: Online Mock Test Platform */}
      <section id="mock-platform" className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Online Mock Test Platform
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Practise Like the Real Examination.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
              Deliver authentic, timed English proficiency examinations for both IELTS and PTE
              with clear section pacing and immediate result records.
            </p>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              {MOCK_PLATFORM_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A36A] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive IELTS / PTE Exam Runner Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden shadow-[0_10px_28px_-18px_rgba(23,32,51,0.18)]">
              <div className="border-b border-[#E5EAF1] bg-[#F8FAFC] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-white p-0.5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setPreviewTab("ielts")}
                    className={cn(
                      "rounded-md px-3 py-1 transition-colors cursor-pointer",
                      previewTab === "ielts"
                        ? "bg-[#3157C8] text-white"
                        : "text-[#64748B] hover:text-[#172033]"
                    )}
                  >
                    IELTS Mock Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab("pte")}
                    className={cn(
                      "rounded-md px-3 py-1 transition-colors cursor-pointer",
                      previewTab === "pte"
                        ? "bg-[#3157C8] text-white"
                        : "text-[#64748B] hover:text-[#172033]"
                    )}
                  >
                    PTE Mock Preview
                  </button>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded border border-[#E5EAF1] bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#172033]">
                  <Clock className="h-3.5 w-3.5 text-[#3157C8]" />
                  {previewTab === "ielts" ? "58:42" : "44:15"}
                </span>
              </div>

              {previewTab === "ielts" ? (
                <div className="p-5 grid sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-7 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-4 space-y-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#3157C8]">
                      IELTS Academic · Reading Passage 2
                    </span>
                    <p className="text-xs font-semibold text-[#172033]">
                      Urban Green Corridors and City Microclimates
                    </p>
                    <p className="text-[11px] text-[#64748B] leading-relaxed">
                      Recent urban planning studies indicate that interconnected tree-lined
                      corridors can measurably reduce afternoon surface temperatures compared
                      with isolated public parks...
                    </p>
                  </div>
                  <div className="sm:col-span-5 rounded-lg border border-[#E5EAF1] bg-white p-4 space-y-3">
                    <p className="text-xs font-semibold text-[#172033]">Question 14 · True / False / NG</p>
                    <div className="space-y-2 text-[11px]">
                      <div className="rounded border border-[#3157C8] bg-[#EFF3FC] px-3 py-1.5 font-medium text-[#3157C8]">
                        TRUE
                      </div>
                      <div className="rounded border border-[#E5EAF1] px-3 py-1.5 text-[#64748B]">
                        FALSE
                      </div>
                      <div className="rounded border border-[#E5EAF1] px-3 py-1.5 text-[#64748B]">
                        NOT GIVEN
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 grid sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-7 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-4 space-y-2.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#3157C8]">
                      PTE Academic · Speaking: Read Aloud
                    </span>
                    <p className="text-[11px] text-[#172033] leading-relaxed">
                      &ldquo;Modern language laboratories combine structured audio exercises with
                      clear visual timing cues so candidates build calm, consistent delivery.&rdquo;
                    </p>
                    <div className="flex items-center justify-between pt-2 text-[11px]">
                      <span className="text-[#64748B]">Recording window: 40 sec</span>
                      <span className="font-medium text-[#16A36A]">Demo Prompt</span>
                    </div>
                  </div>
                  <div className="sm:col-span-5 rounded-lg border border-[#E5EAF1] bg-white p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-[#172033]">Task Queue</p>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex justify-between rounded bg-[#ECFDF5] px-2.5 py-1.5 text-[#16A36A] font-medium">
                        <span>Read Aloud</span>
                        <span>Done</span>
                      </div>
                      <div className="flex justify-between rounded bg-[#EFF3FC] px-2.5 py-1.5 text-[#3157C8] font-medium">
                        <span>Repeat Sentence</span>
                        <span>Active</span>
                      </div>
                      <div className="flex justify-between rounded bg-[#F5F7FA] px-2.5 py-1.5 text-[#64748B]">
                        <span>Write From Dictation</span>
                        <span>Next</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Performance and Evaluation */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Demo Performance Scorecard Card */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#172033]">Sample Skill Performance Report</p>
                  <p className="text-[11px] text-[#64748B]">IELTS Academic Mock #04</p>
                </div>
                <span className="rounded border border-[#E5EAF1] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#64748B]">
                  Demo UI Only
                </span>
              </div>

              <div className="space-y-3 rounded-lg border border-[#E5EAF1] bg-white p-4">
                {SKILL_DEMO_BARS.map((skill) => (
                  <div key={skill.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#172033]">{skill.label}</span>
                      <span className="font-semibold text-[#3157C8] tabular-nums">
                        Demo: {skill.score}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded bg-[#EEF2F6] overflow-hidden">
                      <div
                        className="h-full rounded bg-[#3157C8]"
                        style={{ width: `${skill.pct}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[#64748B]">{skill.note}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-[#FFFBEB] p-3 text-[11px] text-[#92400E]">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#E5A12B]" />
                <span>
                  Note: Writing and Speaking evaluation views are demo UI previews only. Automated
                  or faculty scoring workflows will be connected in the backend phase.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Performance &amp; Evaluation
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Understand Your Performance. Improve Your Score.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
              Clear skill-level breakdowns help students and trainers spot patterns quickly across
              every IELTS and PTE mock attempt.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {[
                "Skill-wise performance",
                "Test history",
                "Score tracking",
                "Weak-area identification",
                "Writing feedback (demo UI)",
                "Speaking feedback (demo UI)",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 py-2.5 text-xs font-medium text-[#172033]"
                >
                  <Check className="h-3.5 w-3.5 text-[#16A36A] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
