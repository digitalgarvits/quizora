import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Clock, Headphones, Mic, PenTool } from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { SubpageHero } from "@/components/marketing/SubpageHero";
import { PTE_MODULES } from "@/data/marketing";

const PTE_EXAM_FACTS = [
  { label: "Exam Format", value: "Computer-Delivered", note: "Single integrated session" },
  { label: "Skill Areas", value: "4 Core Modules", note: "Speaking, Writing, Reading, Listening" },
  { label: "Practice Mode", value: "Question-Wise", note: "Drill individual weak task types" },
  { label: "Mock Tests", value: "Timed Practice", note: "Realistic pacing & review" },
];

export default function PtePage() {
  return (
    <PublicPageShell>
      <SubpageHero
        breadcrumb="PTE Academic Engine"
        eyebrow="Built for PTE Coaching Institutes"
        title="Deliver Complete PTE Academic Mock Tests Under Your Brand."
        description="License our computer-based PTE engine covering Speaking, Writing, Reading, and Listening so your institute can assign drills and track student scores."
        actions={
          <>
            <Link
              href="/login?role=institute&mode=register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8]"
            >
              Register Your Institute
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-slate-50"
            >
              View Institute Plans
            </Link>
          </>
        }
      />

      {/* Quick Facts */}
      <section className="py-10 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {PTE_EXAM_FACTS.map((fact) => (
            <div key={fact.label} className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-4">
              <p className="text-xs text-[#64748B]">{fact.label}</p>
              <p className="text-lg font-bold text-[#0B1F4D] mt-1">{fact.value}</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">{fact.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Four PTE Modules */}
      <section id="modules" className="py-14 lg:py-18 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Complete Task Coverage
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              PTE Speaking, Writing, Reading &amp; Listening
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PTE_MODULES.map((mod) => {
              const Icon =
                mod.key === "speaking"
                  ? Mic
                  : mod.key === "writing"
                  ? PenTool
                  : mod.key === "reading"
                  ? BookOpen
                  : Headphones;
              return (
                <div
                  key={mod.key}
                  className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-10 w-10 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0B1F4D]">{mod.title}</h3>
                      <p className="text-[11px] text-[#64748B]">{mod.items.length} task types</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs text-[#172033] flex-1">
                    {mod.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 py-2 font-medium"
                      >
                        <Check className="h-3.5 w-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coaching Callout */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 rounded-2xl bg-[#0B1F4D] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-200">
              <Clock className="h-3.5 w-3.5" /> Ready for Exam Day
            </span>
            <h2 className="text-2xl font-bold">Launch PTE Mock Tests for Your Batches</h2>
            <p className="text-sm text-blue-100/85">
              Register your coaching institute, get approved, and give your students full PTE
              Academic mock tests inside your own branded portal.
            </p>
          </div>
          <Link
            href="/login?role=institute&mode=register"
            className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4D] hover:bg-blue-50"
          >
            Register Institute <ArrowRight className="h-4 w-4 text-[#3157C8]" />
          </Link>
        </div>
      </section>
    </PublicPageShell>
  );
}
