import React from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, ClipboardList, Database, Users } from "lucide-react";
import { INSTITUTE_FEATURES, STUDENT_BENEFITS } from "@/data/marketing";

export function StudentAndInstituteSections() {
  return (
    <>
      {/* SECTION 7: Student Benefits */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
                Student Experience
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
                Everything You Need for Your IELTS &amp; PTE Preparation.
              </h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                From targeted Listening and Speaking drills to complete mock exam archives, Quizora
                keeps every stage of preparation structured.
              </p>
              <div className="pt-2">
                <Link
                  href="/login?role=student"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors"
                >
                  Student Login
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-3">
              {STUDENT_BENEFITS.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-2.5 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3.5 text-sm font-medium text-[#172033]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Institute Solutions */}
      <section id="for-institutes" className="py-16 lg:py-20 bg-white border-b border-[#E5EAF1] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              For Coaching Institutes
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#172033]">
              Powerful IELTS &amp; PTE Software for Coaching Institutes.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
              Manage IELTS and PTE students, create practice tests, organise batches, assign
              examinations and monitor student performance from one platform.
            </p>

            <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
              {INSTITUTE_FEATURES.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 py-2 text-xs font-medium text-[#172033]"
                >
                  <Check className="h-3.5 w-3.5 text-[#3157C8] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/login?role=institute"
                className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors"
              >
                Register Your Institute
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center rounded-lg border border-[#E5EAF1] bg-white px-5 py-2.5 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA] transition-colors"
              >
                Book a Demo
              </a>
            </div>
          </div>

          {/* Right IELTS/PTE Institute Operations Console Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E5EAF1] pb-3">
                <div>
                  <p className="text-xs font-semibold text-[#172033]">
                    IELTS &amp; PTE Institute Dashboard
                  </p>
                  <p className="text-[11px] text-[#64748B]">Manage batches, mock tests &amp; results</p>
                </div>
                <span className="rounded border border-emerald-200 bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-medium text-[#16A36A]">
                  Demo Preview
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-[#E5EAF1] bg-white p-3">
                  <Users className="h-4 w-4 text-[#3157C8] mb-1.5" />
                  <p className="text-[11px] text-[#64748B]">Students</p>
                  <p className="text-lg font-semibold text-[#172033] tabular-nums">480</p>
                </div>
                <div className="rounded-lg border border-[#E5EAF1] bg-white p-3">
                  <ClipboardList className="h-4 w-4 text-[#3157C8] mb-1.5" />
                  <p className="text-[11px] text-[#64748B]">Mock Tests</p>
                  <p className="text-lg font-semibold text-[#172033] tabular-nums">36</p>
                </div>
                <div className="rounded-lg border border-[#E5EAF1] bg-white p-3">
                  <Database className="h-4 w-4 text-[#3157C8] mb-1.5" />
                  <p className="text-[11px] text-[#64748B]">Question Bank</p>
                  <p className="text-lg font-semibold text-[#172033] tabular-nums">2,450</p>
                </div>
              </div>

              <div className="rounded-lg border border-[#E5EAF1] bg-white overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
                    <tr>
                      <th className="px-3.5 py-2 font-medium">Assigned Exam</th>
                      <th className="px-3.5 py-2 font-medium">Batch</th>
                      <th className="px-3.5 py-2 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAF1]">
                    <tr>
                      <td className="px-3.5 py-2.5 font-medium text-[#172033]">IELTS Academic Full Mock #08</td>
                      <td className="px-3.5 py-2.5 text-[#64748B]">IELTS-M1</td>
                      <td className="px-3.5 py-2.5 text-right text-[#16A36A] font-medium">Active</td>
                    </tr>
                    <tr>
                      <td className="px-3.5 py-2.5 font-medium text-[#172033]">PTE Speaking: Read Aloud Set</td>
                      <td className="px-3.5 py-2.5 text-[#64748B]">PTE-E2</td>
                      <td className="px-3.5 py-2.5 text-right text-[#3157C8] font-medium">Assigned</td>
                    </tr>
                    <tr>
                      <td className="px-3.5 py-2.5 font-medium text-[#172033]">IELTS General Writing Task 1</td>
                      <td className="px-3.5 py-2.5 text-[#64748B]">IELTS-GT</td>
                      <td className="px-3.5 py-2.5 text-right text-[#B45309] font-medium">Scheduled</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
