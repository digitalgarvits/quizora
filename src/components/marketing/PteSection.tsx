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
import { PTE_MODULES } from "@/data/marketing";

function PteIcon({ k }: { k: (typeof PTE_MODULES)[number]["key"] }) {
  switch (k) {
    case "speaking":
      return <Mic className="h-5 w-5" />;
    case "writing":
      return <PenTool className="h-5 w-5" />;
    case "reading":
      return <BookOpen className="h-5 w-5" />;
    case "listening":
      return <Headphones className="h-5 w-5" />;
  }
}

export function PteSection() {
  return (
    <section id="pte" className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              PTE Academic
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Get Ready for Your PTE Academic Exam.
            </h2>
            <p className="mt-2 text-[15px] text-[#64748B]">
              Practise PTE question types, improve your English skills and understand your
              performance through structured mock tests.
            </p>
          </div>
          <Link
            href="/student/tests"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF1] bg-white px-4 py-2.5 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA] transition-colors self-start"
          >
            Explore PTE Courses
            <ArrowRight className="h-4 w-4 text-[#3157C8]" />
          </Link>
        </div>

        {/* Four PTE Skill Areas */}
        <div id="pte-modules" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 scroll-mt-20">
          {PTE_MODULES.map((mod) => (
            <div
              key={mod.key}
              className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-5 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-10 w-10 rounded-lg border border-[#E5EAF1] bg-white text-[#3157C8] flex items-center justify-center shrink-0">
                  <PteIcon k={mod.key} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#172033]">{mod.title}</h3>
                  <p className="text-[11px] text-[#64748B]">{mod.items.length} task types</p>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-[#475569] flex-1">
                {mod.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-md border border-[#E5EAF1] bg-white px-2.5 py-2"
                  >
                    <Check className="h-3.5 w-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                    <span className="font-medium text-[#172033]">{item}</span>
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
