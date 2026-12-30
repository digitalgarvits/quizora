"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Inbox,
  MessageSquare,
  Plus,
  Search,
  UserPlus,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import { INITIAL_STUDENT_ACTIVITIES } from "@/data/platform-seed";
import {
  appendStudentActivity,
  loadActivities,
  saveActivities,
} from "@/lib/platform-store";
import type { StudentActivityEvent, StudentActivityType } from "@/types/platform";
import { cn } from "@/lib/utils";

const TYPE_META: Record<
  StudentActivityType,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  complaint: {
    label: "Complaint",
    icon: AlertTriangle,
    color: "text-[#DC5555] bg-[#FEF2F2]",
  },
  support_request: {
    label: "Support Request",
    icon: MessageSquare,
    color: "text-[#B45309] bg-[#FFFBEB]",
  },
  test_submitted: {
    label: "Test Submitted",
    icon: ClipboardCheck,
    color: "text-[#16A36A] bg-[#ECFDF5]",
  },
  test_enrolled: {
    label: "Test Enrolled",
    icon: Inbox,
    color: "text-[#3157C8] bg-[#EFF3FC]",
  },
  student_registered: {
    label: "Registration",
    icon: UserPlus,
    color: "text-[#0B1F4D] bg-[#EEF2F7]",
  },
};

