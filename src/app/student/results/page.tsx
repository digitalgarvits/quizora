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
import { CheckCircle2, Clock, Eye, MinusCircle, XCircle } from "lucide-react";
import { StudentShell } from "@/components/student-dashboard/StudentShell";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import type { TestAttempt } from "@/types";

export default function StudentResultsPage() {
  const { institute, currentUser, users, attempts, tests, questions } = useApp();
  const [reviewAttempt, setReviewAttempt] = useState<TestAttempt | null>(null);

  const student = useMemo(
    () =>
      (currentUser && currentUser.role === "student"
        ? currentUser
        : users.find((u) => u.role === "student")) || users[1],
    [currentUser, users]
  );

  const myAttempts = useMemo(
    () => attempts.filter((a) => a.studentId === student?.id),
    [attempts, student?.id]
  );

  const chartData = useMemo(() => {
    const bySubject: Record<string, { sum: number; count: number }> = {};
    myAttempts.forEach((a) => {
      const test = tests.find((t) => t.id === a.testId);
      const subj = test?.subject || "General";
      if (!bySubject[subj]) bySubject[subj] = { sum: 0, count: 0 };
      bySubject[subj].sum += a.percentage;
      bySubject[subj].count += 1;
    });
    return Object.entries(bySubject).map(([subject, val]) => ({
      subject,
      accuracy: Number((val.sum / val.count).toFixed(1)),
    }));
  }, [myAttempts, tests]);

  const reviewTest = reviewAttempt ? tests.find((t) => t.id === reviewAttempt.testId) : null;
  const reviewQuestions = reviewTest
    ? reviewTest.questionIds
        .map((qid) => questions.find((q) => q.id === qid))
        .filter((q): q is NonNullable<typeof q> => Boolean(q))
    : [];

  return (
    <StudentShell
      activeKey="statistics"
      title="Statistics"
      subtitle="Track subject-wise mastery and inspect detailed answer explanations"
    >
      <div className="grid lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">Subject-Wise Average (%)</h3>
          <p className="text-xs text-slate-500 mb-4">Computed from your graded submissions</p>
          <div className="h-60 w-full">
            {chartData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">
                Complete a test to unlock subject analytics
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="subject" tick={{ fontSize: 12, fill: "#475569" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="accuracy"
                    fill={institute.primaryColor}
                    radius={[8, 8, 0, 0]}
                    barSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {[
            { label: "Total Attempts", value: myAttempts.length, tone: "text-slate-900" },
            {
              label: "Tests Passed",
              value: myAttempts.filter((a) => a.passed).length,
              tone: "text-emerald-600",
            },
            {
              label: "Best Score",
              value: myAttempts.length
                ? `${Math.max(...myAttempts.map((a) => a.percentage))}%`
                : "—",
              tone: "text-[var(--brand)]",
            },
            {
              label: "Avg Time / Test",
              value: myAttempts.length
                ? `${Math.round(
                    myAttempts.reduce((acc, a) => acc + a.timeTakenSeconds, 0) /
                      myAttempts.length /
                      60
                  )}m`
                : "—",
              tone: "text-slate-900",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm flex flex-col justify-center"
            >
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
              <p className={`text-3xl font-bold mt-2 tracking-tight ${stat.tone}`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Attempts Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-900">Submission History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Test</th>
                <th className="px-5 py-3 font-semibold">Score</th>
                <th className="px-5 py-3 font-semibold">Accuracy</th>
                <th className="px-5 py-3 font-semibold">Time Taken</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myAttempts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    No test attempts recorded yet.
                  </td>
                </tr>
              ) : (
                myAttempts.map((att) => {
                  const test = tests.find((t) => t.id === att.testId);
                  return (
                    <tr key={att.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-slate-900">
                          {test?.title || "Assessment"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {test?.code} · {test?.subject}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        {att.score}/{att.totalMarks}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-800">{att.percentage}%</span>
                          <div className="w-16 h-1.5 rounded-full bg-slate-200 overflow-hidden hidden sm:block">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${Math.min(100, att.percentage)}%`,
                                backgroundColor: att.passed ? "#059669" : "#e11d48",
                              }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {Math.floor(att.timeTakenSeconds / 60)}m {att.timeTakenSeconds % 60}s
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            att.passed
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-rose-50 text-rose-700 border-rose-200"
                          }`}
                        >
                          {att.passed ? "Passed" : "Needs Review"}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => setReviewAttempt(att)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Answer Key
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Answer Key Review Modal */}
      <Modal
        open={Boolean(reviewAttempt)}
        onClose={() => setReviewAttempt(null)}
        title={reviewTest?.title || "Answer Key Review"}
        description={
          reviewAttempt
            ? `Score: ${reviewAttempt.score}/${reviewAttempt.totalMarks} (${reviewAttempt.percentage}%) · ${reviewAttempt.correctCount} correct, ${reviewAttempt.wrongCount} wrong, ${reviewAttempt.skippedCount} skipped`
            : undefined
        }
        size="lg"
      >
        <div className="space-y-4">
          {reviewQuestions.map((q, idx) => {
            const selected = reviewAttempt?.answers[q.id] ?? null;
            const isCorrect = selected === q.correctIndex;
            const isSkipped = selected === null;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">
                    Q{idx + 1}. {q.prompt}
                  </p>
                  {isSkipped ? (
                    <MinusCircle className="h-5 w-5 text-slate-400 shrink-0" />
                  ) : isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const correctOpt = optIdx === q.correctIndex;
                    const chosenOpt = optIdx === selected;
                    return (
                      <div
                        key={optIdx}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                          correctOpt
                            ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                            : chosenOpt && !correctOpt
                            ? "border-rose-300 bg-rose-50 text-rose-800"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <span className="font-bold mr-1.5">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {opt}
                        {correctOpt && <span className="ml-1.5 font-bold">(Correct)</span>}
                        {chosenOpt && !correctOpt && <span className="ml-1.5 font-bold">(Your Choice)</span>}
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-600 bg-white border border-slate-100 rounded-lg p-2.5">
                  <span className="font-semibold text-slate-800">Explanation: </span>
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </Modal>
    </StudentShell>
  );
}
