"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Edit3, Globe, Plus, Search, Trash2 } from "lucide-react";
import { SuperAdminShell } from "@/components/SuperAdminShell";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import {
  INITIAL_MANAGED_INSTITUTES,
  INITIAL_PLATFORM_TESTS,
  INITIAL_SUBSCRIPTION_PLANS,
  INITIAL_WEBSITE_SETTINGS,
} from "@/data/platform-seed";
import {
  loadManagedInstitutes,
  loadPlans,
  loadPlatformTests,
  loadWebsiteSettings,
  makePlatformId,
  saveManagedInstitutes,
} from "@/lib/platform-store";
import type { ManagedInstitute, PlatformTest, SubscriptionPlanDef } from "@/types/platform";
import { cn } from "@/lib/utils";

export default function SuperAdminInstitutesPage() {
  const { notify } = useApp();
  const [institutes, setInstitutes] = useState<ManagedInstitute[]>(INITIAL_MANAGED_INSTITUTES);
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(INITIAL_SUBSCRIPTION_PLANS);
  const [platformTests, setPlatformTests] = useState<PlatformTest[]>(INITIAL_PLATFORM_TESTS);
  const [baseDomain, setBaseDomain] = useState(INITIAL_WEBSITE_SETTINGS.baseSubdomainDomain);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | ManagedInstitute["status"]>("All");
  const [createOpen, setCreateOpen] = useState(false);
  const [editingInst, setEditingInst] = useState<ManagedInstitute | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ManagedInstitute | null>(null);

  // Edit form
  const [eName, setEName] = useState("");
  const [eEmail, setEEmail] = useState("");
  const [eSubdomain, setESubdomain] = useState("");
  const [eCustomDomain, setECustomDomain] = useState("");
  const [eDomainStatus, setEDomainStatus] = useState<"Not Connected" | "Pending DNS" | "Verified">("Not Connected");
  const [eColor, setEColor] = useState("#3157C8");
  const [ePlanId, setEPlanId] = useState("plan-growth");
  const [eStatus, setEStatus] = useState<ManagedInstitute["status"]>("Active");

  // Add Institute form
  const [iName, setIName] = useState("");
  const [iCode, setICode] = useState("");
  const [iSubdomain, setISubdomain] = useState("");
  const [iCustomDomain, setICustomDomain] = useState("");
  const [iEmail, setIEmail] = useState("");
  const [iPlanId, setIPlanId] = useState("plan-growth");
  const [iColor, setIColor] = useState("#3157C8");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setInstitutes(loadManagedInstitutes());
      setPlans(loadPlans());
      setPlatformTests(loadPlatformTests());
      setBaseDomain(loadWebsiteSettings().baseSubdomainDomain || "quizora.com");
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return institutes.filter((i) => {
      const matchesStatus = statusFilter === "All" || i.status === statusFilter;
      const matchesSearch =
        !q ||
        i.name.toLowerCase().includes(q) ||
        i.code.toLowerCase().includes(q) ||
        i.domain.toLowerCase().includes(q) ||
        (i.customDomain || "").toLowerCase().includes(q) ||
        i.ownerEmail.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [institutes, search, statusFilter]);

  const handleCreateInstitute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!iName.trim() || !iCode.trim()) return;
    const code = iCode.trim().toUpperCase();
    const slug = (iSubdomain.trim() || code).toLowerCase().replace(/[^a-z0-9-]/g, "");
    const cleanCustomDomain = iCustomDomain
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "");

    const created: ManagedInstitute = {
      id: makePlatformId("inst"),
      name: iName.trim(),
      code,
      domain: `${slug}.${baseDomain}`,
      customDomain: cleanCustomDomain || undefined,
      domainStatus: cleanCustomDomain ? "Pending DNS" : "Not Connected",
      ownerEmail: iEmail.trim() || `admin@${slug}.edu`,
      planId: iPlanId || plans[0]?.id || "plan-starter",
      status: "Active",
      studentsCount: 0,
      testsCount: 0,
      brandColor: iColor,
      logoText: iName.trim().slice(0, 2).toUpperCase(),
      joinedDate: "30 Dec 2026",
    };

    const next = [created, ...institutes];
    setInstitutes(next);
    saveManagedInstitutes(next);
    notify(
      "Partner institute added",
      `${created.name} is live at ${created.domain}.`,
      "success"
    );
    setIName("");
    setICode("");
    setISubdomain("");
    setICustomDomain("");
    setIEmail("");
    setCreateOpen(false);
  };

  const handleSetStatus = (id: string, nextStatus: ManagedInstitute["status"]) => {
    const target = institutes.find((i) => i.id === id);
    const next = institutes.map((inst) =>
      inst.id === id ? { ...inst, status: nextStatus } : inst
    );
    setInstitutes(next);
    saveManagedInstitutes(next);
    window.dispatchEvent(new Event("quizora-entitlements-updated"));
    notify(
      nextStatus === "Active" ? "Institute approved!" : `Institute ${nextStatus}`,
      target
        ? `${target.name} (${target.code}) is now ${nextStatus}.`
        : "Tenant access updated.",
      nextStatus === "Active" ? "success" : "info"
    );
  };

  const openEditModal = (inst: ManagedInstitute) => {
    setEditingInst(inst);
    setEName(inst.name);
    setEEmail(inst.ownerEmail);
    setESubdomain(inst.domain.split(".")[0] || inst.code.toLowerCase());
    setECustomDomain(inst.customDomain || "");
    setEDomainStatus(inst.domainStatus || "Not Connected");
    setEColor(inst.brandColor);
    setEPlanId(inst.planId);
    setEStatus(inst.status);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingInst || !eName.trim()) return;
    const slug = (eSubdomain.trim() || editingInst.code).toLowerCase().replace(/[^a-z0-9-]/g, "");
    const cleanCustom = eCustomDomain
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "");

    const next = institutes.map((inst) =>
      inst.id === editingInst.id
        ? {
            ...inst,
            name: eName.trim(),
            ownerEmail: eEmail.trim() || inst.ownerEmail,
            domain: `${slug}.${baseDomain}`,
            customDomain: cleanCustom || undefined,
            domainStatus: cleanCustom ? eDomainStatus : ("Not Connected" as const),
            brandColor: eColor,
            logoText: eName.trim().slice(0, 2).toUpperCase(),
            planId: ePlanId,
            status: eStatus,
          }
        : inst
    );
    setInstitutes(next);
    saveManagedInstitutes(next);
    window.dispatchEvent(new Event("quizora-entitlements-updated"));
    notify("Partner updated", `Saved changes for ${eName.trim()}.`, "success");
    setEditingInst(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const next = institutes.filter((inst) => inst.id !== deleteTarget.id);
    setInstitutes(next);
    saveManagedInstitutes(next);
    window.dispatchEvent(new Event("quizora-entitlements-updated"));
    notify("Partner removed", `Deleted ${deleteTarget.name} (${deleteTarget.code}).`, "info");
    setDeleteTarget(null);
  };

  const pendingCount = institutes.filter((i) => i.status === "Pending Approval").length;

  const handleChangePlan = (instId: string, planId: string) => {
    const next = institutes.map((inst) => (inst.id === instId ? { ...inst, planId } : inst));
    setInstitutes(next);
    saveManagedInstitutes(next);
    window.dispatchEvent(new Event("quizora-entitlements-updated"));
    const plan = plans.find((p) => p.id === planId);
    notify("Plan updated", `Assigned ${plan?.name || "plan"} to partner.`, "success");
  };

  return (
    <SuperAdminShell
      title="Institutes"
      subtitle="List of white-label partner institutes, subdomains, custom domains, and active plans"
      actions={
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Partner Institute
        </button>
      }
    >
      <div className="space-y-5">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["All", "Pending Approval", "Active", "Trial", "Suspended", "Rejected"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors inline-flex items-center gap-1.5",
                  statusFilter === status
                    ? "bg-[#3157C8] text-white border-[#3157C8]"
                    : "bg-white text-[#475569] border-[#E5EAF1] hover:bg-[#F8FAFC]"
                )}
              >
                {status}
                {status === "Pending Approval" && pendingCount > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.2 text-[10px] font-bold",
                      statusFilter === status
                        ? "bg-white text-[#3157C8]"
                        : "bg-amber-100 text-amber-800"
                    )}
                  >
                    {pendingCount}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search partner, code, or domain…"
              className="h-9 w-64 rounded-lg border border-[#E5EAF1] bg-white pl-8 pr-3 text-xs"
            />
          </div>
        </div>

        {/* Partners Table */}
        <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
                <tr>
                  <th className="px-5 py-3 font-medium">Partner Institute</th>
                  <th className="px-5 py-3 font-medium">Subdomain &amp; Custom Domain</th>
                  <th className="px-5 py-3 font-medium">Plan</th>
                  <th className="px-5 py-3 font-medium">Students / Tests</th>
                  <th className="px-5 py-3 font-medium">Assigned Master Tests</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                {filtered.map((inst) => {
                  const assignedCount = platformTests.filter((t) =>
                    t.assignedInstituteCodes.includes(inst.code)
                  ).length;
                  return (
                    <tr key={inst.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className="h-9 w-9 rounded-lg text-white text-xs font-bold flex items-center justify-center shrink-0 overflow-hidden"
                            style={{ backgroundColor: inst.brandColor }}
                          >
                            {inst.logoUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={inst.logoUrl}
                                alt={inst.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              inst.logoText
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0B1F4D] truncate">{inst.name}</p>
                            <p className="text-[11px] text-[#64748B] truncate">
                              <span className="font-mono font-semibold">{inst.code}</span> ·{" "}
                              {inst.ownerEmail}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-mono text-[#172033]">{inst.domain}</p>
                        {inst.customDomain ? (
                          <div className="mt-1 flex items-center gap-1.5">
                            <Globe className="h-3 w-3 text-[#3157C8]" />
                            <span className="font-mono text-[11px] text-[#0B1F4D]">
                              {inst.customDomain}
                            </span>
                            <span
                              className={cn(
                                "rounded px-1.5 py-0.5 text-[9px] font-semibold border",
                                inst.domainStatus === "Verified"
                                  ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                                  : "bg-[#FFFBEB] text-[#B45309] border-amber-200"
                              )}
                            >
                              {inst.domainStatus || "Pending DNS"}
                            </span>
                          </div>
                        ) : (
                          <p className="text-[10px] text-[#64748B] mt-0.5">No custom domain yet</p>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <select
                          value={inst.planId}
                          onChange={(e) => handleChangePlan(inst.id, e.target.value)}
                          className="h-8 rounded-lg border border-[#E5EAF1] bg-white px-2 text-xs font-medium text-[#3157C8]"
                        >
                          {plans.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} (${p.priceMonthly}/mo)
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-3.5 tabular-nums text-[#475569]">
                        <span className="font-semibold text-[#0B1F4D]">
                          {inst.studentsCount.toLocaleString()}
                        </span>{" "}
                        students · {inst.testsCount} tests
                      </td>
                      <td className="px-5 py-3.5">
                        <Link
                          href="/super-admin/tests"
                          className="font-semibold text-[#3157C8] hover:underline"
                        >
                          {assignedCount} assigned
                        </Link>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={cn(
                            "inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                            inst.status === "Active"
                              ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                              : inst.status === "Trial"
                              ? "bg-blue-50 text-[#3157C8] border-blue-200"
                              : inst.status === "Pending Approval"
                              ? "bg-[#FFFBEB] text-[#B45309] border-amber-200"
                              : "bg-[#FEF2F2] text-[#DC5555] border-red-200"
                          )}
                        >
                          {inst.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-1.5">
                        {inst.status === "Pending Approval" ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleSetStatus(inst.id, "Active")}
                              className="rounded-lg bg-[#16A36A] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSetStatus(inst.id, "Rejected")}
                              className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-[#DC5555] hover:bg-red-100 cursor-pointer"
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <>
                            <Link
                              href={`/super-admin/billing?institute=${inst.code}`}
                              className="inline-block rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#475569] hover:bg-[#F5F7FA]"
                            >
                              Billing
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                handleSetStatus(
                                  inst.id,
                                  inst.status === "Active" ? "Suspended" : "Active"
                                )
                              }
                              className="rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B1F4D] hover:bg-[#F5F7FA] cursor-pointer"
                            >
                              {inst.status === "Active" ? "Suspend" : "Approve / Activate"}
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => openEditModal(inst)}
                          className="inline-flex items-center justify-center rounded-lg border border-[#E5EAF1] bg-white p-1.5 text-[#64748B] hover:text-[#3157C8] hover:bg-[#EFF3FC] cursor-pointer align-middle"
                          title="Edit partner & domain"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(inst)}
                          className="inline-flex items-center justify-center rounded-lg border border-[#E5EAF1] bg-white p-1.5 text-[#64748B] hover:text-[#DC5555] hover:bg-red-50 cursor-pointer align-middle"
                          title="Remove partner institute"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-xs text-[#64748B]">
                      No partner institutes match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Partner Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Add Partner Institute"
        description="Provision a white-label subdomain and assign an initial subscription plan."
        size="md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="partner-inst-form"
              className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Create Partner
            </button>
          </>
        }
      >
        <form id="partner-inst-form" onSubmit={handleCreateInstitute} className="space-y-3">
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Institute Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g., SkyHigh IELTS Academy"
                value={iName}
                onChange={(e) => setIName(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Institute Code
              </label>
              <input
                type="text"
                required
                placeholder="SKY2026"
                value={iCode}
                onChange={(e) => setICode(e.target.value.toUpperCase())}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-mono uppercase"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Subdomain
              </label>
              <div className="flex items-center rounded-lg border border-[#E5EAF1] overflow-hidden">
                <input
                  type="text"
                  placeholder="skyhigh"
                  value={iSubdomain}
                  onChange={(e) => setISubdomain(e.target.value.toLowerCase())}
                  className="h-9 flex-1 px-3 text-sm font-mono focus:outline-none"
                />
                <span className="h-9 px-2.5 bg-[#F8FAFC] border-l border-[#E5EAF1] text-xs font-mono text-[#64748B] flex items-center">
                  .{baseDomain}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Custom Domain (Optional)
              </label>
              <input
                type="text"
                placeholder="tests.skyhighielts.com"
                value={iCustomDomain}
                onChange={(e) => setICustomDomain(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Owner Email
              </label>
              <input
                type="email"
                placeholder="admin@skyhighielts.com"
                value={iEmail}
                onChange={(e) => setIEmail(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Brand Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={iColor}
                  onChange={(e) => setIColor(e.target.value)}
                  className="h-9 w-11 rounded-lg border border-[#E5EAF1] p-0.5 cursor-pointer"
                />
                <input
                  type="text"
                  value={iColor}
                  onChange={(e) => setIColor(e.target.value)}
                  className="h-9 flex-1 rounded-lg border border-[#E5EAF1] px-2 text-xs font-mono"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Subscription Plan
            </label>
            <select
              value={iPlanId}
              onChange={(e) => setIPlanId(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (${p.priceMonthly}/mo)
                </option>
              ))}
            </select>
          </div>
        </form>
      </Modal>

      {/* Edit Partner Modal */}
      <Modal
        open={Boolean(editingInst)}
        onClose={() => setEditingInst(null)}
        title={`Edit Partner — ${editingInst?.code || ""}`}
        description="Owner control to override partner details, plan, status, subdomain, or DNS verification."
        size="md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditingInst(null)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="edit-partner-form"
              className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Save Changes
            </button>
          </>
        }
      >
        <form id="edit-partner-form" onSubmit={handleSaveEdit} className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Institute Name
              </label>
              <input
                type="text"
                required
                value={eName}
                onChange={(e) => setEName(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Owner Email
              </label>
              <input
                type="email"
                required
                value={eEmail}
                onChange={(e) => setEEmail(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Subdomain
              </label>
              <div className="flex items-center rounded-lg border border-[#E5EAF1] overflow-hidden">
                <input
                  type="text"
                  value={eSubdomain}
                  onChange={(e) => setESubdomain(e.target.value.toLowerCase())}
                  className="h-9 flex-1 px-3 text-sm font-mono focus:outline-none"
                />
                <span className="h-9 px-2.5 bg-[#F8FAFC] border-l border-[#E5EAF1] text-xs font-mono text-[#64748B] flex items-center">
                  .{baseDomain}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Custom Domain
              </label>
              <input
                type="text"
                value={eCustomDomain}
                onChange={(e) => setECustomDomain(e.target.value)}
                placeholder="portal.academy.com"
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                DNS Status
              </label>
              <select
                value={eDomainStatus}
                onChange={(e) =>
                  setEDomainStatus(
                    e.target.value as "Not Connected" | "Pending DNS" | "Verified"
                  )
                }
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-xs"
              >
                <option value="Not Connected">Not Connected</option>
                <option value="Pending DNS">Pending DNS</option>
                <option value="Verified">Verified</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Plan
              </label>
              <select
                value={ePlanId}
                onChange={(e) => setEPlanId(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-xs"
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Account Status
              </label>
              <select
                value={eStatus}
                onChange={(e) => setEStatus(e.target.value as ManagedInstitute["status"])}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-xs"
              >
                <option value="Pending Approval">Pending Approval</option>
                <option value="Active">Active</option>
                <option value="Trial">Trial</option>
                <option value="Suspended">Suspended</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Brand Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={eColor}
                onChange={(e) => setEColor(e.target.value)}
                className="h-9 w-11 rounded-lg border border-[#E5EAF1] p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={eColor}
                onChange={(e) => setEColor(e.target.value)}
                className="h-9 w-32 rounded-lg border border-[#E5EAF1] px-2.5 text-xs font-mono"
              />
            </div>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Remove Partner Institute?"
        description={
          deleteTarget
            ? `Are you sure you want to permanently remove "${deleteTarget.name}" (${deleteTarget.code}) from your platform?`
            : ""
        }
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="rounded-lg bg-[#DC5555] px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
            >
              Remove Partner
            </button>
          </>
        }
      >
        <p className="text-xs text-[#64748B]">
          This removes the tenant from the active partner list in Super Admin. In Step 2 (MongoDB),
          this will archive or delete all linked student records safely.
        </p>
      </Modal>
    </SuperAdminShell>
  );
}
