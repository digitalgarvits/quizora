"use client";

import { useEffect, useMemo, useState } from "react";
import {
  INITIAL_MANAGED_INSTITUTES,
  INITIAL_SUBSCRIPTION_PLANS,
} from "@/data/platform-seed";
import { loadManagedInstitutes, loadPlans } from "@/lib/platform-store";
import type { ManagedInstitute, SubscriptionPlanDef } from "@/types/platform";

export interface InstituteEntitlements {
  inst: ManagedInstitute | null;
  plan: SubscriptionPlanDef | null;
  isApproved: boolean;
  isPending: boolean;
  isBlocked: boolean;
  maxStudents: number;
  maxTests: number;
  canUseSubdomain: boolean;
  canUseCustomDomain: boolean;
  canExportCsv: boolean;
}

export function computeEntitlements(
  instituteCode: string,
  institutes: ManagedInstitute[],
  plans: SubscriptionPlanDef[]
): InstituteEntitlements {
  const code = instituteCode.trim().toUpperCase();
  const inst =
    institutes.find((i) => i.code.toUpperCase() === code) ?? null;
  const plan = inst
    ? plans.find((p) => p.id === inst.planId) ?? plans[0] ?? null
    : plans[0] ?? null;

  const status = inst?.status ?? "Active";
  const isApproved = status === "Active" || status === "Trial";
  const isPending = status === "Pending Approval";
  const isBlocked = status === "Suspended" || status === "Rejected" || status === "Past Due";

  return {
    inst,
    plan,
    isApproved,
    isPending,
    isBlocked,
    maxStudents: plan?.maxStudents ?? 100,
    maxTests: plan?.maxTests ?? 30,
    canUseSubdomain: Boolean(plan?.customSubdomain),
    canUseCustomDomain: Boolean(plan?.customDomainAllowed ?? (plan?.priceMonthly ?? 0) >= 200),
    canExportCsv: Boolean(plan?.analyticsExportsAllowed ?? (plan?.priceMonthly ?? 0) >= 100),
  };
}

export function useInstituteEntitlements(instituteCode: string): InstituteEntitlements {
  const [institutes, setInstitutes] = useState<ManagedInstitute[]>(INITIAL_MANAGED_INSTITUTES);
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(INITIAL_SUBSCRIPTION_PLANS);

  useEffect(() => {
    const sync = () => {
      setInstitutes(loadManagedInstitutes());
      setPlans(loadPlans());
    };
    const id = window.setTimeout(sync, 0);
    window.addEventListener("quizora-entitlements-updated", sync);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("quizora-entitlements-updated", sync);
    };
  }, []);

  return useMemo(
    () => computeEntitlements(instituteCode, institutes, plans),
    [instituteCode, institutes, plans]
  );
}
