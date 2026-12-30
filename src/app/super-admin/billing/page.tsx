"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Download, Plus, Search, Trash2 } from "lucide-react";
import { SuperAdminShell } from "@/components/SuperAdminShell";
import { Modal } from "@/components/ui/Modal";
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
  saveOrders,
} from "@/lib/platform-store";
import type {
  ManagedInstitute,
  PlatformSubscriptionOrder,
  SubscriptionPlanDef,
} from "@/types/platform";
import { cn } from "@/lib/utils";

function BillingHistoryContent() {
  const { notify } = useApp();
  const searchParams = useSearchParams();
  const initialInst = searchParams.get("institute") || "All";

  const [orders, setOrders] = useState<PlatformSubscriptionOrder[]>(INITIAL_SUBSCRIPTION_ORDERS);
  const [institutes, setInstitutes] = useState<ManagedInstitute[]>(INITIAL_MANAGED_INSTITUTES);
  const [plans, setPlans] = useState<SubscriptionPlanDef[]>(INITIAL_SUBSCRIPTION_PLANS);
  const [instituteFilter, setInstituteFilter] = useState(initialInst);
  const [statusFilter, setStatusFilter] = useState<"All" | "Paid" | "Pending" | "Failed">("All");
  const [search, setSearch] = useState("");

  // Add Manual Invoice Modal
  const [addOpen, setAddOpen] = useState(false);
  const [invInstCode, setInvInstCode] = useState("GIP2026");
  const [invPlanId, setInvPlanId] = useState("plan-growth");
  const [invAmount, setInvAmount] = useState(119);
  const [invStatus, setInvStatus] = useState<PlatformSubscriptionOrder["status"]>("Paid");
  const [invDate, setInvDate] = useState("30 Dec 2026");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setOrders(loadOrders());
      setInstitutes(loadManagedInstitutes());
      setPlans(loadPlans());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const summaryByInstitute = useMemo(() => {
    return institutes.map((inst) => {
      const instOrders = orders.filter(
        (o) => o.instituteCode.toUpperCase() === inst.code.toUpperCase()
      );
      const paidTotal = instOrders
        .filter((o) => o.status === "Paid")
        .reduce((s, o) => s + o.amount, 0);
      const pendingTotal = instOrders
        .filter((o) => o.status === "Pending")
        .reduce((s, o) => s + o.amount, 0);
      return {
        inst,
        invoiceCount: instOrders.length,
        paidTotal,
        pendingTotal,
      };
    });
  }, [institutes, orders]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesInst =
        instituteFilter === "All" ||
        o.instituteCode.toUpperCase() === instituteFilter.toUpperCase();
      const matchesStatus = statusFilter === "All" || o.status === statusFilter;
      const matchesSearch =
        !q ||
        o.invoice.toLowerCase().includes(q) ||
        o.instituteName.toLowerCase().includes(q) ||
        o.instituteCode.toLowerCase().includes(q) ||
        o.planName.toLowerCase().includes(q);
      return matchesInst && matchesStatus && matchesSearch;
    });
  }, [orders, instituteFilter, statusFilter, search]);

  const handleUpdateStatus = (
    orderId: string,
    nextStatus: PlatformSubscriptionOrder["status"]
  ) => {
    const next = orders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o));
    setOrders(next);
    saveOrders(next);
    notify("Invoice updated", `Marked invoice as ${nextStatus}.`, "success");
  };

  const handleDeleteOrder = (orderId: string) => {
    const next = orders.filter((o) => o.id !== orderId);
    setOrders(next);
    saveOrders(next);
    notify("Invoice deleted", "Removed record from billing history.", "info");
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const inst = institutes.find((i) => i.code === invInstCode) || institutes[0];
    const plan = plans.find((p) => p.id === invPlanId) || plans[0];
    if (!inst || !plan) return;
    const created = createSubscriptionOrder({
      instituteCode: inst.code,
      instituteName: inst.name,
      planId: plan.id,
      planName: plan.name,
      amount: Number(invAmount) || 0,
      status: invStatus,
      date: invDate.trim() || "30 Dec 2026",
    });
    const next = [created, ...orders];
    setOrders(next);
    saveOrders(next);
    notify("Invoice recorded", `${created.invoice} added for ${inst.name}.`, "success");
    setAddOpen(false);
  };

  const handleExportCsv = () => {
    const headers = ["Invoice", "Institute Code", "Institute Name", "Plan", "Amount ($)", "Status", "Date"];
    const rows = filtered.map((o) =>
      [
        o.invoice,
        o.instituteCode,
        `"${o.instituteName}"`,
        `"${o.planName}"`,
        o.amount,
        o.status,
        `"${o.date}"`,
      ].join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quizora-billing-${instituteFilter.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify("CSV exported", `Downloaded ${filtered.length} invoice records.`, "success");
  };

  const totalCollected = filtered
    .filter((o) => o.status === "Paid")
    .reduce((s, o) => s + o.amount, 0);
  const totalPending = filtered
    .filter((o) => o.status === "Pending")
    .reduce((s, o) => s + o.amount, 0);

  return (
    <SuperAdminShell
      title="Billing History"
      subtitle="Subscription invoices and payment totals grouped by partner institute"
      actions={
        <>
          <button
            type="button"
            onClick={() => {
              setInvInstCode(institutes[0]?.code || "GIP2026");
              setInvPlanId(plans[0]?.id || "plan-starter");
              setInvAmount(plans[0]?.priceMonthly ?? 49);
              setAddOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#0B1F4D] hover:bg-[#F5F7FA] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#3157C8]" />
            Record Invoice
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Totals */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Invoices Shown", value: filtered.length },
            { label: "Collected (Paid)", value: `$${totalCollected}` },
            { label: "Pending Dues", value: `$${totalPending}` },
            { label: "Active Partners", value: institutes.filter((i) => i.status === "Active").length },
          ].map((k) => (
            <div key={k.label} className="rounded-xl border border-[#E5EAF1] bg-white p-4">
              <p className="text-xs text-[#64748B]">{k.label}</p>
              <p className="text-2xl font-bold text-[#0B1F4D] mt-1 tabular-nums">{k.value}</p>
            </div>
          ))}
        </div>

        {/* Summary by Institute */}
        <section className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#0B1F4D]">Revenue by Institute</h2>
              <p className="text-xs text-[#64748B]">Click a partner card to filter invoices below</p>
            </div>
            {instituteFilter !== "All" && (
              <button
                type="button"
                onClick={() => setInstituteFilter("All")}
                className="text-xs font-semibold text-[#3157C8] hover:underline cursor-pointer"
              >
                Show All Institutes
              </button>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {summaryByInstitute.map(({ inst, invoiceCount, paidTotal, pendingTotal }) => {
              const selected = instituteFilter.toUpperCase() === inst.code.toUpperCase();
              return (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => setInstituteFilter(selected ? "All" : inst.code)}
                  className={cn(
                    "text-left rounded-xl border p-3.5 transition-colors cursor-pointer",
                    selected
                      ? "border-[#3157C8] bg-[#EFF3FC]"
                      : "border-[#E5EAF1] bg-[#F8FAFC] hover:border-[#3157C8]/40"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-7 w-7 rounded-md text-white text-[10px] font-bold flex items-center justify-center shrink-0"
                      style={{ backgroundColor: inst.brandColor }}
                    >
                      {inst.logoText}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0B1F4D] truncate">{inst.name}</p>
                      <p className="text-[10px] font-mono text-[#64748B]">{inst.code}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between text-xs">
                    <span className="font-bold text-[#16A36A] tabular-nums">${paidTotal} paid</span>
                    <span className="text-[11px] text-[#64748B]">
                      {invoiceCount} inv{pendingTotal > 0 ? ` · $${pendingTotal} due` : ""}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={instituteFilter}
              onChange={(e) => setInstituteFilter(e.target.value)}
              className="h-9 rounded-lg border border-[#E5EAF1] bg-white px-3 text-xs font-medium text-[#0B1F4D]"
            >
              <option value="All">All Institutes</option>
              {institutes.map((i) => (
                <option key={i.id} value={i.code}>
                  {i.name} ({i.code})
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "All" | "Paid" | "Pending" | "Failed")
              }
              className="h-9 rounded-lg border border-[#E5EAF1] bg-white px-3 text-xs font-medium text-[#0B1F4D]"
            >
              <option value="All">All Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search invoice or plan…"
              className="h-9 w-56 rounded-lg border border-[#E5EAF1] bg-white pl-8 pr-3 text-xs"
            />
          </div>
        </div>

        {/* Invoice Ledger */}
        <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
                <tr>
                  <th className="px-5 py-3 font-medium">Invoice</th>
                  <th className="px-5 py-3 font-medium">Institute</th>
                  <th className="px-5 py-3 font-medium">Plan</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                {filtered.map((o) => (
                  <tr key={o.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#0B1F4D]">
                      {o.invoice}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#172033]">{o.instituteName}</p>
                      <p className="text-[10px] font-mono text-[#64748B]">{o.instituteCode}</p>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#3157C8]">{o.planName}</td>
                    <td className="px-5 py-3.5 text-[#64748B]">{o.date}</td>
                    <td className="px-5 py-3.5 font-bold text-[#0B1F4D] tabular-nums">
                      ${o.amount}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <select
                          value={o.status}
                          onChange={(e) =>
                            handleUpdateStatus(
                              o.id,
                              e.target.value as PlatformSubscriptionOrder["status"]
                            )
                          }
                          className={cn(
                            "h-7 rounded-md border px-2 text-[11px] font-semibold cursor-pointer",
                            o.status === "Paid"
                              ? "border-emerald-200 bg-[#ECFDF5] text-[#16A36A]"
                              : o.status === "Pending"
                              ? "border-amber-200 bg-[#FFFBEB] text-[#B45309]"
                              : "border-red-200 bg-[#FEF2F2] text-[#DC5555]"
                          )}
                        >
                          <option value="Paid">Paid</option>
                          <option value="Pending">Pending</option>
                          <option value="Failed">Failed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteOrder(o.id)}
                          className="p-1.5 rounded-md border border-[#E5EAF1] text-[#64748B] hover:text-[#DC5555] hover:bg-red-50 cursor-pointer"
                          title="Delete invoice"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-xs text-[#64748B]">
                      No billing records match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Record Manual Invoice Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Record Manual Invoice"
        description="Log an offline bank transfer, cash, or manual adjustment invoice for any institute."
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="record-invoice-form"
              className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Save Invoice
            </button>
          </>
        }
      >
        <form id="record-invoice-form" onSubmit={handleCreateInvoice} className="space-y-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Partner Institute
            </label>
            <select
              value={invInstCode}
              onChange={(e) => setInvInstCode(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-xs"
            >
              {institutes.map((i) => (
                <option key={i.id} value={i.code}>
                  {i.name} ({i.code})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">Plan</label>
              <select
                value={invPlanId}
                onChange={(e) => {
                  setInvPlanId(e.target.value);
                  const pl = plans.find((p) => p.id === e.target.value);
                  if (pl) setInvAmount(pl.priceMonthly);
                }}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2.5 text-xs"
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
                Amount ($)
              </label>
              <input
                type="number"
                min={0}
                value={invAmount}
                onChange={(e) => setInvAmount(Number(e.target.value))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2.5 text-xs"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">Date</label>
              <input
                type="text"
                value={invDate}
                onChange={(e) => setInvDate(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">Status</label>
              <select
                value={invStatus}
                onChange={(e) =>
                  setInvStatus(e.target.value as PlatformSubscriptionOrder["status"])
                }
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2.5 text-xs"
              >
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </SuperAdminShell>
  );
}

export default function SuperAdminBillingPage() {
  return (
    <Suspense
      fallback={
        <SuperAdminShell title="Billing History" subtitle="Loading invoice ledger…">
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-8 text-xs text-[#64748B]">
            Loading billing history…
          </div>
        </SuperAdminShell>
      }
    >
      <BillingHistoryContent />
    </Suspense>
  );
}
