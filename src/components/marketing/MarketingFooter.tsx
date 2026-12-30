import React from "react";
import Link from "next/link";
import { Mail, Globe } from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { QUIZORA_BRAND } from "@/config/brand";

export function MarketingFooter() {
  return (
    <footer className="border-t border-[#E5EAF1] bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-3">
            <QuizoraLogo size="md" showTagline />
            <p className="text-xs text-[#64748B] leading-relaxed max-w-xs">
              {QUIZORA_BRAND.description}
            </p>
            <div className="space-y-1 pt-1 text-xs text-[#64748B]">
              <p className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                {QUIZORA_BRAND.supportEmail}
              </p>
              <p className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" />
                {QUIZORA_BRAND.website}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#172033] mb-3">
              Preparation
            </h4>
            <ul className="space-y-2 text-xs text-[#64748B]">
              <li><a href="#ielts" className="hover:text-[#172033]">IELTS Preparation</a></li>
              <li><a href="#pte" className="hover:text-[#172033]">PTE Preparation</a></li>
              <li><a href="#mock-platform" className="hover:text-[#172033]">Mock Tests &amp; Features</a></li>
              <li><a href="#pricing" className="hover:text-[#172033]">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#172033] mb-3">
              Access
            </h4>
            <ul className="space-y-2 text-xs text-[#64748B]">
              <li><Link href="/login?role=student" className="hover:text-[#172033]">Student Login</Link></li>
              <li><Link href="/login?role=institute" className="hover:text-[#172033]">Institute Login</Link></li>
              <li><Link href="/login?role=institute" className="hover:text-[#172033]">Institute Registration</Link></li>
              <li><Link href="/student" className="hover:text-[#172033]">Student Dashboard</Link></li>
              <li><Link href="/institute" className="hover:text-[#172033]">Institute Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#172033] mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-[#64748B]">
              <li><a href="#contact" className="hover:text-[#172033]">Contact</a></li>
              <li><a href="#faq" className="hover:text-[#172033]">FAQ</a></li>
              <li><a href="#faq" className="hover:text-[#172033]">Privacy Policy</a></li>
              <li><a href="#faq" className="hover:text-[#172033]">Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E5EAF1] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <p>{QUIZORA_BRAND.copyright}</p>
          <p>{QUIZORA_BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
