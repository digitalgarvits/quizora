"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { QUIZORA_BRAND } from "@/config/brand";
import { useApp } from "@/context/AppContext";
import {
  INITIAL_SUBSCRIPTION_PLANS,
  INITIAL_WEBSITE_SETTINGS,
} from "@/data/platform-seed";
import {
  loadManagedInstitutes,
  loadPlans,
  loadWebsiteSettings,
  makePlatformId,
  saveManagedInstitutes,
} from "@/lib/platform-store";
import type { ManagedInstitute, SubscriptionPlanDef } from "@/types/platform";
import type { UserRole } from "@/types";

function LoginFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { institute, login, updateInstitute } = useApp();

  const initialRole: UserRole =
    searchParams.get("role") === "institute" ? "institute" : "student";
  const initialMode =
    initialRole === "institute" && searchParams.get("mode") === "register"
      ? "register"
      : "login";

  const [role, setRole] = useState<UserRole>(initialRole);
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(INITIAL_SUBSCRIPTION_PLANS);
  const [baseDomain, setBaseDomain] = useState(INITIAL_WEBSITE_SETTINGS.baseSubdomainDomain);
  const [allowSignup, setAllowSignup] = useState(true);

  // Start completely empty — no hardcoded demo institute credentials pre-filled
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [instituteCode, setInstituteCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Institute signup fields
  const [instName, setInstName] = useState("");
  const [instSubdomain, setInstSubdomain] = useState("");
  const [instPlanId, setInstPlanId] = useState("plan-starter");
  const [submittedInst, setSubmittedInst] = useState<ManagedInstitute | null>(null);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const loadedPlans = loadPlans().filter((p) => p.status === "Active");
      setPlans(loadedPlans.length > 0 ? loadedPlans : INITIAL_SUBSCRIPTION_PLANS);
      const settings = loadWebsiteSettings();
      setBaseDomain(settings.baseSubdomainDomain || "quizora.com");
      setAllowSignup(settings.allowInstituteSignup);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const clearForm = () => {
    setEmail("");
    setPassword("");
    setInstituteCode("");
    setInstName("");
    setInstSubdomain("");
    setError(null);
  };

  const switchRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setMode("login");
    setSubmittedInst(null);
    clearForm();
  };

  const switchMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    clearForm();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // INSTITUTE-ONLY SELF SIGNUP -> PENDING SUPER ADMIN APPROVAL
    if (role === "institute" && mode === "register") {
      if (!instName.trim() || !instituteCode.trim() || !email.trim()) {
        setError("Please fill in Institute Name, Code, and Admin Email.");
        return;
      }
      const existingList = loadManagedInstitutes();
      const code = instituteCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (existingList.some((i) => i.code.toUpperCase() === code)) {
        setError(`Institute code "${code}" is already registered. Choose another code.`);
        return;
      }
      const slug = (instSubdomain.trim() || code)
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "");

      const created: ManagedInstitute = {
        id: makePlatformId("inst"),
        name: instName.trim(),
        code,
        domain: `${slug}.${baseDomain}`,
        domainStatus: "Not Connected",
        ownerEmail: email.trim().toLowerCase(),
        planId: instPlanId || plans[0]?.id || "plan-starter",
        status: "Pending Approval",
        studentsCount: 0,
        testsCount: 0,
        brandColor: "#3157C8",
        logoText: instName.trim().slice(0, 2).toUpperCase(),
        joinedDate: "30 Dec 2026",
      };
      saveManagedInstitutes([created, ...existingList]);
      setSubmittedInst(created);
      return;
    }

    // INSTITUTE LOGIN -> CHECK SUPER ADMIN APPROVAL
    if (role === "institute") {
      const cleanEmail = email.trim().toLowerCase();
      const cleanCode = instituteCode.trim().toUpperCase();
      const managedList = loadManagedInstitutes();
      const matched = managedList.find(
        (i) =>
          (cleanEmail && i.ownerEmail.toLowerCase() === cleanEmail) ||
          (cleanCode && i.code.toUpperCase() === cleanCode)
      );

      if (!matched) {
        setError(
          "No institute account found with that email or code. Register your institute or double-check your details."
        );
        return;
      }
      if (matched.status === "Pending Approval") {
        setError(
          `${matched.name} (${matched.code}) is pending Super Admin approval. You will be able to sign in once approved.`
        );
        return;
      }
      if (matched.status === "Rejected" || matched.status === "Suspended") {
        setError(
          `Access for ${matched.name} (${matched.code}) is currently ${matched.status.toLowerCase()}. Please contact ${QUIZORA_BRAND.supportEmail}.`
        );
        return;
      }

      if (matched.code.toUpperCase() !== institute.shortCode.toUpperCase()) {
        updateInstitute({
          name: matched.name,
          shortCode: matched.code,
          primaryColor: matched.brandColor,
          logoText: matched.logoText,
          subdomain: matched.domain.split(".")[0],
          customDomain: matched.customDomain,
          domainStatus: matched.domainStatus,
          supportEmail: matched.ownerEmail,
        });
      }

      const res = login(cleanEmail, "institute", matched.code);
      if (!res.ok) {
        setError(res.error || "Sign in failed.");
        return;
      }
      router.push("/institute");
      return;
    }

    // STUDENT LOGIN -> MUST BELONG TO AN APPROVED INSTITUTE
    const cleanCode = instituteCode.trim().toUpperCase();
    const res = login(email.trim().toLowerCase(), "student", cleanCode || undefined);
    if (!res.ok) {
      setError(res.error || "Invalid student credentials.");
      return;
    }
    router.push("/student");
  };

  const handleSandboxDemo = (targetRole: UserRole) => {
    const demoEmail =
      targetRole === "institute" ? "admin@globalieltsprep.edu" : "rahul@student.quizora.app";
    login(demoEmail, targetRole, "GIP2026");
    router.push(targetRole === "institute" ? "/institute" : "/student");
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden grid lg:grid-cols-12 bg-slate-50">
      {/* Left Quizora Brand Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-[#0B1F4D] text-white px-10 xl:px-14 py-9 flex-col justify-between">
        <div
          className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, #3157C8, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #60A5FA, transparent 70%)" }}
        />

        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-blue-200 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Quizora home
          </Link>
          <QuizoraLogo size="lg" showTagline dark />
        </div>

        <div className="relative z-10 max-w-lg my-auto py-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
            <Sparkles className="h-3.5 w-3.5 text-blue-300" />
            B2B White-Label Platform
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight leading-tight">
            {role === "student"
              ? "Sign in to your institute's exam portal."
              : mode === "register"
              ? "Apply for a white-label institute portal."
              : "Manage your coaching institute in one place."}
          </h1>
          <p className="mt-4 text-blue-100/85 text-sm leading-relaxed">
            {role === "student"
              ? "Enter the email, password, and institute code issued by your coaching institute to access your assigned IELTS & PTE mock tests."
              : "Quizora licenses white-label IELTS & PTE software exclusively to coaching institutes. After Super Admin approval, features unlock per your purchased plan."}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-lg font-bold text-white">Institute Only</p>
              <p className="text-xs text-blue-200/80">Self-signup</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">Verified</p>
              <p className="text-xs text-blue-200/80">Super Admin approval</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">White-Label</p>
              <p className="text-xs text-blue-200/80">Your logo &amp; domain</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-3 text-xs text-blue-200/80">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>Role-isolated portals · Multi-tenant IELTS &amp; PTE SaaS</span>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="lg:col-span-7 flex items-center justify-center p-5 sm:p-8 lg:overflow-y-auto">
        <div className="w-full max-w-[540px]">
          <div className="lg:hidden flex items-center justify-between mb-6">
            <QuizoraLogo size="md" />
            <Link href="/" className="text-xs font-medium text-slate-500 hover:text-slate-800">
              ← Home
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xl shadow-slate-900/5">
            {/* Role Switcher */}
            <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 mb-4">
              <button
                type="button"
                onClick={() => switchRole("student")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  role === "student"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <GraduationCap className="h-4 w-4 text-[#3157C8]" />
                Student
              </button>
              <button
                type="button"
                onClick={() => switchRole("institute")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  role === "institute"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <ShieldCheck className="h-4 w-4 text-[#3157C8]" />
                Institute
              </button>
            </div>

            {submittedInst ? (
              <div className="text-center space-y-4 py-4">
                <span className="mx-auto h-12 w-12 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                  <Clock className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Waiting for Super Admin Approval
                  </h2>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Your application for <strong>{submittedInst.name}</strong> (
                    <span className="font-mono font-semibold">{submittedInst.code}</span>) has been
                    submitted. You can sign in once the Quizora Super Admin approves your account.
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-left text-xs space-y-1">
                  <p>
                    <span className="text-slate-500">Subdomain:</span>{" "}
                    <span className="font-mono font-semibold text-slate-900">
                      {submittedInst.domain}
                    </span>
                  </p>
                  <p>
                    <span className="text-slate-500">Admin Email:</span>{" "}
                    <span className="font-medium text-slate-900">{submittedInst.ownerEmail}</span>
                  </p>
                  <p>
                    <span className="text-slate-500">Status:</span>{" "}
                    <span className="font-semibold text-amber-700">Pending Approval</span>
                  </p>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedInst(null);
                      switchMode("login");
                    }}
                    className="w-full rounded-xl bg-[#3157C8] py-2.5 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                  <Link
                    href="/"
                    className="w-full inline-flex items-center justify-center rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Return to Home
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                    {role === "student"
                      ? "Student Sign In"
                      : mode === "register"
                      ? "Register Your Institute"
                      : "Institute Admin Login"}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {role === "student"
                      ? "Sign in with the account issued by your coaching institute."
                      : mode === "register"
                      ? "Only institutes can sign up. Accounts require Super Admin approval."
                      : "Sign in to manage students, fees, tests, results, and branding."}
                  </p>
                </div>

                {/* Only Institute can switch to Register */}
                {role === "institute" && (
                  <div className="flex gap-4 border-b border-slate-100 mb-4 text-sm">
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className={`pb-2 font-semibold border-b-2 transition-colors cursor-pointer ${
                        mode === "login"
                          ? "border-[#3157C8] text-[#3157C8]"
                          : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Sign In
                    </button>
                    {allowSignup && (
                      <button
                        type="button"
                        onClick={() => switchMode("register")}
                        className={`pb-2 font-semibold border-b-2 transition-colors cursor-pointer ${
                          mode === "register"
                            ? "border-[#3157C8] text-[#3157C8]"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        Institute Signup
                      </button>
                    )}
                  </div>
                )}

                {role === "student" && (
                  <div className="mb-3 rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-2 text-[11px] text-slate-700">
                    No public student signup: your coaching institute creates and manages your
                    student account.
                  </div>
                )}

                {error && (
                  <div className="mb-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 leading-relaxed">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {role === "institute" && mode === "register" ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Institute Name
                          </label>
                          <div className="relative">
                            <Building2 className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              required
                              value={instName}
                              onChange={(e) => setInstName(e.target.value)}
                              placeholder="e.g., Summit IELTS Academy"
                              className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-9 pr-3 py-2 text-sm text-slate-900"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Institute Code
                          </label>
                          <input
                            type="text"
                            required
                            value={instituteCode}
                            onChange={(e) => setInstituteCode(e.target.value.toUpperCase())}
                            placeholder="SMT2026"
                            className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-mono uppercase text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Admin Email
                          </label>
                          <div className="relative">
                            <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="email"
                              required
                              autoComplete="off"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="admin@yourinstitute.com"
                              className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-9 pr-3 py-2 text-sm text-slate-900"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Password
                          </label>
                          <div className="relative">
                            <KeyRound className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type={showPassword ? "text" : "password"}
                              required
                              autoComplete="new-password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Create password"
                              className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-9 pr-9 py-2 text-sm text-slate-900"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((v) => !v)}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                              aria-label="Toggle password visibility"
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Preferred Plan
                          </label>
                          <select
                            value={instPlanId}
                            onChange={(e) => setInstPlanId(e.target.value)}
                            className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900"
                          >
                            {plans.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} (${p.priceMonthly}/mo)
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Requested Subdomain
                          </label>
                          <div className="flex items-center rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50">
                            <input
                              type="text"
                              value={instSubdomain}
                              onChange={(e) =>
                                setInstSubdomain(
                                  e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
                                )
                              }
                              placeholder="youracademy"
                              className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm font-mono text-slate-900 focus:outline-none"
                            />
                            <span className="px-2.5 py-2 text-[11px] font-mono text-slate-500 border-l border-slate-200 bg-slate-100 shrink-0">
                              .{baseDomain}
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          {role === "institute" ? "Institute Admin Email" : "Email Address"}
                        </label>
                        <div className="relative">
                          <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            autoComplete="off"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={
                              role === "institute" ? "admin@yourinstitute.com" : "you@student.com"
                            }
                            className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-3.5 py-2.5 text-sm text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Password
                          </label>
                          <div className="relative">
                            <KeyRound className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type={showPassword ? "text" : "password"}
                              required
                              autoComplete="new-password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Enter password"
                              className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-9 py-2.5 text-sm text-slate-900"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((v) => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                              aria-label="Toggle password visibility"
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Institute Code
                          </label>
                          <div className="relative">
                            <Building2 className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              required
                              value={instituteCode}
                              onChange={(e) => setInstituteCode(e.target.value.toUpperCase())}
                              placeholder="Enter code"
                              className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-3 py-2.5 text-sm font-mono uppercase text-slate-900"
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    className="btn-brand w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold shadow-md mt-1 cursor-pointer"
                  >
                    {role === "student"
                      ? "Sign In as Student"
                      : mode === "register"
                      ? "Submit for Super Admin Approval"
                      : "Sign In to Institute Portal"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {/* Optional Sandbox Shortcuts */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 text-center mb-2.5">
                    Optional Preview Sandbox
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleSandboxDemo("student")}
                      className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                    >
                      Demo Student →
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSandboxDemo("institute")}
                      className="rounded-xl border border-[#3157C8]/25 bg-[#EFF3FC] hover:bg-[#E1E8FA] px-3 py-2 text-xs font-semibold text-[#3157C8] transition-colors cursor-pointer"
                    >
                      Demo Institute →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <p className="mt-3.5 text-center text-xs text-slate-500">
            Need help signing in? Contact{" "}
            <span className="font-medium text-slate-700">{QUIZORA_BRAND.supportEmail}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading login portal…
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
