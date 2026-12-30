"use client";

import React from "react";
import { Layers } from "lucide-react";
import { QUIZORA_BRAND } from "@/config/brand";
import { cn } from "@/lib/utils";

export interface QuizoraLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  iconOnly?: boolean;
  dark?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: {
    box: "h-7 w-7 rounded-lg",
    icon: "h-3.5 w-3.5",
    text: "text-sm",
    tagline: "text-[10px]",
    gap: "gap-2",
  },
  md: {
    box: "h-8 w-8 rounded-lg",
    icon: "h-4 w-4",
    text: "text-[15px]",
    tagline: "text-[11px]",
    gap: "gap-2.5",
  },
  lg: {
    box: "h-10 w-10 rounded-xl",
    icon: "h-5 w-5",
    text: "text-lg",
    tagline: "text-xs",
    gap: "gap-3",
  },
} as const;

export function QuizoraLogo({
  size = "md",
  showTagline = false,
  iconOnly = false,
  dark = false,
  className,
}: QuizoraLogoProps) {
  const s = SIZE_MAP[size];

  return (
    <span className={cn("inline-flex items-center min-w-0 select-none", s.gap, className)}>
      <span
        className={cn(
          "inline-flex items-center justify-center shrink-0 text-white shadow-sm",
          "bg-[var(--primary)] ring-1 ring-inset ring-white/15",
          s.box
        )}
        aria-hidden="true"
      >
        <Layers className={s.icon} strokeWidth={2.25} />
      </span>

      {!iconOnly && (
        <span className="flex flex-col min-w-0 leading-tight">
          <span
            className={cn(
              "font-semibold tracking-[-0.02em] truncate",
              s.text,
              dark ? "text-white" : "text-[var(--foreground)]"
            )}
          >
            {QUIZORA_BRAND.name}
          </span>
          {showTagline && (
            <span
              className={cn(
                "truncate mt-0.5 font-normal",
                s.tagline,
                dark ? "text-slate-400" : "text-[var(--muted-foreground)]"
              )}
            >
              {QUIZORA_BRAND.tagline}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
