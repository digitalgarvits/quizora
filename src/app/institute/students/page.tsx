"use client";

import React, { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Plus,
  Search,
  Trash2,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { StatusBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import { useInstituteEntitlements } from "@/lib/entitlements";
import type { User } from "@/types";
import { cn } from "@/lib/utils";

type FeeStatus = "Paid" | "Partial" | "Due";

function getStudentFees(stu: User, idx: number): { total: number; paid: number; due: number; dueDate: string; status: FeeStatus } {
  const total = stu.feeTotal ?? 250;
  const defaultPaid = idx % 3 === 0 ? 250 : idx % 3 === 1 ? 150 : 0;
  const paid = Math.min(total, stu.feePaid ?? defaultPaid);
  const due = Math.max(0, total - paid);
  const status: FeeStatus = due === 0 ? "Paid" : paid > 0 ? "Partial" : "Due";
  const dueDate = stu.feeDueDate || "2027-01-15";
  return { total, paid, due, dueDate, status };
}

export default function InstituteStudentsPage() {
  const {
    institute,
    users,
    batches,
    tests,
    attempts,
    addStudent,
    updateStudent,
    deleteStudent,
    addBatch,
    assignTestToBatch,
    assignTestToStudent,
    notify,
  } = useApp();
  const entitlements = useInstituteEntitlements(institute.shortCode);

  const [tab, setTab] = useState<"students" | "batches">("students");
  const [search, setSearch] = useState("");
  const [batchFilter, setBatchFilter] = useState("All");
  const [feeFilter, setFeeFilter] = useState<"All" | FeeStatus>("All");

  const [stuModalOpen, setStuModalOpen] = useState(false);
  const [batchModalOpen, setBatchModalOpen] = useState(false);
  const [assignTarget, setAssignTarget] = useState<{ type: "student" | "batch"; id: string; name: string } | null>(null);
  const [selectedTestId, setSelectedTestId] = useState(tests[0]?.id || "");

  // Record Fee modal
  const [feeTarget, setFeeTarget] = useState<{ student: User; total: number; paid: number; dueDate: string } | null>(null);
  const [feeTotalInput, setFeeTotalInput] = useState(250);
  const [feePaidInput, setFeePaidInput] = useState(0);
  const [feeDueDateInput, setFeeDueDateInput] = useState("2027-01-15");

  // Student form
  const [sName, setSName] = useState("");
  const [sEmail, setSEmail] = useState("");
  const [sPhone, setSPhone] = useState("");
  const [sBatchId, setSBatchId] = useState(batches[0]?.id || "");
  const [sFeeTotal, setSFeeTotal] = useState(250);
  const [sFeePaid, setSFeePaid] = useState(0);
  const [sFeeDueDate, setSFeeDueDate] = useState("2027-01-15");

  // Batch form
  const [bName, setBName] = useState("");
  const [bCode, setBCode] = useState("");
  const [bFocus, setBFocus] = useState("");
  const [bSchedule, setBSchedule] = useState("");

  const allStudentsWithFees = useMemo(
    () =>
      users
        .filter((u) => u.role === "student")
        .map((u, idx) => ({ student: u, fee: getStudentFees(u, idx) })),
    [users]
  );

  const feeTotals = useMemo(() => {
    const collected = allStudentsWithFees.reduce((s, r) => s + r.fee.paid, 0);
    const pending = allStudentsWithFees.reduce((s, r) => s + r.fee.due, 0);
    const dueStudents = allStudentsWithFees.filter((r) => r.fee.due > 0).length;
    return { collected, pending, dueStudents };
  }, [allStudentsWithFees]);

  const students = useMemo(() => {
    return allStudentsWithFees.filter(({ student: u, fee }) => {
      if (batchFilter !== "All" && u.batchId !== batchFilter) return false;
      if (feeFilter !== "All" && fee.status !== feeFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          (u.rollNumber || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allStudentsWithFees, batchFilter, feeFilter, search]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sName.trim() || !sEmail.trim()) return;
    if (allStudentsWithFees.length >= entitlements.maxStudents) {
      notify(
        "Student limit reached",
        `Your ${entitlements.plan?.name || "current"} plan allows up to ${entitlements.maxStudents} students. Upgrade in Subscription & History.`,
        "warning"
      );
      return;
    }
    addStudent({
      name: sName,
      email: sEmail,
      phone: sPhone,
      batchId: sBatchId,
      feeTotal: Number(sFeeTotal) || 0,
      feePaid: Number(sFeePaid) || 0,
      feeDueDate: sFeeDueDate || "2027-01-15",
    });
    setSName("");
    setSEmail("");
    setSPhone("");
    setSFeeTotal(250);
    setSFeePaid(0);
    setStuModalOpen(false);
  };

  const openFeeModal = (student: User, fee: { total: number; paid: number; dueDate: string }) => {
    setFeeTarget({ student, total: fee.total, paid: fee.paid, dueDate: fee.dueDate });
    setFeeTotalInput(fee.total);
    setFeePaidInput(fee.paid);
    setFeeDueDateInput(fee.dueDate);
  };

  const handleSaveFee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feeTarget) return;
    const total = Math.max(0, Number(feeTotalInput) || 0);
    const paid = Math.max(0, Math.min(total, Number(feePaidInput) || 0));
    updateStudent(feeTarget.student.id, {
      feeTotal: total,
      feePaid: paid,
      feeDueDate: feeDueDateInput || "2027-01-15",
    });
    notify(
      "Fees updated",
      `${feeTarget.student.name}: $${paid} paid of $${total}.`,
      "success"
    );
    setFeeTarget(null);
  };

  const handleAddBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bName.trim() || !bCode.trim()) return;
    addBatch({
      name: bName.trim(),
      code: bCode.trim().toUpperCase(),
      subjectFocus: bFocus.trim() || "IELTS & PTE Preparation",
      schedule: bSchedule.trim() || "Flexible Schedule",
    });
    setBName("");
    setBCode("");
    setBFocus("");
    setBSchedule("");
    setBatchModalOpen(false);
  };

  const handleAssignSubmit = () => {
    if (!assignTarget || !selectedTestId) return;
    if (assignTarget.type === "batch") {
      assignTestToBatch(selectedTestId, assignTarget.id);
    } else {
      assignTestToStudent(selectedTestId, assignTarget.id);
    }
    setAssignTarget(null);
  };

  return (
    <PortalShell
      role="institute"
      title="Students & Fees"
      subtitle="Manage student roster, track fee payments & pending balances, and assign tests"
      actions={
        tab === "students" ? (
          <button
            type="button"
            onClick={() => setStuModalOpen(true)}
            className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            Add Student
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setBatchModalOpen(true)}
            className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Create Batch
          </button>
        )
      }
    >
      {/* Fees & Roster KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <div className="rounded-xl border border-[#E5EAF1] bg-white p-4">
          <p className="text-xs text-[#64748B]">Total Students</p>
          <p className="text-2xl font-bold text-[#0B1F4D] mt-1 tabular-nums">
            {allStudentsWithFees.length}
            <span className="text-sm font-normal text-[#64748B]">
              {" "}
              / {entitlements.maxStudents.toLocaleString()}
            </span>
          </p>
          <p className="text-[11px] text-[#64748B] mt-0.5">
            {entitlements.plan?.name || "Starter"} plan · {batches.length} batches
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-4">
          <p className="text-xs text-[#16A36A] font-medium">Fees Collected</p>
          <p className="text-2xl font-bold text-[#16A36A] mt-1 tabular-nums">
            ${feeTotals.collected.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-700/80 mt-0.5">Total received</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-[#FFFBEB] p-4">
          <p className="text-xs text-[#92400E] font-medium">Pending Fees</p>
          <p className="text-2xl font-bold text-[#B45309] mt-1 tabular-nums">
            ${feeTotals.pending.toLocaleString()}
          </p>
          <p className="text-[11px] text-amber-800/80 mt-0.5">
            {feeTotals.dueStudents} student(s) with balance
          </p>
        </div>
        <div className="rounded-xl border border-[#E5EAF1] bg-white p-4">
          <p className="text-xs text-[#64748B]">Fee Status</p>
          <p className="text-2xl font-bold text-[#0B1F4D] mt-1 tabular-nums">
            {allStudentsWithFees.length - feeTotals.dueStudents}/{allStudentsWithFees.length}
          </p>
          <p className="text-[11px] text-[#64748B] mt-0.5">Fully paid students</p>
        </div>
      </div>

      {/* Tab Switcher + Toolbar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start">
          <button
            type="button"
            onClick={() => setTab("students")}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              tab === "students" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >
            Students &amp; Fees ({allStudentsWithFees.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("batches")}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              tab === "batches" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >
            Batches ({batches.length})
          </button>
        </div>

        {tab === "students" && (
          <div className="flex flex-col sm:flex-row gap-2.5 flex-1 lg:justify-end">
            <div className="relative max-w-xs w-full">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, roll…"
                className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-9 pr-3 py-2 text-xs"
              />
            </div>
            <select
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              className="ring-brand rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Batches</option>
              {batches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
            <select
              value={feeFilter}
              onChange={(e) => setFeeFilter(e.target.value as "All" | FeeStatus)}
              className="ring-brand rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="All">All Fee Status</option>
              <option value="Paid">Paid</option>
              <option value="Partial">Partial</option>
              <option value="Due">Due</option>
            </select>
          </div>
        )}
      </div>

      {tab === "students" ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-5 py-3 font-semibold">Batch</th>
                  <th className="px-5 py-3 font-semibold">Tuition Fees</th>
                  <th className="px-5 py-3 font-semibold">Fee Status</th>
                  <th className="px-5 py-3 font-semibold">Avg Score</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map(({ student: stu, fee }) => {
                  const batch = batches.find((b) => b.id === stu.batchId);
                  const stuAttempts = attempts.filter((a) => a.studentId === stu.id);
                  const avg = stuAttempts.length
                    ? `${(
                        stuAttempts.reduce((acc, a) => acc + a.percentage, 0) / stuAttempts.length
                      ).toFixed(1)}%`
                    : "—";
                  return (
                    <tr key={stu.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="h-9 w-9 rounded-lg text-white flex items-center justify-center text-xs font-bold shrink-0"
                            style={{ backgroundColor: "var(--brand)" }}
                          >
                            {stu.avatarInitials}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{stu.name}</p>
                            <p className="text-xs text-slate-500">
                              {stu.email} · {stu.rollNumber}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-xs font-medium text-slate-700">
                        {batch?.name || "Unassigned"}
                        <p className="text-[11px] text-slate-400">
                          {stu.enrolledTestIds.length} tests enrolled
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-xs tabular-nums">
                        <p className="font-semibold text-slate-900">
                          ${fee.paid} / ${fee.total}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {fee.due > 0 ? `Due: $${fee.due} · ${fee.dueDate}` : "No pending balance"}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={cn(
                            "inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                            fee.status === "Paid"
                              ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                              : fee.status === "Partial"
                              ? "bg-[#FFFBEB] text-[#B45309] border-amber-200"
                              : "bg-[#FEF2F2] text-[#DC5555] border-red-200"
                          )}
                        >
                          {fee.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs font-bold text-[var(--brand)]">{avg}</td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={stu.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openFeeModal(stu, fee)}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                            title="Update student fees"
                          >
                            <Wallet className="h-3.5 w-3.5" />
                            Fees
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTestId(tests[0]?.id || "");
                              setAssignTarget({ type: "student", id: stu.id, name: stu.name });
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            <ClipboardCheck className="h-3.5 w-3.5 text-[var(--brand)]" />
                            Assign
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteStudent(stu.id)}
                            className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            title="Remove student"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {students.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-xs text-slate-500">
                      No students match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {batches.map((batch) => {
            const count = users.filter((u) => u.batchId === batch.id).length;
            return (
              <div
                key={batch.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {batch.code}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                      <Users className="h-3.5 w-3.5" />
                      {count} students
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">{batch.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{batch.subjectFocus}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{batch.schedule}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-600">
                    {batch.assignedTestIds.length} tests assigned
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTestId(tests[0]?.id || "");
                      setAssignTarget({ type: "batch", id: batch.id, name: batch.name });
                    }}
                    className="btn-brand rounded-xl px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    Assign Test
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Student Modal */}
      <Modal
        open={stuModalOpen}
        onClose={() => setStuModalOpen(false)}
        title="Add New Student"
        description="Register a student into your institute and set their tuition fee plan."
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setStuModalOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-student-form"
              className="btn-brand rounded-xl px-5 py-2 text-sm font-semibold cursor-pointer"
            >
              Add Student
            </button>
          </>
        }
      >
        <form id="add-student-form" onSubmit={handleAddStudent} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={sName}
              onChange={(e) => setSName(e.target.value)}
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={sEmail}
              onChange={(e) => setSEmail(e.target.value)}
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
            <input
              type="text"
              value={sPhone}
              onChange={(e) => setSPhone(e.target.value)}
              placeholder="+91 ..."
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Assign Batch</label>
            <select
              value={sBatchId}
              onChange={(e) => setSBatchId(e.target.value)}
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              {batches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Total Fee ($)
              </label>
              <input
                type="number"
                min={0}
                value={sFeeTotal}
                onChange={(e) => setSFeeTotal(Number(e.target.value))}
                className="ring-brand w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Paid ($)
              </label>
              <input
                type="number"
                min={0}
                value={sFeePaid}
                onChange={(e) => setSFeePaid(Number(e.target.value))}
                className="ring-brand w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={sFeeDueDate}
                onChange={(e) => setSFeeDueDate(e.target.value)}
                className="ring-brand w-full rounded-xl border border-slate-200 px-2 py-2 text-xs"
              />
            </div>
          </div>
        </form>
      </Modal>

      {/* Update Student Fees Modal */}
      <Modal
        open={Boolean(feeTarget)}
        onClose={() => setFeeTarget(null)}
        title={`Update Fees — ${feeTarget?.student.name || ""}`}
        description="Record a payment or adjust total tuition fee."
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setFeeTarget(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="update-fee-form"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A36A] px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
            >
              Save Fee Record
            </button>
          </>
        }
      >
        <form id="update-fee-form" onSubmit={handleSaveFee} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Total Fee ($)
              </label>
              <input
                type="number"
                min={0}
                value={feeTotalInput}
                onChange={(e) => setFeeTotalInput(Number(e.target.value))}
                className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Amount Paid ($)
              </label>
              <input
                type="number"
                min={0}
                value={feePaidInput}
                onChange={(e) => setFeePaidInput(Number(e.target.value))}
                className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Due Date</label>
            <input
              type="date"
              value={feeDueDateInput}
              onChange={(e) => setFeeDueDateInput(e.target.value)}
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs">
            <span className="text-slate-600">Remaining Balance</span>
            <span className="font-bold text-slate-900 tabular-nums">
              ${Math.max(0, feeTotalInput - feePaidInput)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setFeePaidInput(feeTotalInput)}
            className="text-xs font-semibold text-[#16A36A] hover:underline cursor-pointer"
          >
            Mark as fully paid (${feeTotalInput})
          </button>
        </form>
      </Modal>

      {/* Add Batch Modal */}
      <Modal
        open={batchModalOpen}
        onClose={() => setBatchModalOpen(false)}
        title="Create New Batch"
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setBatchModalOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-batch-form"
              className="btn-brand rounded-xl px-5 py-2 text-sm font-semibold cursor-pointer"
            >
              Create Batch
            </button>
          </>
        }
      >
        <form id="add-batch-form" onSubmit={handleAddBatch} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Batch Name</label>
            <input
              type="text"
              required
              value={bName}
              onChange={(e) => setBName(e.target.value)}
              placeholder="e.g., IELTS Evening Batch B"
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Batch Code</label>
            <input
              type="text"
              required
              value={bCode}
              onChange={(e) => setBCode(e.target.value.toUpperCase())}
              placeholder="IELTS-E-B"
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono uppercase"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject Focus</label>
            <input
              type="text"
              value={bFocus}
              onChange={(e) => setBFocus(e.target.value)}
              placeholder="IELTS Academic & PTE Mock Practice"
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Schedule</label>
            <input
              type="text"
              value={bSchedule}
              onChange={(e) => setBSchedule(e.target.value)}
              placeholder="Mon–Sat · 05:00 PM"
              className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </form>
      </Modal>

      {/* Assign Test Modal */}
      <Modal
        open={Boolean(assignTarget)}
        onClose={() => setAssignTarget(null)}
        title={`Assign Test to ${assignTarget?.name || ""}`}
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setAssignTarget(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAssignSubmit}
              className="btn-brand rounded-xl px-5 py-2 text-sm font-semibold cursor-pointer"
            >
              Assign Test
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">Select Assessment</label>
          <select
            value={selectedTestId}
            onChange={(e) => setSelectedTestId(e.target.value)}
            className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          >
            {tests.map((t) => (
              <option key={t.id} value={t.id}>
                {t.code} — {t.title}
              </option>
            ))}
          </select>
        </div>
      </Modal>
    </PortalShell>
  );
}
