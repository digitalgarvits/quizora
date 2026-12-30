import React from "react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { SubpageHero } from "@/components/marketing/SubpageHero";

export default function TermsPage() {
  return (
    <PublicPageShell>
      <SubpageHero
        breadcrumb="Terms & Conditions"
        eyebrow="Legal · Placeholder Draft"
        title="Terms & Conditions"
        description="Draft placeholder terms for the Quizora IELTS & PTE platform preview. Update with finalised legal terms before production launch."
      />
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-[#475569] leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-[#0B1F4D] mb-2">1. Demo Environment</h2>
            <p>
              Pricing figures, testimonials, band score estimates, and sample evaluations shown in
              this preview are illustrative dummy data only and do not represent live commercial
              contracts or official IELTS/PTE certification.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0B1F4D] mb-2">2. Institute Content Responsibility</h2>
            <p>
              Coaching institutes using Quizora are responsible for uploading properly licensed
              audio recordings, diagrams, reading passages, and original question content.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0B1F4D] mb-2">3. Trademark Notice</h2>
            <p>
              IELTS and PTE are trademarks of their respective owners. Quizora is an independent
              practice and examination management software platform.
            </p>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
