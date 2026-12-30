"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Globe,
  GraduationCap,
  Headphones,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PublicPageShell } from "@/components/marketing/SiteShell";
import { QUIZORA_BRAND } from "@/config/brand";
import { IELTS_PTE_FAQS } from "@/data/marketing";
import { cn } from "@/lib/utils";

type InquiryMode = "institute" | "student";

const DEMO_STEPS = [
  {
    step: "01",
    title: "Share your institute needs",
    desc: "Tell us whether you train IELTS, PTE, or both and your approximate batch size.",
  },
  {
    step: "02",
    title: "Live 20-minute walkthrough",
    desc: "See the Student Portal, Institute Test Builder, batch assignments, and white-label branding live.",
  },
  {
    step: "03",
    title: "Launch your branded portal",
    desc: "Configure your logo, colours, subdomain, and mock tests to onboard students cleanly.",
  },
];

export default function ContactPage() {
  const [mode, setMode] = useState<InquiryMode>("institute");
  const [name, setName] = useState("");
  const [institute, setInstitute] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [focus, setFocus] = useState("IELTS & PTE");
  const [batchSize, setBatchSize] = useState("50–200 students");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgErr, setImgErr] = useState(false);

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setInstitute("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <PublicPageShell>
      {/* 1. Split Hero with Custom Consultation Photograph */}
      <section className="bg-[#F0F5FF] border-b border-[#DCE6F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] mb-6"
          >
            <Link href="/" className="hover:text-[#0B1F4D]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#3157C8]">Contact &amp; Demo</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E0F5] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3157C8]">
                Partner With Quizora
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1F4D]">
                Let&apos;s Build Your Branded IELTS &amp; PTE Portal.
              </h1>
              <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Schedule a guided walkthrough for your coaching institute, ask about custom
                subdomains, or reach out for student support.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-2 text-xs font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  Guided Demo Walkthrough
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  IELTS &amp; PTE Specialists
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                  No Commitment Required
                </span>
              </div>
            </div>

            {/* Right Framed Editorial Consultation Photograph */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border-2 border-white bg-white shadow-[0_20px_48px_-20px_rgba(11,31,77,0.28)]">
                {!imgErr ? (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5EAF1]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/quizora-contact-team.jpg"
                      alt="Quizora consultant reviewing the IELTS and PTE platform with coaching institute educators"
                      onError={() => setImgErr(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] flex items-center justify-center bg-[#0B1F4D] text-white p-8 text-center">
                    <div className="space-y-2">
                      <MessageSquare className="h-10 w-10 mx-auto text-blue-300" />
                      <p className="text-base font-semibold">Quizora Onboarding Team</p>
                      <p className="text-xs text-blue-200">Dedicated support for IELTS &amp; PTE coaching institutes</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden sm:flex items-center gap-3 rounded-xl bg-white border border-[#DCE6F7] px-4 py-3 shadow-lg max-w-xs -mt-9 ml-5 relative z-10">
                <span className="h-9 w-9 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#0B1F4D]">Mon–Sat · 09:30 AM – 06:30 PM IST</p>
                  <p className="text-[11px] text-[#64748B]">Typical reply within 1 business day (demo)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Contact Options Row */}
      <section className="py-10 bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-5">
          {[
            {
              icon: Building2,
              title: "Institute Partnerships",
              desc: "White-label portals, custom subdomains, and batch management.",
              meta: QUIZORA_BRAND.supportEmail,
              actionLabel: "Request Institute Demo",
              onClick: () => {
                setMode("institute");
                document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" });
              },
            },
            {
              icon: Headphones,
              title: "Student Support",
              desc: "Help accessing assigned IELTS & PTE mock tests or scorecards.",
              meta: "Available via institute portal",
              actionLabel: "Send Student Message",
              onClick: () => {
                setMode("student");
                document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" });
              },
            },
            {
              icon: Phone,
              title: "General Enquiries",
              desc: "Questions about platform plans, onboarding timelines, or setup.",
              meta: QUIZORA_BRAND.website,
              actionLabel: "Browse Common FAQs",
              onClick: () => {
                document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
              },
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="h-9 w-9 rounded-lg bg-white border border-[#E5EAF1] text-[#3157C8] flex items-center justify-center">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h2 className="text-base font-bold text-[#0B1F4D]">{card.title}</h2>
                  <p className="text-xs text-[#64748B] leading-relaxed">{card.desc}</p>
                </div>
                <div className="pt-3 border-t border-[#E5EAF1] flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#475569] truncate">{card.meta}</span>
                  <button
                    type="button"
                    onClick={card.onClick}
                    className="font-semibold text-[#3157C8] hover:underline shrink-0 cursor-pointer"
                  >
                    {card.actionLabel} →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Balanced 2-Column Main Inquiry Section */}
      <section id="inquiry-form" className="py-14 lg:py-18 bg-[#F5F7FA] border-b border-[#E5EAF1] scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <span className="h-14 w-14 rounded-full bg-[#ECFDF5] text-[#16A36A] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h2 className="text-2xl font-bold text-[#0B1F4D]">
                  {mode === "institute" ? "Demo Request Recorded" : "Message Received"} (Preview)
                </h2>
                <p className="text-sm text-[#64748B] max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. This form runs in frontend preview mode—no
                  email has been sent yet. Summary captured below:
                </p>
                <div className="max-w-md mx-auto rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-4 text-left text-xs space-y-1.5 text-[#475569]">
                  <p><strong className="text-[#0B1F4D]">Inquiry Type:</strong> {mode === "institute" ? "Institute Demo" : "Student Support"}</p>
                  <p><strong className="text-[#0B1F4D]">Email:</strong> {email}</p>
                  {institute && <p><strong className="text-[#0B1F4D]">Institute:</strong> {institute}</p>}
                  <p><strong className="text-[#0B1F4D]">Exam Focus:</strong> {focus}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Link
                    href={mode === "institute" ? "/institute" : "/student"}
                    className="rounded-lg bg-[#3157C8] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2646A8]"
                  >
                    Open {mode === "institute" ? "Institute CMS" : "Student Portal"} Demo
                  </Link>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-[#E5EAF1] px-4 py-2.5 text-xs font-semibold text-[#0B1F4D] hover:bg-[#F5F7FA] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-[#0B1F4D]">Send Us a Message</h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Choose your role so we can tailor your demo or response.
                    </p>
                  </div>
                  <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-1 self-start">
                    <button
                      type="button"
                      onClick={() => setMode("institute")}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                        mode === "institute"
                          ? "bg-[#3157C8] text-white"
                          : "text-[#475569] hover:text-[#0B1F4D]"
                      )}
                    >
                      Institute Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("student")}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                        mode === "student"
                          ? "bg-[#3157C8] text-white"
                          : "text-[#475569] hover:text-[#0B1F4D]"
                      )}
                    >
                      Student Help
                    </button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rahul Sharma"
                      className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3.5 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8] focus:ring-2 focus:ring-[#3157C8]/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1.5">
                      {mode === "institute" ? "Institute Name *" : "Institute / Batch (Optional)"}
                    </label>
                    <input
                      type="text"
                      required={mode === "institute"}
                      value={institute}
                      onChange={(e) => setInstitute(e.target.value)}
                      placeholder={
                        mode === "institute"
                          ? "e.g., Global IELTS & PTE Academy"
                          : "e.g., GIP2026 · Morning Batch"
                      }
                      className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3.5 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8] focus:ring-2 focus:ring-[#3157C8]/15"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={mode === "institute" ? "director@institute.edu" : "you@student.app"}
                      className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3.5 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8] focus:ring-2 focus:ring-[#3157C8]/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3.5 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8] focus:ring-2 focus:ring-[#3157C8]/15"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1.5">
                      Exam Focus
                    </label>
                    <select
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8]"
                    >
                      <option>IELTS &amp; PTE</option>
                      <option>IELTS Academic</option>
                      <option>IELTS General Training</option>
                      <option>PTE Academic</option>
                    </select>
                  </div>
                  {mode === "institute" && (
                    <div>
                      <label className="block text-xs font-semibold text-[#172033] mb-1.5">
                        Estimated Students
                      </label>
                      <select
                        value={batchSize}
                        onChange={(e) => setBatchSize(e.target.value)}
                        className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8]"
                      >
                        <option>Under 50 students</option>
                        <option>50–200 students</option>
                        <option>200–1,000 students</option>
                        <option>1,000+ students</option>
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      mode === "institute"
                        ? "Share details about your batches, custom branding needs, or mock test schedule…"
                        : "How can our team help with your IELTS or PTE practice?"
                    }
                    className="w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3.5 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8] focus:ring-2 focus:ring-[#3157C8]/15"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] text-[#64748B]">
                    Preview form · No data leaves your browser yet
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3157C8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] transition-colors cursor-pointer"
                  >
                    {mode === "institute" ? "Book Institute Demo" : "Send Message"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: What to Expect + Instant Demo Links */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
                  Onboarding Process
                </p>
                <h3 className="text-lg font-bold text-[#0B1F4D] mt-1">
                  What to Expect on Your Demo
                </h3>
              </div>

              <div className="space-y-4">
                {DEMO_STEPS.map((item) => (
                  <div key={item.step} className="flex items-start gap-3.5">
                    <span className="h-8 w-8 rounded-lg bg-[#EFF3FC] border border-[#D4E0F5] text-[#3157C8] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F4D]">{item.title}</p>
                      <p className="text-xs text-[#64748B] leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1F4D] text-white p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold">Want to Explore Right Now?</h3>
                <p className="text-xs text-blue-100/85 mt-1">
                  Open any Quizora workspace immediately with realistic IELTS &amp; PTE demo data.
                </p>
              </div>
              <div className="space-y-2">
                <Link
                  href="/student"
                  className="flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-blue-200" />
                    Student Dashboard Demo
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-blue-200" />
                </Link>
                <Link
                  href="/institute"
                  className="flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-blue-200" />
                    Institute CMS Demo
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-blue-200" />
                </Link>
                <Link
                  href="/super-admin"
                  className="flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-blue-200" />
                    Super Admin Console
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-blue-200" />
                </Link>
              </div>
              <div className="pt-2 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-blue-200">
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3 w-3" /> {QUIZORA_BRAND.supportEmail}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-3 w-3" /> {QUIZORA_BRAND.website}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Complete IELTS & PTE FAQ */}
      <section id="faq" className="py-14 lg:py-18 bg-white scroll-mt-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">FAQ</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0B1F4D]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#64748B] mt-1">
              Quick answers about IELTS &amp; PTE preparation and white-label coaching setup.
            </p>
          </div>
          <div className="divide-y divide-[#E5EAF1] rounded-2xl border border-[#E5EAF1] bg-white">
            {IELTS_PTE_FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0B1F4D] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#64748B] shrink-0 transition-transform",
                        open && "rotate-180"
                      )}
                    />
                  </button>
                  {open && (
                    <p className="px-5 pb-4 text-sm text-[#64748B] leading-relaxed">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
