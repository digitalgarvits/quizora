"use client";

import React from "react";
import { Calendar, Clock } from "lucide-react";
import type { UpcomingExamItem } from "@/data/student-dashboard";
import { cn } from "@/lib/utils";

export interface UpcomingExamCardProps {
  exam: UpcomingExamItem;
  onAction: (exam: UpcomingExamItem) => void;
  onSkip: (exam: UpcomingExamItem) => void;
}

export function UpcomingExamCard({ exam, onAction, onSkip }: UpcomingExamCardProps) {
  const isInProgress = exam.status === "in-progress";

  return (
    <article className="rounded-lg border border-[#E5EAF1] bg-[#FFFFFF] p-3.5 hover:border-[#CBD5E1] transition-colors">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[13px] font-semibold text-[#172033] leading-snug">{exam.title}</h3>
        <span
          className={cn(
            "shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium tabular-nums",
            isInProgress
              ? "border-[#3157C8]/25 bg-[#EFF3FC] text-[#3157C8]"
              : "border-emerald-200 bg-[#ECFDF5] text-[#16A36A]"
          )}
        >
          {isInProgress ? `${exam.progressPercent}%` : "Scheduled"}
        </span>
      </div>

      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#64748B]">
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {exam.dateLabel}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {exam.durationMinutes} min
        </span>
      </div>

      <div className="mt-2.5 h-1.5 w-full rounded bg-[#EEF2F6] overflow-hidden">
        <div
          className={cn("h-full rounded", isInProgress ? "bg-[#3157C8]" : "bg-[#16A36A]")}
          style={{ width: `${isInProgress ? exam.progressPercent : 100}%` }}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onSkip(exam)}
          className="h-8 rounded-lg border border-[#E5EAF1] bg-white text-xs font-medium text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#172033] transition-colors cursor-pointer"
        >
          Dismiss
        </button>
        <button
          type="button"
          onClick={() => onAction(exam)}
          className="h-8 rounded-lg bg-[#3157C8] text-xs font-medium text-white hover:bg-[#2646A8] transition-colors cursor-pointer"
        >
          {exam.actionLabel}
        </button>
      </div>
    </article>
  );
}
