"use client";

import React, { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Award, Download, Lock } from "lucide-react";
import Link from "next/link";
import { PortalShell } from "@/components/PortalShell";
import { useApp } from "@/context/AppContext";
import { useInstituteEntitlements } from "@/lib/entitlements";

export default function InstituteResultsPage() {
  const { institute, users, attempts, tests, notify } = useApp();
  const entitlements = useInstituteEntitlements(institute.shortCode);
  const [testFilter, setTestFilter] = useState("All");

  // Only show results for students who are ALREADY added in this institute's student list
  const instituteStudentIds = useMemo(
    () =>
      new Set(
        users
          .filter(
            (u) =>
              u.role === "student" &&
              u.instituteCode.toUpperCase() === institute.shortCode.toUpperCase()
          )
          .map((u) => u.id)
      ),
    [users, institute.shortCode]
  );

  const instituteAttempts = useMemo(
    () => attempts.filter((a) => instituteStudentIds.has(a.studentId)),
    [attempts, instituteStudentIds]
  );

  const filtered = useMemo(
    () =>
      testFilter === "All"
        ? instituteAttempts
        : instituteAttempts.filter((a) => a.testId === testFilter),
    [instituteAttempts, testFilter]
  );

  const distribution = useMemo(() => {
    const buckets = [
      { range: "0–40%", count: 0 },
      { range: "41–60%", count: 0 },
      { range: "61–80%", count: 0 },
      { range: "81–100%", count: 0 },
    ];
    filtered.forEach((a) => {
      if (a.percentage <= 40) buckets[0].count += 1;
      else if (a.percentage <= 60) buckets[1].count += 1;
      else if (a.percentage <= 80) buckets[2].count += 1;
      else buckets[3].count += 1;
    });
    return buckets;
  }, [filtered]);

  const leaderboard = useMemo(() => {
    return [...filtered].sort((a, b) => b.percentage - a.percentage).slice(0, 5);
  }, [filtered]);

  const handleExportCsv = () => {
    const headers = ["Student", "Batch", "Test", "Score", "Total Marks", "Percentage", "Passed"];
    const rows = filtered.map((a) => {
      const t = tests.find((x) => x.id === a.testId);
      return [
        `"${a.studentName}"`,
        `"${a.batchName}"`,
        `"${t?.title || a.testId}"`,
        a.score,
        a.totalMarks,
        a.percentage,
        a.passed ? "Yes" : "No",
      ].join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${institute.shortCode.toLowerCase()}-results.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify("CSV exported", `Downloaded ${filtered.length} result rows.`, "success");
  };

  return (
    <PortalShell
      role="institute"
      title="Test Results"
      subtitle={`All test results for students added in ${institute.name} (${institute.shortCode})`}
      actions={
        entitlements.canExportCsv ? (
          <button
            onClick={handleExportCsv}
            className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        ) : (
          <Link
            href="/institute/billing"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100"
            title={`Upgrade from ${entitlements.plan?.name || "current plan"} to unlock CSV exports`}
          >
            <Lock className="h-3.5 w-3.5" />
            CSV Export (Upgrade Plan)
          </Link>
        )
      }
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <select
          value={testFilter}
          onChange={(e) => setTestFilter(e.target.value)}
          className="ring-brand rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700"
        >
          <option value="All">All Assessments ({instituteAttempts.length} submissions)</option>
          {tests.map((t) => (
            <option key={t.id} value={t.id}>
              {t.code} — {t.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">Score Distribution</h3>
          <p className="text-xs text-slate-500 mb-4">Number of attempts per percentage band</p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distribution} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="range" tick={{ fontSize: 12, fill: "#475569" }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="count"
                  name="Students"
                  fill={institute.primaryColor}
                  radius={[8, 8, 0, 0]}
                  barSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-4 w-4 text-amber-500" />
            <h3 className="text-base font-semibold text-slate-900">Top Performers</h3>
          </div>
          <div className="space-y-2.5">
            {leaderboard.map((entry, idx) => (
              <div
                key={entry.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`h-7 w-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                      idx === 0
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    #{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {entry.studentName}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{entry.batchName}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-emerald-700 shrink-0">
                  {entry.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Submissions Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-900">All Student Submissions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Student</th>
                <th className="px-5 py-3 font-semibold">Test</th>
                <th className="px-5 py-3 font-semibold">Score</th>
                <th className="px-5 py-3 font-semibold">Breakdown</th>
                <th className="px-5 py-3 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((a) => {
                const t = tests.find((x) => x.id === a.testId);
                return (
                  <tr key={a.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">{a.studentName}</p>
                      <p className="text-xs text-slate-500">{a.batchName}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-700">
                      {t?.title || a.testId}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {a.score}/{a.totalMarks} ({a.percentage}%)
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {a.correctCount}✓ · {a.wrongCount}✗ · {a.skippedCount} skipped
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          a.passed
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-rose-50 text-rose-700 border-rose-200"
                        }`}
                      >
                        {a.passed ? "Pass" : "Fail"}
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
