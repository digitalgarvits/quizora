import React from "react";
import { Building2, ClipboardCheck, Globe, Headphones } from "lucide-react";

const STATS = [
  {
    icon: Headphones,
    value: "2 Exams",
    label: "Dedicated IELTS & PTE Focus",
    sub: "Academic, General & PTE Academic",
  },
  {
    icon: ClipboardCheck,
    value: "4 Modules",
    label: "Complete Skill Coverage",
    sub: "Listening, Reading, Writing & Speaking",
  },
  {
    icon: Globe,
    value: "White-Label",
    label: "Branded Institute Portals",
    sub: "Custom logo, colours & subdomain",
  },
  {
    icon: Building2,
    value: "3 Roles",
    label: "Unified SaaS Architecture",
    sub: "Student, Institute & Super Admin",
  },
];

export function PlatformStatsStrip() {
  return (
    <section className="border-b border-[#E5EAF1] bg-[#172033] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3">
                <span className="h-9 w-9 rounded-lg bg-white/10 border border-white/10 text-[#93B4FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-lg sm:text-xl font-semibold tracking-tight leading-none">
                    {item.value}
                  </p>
                  <p className="text-xs font-medium text-slate-200 mt-1">{item.label}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
