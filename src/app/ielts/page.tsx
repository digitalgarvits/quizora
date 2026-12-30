import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Headphones, Mic, PenTool } from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { SubpageHero } from "@/components/marketing/SubpageHero";
import { IELTS_MODULES, IELTS_TRACKS } from "@/data/marketing";

const COMPARISON_ROWS = [
  { feature: "Listening Module", academic: "Same (4 parts, 40 questions)", general: "Same (4 parts, 40 questions)" },
  { feature: "Reading Passages", academic: "3 long academic texts", general: "Everyday, workplace & general texts" },
  { feature: "Writing Task 1", academic: "Describe chart, graph, or diagram", general: "Write a formal/semi-formal/informal letter" },
  { feature: "Writing Task 2", academic: "Academic essay (250+ words)", general: "General interest essay (250+ words)" },
  { feature: "Speaking Module", academic: "Parts 1, 2 Cue Card & Part 3", general: "Parts 1, 2 Cue Card & Part 3" },
];

export default function IeltsPage() {
  return (
    <PublicPageShell>
      <SubpageHero
        breadcrumb="IELTS Exam Engine"
        eyebrow="Built for IELTS Coaching Institutes"
        title="Deliver Structured IELTS Mock Tests Under Your Own Brand."
        description="Equip your coaching institute with ready-to-run IELTS Academic & General Training modules across Listening, Reading, Writing, and Speaking."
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

      {/* Academic vs General Track Cards */}
      <section className="py-14 lg:py-18 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid md:grid-cols-2 gap-6">
            {IELTS_TRACKS.map((track) => (
              <div
                key={track.id}
                className="rounded-2xl border border-[#E5EAF1] bg-[#F5F7FA] p-6 sm:p-7 space-y-4"
              >
                <span className="inline-block rounded-full border border-[#3157C8]/25 bg-white px-3 py-0.5 text-xs font-semibold text-[#3157C8]">
                  {track.badge}
                </span>
                <h2 className="text-2xl font-bold text-[#0B1F4D]">{track.title}</h2>
                <p className="text-sm text-[#475569] leading-relaxed">{track.description}</p>
                <ul className="space-y-2.5 text-sm text-[#172033] pt-1">
                  {track.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#16A36A] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E5EAF1] bg-[#F8FAFC]">
              <h2 className="text-base font-bold text-[#0B1F4D]">
                IELTS Academic vs General Training Comparison
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-white border-b border-[#E5EAF1] text-xs uppercase tracking-wider text-[#64748B]">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Component</th>
                    <th className="px-5 py-3 font-semibold">IELTS Academic</th>
                    <th className="px-5 py-3 font-semibold">IELTS General Training</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF1]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#F8FAFC]">
                      <td className="px-5 py-3.5 font-semibold text-[#0B1F4D]">{row.feature}</td>
                      <td className="px-5 py-3.5 text-[#475569]">{row.academic}</td>
                      <td className="px-5 py-3.5 text-[#475569]">{row.general}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Four IELTS Modules */}
      <section id="modules" className="py-14 lg:py-18 bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              Four Core Skills
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Listening, Reading, Writing &amp; Speaking Modules
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IELTS_MODULES.map((mod) => {
              const Icon =
                mod.key === "listening"
                  ? Headphones
                  : mod.key === "reading"
                  ? BookOpen
                  : mod.key === "writing"
                  ? PenTool
                  : Mic;
              return (
                <div
                  key={mod.key}
                  className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="h-10 w-10 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center mb-3.5">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-bold text-[#0B1F4D]">IELTS {mod.title}</h3>
                    <ul className="mt-3 space-y-2 text-xs text-[#475569]">
                      {mod.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/for-institutes" className="text-xs font-semibold text-[#3157C8] hover:underline">
                    Offer {mod.title} to Students →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
