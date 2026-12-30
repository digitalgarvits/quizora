import React from "react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { SubpageHero } from "@/components/marketing/SubpageHero";

export default function PrivacyPolicyPage() {
  return (
    <PublicPageShell>
      <SubpageHero
        breadcrumb="Privacy Policy"
        eyebrow="Legal · Placeholder Draft"
        title="Privacy Policy"
        description="Draft placeholder policy for the Quizora IELTS & PTE platform frontend preview. Replace with legal counsel–approved copy before production launch."
      />
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-[#475569] leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-[#0B1F4D] mb-2">1. Information Collected</h2>
            <p>
              In this frontend demo, all test submissions, student profiles, and branding edits
              are stored locally in your browser via <code>localStorage</code>. No personal data is
              transmitted to an external server or database.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0B1F4D] mb-2">2. Multi-Tenant Institute Data</h2>
            <p>
              When deployed with a MongoDB backend, each coaching institute&apos;s students, batches,
              and examination records will be logically isolated by tenant identifier.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0B1F4D] mb-2">3. Contact</h2>
            <p>Questions about privacy practices can be sent to hello@quizora.app.</p>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
