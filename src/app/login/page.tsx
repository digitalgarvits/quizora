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
  User as UserIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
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

  // Shared fields
  const [email, setEmail] = useState(
    initialRole === "institute" ? "admin@globalieltsprep.edu" : "rahul@student.quizora.app"
  );
  const [password, setPassword] = useState("demo1234");
  const [instituteCodeOverride, setInstituteCodeOverride] = useState<string | null>(null);
  const instituteCode = instituteCodeOverride ?? institute.shortCode;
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

  const switchRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setMode("login");
    setError(null);
    setSubmittedInst(null);
    setEmail(nextRole === "institute" ? "admin@globalieltsprep.edu" : "rahul@student.quizora.app");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // INSTITUTE-ONLY SELF SIGNUP -> PENDING SUPER ADMIN APPROVAL
    if (role === "institute" && mode === "register") {
      if (!instName.trim() || !instituteCode.trim() || !email.trim()) {
        setError("Please fill in Institute Name, Code, and Email.");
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
      const managedList = loadManagedInstitutes();
      const matched = managedList.find(
        (i) =>
          i.ownerEmail.toLowerCase() === email.trim().toLowerCase() ||
          i.code.toUpperCase() === instituteCode.trim().toUpperCase()
      );
      if (matched) {
        if (matched.status === "Pending Approval") {
          setError(
            `${matched.name} (${matched.code}) is pending Super Admin approval. Once approved in /super-admin/institutes, you can sign in and use the portal.`
          );
          return;
        }
        if (matched.status === "Rejected" || matched.status === "Suspended") {
          setError(
            `Access for ${matched.name} (${matched.code}) is currently ${matched.status.toLowerCase()}. Please contact the Quizora Super Admin.`
          );
          return;
        }
        // Keep active InstituteConfig synced to approved institute if switching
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
      }
    }

    const res = login(email, role, instituteCode);
    if (!res.ok) {
      setError(res.error || "Invalid credentials.");
      return;
    }
    router.push(role === "institute" ? "/institute" : "/student");
  };

  const handleQuickDemo = (targetRole: UserRole) => {
    const demoEmail =
      targetRole === "institute" ? "admin@globalieltsprep.edu" : "rahul@student.quizora.app";
    login(demoEmail, targetRole, "GIP2026");
    router.push(targetRole === "institute" ? "/institute" : "/student");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-slate-50">
      {/* Left Brand Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 relative overflow-hidden bg-slate-950 text-white p-10 xl:p-14 flex-col justify-between">
        <div
          className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, var(--brand), transparent 70%)" }}
        />
        <div
          className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 70%)" }}
        />
        <div className="absolute inset-0 bg-dot-pattern opacity-15" />

        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {institute.name} home
          </Link>
          <BrandLogo size="lg" showTagline dark />
        </div>

        <div className="relative z-10 max-w-lg my-auto py-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-indigo-200">
            <Sparkles className="h-3.5 w-3.5" />
            Institute Code:{" "}
            <span className="font-mono font-bold text-white">{institute.shortCode}</span>
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight leading-tight">
            {role === "student"
              ? institute.welcomeHeadline
              : mode === "register"
              ? "Apply for a white-label institute portal."
              : `Manage ${institute.name} effortlessly.`}
          </h1>
          <p className="mt-4 text-slate-300 text-sm leading-relaxed">
            {role === "student"
              ? "Students sign in with accounts created by their coaching institute."
              : "New coaching institutes can apply for an account. After Super Admin approval, features unlock according to your purchased subscription plan."}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-lg font-bold text-white">Institute Only</p>
              <p className="text-xs text-slate-400">Self-signup</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">Approved</p>
              <p className="text-xs text-slate-400">By Super Admin</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">Plan-Gated</p>
              <p className="text-xs text-slate-400">Features &amp; limits</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-3 text-xs text-slate-400">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>Role-isolated portals · Ready for MongoDB Auth in Step 2</span>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="lg:col-span-7 xl:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-between mb-8">
            <BrandLogo size="md" />
            <Link href="/" className="text-xs font-medium text-slate-500 hover:text-slate-800">
              ← Home
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/5">
            {/* Role Switcher */}
            <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 mb-6">
              <button
                type="button"
                onClick={() => switchRole("student")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  role === "student"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <GraduationCap className="h-4 w-4 text-[var(--brand)]" />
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
                <ShieldCheck className="h-4 w-4 text-[var(--brand)]" />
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
                    Your institute signup for{" "}
                    <strong>{submittedInst.name}</strong> (
                    <span className="font-mono font-semibold">{submittedInst.code}</span>) has been
                    submitted. You will be able to access the Institute portal as soon as the Super
                    Admin approves your account.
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
                  <Link
                    href="/super-admin/institutes"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#3157C8] py-2.5 text-xs font-semibold text-white hover:bg-[#2646A8]"
                  >
                    Open Super Admin to Approve →
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedInst(null);
                      setMode("login");
                    }}
                    className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    {role === "student"
                      ? "Student Sign In"
                      : mode === "register"
                      ? "Register Your Institute"
                      : "Institute Admin Login"}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {role === "student"
                      ? "Accounts are issued by your institute admin. Sign in below to take assigned IELTS & PTE tests."
                      : mode === "register"
                      ? "Only institutes can sign up. Accounts require Super Admin approval before portal access."
                      : "Manage students, fees, tests, results, complaints, and white-label settings."}
                  </p>
                </div>

                {/* Only Institute can switch to Register */}
                {role === "institute" && (
                  <div className="flex gap-4 border-b border-slate-100 mb-5 text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("login");
                        setError(null);
                      }}
                      className={`pb-2.5 font-semibold border-b-2 transition-colors cursor-pointer ${
                        mode === "login"
                          ? "border-[var(--brand)] text-[var(--brand)]"
                          : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Sign In
                    </button>
                    {allowSignup && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode("register");
                          setError(null);
                          setEmail("");
                          setInstituteCodeOverride("");
                        }}
                        className={`pb-2.5 font-semibold border-b-2 transition-colors cursor-pointer ${
                          mode === "register"
                            ? "border-[var(--brand)] text-[var(--brand)]"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        Institute Signup
                      </button>
                    )}
                  </div>
                )}

                {role === "student" && (
                  <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-2.5 text-[11px] text-slate-700">
                    No public student signup: your coaching institute creates and manages your
                    student account.
                  </div>
                )}

                {error && (
                  <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 leading-relaxed">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {role === "institute" && mode === "register" && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Institute Name
                      </label>
                      <div className="relative">
                        <UserIcon className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={instName}
                          onChange={(e) => setInstName(e.target.value)}
                          placeholder="e.g., Summit IELTS Academy"
                          className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-3.5 py-2.5 text-sm text-slate-900"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {role === "institute" ? "Institute Admin Email" : "Email Address"}
                    </label>
                    <div className="relative">
                      <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={
                          role === "institute" ? "admin@yourinstitute.edu" : "you@student.edu"
                        }
                        className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-3.5 py-2.5 text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <KeyRound className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-10 py-2.5 text-sm text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className={role === "institute" && mode === "register" ? "" : "sm:col-span-2"}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Institute Code
                      </label>
                      <div className="relative">
                        <Building2 className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={instituteCode}
                          onChange={(e) => setInstituteCodeOverride(e.target.value.toUpperCase())}
                          placeholder={mode === "register" ? "e.g., SMT2026" : "GIP2026"}
                          className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-3.5 py-2.5 text-sm font-mono uppercase text-slate-900"
                        />
                      </div>
                    </div>

                    {role === "institute" && mode === "register" && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Preferred Plan
                        </label>
                        <select
                          value={instPlanId}
                          onChange={(e) => setInstPlanId(e.target.value)}
                          className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm text-slate-900"
                        >
                          {plans.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} (${p.priceMonthly}/mo)
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {role === "institute" && mode === "register" && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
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
                          placeholder="summit"
                          className="flex-1 bg-transparent px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:outline-none"
                        />
                        <span className="px-3 py-2.5 text-xs font-mono text-slate-500 border-l border-slate-200 bg-slate-100">
                          .{baseDomain}
                        </span>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-brand w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold shadow-md mt-2 cursor-pointer"
                  >
                    {role === "student"
                      ? "Sign In as Student"
                      : mode === "register"
                      ? "Submit for Super Admin Approval"
                      : "Sign In to Institute CMS"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {/* Quick 1-click Demo Access */}
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 text-center mb-3">
                    Instant Step-1 Demo Access
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleQuickDemo("student")}
                      className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                    >
                      Demo Student →
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickDemo("institute")}
                      className="rounded-xl border border-[var(--brand-border)] bg-[var(--brand-softer)] hover:bg-[var(--brand-soft)] px-3 py-2 text-xs font-semibold text-[var(--brand)] transition-colors cursor-pointer"
                    >
                      Demo Admin →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <p className="mt-5 text-center text-xs text-slate-500">
            Need help signing in? Contact{" "}
            <span className="font-medium text-slate-700">{institute.supportEmail}</span>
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
