"use client";

import React from "react";
import {
  BookOpen,
  Check,
  ClipboardCheck,
  Clock,
  Headphones,
  HelpCircle,
  Mic,
  PenTool,
  Users,
} from "lucide-react";
import type { PopularTestItem } from "@/data/student-dashboard";
import { cn } from "@/lib/utils";

function CategoryIcon({
  category,
  className,
}: {
  category: PopularTestItem["category"];
  className?: string;
}) {
  switch (category) {
    case "listening":
      return <Headphones className={className} />;
    case "reading":
      return <BookOpen className={className} />;
    case "writing":
      return <PenTool className={className} />;
    case "speaking":
      return <Mic className={className} />;
    case "ielts-mock":
    case "pte-mock":
      return <ClipboardCheck className={className} />;
  }
}

export interface PopularTestCardProps {
  test: PopularTestItem;
  enrolled: boolean;
  onEnroll: (test: PopularTestItem) => void;
}

export function PopularTestCard({ test, enrolled, onEnroll }: PopularTestCardProps) {
  const diffStyles: Record<PopularTestItem["difficulty"], string> = {
    Easy: "text-[#16A36A] bg-[#ECFDF5] border-emerald-200",
    Medium: "text-[#B45309] bg-[#FFFBEB] border-amber-200",
    Hard: "text-[#DC5555] bg-[#FEF2F2] border-red-200",
  };

  return (
    <article className="flex flex-col rounded-xl border border-[#E5EAF1] bg-white p-4 hover:border-[#CBD5E1] transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span
            className="h-9 w-9 rounded-lg border border-[#E5EAF1] flex items-center justify-center shrink-0"
            style={{ backgroundColor: test.softBg, color: test.accentHex }}
          >
            <CategoryIcon category={test.category} className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-[#172033] leading-snug line-clamp-1">
              {test.title}
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">{test.subject}</p>
          </div>
        </div>
        <span
          className={cn(
            "shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium",
            diffStyles[test.difficulty]
          )}
        >
          {test.difficulty}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-[#F5F7FA] border border-[#E5EAF1] px-3 py-2 text-[11px] text-[#64748B]">
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          <HelpCircle className="h-3 w-3 shrink-0" />
          <span className="font-medium text-[#172033] tabular-nums">{test.questionsCount}</span> Qs
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          <Clock className="h-3 w-3 shrink-0" />
          <span className="font-medium text-[#172033] tabular-nums">{test.durationMinutes}</span>m
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap justify-end">
          <Users className="h-3 w-3 shrink-0" />
          <span className="font-medium text-[#172033] tabular-nums">
            {test.enrolledCount.toLocaleString()}
          </span>
        </span>
      </div>

      <div className="mt-3.5 pt-3 border-t border-[#E5EAF1] flex items-center justify-between gap-2">
        <span className="text-[11px] text-[#64748B]">{test.dateLabel}</span>
        <button
          type="button"
          onClick={() => onEnroll(test)}
          className={cn(
            "h-8 rounded-lg px-3.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer",
            enrolled
              ? "bg-[#ECFDF5] text-[#16A36A] border border-emerald-200 hover:bg-emerald-100/70"
              : "bg-[#3157C8] text-white hover:bg-[#2646A8]"
          )}
        >
          {enrolled ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Enrolled
            </>
          ) : (
            "Enroll"
          )}
        </button>
      </div>
    </article>
  );
}
