"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { BannerSlide } from "@/data/student-dashboard";
import { cn } from "@/lib/utils";

export interface PromoBannerProps {
  slides: BannerSlide[];
  onExplore: (target: string) => void;
}

export function PromoBanner({ slides, onExplore }: PromoBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const slide = slides[activeIndex] ?? slides[0];

  return (
    <section aria-label="Welcome banner" className="space-y-2.5">
      <div className="rounded-xl bg-[#3157C8] border border-[#2646A8] px-6 py-5 sm:px-7 sm:py-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-lg space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-wider text-blue-100">
              {slide.eyebrow}
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
              {slide.heading}
            </h2>
            <p className="text-sm text-blue-100/95 leading-relaxed">{slide.description}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onExplore(slide.ctaTarget)}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#172033] hover:bg-blue-50 transition-colors cursor-pointer"
              >
                {slide.ctaLabel}
                <ArrowRight className="h-4 w-4 text-[#3157C8]" />
              </button>
            </div>
          </div>

          {!imgError && (
            <div className="shrink-0 hidden sm:flex h-28 w-28 lg:h-32 lg:w-32 rounded-xl overflow-hidden border border-white/20 bg-[#2646A8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/quizora-student-hero.jpg"
                alt="Quizora student illustration"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center"
              />
            </div>
          )}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="flex items-center gap-1.5 px-0.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={cn(
                "h-1 rounded-sm transition-all cursor-pointer",
                idx === activeIndex ? "w-6 bg-[#3157C8]" : "w-3 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
