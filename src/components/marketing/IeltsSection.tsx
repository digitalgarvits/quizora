import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Headphones,
  Mic,
  PenTool,
} from "lucide-react";
import { IELTS_MODULES, IELTS_TRACKS } from "@/data/marketing";

function ModuleIcon({ k }: { k: (typeof IELTS_MODULES)[number]["key"] }) {
  switch (k) {
    case "listening":
      return <Headphones className="h-5 w-5" />;
    case "reading":
      return <BookOpen className="h-5 w-5" />;
    case "writing":
      return <PenTool className="h-5 w-5" />;
    case "speaking":
      return <Mic className="h-5 w-5" />;
  }
}

export function IeltsSection() {
  return (
    <section id="ielts" className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              IELTS Preparation
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Prepare for IELTS with Confidence.
            </h2>
            <p className="mt-2 text-[15px] text-[#64748B]">
              Complete IELTS preparation with focused practice for Listening, Reading, Writing and
              Speaking.
            </p>
          </div>
          <Link
            href="/student/tests"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors self-start"
          >
            Explore IELTS Courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Two Track Cards: Academic & General Training */}
        <div className="grid md:grid-cols-2 gap-5">
          {IELTS_TRACKS.map((track) => (
            <div
              key={track.id}
              className="rounded-xl border border-[#E5EAF1] bg-white p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="inline-block rounded border border-[#3157C8]/25 bg-[#EFF3FC] px-2.5 py-0.5 text-[11px] font-medium text-[#3157C8]">
                  {track.badge}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-[#172033]">{track.title}</h3>
                <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">{track.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-[#475569]">
                  {track.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#16A36A] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Four IELTS Skill Modules */}
        <div id="ielts-modules" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 scroll-mt-20">
          {IELTS_MODULES.map((mod) => (
            <div
              key={mod.key}
              className="rounded-xl border border-[#E5EAF1] bg-white p-5 hover:border-[#CBD5E1] transition-colors"
            >
              <span className="h-10 w-10 rounded-lg border border-[#E5EAF1] bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center mb-3.5">
                <ModuleIcon k={mod.key} />
              </span>
              <h3 className="text-base font-semibold text-[#172033]">{mod.title}</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#64748B]">
                {mod.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#3157C8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
