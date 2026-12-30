import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface SubpageHeroProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export function SubpageHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  actions,
}: SubpageHeroProps) {
  return (
    <section className="bg-[#F0F5FF] border-b border-[#DCE6F7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] mb-5"
        >
          <Link href="/" className="hover:text-[#0B1F4D]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#3157C8]">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center rounded-full border border-[#D4E0F5] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3157C8]">
            {eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.14] text-[#0B1F4D]">
            {title}
          </h1>
          <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-2xl">
            {description}
          </p>
          {actions && <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
