"use client";

import React, { useMemo } from "react";
import { Award, Medal, Trophy } from "lucide-react";
import { StudentShell } from "@/components/student-dashboard/StudentShell";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

export default function StudentRankingPage() {
  const { institute, currentUser, users, batches, attempts } = useApp();

  const activeStudent = useMemo(
    () =>
      (currentUser && currentUser.role === "student"
        ? currentUser
        : users.find((u) => u.role === "student")) || null,
    [currentUser, users]
  );

  const ranked = useMemo(() => {
    const instituteStudents = users.filter(
      (u) =>
        u.role === "student" &&
        u.instituteCode.toUpperCase() === institute.shortCode.toUpperCase()
    );
    return instituteStudents
      .map((stu) => {
        const stuAttempts = attempts.filter((a) => a.studentId === stu.id);
        const avg = stuAttempts.length
          ? Number(
              (
                stuAttempts.reduce((sum, a) => sum + a.percentage, 0) /
                stuAttempts.length
              ).toFixed(1)
            )
          : 0;
        const best = stuAttempts.length
          ? Math.max(...stuAttempts.map((a) => a.percentage))
          : 0;
        const batch = batches.find((b) => b.id === stu.batchId);
        return {
          student: stu,
          batchName: batch?.name || "General Batch",
          attemptsCount: stuAttempts.length,
          avg,
          best,
        };
      })
      .sort((a, b) => b.avg - a.avg || b.best - a.best || b.attemptsCount - a.attemptsCount);
  }, [users, batches, attempts, institute.shortCode]);

  const myIndex = ranked.findIndex((r) => r.student.id === activeStudent?.id);
  const myEntry = myIndex >= 0 ? ranked[myIndex] : null;

  return (
    <StudentShell
      activeKey="ranking"
      title="My Ranking"
      subtitle={`Leaderboard inside ${institute.name} (${institute.shortCode}) based on graded test averages`}
    >
      <div className="space-y-6">
        {/* Highlight Card */}
        <div className="rounded-2xl bg-[#0B1F4D] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <Trophy className="h-7 w-7 text-amber-300" />
            </div>
            <div>
              <p className="text-xs text-blue-200">Your Current Rank</p>
              <h2 className="text-3xl font-bold tabular-nums">
                {myIndex >= 0 ? `#${myIndex + 1}` : "—"}{" "}
                <span className="text-sm font-normal text-blue-200">
                  of {ranked.length} students
                </span>
              </h2>
              <p className="text-xs text-blue-100/80 mt-0.5">
                {myEntry?.student.name || "Student"} · {myEntry?.batchName}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-xl bg-white/10 px-4 py-2.5 text-center">
              <p className="text-[10px] text-blue-200">Average</p>
              <p className="text-lg font-bold tabular-nums">{myEntry?.avg ?? 0}%</p>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-2.5 text-center">
              <p className="text-[10px] text-blue-200">Best</p>
              <p className="text-lg font-bold tabular-nums">{myEntry?.best ?? 0}%</p>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-2.5 text-center">
              <p className="text-[10px] text-blue-200">Attempts</p>
              <p className="text-lg font-bold tabular-nums">{myEntry?.attemptsCount ?? 0}</p>
            </div>
          </div>
        </div>

        {/* Full Leaderboard */}
        <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-bold text-[#0B1F4D]">Institute Leaderboard</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
                <tr>
                  <th className="px-5 py-3 font-medium">Rank</th>
                  <th className="px-5 py-3 font-medium">Student</th>
                  <th className="px-5 py-3 font-medium">Batch</th>
                  <th className="px-5 py-3 font-medium">Attempts</th>
                  <th className="px-5 py-3 font-medium">Best Score</th>
                  <th className="px-5 py-3 font-medium text-right">Average</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                {ranked.map((row, idx) => {
                  const isMe = row.student.id === activeStudent?.id;
                  return (
                    <tr
                      key={row.student.id}
                      className={cn(isMe ? "bg-[#EFF3FC]/70" : "hover:bg-[#F8FAFC]")}
                    >
                      <td className="px-5 py-3.5">
                        <span
                          className={cn(
                            "inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold",
                            idx === 0
                              ? "bg-amber-100 text-amber-800"
                              : idx === 1
                              ? "bg-slate-200 text-slate-700"
                              : idx === 2
                              ? "bg-orange-100 text-orange-800"
                              : "bg-[#F5F7FA] text-[#64748B]"
                          )}
                        >
                          {idx < 3 ? <Medal className="h-3.5 w-3.5" /> : `#${idx + 1}`}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-[#0B1F4D]">
                          {row.student.name}{" "}
                          {isMe && (
                            <span className="ml-1 rounded bg-[#3157C8] px-1.5 py-0.5 text-[9px] font-bold text-white">
                              YOU
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] font-mono text-[#64748B]">
                          {row.student.rollNumber || "—"}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-[#475569]">{row.batchName}</td>
                      <td className="px-5 py-3.5 tabular-nums text-[#475569]">
                        {row.attemptsCount}
                      </td>
                      <td className="px-5 py-3.5 tabular-nums font-medium text-[#172033]">
                        {row.best}%
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums font-bold text-[#16A36A]">
                        {row.avg}%
                      </td>
                    </tr>
                  );
                })}
                {ranked.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-[#64748B]">
                      No ranked students found in {institute.shortCode}.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </StudentShell>
  );
}
