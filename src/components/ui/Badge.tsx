import React from "react";
import { cn } from "@/lib/utils";
import type { Difficulty, TestStatus } from "@/types";

export type BadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  default: "bg-[var(--surface-muted)] text-slate-700 border-[var(--border)]",
  primary: "bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary-border)]",
  secondary: "bg-[var(--secondary)] text-[var(--secondary-foreground)] border-transparent",
  accent: "bg-[var(--accent-soft)] text-sky-700 border-sky-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  danger: "bg-rose-50 text-rose-700 border-rose-200",
  outline: "bg-transparent text-[var(--muted-foreground)] border-[var(--border)]",
};

export function Badge({
  className,
  variant = "default",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        BADGE_VARIANTS[variant],
        className
      )}
      {...props}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />}
      {children}
    </span>
  );
}

/* Existing specialized badges preserved for backwards compatibility */
export function StatusBadge({ status }: { status: TestStatus | "active" | "inactive" }) {
  const variantMap: Record<string, BadgeVariant> = {
    Published: "success",
    Draft: "default",
    Scheduled: "warning",
    Archived: "danger",
    active: "success",
    inactive: "default",
  };
  const labelMap: Record<string, string> = {
    active: "Active",
    inactive: "Inactive",
  };

  return (
    <Badge variant={variantMap[status] || "default"} dot>
      {labelMap[status] || status}
    </Badge>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const styles: Record<Difficulty, string> = {
    Easy: "bg-sky-50 text-sky-700 border-sky-200",
    Medium: "bg-indigo-50 text-indigo-700 border-indigo-200",
    Hard: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium",
        styles[difficulty]
      )}
    >
      {difficulty}
    </span>
  );
}
