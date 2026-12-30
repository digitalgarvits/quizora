"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  Calendar,
  ClipboardList,
  CreditCard,
  Plus,
  Settings,
  UserPlus,
  Wallet,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { StatusBadge } from "@/components/ui/Badge";
import { useApp } from "@/context/AppContext";
import { loadActivities, loadPlatformTests } from "@/lib/platform-store";
import { cn } from "@/lib/utils";

export default function InstituteDashboardPage() {
  const { institute, users, batches, tests, attempts } = useApp();
  const [openComplaints, setOpenComplaints] = useState(0);
  const [assignedMasterCount, setAssignedMasterCount] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const code = institute.shortCode.toUpperCase();
      const acts = loadActivities().filter(
        (e) =>
          e.instituteCode.toUpperCase() === code &&
          (e.type === "complaint" || e.type === "support_request") &&
          e.status === "Pending"
      );
      setOpenComplaints(acts.length);
      const mTests = loadPlatformTests().filter((t) =>
        t.assignedInstituteCodes.some((c) => c.toUpperCase() === code)
      );
      setAssignedMasterCount(mTests.length);
    }, 0);
    return () => window.clearTimeout(id);
  }, [institute.shortCode]);

  const students = useMemo(() => users.filter((u) => u.role === "student"), [users]);
  const studentIds = useMemo(() => new Set(students.map((s) => s.id)), [students]);
  const instituteAttempts = useMemo(
    () => attempts.filter((a) => studentIds.has(a.studentId)),
    [attempts, studentIds]
  );

  const feeSummary = useMemo(() => {
    return students.reduce(
      (acc, stu, idx) => {
        const total = stu.feeTotal ?? 250;
        const defaultPaid = idx % 3 === 0 ? 250 : idx % 3 === 1 ? 150 : 0;
        const paid = Math.min(total, stu.feePaid ?? defaultPaid);
        acc.collected += paid;
        acc.pending += Math.max(0, total - paid);
        return acc;
      },
      { collected: 0, pending: 0 }
    );
  }, [students]);

  const scheduledTests = tests
    .filter((t) => t.status === "Scheduled" || t.status === "Published")
    .slice(0, 3);
  const avgPerformance = instituteAttempts.length
    ? (
        instituteAttempts.reduce((acc, a) => acc + a.percentage, 0) /
        instituteAttempts.length
      ).toFixed(1)
    : "0.0";

  const subjectData = useMemo(() => {
    const map: Record<string, { sum: number; count: number }> = {};
    instituteAttempts.forEach((a) => {
      const test = tests.find((t) => t.id === a.testId);
      const subj = test?.subject || "IELTS";
      if (!map[subj]) map[subj] = { sum: 0, count: 0 };
      map[subj].sum += a.percentage;
      map[subj].count += 1;
    });
    return Object.entries(map).map(([subject, val]) => ({
      subject: subject.replace("Academic", "Acad").replace("General", "Gen"),
      avg: Number((val.sum / val.count).toFixed(1)),
    }));
  }, [instituteAttempts, tests]);

  return (
    <PortalShell
      role="institute"
      title="Dashboard"
      subtitle={`${institute.name} · ${institute.shortCode} · ${batches.length} active batches`}
      actions={
        <>
          <Link
            href="/institute/branding"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3.5 py-2 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA]"
          >
            <Settings className="h-3.5 w-3.5 text-[#64748B]" />
            Settings
          </Link>
          <Link
            href="/institute/tests"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2646A8]"
          >
            <Plus className="h-3.5 w-3.5" />
            Manage Tests
          </Link>
        </>
      }
    >
      {/* Top KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Students",
            value: students.length,
            note: `${batches.length} active batches`,
            href: "/institute/students",
          },
          {
            label: "Fees Collected / Due",
            value: `$${feeSummary.collected}`,
            note: `$${feeSummary.pending} pending balance`,
            href: "/institute/students",
          },
          {
            label: "Assigned Tests",
            value: assignedMasterCount,
            note: `${tests.length} institute tests created`,
            href: "/institute/tests",
          },
          {
            label: "Open Complaints",
            value: openComplaints,
            note: `Avg score: ${avgPerformance}%`,
            href: "/institute/activity",
          },
        ].map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="rounded-xl border border-[#E5EAF1] bg-white p-4 sm:p-5 hover:border-[#3157C8]/40 transition-colors"
          >
            <p className="text-xs font-medium text-[#64748B]">{kpi.label}</p>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#172033] mt-1.5 tabular-nums">
              {kpi.value}
            </p>
            <p className="text-xs text-[#64748B] mt-1">{kpi.note}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        {[
          { label: "Students & Fees", href: "/institute/students", icon: UserPlus },
          { label: "Subscription & History", href: "/institute/billing", icon: CreditCard },
          { label: "Complaints", href: "/institute/activity", icon: AlertTriangle },
          { label: "Assigned Tests", href: "/institute/tests", icon: ClipboardList },
          { label: "Website Settings", href: "/institute/branding", icon: Wallet },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="flex items-center gap-2.5 rounded-lg border border-[#E5EAF1] bg-white px-3.5 py-3 text-xs font-medium text-[#172033] hover:border-[#3157C8]/40 hover:bg-[#EFF3FC]/40 transition-colors"
            >
              <Icon className="h-4 w-4 text-[#3157C8] shrink-0" />
              <span className="truncate">{action.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-6 mb-6">
        {/* Student Performance Overview Chart */}
        <div className="lg:col-span-7 rounded-xl border border-[#E5EAF1] bg-white p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#172033]">
                Student Performance Insights
              </h2>
              <p className="text-xs text-[#64748B]">
                Average score percentage across {instituteAttempts.length} submissions
              </p>
            </div>
            <Link href="/institute/results" className="text-xs font-medium text-[#3157C8] hover:underline">
              All Results
            </Link>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF1" vertical={false} />
                <XAxis dataKey="subject" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "rgba(49, 87, 200, 0.05)" }}
                  contentStyle={{ borderRadius: "8px", border: "1px solid #E5EAF1", fontSize: "12px" }}
                />
                <Bar dataKey="avg" name="Average %" fill="#3157C8" radius={[4, 4, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Upcoming Scheduled Examinations */}
        <div className="lg:col-span-5 rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#172033]">
              Upcoming Scheduled Exams
            </h2>
            <Link href="/institute/tests" className="text-xs font-medium text-[#3157C8] hover:underline">
              Manage
            </Link>
          </div>
          <div className="space-y-3 flex-1">
            {scheduledTests.map((t) => (
              <div
                key={t.id}
                className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3.5 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-[#172033] leading-snug">{t.title}</p>
                  <StatusBadge status={t.status} />
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {t.scheduledDate}
                  </span>
                  <span>{t.durationMinutes} min</span>
                  <span>{t.questionIds.length} Qs</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables Row: Recent Registrations & Recently Created Tests */}
      <div className="grid lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-6 rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#172033]">Recent Students &amp; Fees</h2>
            <Link href="/institute/students" className="text-xs font-medium text-[#3157C8] hover:underline">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E5EAF1]">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Student</th>
                  <th className="px-5 py-2.5 font-medium">Batch</th>
                  <th className="px-5 py-2.5 font-medium text-right">Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                {students.slice(0, 5).map((stu, idx) => {
                  const batch = batches.find((b) => b.id === stu.batchId);
                  const total = stu.feeTotal ?? 250;
                  const paid = Math.min(total, stu.feePaid ?? (idx % 3 === 0 ? 250 : idx % 3 === 1 ? 150 : 0));
                  const due = Math.max(0, total - paid);
                  return (
                    <tr key={stu.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-5 py-3">
                        <p className="font-medium text-[#172033]">{stu.name}</p>
                        <p className="text-[11px] text-[#64748B]">{stu.rollNumber}</p>
                      </td>
                      <td className="px-5 py-3 text-[#64748B]">{batch?.code || "GEN"}</td>
                      <td className="px-5 py-3 text-right">
                        <span
                          className={cn(
                            "inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                            due === 0
                              ? "border-emerald-200 bg-[#ECFDF5] text-[#16A36A]"
                              : paid > 0
                              ? "border-amber-200 bg-[#FFFBEB] text-[#B45309]"
                              : "border-red-200 bg-[#FEF2F2] text-[#DC5555]"
                          )}
                        >
                          {due === 0 ? "Paid" : `$${due} due`}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#172033]">Recently Created Tests</h2>
            <Link href="/institute/tests" className="text-xs font-medium text-[#3157C8] hover:underline">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E5EAF1]">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Test</th>
                  <th className="px-5 py-2.5 font-medium">Subject</th>
                  <th className="px-5 py-2.5 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                {tests.slice(0, 5).map((t) => (
                  <tr key={t.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3">
                      <p className="font-medium text-[#172033] truncate max-w-[200px]">{t.title}</p>
                      <p className="text-[11px] text-[#64748B]">
                        {t.code} · {t.durationMinutes} min
                      </p>
                    </td>
                    <td className="px-5 py-3 text-[#64748B]">{t.subject}</td>
                    <td className="px-5 py-3 text-right">
                      <StatusBadge status={t.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Test Results Table */}
      <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#172033]">Recent Student Test Results</h2>
          <Link href="/institute/results" className="text-xs font-medium text-[#3157C8] hover:underline">
            View All Results
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E5EAF1]">
              <tr>
                <th className="px-5 py-2.5 font-medium">Student</th>
                <th className="px-5 py-2.5 font-medium">Assessment</th>
                <th className="px-5 py-2.5 font-medium">Batch</th>
                <th className="px-5 py-2.5 font-medium">Score</th>
                <th className="px-5 py-2.5 font-medium text-right">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1]">
              {instituteAttempts.slice(0, 6).map((a) => {
                const t = tests.find((item) => item.id === a.testId);
                return (
                  <tr key={a.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3 font-medium text-[#172033]">{a.studentName}</td>
                    <td className="px-5 py-3 text-[#64748B]">{t?.title || a.testId}</td>
                    <td className="px-5 py-3 text-[#64748B]">{a.batchName}</td>
                    <td className="px-5 py-3 font-medium text-[#172033] tabular-nums">
                      {a.score}/{a.totalMarks} ({a.percentage}%)
                    </td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className={cn(
                          "inline-block rounded border px-2 py-0.5 text-[11px] font-medium",
                          a.passed
                            ? "border-emerald-200 bg-[#ECFDF5] text-[#16A36A]"
                            : "border-red-200 bg-[#FEF2F2] text-[#DC5555]"
                        )}
                      >
                        {a.passed ? "Passed" : "Failed"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </PortalShell>
  );
}
