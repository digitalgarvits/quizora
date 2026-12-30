"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  PlayCircle,
  Search,
  Sparkles,
} from "lucide-react";
import { StudentShell } from "@/components/student-dashboard/StudentShell";
import { DifficultyBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import type { Test } from "@/types";

export default function StudentTestsCatalogPage() {
  const { currentUser, users, tests, attempts, enrollInTest } = useApp();
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [tab, setTab] = useState<"all" | "enrolled" | "available" | "completed">("all");
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);

  const student = useMemo(
    () =>
      (currentUser && currentUser.role === "student"
        ? currentUser
        : users.find((u) => u.role === "student")) || users[1],
    [currentUser, users]
  );

  const publishedTests = useMemo(
    () => tests.filter((t) => t.status === "Published" || t.status === "Scheduled"),
    [tests]
  );

  const subjects = useMemo(
    () => ["All", ...Array.from(new Set(publishedTests.map((t) => t.subject)))],
    [publishedTests]
  );

  const myAttemptsByTest = useMemo(() => {
    const map: Record<string, number> = {};
    attempts
      .filter((a) => a.studentId === student?.id)
      .forEach((a) => {
        map[a.testId] = Math.max(map[a.testId] ?? 0, a.percentage);
      });
    return map;
  }, [attempts, student?.id]);

  const filtered = useMemo(() => {
    return publishedTests.filter((t) => {
      const isEnrolled = student?.enrolledTestIds.includes(t.id) ?? false;
      const isCompleted = myAttemptsByTest[t.id] !== undefined;
      if (tab === "enrolled" && !isEnrolled) return false;
      if (tab === "available" && isEnrolled) return false;
      if (tab === "completed" && !isCompleted) return false;
      if (subject !== "All" && t.subject !== subject) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [publishedTests, student?.enrolledTestIds, myAttemptsByTest, tab, subject, search]);

  const handleConfirmEnroll = () => {
    if (!selectedTest) return;
    enrollInTest(selectedTest.id, student?.id);
    setSelectedTest(null);
  };

  return (
    <StudentShell
      activeKey="explore"
      title="Explore Tests"
      subtitle="Enroll in IELTS & PTE mock exams, sectional tests, and practice quizzes"
      actions={
        <Link
          href="/student/listening/ielts-listen-cam-style-1"
          className="btn-brand inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
        >
          <PlayCircle className="h-3.5 w-3.5" />
          IELTS Listening Mock
        </Link>
      }
    >
      {/* Filters Header */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-sm mb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tests by title, subject, or code…"
              className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 py-2 text-sm text-slate-900"
            />
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1 overflow-x-auto">
            {(
              [
                { id: "all", label: "All Tests" },
                { id: "enrolled", label: "Enrolled" },
                { id: "available", label: "Available" },
                { id: "completed", label: "Completed" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                  tab === item.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => setSubject(subj)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium border transition-colors ${
                subject === subj
                  ? "bg-[var(--brand-soft)] text-[var(--brand)] border-[var(--brand-border)]"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {/* Test Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <FileText className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-base font-semibold text-slate-800">No tests match your filters</p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or switching to &ldquo;All Tests&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((test) => {
            const isEnrolled = student?.enrolledTestIds.includes(test.id) ?? false;
            const bestScore = myAttemptsByTest[test.id];
            const isAssigned =
              (student?.batchId && test.assignedBatchIds.includes(student.batchId)) ||
              (student?.id && test.assignedStudentIds.includes(student.id));

            return (
              <div
                key={test.id}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm hover:shadow-md hover:border-[var(--brand-border)] transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {test.code}
                    </span>
                    <DifficultyBadge difficulty={test.difficulty} />
                    {isAssigned && (
                      <span className="badge-brand inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold">
                        <Sparkles className="h-3 w-3" />
                        Assigned
                      </span>
                    )}
                  </div>
                  {isEnrolled && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Enrolled
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-base font-semibold text-slate-900 leading-snug">
                  {test.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed flex-1">
                  {test.description}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 border border-slate-100 p-3 text-center">
                  <div>
                    <p className="text-[10px] font-medium uppercase text-slate-400">Duration</p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {test.durationMinutes} min
                    </p>
                  </div>
                  <div className="border-x border-slate-200">
                    <p className="text-[10px] font-medium uppercase text-slate-400">Questions</p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {test.questionIds.length} Qs
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-medium uppercase text-slate-400">Marks</p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">{test.totalMarks}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Due {test.dueDate}
                  </span>
                  <span>
                    {test.negativeMarking > 0
                      ? `-${test.negativeMarking} negative`
                      : "No negative marking"}
                  </span>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  {bestScore !== undefined ? (
                    <span className="text-xs font-semibold text-emerald-700">
                      Best: {bestScore}%
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500">Pass: {test.passingPercentage}%</span>
                  )}

                  {!isEnrolled ? (
                    <button
                      onClick={() => setSelectedTest(test)}
                      className="btn-brand rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      Enroll Now
                    </button>
                  ) : test.status === "Scheduled" ? (
                    <span className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-700">
                      Starts {test.scheduledDate}
                    </span>
                  ) : (
                    <Link
                      href={`/student/test/${test.id}`}
                      className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      {bestScore !== undefined ? "Retake Test" : "Start Test"}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Enrollment Confirmation Modal */}
      <Modal
        open={Boolean(selectedTest)}
        onClose={() => setSelectedTest(null)}
        title="Confirm Test Enrollment"
        description={selectedTest ? `${selectedTest.code} · ${selectedTest.subject}` : undefined}
        footer={
          <>
            <button
              onClick={() => setSelectedTest(null)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmEnroll}
              className="btn-brand rounded-xl px-5 py-2 text-sm font-semibold"
            >
              Confirm Enrollment
            </button>
          </>
        }
      >
        {selectedTest && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{selectedTest.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{selectedTest.description}</p>
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-xl bg-slate-50 border border-slate-200/70 p-3.5 text-center">
              <div>
                <Clock className="h-4 w-4 text-[var(--brand)] mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-900">
                  {selectedTest.durationMinutes} minutes
                </p>
              </div>
              <div>
                <FileText className="h-4 w-4 text-[var(--brand)] mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-900">
                  {selectedTest.questionIds.length} questions
                </p>
              </div>
              <div>
                <AlertCircle className="h-4 w-4 text-[var(--brand)] mx-auto mb-1" />
                <p className="text-xs font-bold text-slate-900">
                  {selectedTest.negativeMarking > 0
                    ? `-${selectedTest.negativeMarking} wrong`
                    : "No penalty"}
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Exam Instructions
              </p>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {selectedTest.instructions.map((ins, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="h-5 w-5 rounded-full bg-[var(--brand-soft)] text-[var(--brand)] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{ins}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </StudentShell>
  );
}
