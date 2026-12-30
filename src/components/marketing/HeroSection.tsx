"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Headphones, BookOpen, PenTool, Mic } from "lucide-react";
import { HERO_HIGHLIGHTS } from "@/data/marketing";

export function HeroSection() {
  const [imgErr, setImgErr] = useState(false);

  return (
    <section id="home" className="border-b border-[#E5EAF1] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center rounded-md border border-[#E5EAF1] bg-[#F5F7FA] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#3157C8]">
              IELTS &amp; PTE Preparation Platform
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.14] text-[#172033]">
              Your IELTS &amp; PTE Preparation Starts Here.
            </h1>

            <p className="text-[15px] sm:text-base text-[#64748B] leading-relaxed max-w-xl">
              Prepare confidently for your English proficiency examination with structured learning,
              realistic mock tests, sectional practice and detailed performance insights.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <a
                href="#ielts"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors"
              >
                Explore IELTS
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pte"
                className="inline-flex items-center justify-center rounded-lg border border-[#E5EAF1] bg-white px-5 py-2.5 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA] transition-colors"
              >
                Explore PTE
              </a>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-5 gap-y-2.5 pt-3 border-t border-[#E5EAF1]">
              {HERO_HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A] shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Student Computer Exam Visual + Quizora IELTS/PTE Preview Strip */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-3 space-y-3 shadow-[0_12px_30px_-18px_rgba(23,32,51,0.2)]">
              {!imgErr && (
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5EAF1] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/quizora-students-study.jpg"
                    alt="Students practising IELTS and PTE online examinations on laptop and tablet"
                    onError={() => setImgErr(true)}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              )}

              {/* Compact Quizora English Exam Preview Strip */}
              <div className="rounded-lg border border-[#E5EAF1] bg-white p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#172033]">
                    Quizora Exam Workspace · Preview
                  </span>
                  <span className="rounded border border-emerald-200 bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-medium text-[#16A36A]">
                    IELTS &amp; PTE Ready
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                  {[
                    { icon: Headphones, label: "Listening", val: "40 Qs" },
                    { icon: BookOpen, label: "Reading", val: "40 Qs" },
                    { icon: PenTool, label: "Writing", val: "2 Tasks" },
                    { icon: Mic, label: "Speaking", val: "3 Parts" },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <div
                        key={m.label}
                        className="rounded-md border border-[#E5EAF1] bg-[#F5F7FA] px-2 py-2"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#3157C8] mx-auto mb-1" />
                        <p className="font-semibold text-[#172033]">{m.label}</p>
                        <p className="text-[10px] text-[#64748B]">{m.val}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
