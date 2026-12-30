"use client";

import React from "react";
import { useApp } from "@/context/AppContext";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  dark?: boolean;
  override?: {
    name?: string;
    logoText?: string;
    logoUrl?: string;
    primaryColor?: string;
    tagline?: string;
  };
}

export function BrandLogo({
  size = "md",
  showTagline = false,
  dark = false,
  override,
}: BrandLogoProps) {
  const { institute } = useApp();
  const name = override?.name ?? institute.name;
  const logoText = (override?.logoText ?? institute.logoText).slice(0, 2).toUpperCase();
  const logoUrl = override?.logoUrl ?? institute.logoUrl;
  const primaryColor = override?.primaryColor ?? institute.primaryColor;
  const tagline = override?.tagline ?? institute.tagline;

  const boxSize =
    size === "sm" ? "h-8 w-8 text-xs rounded-lg" : size === "lg" ? "h-11 w-11 text-sm rounded-xl" : "h-9 w-9 text-xs rounded-xl";

  return (
    <div className="inline-flex items-center gap-2.5 min-w-0">
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoUrl}
          alt={name}
          className={`${boxSize} object-cover border border-slate-200/70 shrink-0`}
        />
      ) : (
        <div
          className={`${boxSize} flex items-center justify-center font-bold tracking-tight text-white shadow-sm shrink-0`}
          style={{
            background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)`,
          }}
        >
          {logoText}
        </div>
      )}
      <div className="min-w-0">
        <p
          className={`font-semibold tracking-tight truncate ${
            size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-[15px]"
          } ${dark ? "text-white" : "text-slate-900"}`}
        >
          {name}
        </p>
        {showTagline && (
          <p
            className={`text-[11px] truncate ${
              dark ? "text-slate-300" : "text-slate-500"
            }`}
          >
            {tagline}
          </p>
        )}
      </div>
    </div>
  );
}
