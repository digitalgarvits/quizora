"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { QUIZORA_BRAND } from "@/config/brand";
import { cn } from "@/lib/utils";

export function PartnerDemoSection() {
  const [name, setName] = useState("");
  const [institute, setInstitute] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState<"IELTS & PTE" | "IELTS Only" | "PTE Only">("IELTS & PTE");
  const [batchSize, setBatchSize] = useState("50–200 students");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-[#172033] text-white scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Partner Pitch */}
        <div className="lg:col-span-6 space-y-5">
          <p className="inline-flex items-center rounded-md border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-200">
            Partner With Quizora
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] leading-tight">
            Launch Your Branded IELTS &amp; PTE Portal in Minutes.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
            Whether you run a single coaching centre or multiple branches, Quizora gives your team
            mock test delivery, student management, and branded reporting in one place.
          </p>

          <ul className="space-y-2.5 text-sm text-slate-200 pt-1">
            {[
              "Dedicated subdomain & custom logo for your coaching institute",
              "Assign IELTS & PTE mocks to batches or specific students",
              "Clean computer-delivered interface inspired by real exam flows",
              "Separate Student, Institute Admin, and Super Admin portals",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#34D399] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-white/10 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-blue-300" />
              {QUIZORA_BRAND.supportEmail}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-blue-300" />
              Demo Sales Desk (Preview)
            </span>
          </div>
        </div>

        {/* Right Interactive Demo Inquiry Form */}
        <div className="lg:col-span-6">
          <div className="rounded-xl border border-white/10 bg-white text-[#172033] p-6 sm:p-7 shadow-xl">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <span className="h-12 w-12 rounded-full bg-[#ECFDF5] text-[#16A36A] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="text-xl font-semibold text-[#172033]">
                  Demo Request Received (Preview)
                </h3>
                <p className="text-sm text-[#64748B] max-w-sm mx-auto">
                  Thanks, <strong>{name}</strong>! This is a frontend demo form—no email was sent.
                  You can immediately explore the live Institute &amp; Student dashboards below.
                </p>
                <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                  <Link
                    href="/institute"
                    className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2646A8]"
                  >
                    Open Institute Demo
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setInstitute("");
                      setEmail("");
                      setPhone("");
                    }}
                    className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-semibold text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#172033]">
                    Book a Free Institute Demo
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Interactive preview form for IELTS &amp; PTE coaching institutes
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                      Institute Name
                    </label>
                    <input
                      type="text"
                      value={institute}
                      onChange={(e) => setInstitute(e.target.value)}
                      placeholder="e.g., Global IELTS Academy"
                      className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@institute.edu"
                      className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                      Exam Focus
                    </label>
                    <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-1">
                      {(["IELTS & PTE", "IELTS Only", "PTE Only"] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setProgram(p)}
                          className={cn(
                            "rounded py-1 text-[10px] font-semibold transition-colors cursor-pointer",
                            program === p
                              ? "bg-[#3157C8] text-white"
                              : "text-[#475569] hover:text-[#172033]"
                          )}
                        >
                          {p.replace(" Only", "")}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                      Active Students
                    </label>
                    <select
                      value={batchSize}
                      onChange={(e) => setBatchSize(e.target.value)}
                      className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-xs font-medium text-[#172033]"
                    >
                      <option>Under 50 students</option>
                      <option>50–200 students</option>
                      <option>200–1,000 students</option>
                      <option>1,000+ students</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-[#3157C8] text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors cursor-pointer"
                >
                  Request Institute Demo
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="text-[11px] text-[#64748B] text-center">
                  Already a student?{" "}
                  <Link href="/login?role=student" className="text-[#3157C8] font-medium hover:underline">
                    Sign in to Student Portal
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
