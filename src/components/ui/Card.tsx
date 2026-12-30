import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "subtle" | "interactive";
  padding?: "none" | "sm" | "md" | "lg";
}

const VARIANT_CLASSES = {
  default:
    "bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] shadow-[0_1px_2px_rgba(15,23,42,0.03)]",
  subtle:
    "bg-[var(--surface)] text-[var(--card-foreground)] border border-[var(--border)]",
  interactive:
    "bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-150 hover:border-[var(--border-strong)] hover:shadow-[0_6px_20px_-10px_rgba(15,23,42,0.12)]",
};

const PADDING_CLASSES = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  className,
  variant = "default",
  padding = "md",
  ...props
}: CardProps) {
  return (
    <div
      className={cn("rounded-xl", VARIANT_CLASSES[variant], PADDING_CLASSES[padding], className)}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1 pb-4", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-sm font-semibold tracking-[-0.01em] text-[var(--foreground)]", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-xs text-[var(--muted-foreground)] leading-relaxed", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-4 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  );
}
