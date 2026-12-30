"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Edit3, Plus, Trash2 } from "lucide-react";
import { SuperAdminShell } from "@/components/SuperAdminShell";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import {
  INITIAL_MANAGED_INSTITUTES,
  INITIAL_SUBSCRIPTION_PLANS,
} from "@/data/platform-seed";
import {
  loadManagedInstitutes,
  loadPlans,
  makePlatformId,
  savePlans,
} from "@/lib/platform-store";
import type { ManagedInstitute, SubscriptionPlanDef } from "@/types/platform";
import { cn } from "@/lib/utils";

export default function SuperAdminPlansPage() {
  const { notify } = useApp();
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(INITIAL_SUBSCRIPTION_PLANS);
  const [institutes, setInstitutes] = useState<ManagedInstitute[]>(INITIAL_MANAGED_INSTITUTES);

  const [modalOpen, setModalOpen] = useState(false);
  const [deletePlanTarget, setDeletePlanTarget] = useState<SubscriptionPlanDef | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pName, setPName] = useState("");
  const [pPrice, setPPrice] = useState(149);
  const [pMaxStudents, setPMaxStudents] = useState(500);
  const [pMaxTests, setPMaxTests] = useState(120);
  const [pSubdomain, setPSubdomain] = useState(true);
  const [pCustomDomain, setPCustomDomain] = useState(false);
  const [pAnalyticsExport, setPAnalyticsExport] = useState(true);
  const [pStatus, setPStatus] = useState<"Active" | "Archived">("Active");
  const [pFeatures, setPFeatures] = useState(
    "Up to 500 students, IELTS & PTE mocks, Custom subdomain & domain, CSV exports"
  );

  useEffect(() => {
    const id = window.setTimeout(() => {
      setPlans(loadPlans());
      setInstitutes(loadManagedInstitutes());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setPName("");
    setPPrice(149);
    setPMaxStudents(500);
    setPMaxTests(120);
    setPSubdomain(true);
    setPCustomDomain(false);
    setPAnalyticsExport(true);
    setPStatus("Active");
    setPFeatures("Up to 500 students, IELTS & PTE mocks, Custom subdomain & domain, CSV exports");
    setModalOpen(true);
  };

  const openEdit = (plan: SubscriptionPlanDef) => {
    setEditingId(plan.id);
    setPName(plan.name);
    setPPrice(plan.priceMonthly);
    setPMaxStudents(plan.maxStudents);
    setPMaxTests(plan.maxTests);
    setPSubdomain(plan.customSubdomain);
    setPCustomDomain(Boolean(plan.customDomainAllowed));
    setPAnalyticsExport(Boolean(plan.analyticsExportsAllowed));
    setPStatus(plan.status);
    setPFeatures(plan.features.join(", "));
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) return;
    const features = pFeatures
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingId) {
      const next = plans.map((p) =>
        p.id === editingId
          ? {
              ...p,
              name: pName.trim(),
              priceMonthly: Number(pPrice) || 0,
              maxStudents: Number(pMaxStudents) || 100,
              maxTests: Number(pMaxTests) || 30,
              customSubdomain: pSubdomain,
              customDomainAllowed: pCustomDomain,
              analyticsExportsAllowed: pAnalyticsExport,
              status: pStatus,
              features,
            }
          : p
      );
      setPlans(next);
      savePlans(next);
      notify("Plan updated", `"${pName.trim()}" synced to Institute Plan & Billing.`, "success");
    } else {
      const created: SubscriptionPlanDef = {
        id: makePlatformId("plan"),
        name: pName.trim(),
        priceMonthly: Number(pPrice) || 0,
        maxStudents: Number(pMaxStudents) || 100,
        maxTests: Number(pMaxTests) || 30,
        customSubdomain: pSubdomain,
        customDomainAllowed: pCustomDomain,
        analyticsExportsAllowed: pAnalyticsExport,
        features,
        status: pStatus,
        createdAt: new Date().toISOString(),
      };
      const next = [...plans, created];
      setPlans(next);
      savePlans(next);
      notify(
        "Plan published",
        `"${created.name}" ($${created.priceMonthly}/mo) is now purchasable by institutes.`,
        "success"
      );
    }
    setModalOpen(false);
  };

  const handleToggleStatus = (plan: SubscriptionPlanDef) => {
    const nextStatus: "Active" | "Archived" = plan.status === "Active" ? "Archived" : "Active";
    const next = plans.map((p) => (p.id === plan.id ? { ...p, status: nextStatus } : p));
    setPlans(next);
    savePlans(next);
    notify(
      nextStatus === "Active" ? "Plan activated" : "Plan archived",
      `"${plan.name}" is now ${nextStatus.toLowerCase()}.`,
      "info"
    );
  };

  const handleDelete = (id: string) => {
    const next = plans.filter((p) => p.id !== id);
    setPlans(next);
    savePlans(next);
    window.dispatchEvent(new Event("quizora-entitlements-updated"));
    notify("Plan deleted", "Removed from the owner plan catalog.", "info");
    setDeletePlanTarget(null);
  };

  return (
    <SuperAdminShell
      title="Plans"
      subtitle="Subscription plans that partner institutes can buy inside /institute/billing"
      actions={
        <>
          <Link
            href="/institute/billing"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#0B1F4D] hover:bg-[#F5F7FA]"
          >
            Preview Institute View
          </Link>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Create Plan
          </button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="rounded-xl border border-[#E5EAF1] bg-[#EFF3FC] px-4 py-3 text-xs text-[#172033]">
          <strong>Live Sync:</strong> Any plan marked <strong>Active</strong> here immediately appears for institutes to purchase under{" "}
          <Link href="/institute/billing" className="font-semibold text-[#3157C8] underline">
            Institute → Plan &amp; Billing
          </Link>
          .
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {plans.map((p) => {
            const subscribedCount = institutes.filter((i) => i.planId === p.id).length;
            return (
              <div
                key={p.id}
                className={cn(
                  "rounded-xl border bg-white p-5 flex flex-col justify-between gap-4",
                  p.status === "Active" ? "border-[#E5EAF1]" : "border-dashed border-slate-300 opacity-80"
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-[#0B1F4D]">{p.name}</h3>
                        <span
                          className={cn(
                            "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                            p.status === "Active"
                              ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                              : "bg-slate-100 text-slate-600 border-slate-200"
                          )}
                        >
                          {p.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {subscribedCount} {subscribedCount === 1 ? "institute" : "institutes"} subscribed
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="p-1.5 rounded-lg text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#3157C8] cursor-pointer"
                        title="Edit plan"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletePlanTarget(p)}
                        className="p-1.5 rounded-lg text-[#64748B] hover:bg-red-50 hover:text-[#DC5555] cursor-pointer"
                        title="Delete plan"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-3xl font-bold text-[#3157C8] mt-4 tabular-nums">
                    ${p.priceMonthly}
                    <span className="text-xs font-normal text-[#64748B]"> / mo</span>
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-1">
                    Up to {p.maxStudents.toLocaleString()} students · {p.maxTests.toLocaleString()} tests
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <span className={cn("rounded border px-1.5 py-0.5 text-[10px] font-medium", p.customSubdomain ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-400 border-slate-200 line-through")}>
                      Subdomain
                    </span>
                    <span className={cn("rounded border px-1.5 py-0.5 text-[10px] font-medium", p.customDomainAllowed ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-400 border-slate-200 line-through")}>
                      Custom Domain
                    </span>
                    <span className={cn("rounded border px-1.5 py-0.5 text-[10px] font-medium", p.analyticsExportsAllowed ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-400 border-slate-200 line-through")}>
                      CSV Exports
                    </span>
                  </div>

                  <ul className="mt-4 pt-3 border-t border-[#E5EAF1] space-y-2 text-xs text-[#475569]">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#E5EAF1]">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="flex-1 rounded-lg border border-[#E5EAF1] bg-white py-2 text-xs font-semibold text-[#0B1F4D] hover:bg-[#F5F7FA] cursor-pointer"
                  >
                    Edit Plan
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(p)}
                    className="flex-1 rounded-lg border border-[#E5EAF1] bg-[#F8FAFC] py-2 text-xs font-semibold text-[#475569] hover:bg-[#EFF3FC] hover:text-[#3157C8] cursor-pointer"
                  >
                    {p.status === "Active" ? "Archive" : "Activate"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Subscription Plan" : "Create Subscription Plan"}
        description="Institutes can immediately purchase active plans in /institute/billing."
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="plans-crud-form"
              className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {editingId ? "Save Changes" : "Publish Plan"}
            </button>
          </>
        }
      >
        <form id="plans-crud-form" onSubmit={handleSave} className="space-y-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Plan Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Pro Academy"
              value={pName}
              onChange={(e) => setPName(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] text-[#64748B] mb-1">$/mo</label>
              <input
                type="number"
                min={0}
                value={pPrice}
                onChange={(e) => setPPrice(Number(e.target.value))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#64748B] mb-1">Max Students</label>
              <input
                type="number"
                min={1}
                value={pMaxStudents}
                onChange={(e) => setPMaxStudents(Number(e.target.value))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#64748B] mb-1">Max Tests</label>
              <input
                type="number"
                min={1}
                value={pMaxTests}
                onChange={(e) => setPMaxTests(Number(e.target.value))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-sm"
              />
            </div>
          </div>
          <div className="space-y-2 rounded-lg border border-[#E5EAF1] bg-[#F8FAFC] p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
              Feature Entitlements Unlocked
            </p>
            <label className="flex items-center gap-2 text-xs text-[#172033] cursor-pointer">
              <input
                type="checkbox"
                checked={pSubdomain}
                onChange={(e) => setPSubdomain(e.target.checked)}
                className="accent-[#3157C8]"
              />
              Free Quizora Subdomain
            </label>
            <label className="flex items-center gap-2 text-xs text-[#172033] cursor-pointer">
              <input
                type="checkbox"
                checked={pCustomDomain}
                onChange={(e) => setPCustomDomain(e.target.checked)}
                className="accent-[#3157C8]"
              />
              Connect Custom Domain (White-Label)
            </label>
            <label className="flex items-center gap-2 text-xs text-[#172033] cursor-pointer">
              <input
                type="checkbox"
                checked={pAnalyticsExport}
                onChange={(e) => setPAnalyticsExport(e.target.checked)}
                className="accent-[#3157C8]"
              />
              CSV Result Exports &amp; Analytics
            </label>
            <div className="pt-1 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">Plan Status</span>
              <select
                value={pStatus}
                onChange={(e) => setPStatus(e.target.value as "Active" | "Archived")}
                className="h-7 rounded-md border border-[#E5EAF1] bg-white px-2 text-xs"
              >
                <option value="Active">Active</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Features (comma-separated)
            </label>
            <textarea
              rows={3}
              value={pFeatures}
              onChange={(e) => setPFeatures(e.target.value)}
              className="w-full rounded-lg border border-[#E5EAF1] p-2.5 text-xs"
            />
          </div>
        </form>
      </Modal>

      {/* Safe Delete Plan Confirmation Modal */}
      <Modal
        open={Boolean(deletePlanTarget)}
        onClose={() => setDeletePlanTarget(null)}
        title="Delete Subscription Plan?"
        description={
          deletePlanTarget
            ? `Are you sure you want to delete "${deletePlanTarget.name}" ($${deletePlanTarget.priceMonthly}/mo)?`
            : ""
        }
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeletePlanTarget(null)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => deletePlanTarget && handleDelete(deletePlanTarget.id)}
              className="rounded-lg bg-[#DC5555] px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
            >
              Delete Plan
            </button>
          </>
        }
      >
        {deletePlanTarget && (
          <p className="text-xs text-[#64748B]">
            {institutes.filter((i) => i.planId === deletePlanTarget.id).length > 0 ? (
              <>
                <strong className="text-[#DC5555]">Warning:</strong>{" "}
                {institutes.filter((i) => i.planId === deletePlanTarget.id).length} institute(s)
                are currently subscribed to this plan. Consider archiving it instead if you want to
                stop new signups while preserving existing subscribers.
              </>
            ) : (
              "No institutes are currently subscribed to this plan. It will be removed from /institute/billing."
            )}
          </p>
        )}
      </Modal>
    </SuperAdminShell>
  );
}
