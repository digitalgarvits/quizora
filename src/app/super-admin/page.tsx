"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Globe,
  Layers,
  Receipt,
  Settings,
} from "lucide-react";
import { SuperAdminShell } from "@/components/SuperAdminShell";
import {
  INITIAL_MANAGED_INSTITUTES,
  INITIAL_PLATFORM_TESTS,
  INITIAL_SUBSCRIPTION_ORDERS,
  INITIAL_SUBSCRIPTION_PLANS,
} from "@/data/platform-seed";
import {
  loadManagedInstitutes,
  loadOrders,
  loadPlans,
  loadPlatformTests,
} from "@/lib/platform-store";
import type {
  ManagedInstitute,
  PlatformSubscriptionOrder,
  PlatformTest,
  SubscriptionPlanDef,
} from "@/types/platform";
import { cn } from "@/lib/utils";

export default function SuperAdminDashboardPage() {
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(INITIAL_SUBSCRIPTION_PLANS);
  const [institutes, setInstitutes] = useState<ManagedInstitute[]>(INITIAL_MANAGED_INSTITUTES);
  const [orders, setOrders] = useState<PlatformSubscriptionOrder[]>(INITIAL_SUBSCRIPTION_ORDERS);
  const [platformTests, setPlatformTests] = useState<PlatformTest[]>(INITIAL_PLATFORM_TESTS);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setPlans(loadPlans());
      setInstitutes(loadManagedInstitutes());
      setOrders(loadOrders());
      setPlatformTests(loadPlatformTests());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const totalStudents = institutes.reduce((s, i) => s + i.studentsCount, 0);
  const activeCount = institutes.filter((i) => i.status === "Active").length;
  const pendingApprovalCount = institutes.filter((i) => i.status === "Pending Approval").length;
  const activeMrr = useMemo(
    () =>
      institutes.reduce((sum, inst) => {
        if (inst.status !== "Active") return sum;
        const plan = plans.find((p) => p.id === inst.planId);
        return sum + (plan?.priceMonthly ?? 0);
      }, 0),
    [institutes, plans]
  );
  const customDomainCount = institutes.filter((i) => Boolean(i.customDomain)).length;
  const paidRevenue = orders
    .filter((o) => o.status === "Paid")
    .reduce((sum, o) => sum + o.amount, 0);

  return (
    <SuperAdminShell
      title="Dashboard"
      subtitle="Owner overview across partner institutes, plans, assigned tests, and billing"
      actions={
        <>
          <Link
            href="/super-admin/tests"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F4D] hover:bg-[#F5F7FA]"
          >
            <ClipboardList className="h-3.5 w-3.5 text-[#3157C8]" />
            Manage Tests
          </Link>
          <Link
            href="/super-admin/institutes"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2646A8]"
          >
            <Building2 className="h-3.5 w-3.5" />
            Add Partner
          </Link>
        </>
      }
    >
      <div className="space-y-6">
        {pendingApprovalCount > 0 && (
          <div className="rounded-xl border border-amber-200 bg-[#FFFBEB] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#92400E]">
              <strong>{pendingApprovalCount}</strong> new institute signup
              {pendingApprovalCount === 1 ? " is" : "s are"} waiting for your approval before they can access the portal.
            </p>
            <Link
              href="/super-admin/institutes"
              className="rounded-lg bg-[#B45309] px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800"
            >
              Review &amp; Approve →
            </Link>
          </div>
        )}

        {/* KPIs */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Partner Institutes",
              value: institutes.length,
              note: `${activeCount} active · ${customDomainCount} custom domains`,
              href: "/super-admin/institutes",
            },
            {
              label: "Active Plans",
              value: plans.filter((p) => p.status === "Active").length,
              note: `${plans.length} total plans created`,
              href: "/super-admin/plans",
            },
            {
              label: "Master Tests",
              value: platformTests.length,
              note: `${platformTests.filter((t) => t.status === "Published").length} published to partners`,
              href: "/super-admin/tests",
            },
            {
              label: "Active MRR",
              value: `$${activeMrr}`,
              note: `$${paidRevenue} collected · ${totalStudents.toLocaleString()} students`,
              href: "/super-admin/billing",
            },
          ].map((k) => (
            <Link
              key={k.label}
              href={k.href}
              className="group rounded-xl border border-[#E5EAF1] bg-white p-4 sm:p-5 hover:border-[#3157C8]/40 transition-colors"
            >
              <p className="text-xs text-[#64748B]">{k.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-[#0B1F4D] mt-1 tabular-nums">
                {k.value}
              </p>
              <p className="text-xs text-[#64748B] mt-0.5 flex items-center justify-between gap-2">
                <span className="truncate">{k.note}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#3157C8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </p>
            </Link>
          ))}
        </section>

        {/* Quick Navigation Grid */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            {
              title: "Institutes",
              desc: "Manage partners, subdomains & custom domains",
              href: "/super-admin/institutes",
              icon: Building2,
            },
            {
              title: "Plans",
              desc: "Create & edit plans institutes can buy",
              href: "/super-admin/plans",
              icon: Layers,
            },
            {
              title: "Tests",
              desc: "Add IELTS/PTE tests & assign to institutes",
              href: "/super-admin/tests",
              icon: ClipboardList,
            },
            {
              title: "Billing History",
              desc: "Track payments & invoices by institute",
              href: "/super-admin/billing",
              icon: Receipt,
            },
            {
              title: "Settings",
              desc: "Configure public website & DNS target",
              href: "/super-admin/settings",
              icon: Settings,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="rounded-xl border border-[#E5EAF1] bg-white p-4 hover:border-[#3157C8]/40 hover:bg-[#F8FAFC] transition-colors flex flex-col gap-2"
              >
                <span className="h-8 w-8 rounded-lg bg-[#EFF3FC] text-[#3157C8] flex items-center justify-center">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0B1F4D]">{card.title}</p>
                  <p className="text-[11px] text-[#64748B] leading-snug mt-0.5">{card.desc}</p>
                </div>
              </Link>
            );
          })}
        </section>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Partner Institutes Snapshot */}
          <section className="lg:col-span-7 rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#0B1F4D]">Partner Institutes</h2>
                <p className="text-xs text-[#64748B]">White-label subdomains &amp; custom domains</p>
              </div>
              <Link
                href="/super-admin/institutes"
                className="text-xs font-semibold text-[#3157C8] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Partner</th>
                    <th className="px-5 py-2.5 font-medium">Domain</th>
                    <th className="px-5 py-2.5 font-medium">Plan</th>
                    <th className="px-5 py-2.5 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF1]">
                  {institutes.slice(0, 5).map((inst) => {
                    const plan = plans.find((p) => p.id === inst.planId);
                    return (
                      <tr key={inst.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-7 w-7 rounded-md text-white text-[10px] font-bold flex items-center justify-center shrink-0"
                              style={{ backgroundColor: inst.brandColor }}
                            >
                              {inst.logoText}
                            </span>
                            <div>
                              <p className="font-semibold text-[#0B1F4D]">{inst.name}</p>
                              <p className="text-[11px] font-mono text-[#64748B]">{inst.code}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <p className="font-mono text-[#172033]">{inst.domain}</p>
                          {inst.customDomain && (
                            <p className="inline-flex items-center gap-1 text-[10px] text-[#16A36A] font-medium">
                              <Globe className="h-2.5 w-2.5" />
                              {inst.customDomain}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-3 font-medium text-[#3157C8]">
                          {plan?.name || "Unassigned"}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <span
                            className={cn(
                              "inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                              inst.status === "Active"
                                ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                                : inst.status === "Trial"
                                ? "bg-[#FFFBEB] text-[#B45309] border-amber-200"
                                : "bg-[#FEF2F2] text-[#DC5555] border-red-200"
                            )}
                          >
                            {inst.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Recent Billing Orders */}
          <section className="lg:col-span-5 rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#0B1F4D]">Recent Billing</h2>
                <p className="text-xs text-[#64748B]">Latest subscription invoices</p>
              </div>
              <Link
                href="/super-admin/billing"
                className="text-xs font-semibold text-[#3157C8] hover:underline"
              >
                Full History
              </Link>
            </div>
            <div className="divide-y divide-[#E5EAF1]">
              {orders.slice(0, 5).map((o) => (
                <div key={o.id} className="px-5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0B1F4D] truncate">
                      {o.instituteName}
                    </p>
                    <p className="text-[11px] text-[#64748B] font-mono">
                      {o.invoice} · {o.planName} · {o.date}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-[#0B1F4D] tabular-nums">${o.amount}</p>
                    <span
                      className={cn(
                        "inline-block rounded border px-1.5 py-0.5 text-[10px] font-semibold",
                        o.status === "Paid"
                          ? "border-emerald-200 bg-[#ECFDF5] text-[#16A36A]"
                          : o.status === "Pending"
                          ? "border-amber-200 bg-[#FFFBEB] text-[#B45309]"
                          : "border-red-200 bg-[#FEF2F2] text-[#DC5555]"
                      )}
                    >
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 3-Tier Architecture Summary */}
        <section className="rounded-xl border border-[#E5EAF1] bg-white p-5">
          <h2 className="text-sm font-bold text-[#0B1F4D]">White-Label 3-Tier SaaS Hierarchy</h2>
          <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
            <strong>Owner (Super Admin)</strong> manages partner institutes, creates plans, assigns master IELTS/PTE tests, tracks billing by institute, and configures the public website →{" "}
            <strong>Admin (Institute)</strong> purchases plans, connects their custom domain or Quizora subdomain, uploads their logo &amp; color theme, manages students, reviews results, and resolves student activities →{" "}
            <strong>User (Student)</strong> enrolls and takes tests inside their institute&apos;s branded portal.
          </p>
        </section>
      </div>
    </SuperAdminShell>
  );
}