export default function InstituteComplaintsPage() {
  const { institute, users, notify } = useApp();
  const [events, setEvents] = useState<StudentActivityEvent[]>(INITIAL_STUDENT_ACTIVITIES);
  const [scopeTab, setScopeTab] = useState<"complaints" | "all">("complaints");
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Resolved">("All");
  const [search, setSearch] = useState("");
  const [resolveTarget, setResolveTarget] = useState<StudentActivityEvent | null>(null);
  const [note, setNote] = useState("");

  // Log Complaint (demo) modal
  const [logOpen, setLogOpen] = useState(false);
  const students = useMemo(() => users.filter((u) => u.role === "student"), [users]);
  const [cStudentId, setCStudentId] = useState("");
  const [cTitle, setCTitle] = useState("");
  const [cDesc, setCDesc] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setEvents(loadActivities());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Only complaints/activities raised by THIS institute's students
  const instituteEvents = useMemo(
    () =>
      events.filter(
        (e) => e.instituteCode.toUpperCase() === institute.shortCode.toUpperCase()
      ),
    [events, institute.shortCode]
  );

  const complaintEvents = useMemo(
    () =>
      instituteEvents.filter(
        (e) => e.type === "complaint" || e.type === "support_request"
      ),
    [instituteEvents]
  );

  const baseList = scopeTab === "complaints" ? complaintEvents : instituteEvents;

  const studentIdsInList = useMemo(
    () => new Set(students.map((u) => u.id)),
    [students]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return baseList.filter((e) => {
      if (statusFilter !== "All" && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.studentName.toLowerCase().includes(q) ||
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
      );
    });
  }, [baseList, statusFilter, search]);

  const openComplaintsCount = complaintEvents.filter((e) => e.status === "Pending").length;
  const resolvedCount = baseList.filter((e) => e.status === "Resolved").length;

  const handleConfirmResolve = () => {
    if (!resolveTarget) return;
    const next = events.map((e) =>
      e.id === resolveTarget.id
        ? {
            ...e,
            status: "Resolved" as const,
            resolutionNote: note.trim() || "Reviewed and resolved by institute admin.",
            resolvedAt: new Date().toISOString(),
          }
        : e
    );
    setEvents(next);
    saveActivities(next);
    notify(
      "Complaint resolved",
      `Marked "${resolveTarget.title}" for ${resolveTarget.studentName} as resolved.`,
      "success"
    );
    setResolveTarget(null);
    setNote("");
  };

  const handleLogComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim()) return;
    const stu = students.find((s) => s.id === cStudentId) || students[0];
    const created = appendStudentActivity({
      instituteCode: institute.shortCode,
      studentId: stu?.id || "stu-demo",
      studentName: stu?.name || "Demo Student",
      studentEmail: stu?.email || "student@quizora.app",
      type: "complaint",
      title: cTitle.trim(),
      description: cDesc.trim() || "Complaint raised by student for institute review.",
    });
    setEvents((prev) => [created, ...prev]);
    notify("Complaint logged", `Assigned to ${institute.shortCode} queue.`, "success");
    setCTitle("");
    setCDesc("");
    setLogOpen(false);
  };

  return (
    <PortalShell
      role="institute"
      title="Complaints"
      subtitle={`Complaints and requests raised by ${institute.name} (${institute.shortCode}) students`}
      actions={
        <button
          type="button"
          onClick={() => {
            setCStudentId(students[0]?.id || "");
            setLogOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Log Complaint
        </button>
      }
    >
      {/* Summary KPIs */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="rounded-xl border border-[#E5EAF1] bg-white p-4">
          <p className="text-xs text-[#64748B]">Student Complaints</p>
          <p className="text-2xl font-bold text-[#0B1F4D] mt-0.5 tabular-nums">
            {complaintEvents.length}
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-[#FFFBEB] p-4">
          <p className="text-xs text-[#92400E]">Open / Pending</p>
          <p className="text-2xl font-bold text-[#B45309] mt-0.5 tabular-nums">
            {openComplaintsCount}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-4">
          <p className="text-xs text-[#16A36A]">Resolved</p>
          <p className="text-2xl font-bold text-[#16A36A] mt-0.5 tabular-nums">{resolvedCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-[#E5EAF1] bg-white p-3.5 mb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setScopeTab("complaints")}
              className={cn(
                "rounded-md px-3 py-1 cursor-pointer",
                scopeTab === "complaints" ? "bg-white text-[#3157C8] shadow-xs" : "text-[#64748B]"
              )}
            >
              Complaints ({complaintEvents.length})
            </button>
            <button
              type="button"
              onClick={() => setScopeTab("all")}
              className={cn(
                "rounded-md px-3 py-1 cursor-pointer",
                scopeTab === "all" ? "bg-white text-[#3157C8] shadow-xs" : "text-[#64748B]"
              )}
            >
              All Activity ({instituteEvents.length})
            </button>
          </div>
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student or issue…"
              className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] pl-9 pr-3 text-xs"
            />
          </div>
        </div>
        <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-0.5 text-xs font-semibold self-start">
          {(["All", "Pending", "Resolved"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={cn(
                "rounded-md px-3 py-1 cursor-pointer",
                statusFilter === st ? "bg-white text-[#3157C8] shadow-xs" : "text-[#64748B]"
              )}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center text-sm text-[#64748B]">
            No items match this filter for <strong>{institute.shortCode}</strong>.
          </div>
        ) : (
          filtered.map((ev) => {
            const meta = TYPE_META[ev.type] || TYPE_META.complaint;
            const Icon = meta.icon;
            const inList = studentIdsInList.has(ev.studentId);
            return (
              <div
                key={ev.id}
                className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={cn(
                      "h-10 w-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
                      meta.color
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        {meta.label}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                          ev.status === "Resolved"
                            ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                            : "bg-[#FFFBEB] text-[#B45309] border-amber-200"
                        )}
                      >
                        {ev.status}
                      </span>
                      {inList && (
                        <span className="rounded bg-[#EFF3FC] px-1.5 py-0.5 text-[10px] font-medium text-[#3157C8]">
                          Your Student
                        </span>
                      )}
                      {ev.scoreLabel && (
                        <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#16A36A]">
                          Score: {ev.scoreLabel}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[#0B1F4D]">{ev.title}</p>
                    <p className="text-xs text-[#64748B]">
                      <strong>{ev.studentName}</strong> ({ev.studentEmail}) · {ev.description}
                    </p>
                    {ev.resolutionNote && (
                      <p className="text-[11px] text-[#16A36A] bg-[#ECFDF5] border border-emerald-100 rounded-md px-2.5 py-1 inline-block mt-1">
                        Resolution: {ev.resolutionNote}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {ev.type === "test_submitted" && inList && (
                    <Link
                      href="/institute/results"
                      className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-1.5 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA]"
                    >
                      View Result
                    </Link>
                  )}
                  {ev.status === "Pending" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setResolveTarget(ev);
                        setNote("");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Resolve
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#16A36A]">
                      <Clock className="h-3.5 w-3.5" />
                      Closed
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Resolve Modal */}
      <Modal
        open={Boolean(resolveTarget)}
        onClose={() => setResolveTarget(null)}
        title="Resolve Complaint"
        description={resolveTarget ? `${resolveTarget.studentName} — ${resolveTarget.title}` : undefined}
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setResolveTarget(null)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmResolve}
              className="rounded-lg bg-[#16A36A] px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
            >
              Mark Resolved
            </button>
          </>
        }
      >
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#172033]">
            Resolution Note (optional)
          </label>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Reset audio test link and notified student."
            className="w-full rounded-lg border border-[#E5EAF1] p-3 text-xs"
          />
        </div>
      </Modal>

      {/* Log Student Complaint (Demo) */}
      <Modal
        open={logOpen}
        onClose={() => setLogOpen(false)}
        title="Log Student Complaint"
        description="Simulates a complaint submitted by one of your enrolled students."
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setLogOpen(false)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="log-complaint-form"
              className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Submit Complaint
            </button>
          </>
        }
      >
        <form id="log-complaint-form" onSubmit={handleLogComplaint} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#172033] mb-1">Student</label>
            <select
              value={cStudentId}
              onChange={(e) => setCStudentId(e.target.value)}
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-xs"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.email})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#172033] mb-1">Issue Title</label>
            <input
              type="text"
              required
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              placeholder="e.g., Unable to submit Writing Task 1"
              className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#172033] mb-1">Details</label>
            <textarea
              rows={3}
              value={cDesc}
              onChange={(e) => setCDesc(e.target.value)}
              placeholder="Describe the student's complaint..."
              className="w-full rounded-lg border border-[#E5EAF1] p-2.5 text-xs"
            />
          </div>
        </form>
      </Modal>
    </PortalShell>
  );
}
