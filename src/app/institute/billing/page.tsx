"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useApp } from "@/context/AppContext";
import {
  INITIAL_MANAGED_INSTITUTES,
  INITIAL_SUBSCRIPTION_ORDERS,
  INITIAL_SUBSCRIPTION_PLANS,
} from "@/data/platform-seed";
import {
  createSubscriptionOrder,
  loadManagedInstitutes,
  loadOrders,
  loadPlans,
  saveManagedInstitutes,
  saveOrders,
} from "@/lib/platform-store";
import type {
  ManagedInstitute,
  PlatformSubscriptionOrder,
  SubscriptionPlanDef,
} from "@/types/platform";
import { cn } from "@/lib/utils";

export default function InstituteBillingPage() {
  const { institute, users, tests, notify } = useApp();
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(INITIAL_SUBSCRIPTION_PLANS);
  const [institutes, setInstitutes] = useState<ManagedInstitute[]>(INITIAL_MANAGED_INSTITUTES);
  const [orders, setOrders] = useState<PlatformSubscriptionOrder[]>(INITIAL_SUBSCRIPTION_ORDERS);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setPlans(loadPlans());
      setInstitutes(loadManagedInstitutes());
      setOrders(loadOrders());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const currentInst = useMemo(
    () =>
      institutes.find((i) => i.code.toUpperCase() === institute.shortCode.toUpperCase()) ??
      institutes[0],
    [institutes, institute.shortCode]
  );

  const activePlan = useMemo(
    () => plans.find((p) => p.id === currentInst?.planId) ?? plans[0],
    [plans, currentInst]
  );

  const myOrders = useMemo(
    () => orders.filter((o) => o.instituteCode.toUpperCase() === (currentInst?.code || "").toUpperCase()),
    [orders, currentInst]
  );

  const studentCount = users.filter((u) => u.role === "student").length;
  const activePlans = plans.filter((p) => p.status === "Active");

  const handlePurchasePlan = (plan: SubscriptionPlanDef) => {
    if (!currentInst) return;
    const nextInst = institutes.map((i) =>
      i.id === currentInst.id ? { ...i, planId: plan.id, status: "Active" as const } : i
    );
    setInstitutes(nextInst);
    saveManagedInstitutes(nextInst);

    const newOrder = createSubscriptionOrder({
      instituteCode: currentInst.code,
      instituteName: currentInst.name,
      planId: plan.id,
      planName: plan.name,
      amount: plan.priceMonthly,
      status: "Paid",
      date: "30 Dec 2026",
    });
    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    saveOrders(nextOrders);
    window.dispatchEvent(new Event("quizora-entitlements-updated"));

    notify(
      `Subscribed to ${plan.name}`,
      `Demo purchase recorded ($${plan.priceMonthly}/mo) and synced to Super Admin.`,
      "success"
    );
  };

  return (
    <PortalShell
      role="institute"
      title="Subscription & History"
      subtitle="Your purchased plan, available Super Admin plans, and all billing transactions"
    >
      {/* Current Active Plan Banner */}
      <div className="rounded-2xl bg-[#0B1F4D] text-white p-6 sm:p-7 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-blue-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Active Institute Subscription
          </span>
          <h2 className="text-2xl font-bold">
            {activePlan?.name || "Starter"} Plan{" "}
            <span className="text-base font-normal text-blue-200">
              (${activePlan?.priceMonthly ?? 0} / mo)
            </span>
          </h2>
          <p className="text-xs text-blue-100/85">
            {currentInst?.name} ({currentInst?.code}) · Status: {currentInst?.status}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-center">
            <p className="text-[11px] text-blue-200">Students</p>
            <p className="text-lg font-bold tabular-nums">
              {studentCount} / {activePlan?.maxStudents.toLocaleString() ?? "∞"}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/10 px-4 py-3 text-center">
            <p className="text-[11px] text-blue-200">Tests</p>
            <p className="text-lg font-bold tabular-nums">
              {tests.length} / {activePlan?.maxTests.toLocaleString() ?? "∞"}
            </p>
          </div>
        </div>
      </div>

      {/* Available Plans Created by Super Admin */}
      <div className="mb-6 space-y-3">
        <div>
          <h3 className="text-base font-bold text-[#0B1F4D]">
            Available Plans (Created by Super Admin Owner)
          </h3>
          <p className="text-xs text-[#64748B]">
            Any new plan created in Super Admin Console appears here automatically for purchase.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {activePlans.map((plan) => {
            const isCurrent = plan.id === activePlan?.id;
            return (
              <div
                key={plan.id}
                className={cn(
                  "rounded-2xl bg-white p-6 border flex flex-col justify-between gap-5",
                  isCurrent
                    ? "border-[#3157C8] ring-2 ring-[#3157C8]/15"
                    : "border-[#E5EAF1]"
                )}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg font-bold text-[#0B1F4D]">{plan.name}</h4>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-[#16A36A]">
                        <CheckCircle2 className="h-3 w-3" /> Active
                      </span>
                    )}
                  </div>
                  <p className="text-3xl font-bold text-[#0B1F4D] tabular-nums">
                    ${plan.priceMonthly}
                    <span className="text-xs font-normal text-[#64748B]"> / mo</span>
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Up to {plan.maxStudents.toLocaleString()} students · {plan.maxTests.toLocaleString()} tests
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-[#E5EAF1] text-xs text-[#334155]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16A36A] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                    <li className="flex items-center gap-2">
                      <Check
                        className={cn(
                          "h-3.5 w-3.5 shrink-0",
                          plan.customSubdomain ? "text-[#16A36A]" : "text-slate-300"
                        )}
                      />
                      <span className={!plan.customSubdomain ? "text-slate-400 line-through" : ""}>
                        Free Quizora Subdomain
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check
                        className={cn(
                          "h-3.5 w-3.5 shrink-0",
                          plan.customDomainAllowed ? "text-[#16A36A]" : "text-slate-300"
                        )}
                      />
                      <span
                        className={!plan.customDomainAllowed ? "text-slate-400 line-through" : ""}
                      >
                        Custom Domain (White-Label)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check
                        className={cn(
                          "h-3.5 w-3.5 shrink-0",
                          plan.analyticsExportsAllowed ? "text-[#16A36A]" : "text-slate-300"
                        )}
                      />
                      <span
                        className={
                          !plan.analyticsExportsAllowed ? "text-slate-400 line-through" : ""
                        }
                      >
                        CSV Exports &amp; Analytics
                      </span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={isCurrent}
                  onClick={() => handlePurchasePlan(plan)}
                  className={cn(
                    "w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-colors",
                    isCurrent
                      ? "bg-[#F5F7FA] text-[#64748B] border border-[#E5EAF1] cursor-default"
                      : "bg-[#3157C8] text-white hover:bg-[#2646A8] cursor-pointer"
                  )}
                >
                  <CreditCard className="h-3.5 w-3.5" />
                  {isCurrent ? "Current Plan" : `Purchase ${plan.name} (Demo)`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Purchase History Table */}
      <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E5EAF1]">
          <h3 className="text-sm font-bold text-[#0B1F4D]">Subscription Invoices</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
              <tr>
                <th className="px-5 py-2.5 font-medium">Invoice</th>
                <th className="px-5 py-2.5 font-medium">Plan</th>
                <th className="px-5 py-2.5 font-medium">Amount</th>
                <th className="px-5 py-2.5 font-medium">Date</th>
                <th className="px-5 py-2.5 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1]">
              {myOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-[#64748B]">
                    No invoices yet. Purchase a plan above to test the live flow.
                  </td>
                </tr>
              ) : (
                myOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3 font-mono font-medium text-[#0B1F4D]">{ord.invoice}</td>
                    <td className="px-5 py-3 text-[#172033]">{ord.planName}</td>
                    <td className="px-5 py-3 font-semibold text-[#0B1F4D] tabular-nums">
                      ${ord.amount}
                    </td>
                    <td className="px-5 py-3 text-[#64748B]">{ord.date}</td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className={cn(
                          "inline-block rounded border px-2 py-0.5 text-[11px] font-medium",
                          ord.status === "Paid"
                            ? "border-emerald-200 bg-[#ECFDF5] text-[#16A36A]"
                            : "border-amber-200 bg-[#FFFBEB] text-[#B45309]"
                        )}
                      >
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PortalShell>
  );
}
