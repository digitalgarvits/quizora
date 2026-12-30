import React from "react";
import Link from "next/link";
import { Globe, Mail } from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { QUIZORA_BRAND } from "@/config/brand";
import { MarketingHeader } from "./MarketingHeader";

export function SiteFooter() {
  return (
    <footer className="bg-[#0B1F4D] text-white py-12 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-3">
            <QuizoraLogo size="md" showTagline dark />
            <p className="text-xs text-blue-200/80 leading-relaxed max-w-xs">
              {QUIZORA_BRAND.description}
            </p>
            <div className="space-y-1 pt-1 text-xs text-blue-100/80">
              <p className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-blue-300" />
                {QUIZORA_BRAND.supportEmail}
              </p>
              <p className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-blue-300" />
                {QUIZORA_BRAND.website}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-3">
              Software
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/80">
              <li><Link href="/for-institutes" className="hover:text-white">For Institutes</Link></li>
              <li><Link href="/features" className="hover:text-white">Platform Features</Link></li>
              <li><Link href="/ielts" className="hover:text-white">IELTS Engine</Link></li>
              <li><Link href="/pte" className="hover:text-white">PTE Engine</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Institute Plans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-3">
              Portals
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/80">
              <li><Link href="/login?role=institute&mode=register" className="hover:text-white">Register Institute</Link></li>
              <li><Link href="/login?role=institute" className="hover:text-white">Institute Login</Link></li>
              <li><Link href="/login?role=student" className="hover:text-white">Student Login (via Institute)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/80">
              <li><Link href="/contact" className="hover:text-white">Contact &amp; Demo</Link></li>
              <li><Link href="/contact#faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-200/70">
          <p>{QUIZORA_BRAND.copyright}</p>
          <p>{QUIZORA_BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

export function PublicPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172033]">
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
