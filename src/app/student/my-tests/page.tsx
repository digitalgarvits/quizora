"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  PlayCircle,
  Search,
} from "lucide-react";
import { StudentShell } from "@/components/student-dashboard/StudentShell";
import { DifficultyBadge } from "@/components/ui/Badge";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

export default function StudentMyTestsPage() {
  const { currentUser, users, tests, attempts } = useApp();
  const [tab, setTab] = useState<"enrolled" | "completed">("enrolled");
  const [search, setSearch] = useState("");

  const student = useMemo(
    () =>
      (currentUser && currentUser.role === "student"
        ? currentUser
        : users.find((u) => u.role === "student")) || users[1],
    [currentUser, users]
  );

  const myAttemptsByTest = useMemo(() => {
    const map: Record<string, { best: number; count: number }> = {};
    attempts
      .filter((a) => a.studentId === student?.id)
      .forEach((a) => {
        const prev = map[a.testId];
        map[a.testId] = {
          best: Math.max(prev?.best ?? 0, a.percentage),
          count: (prev?.count ?? 0) + 1,
        };
      });
    return map;
  }, [attempts, student?.id]);

  const myTests = useMemo(() => {
    const enrolledSet = new Set(student?.enrolledTestIds || []);
    return tests.filter((t) => {
      const assigned = t.assignedStudentIds?.includes(student?.id || "");
      const inBatch = student?.batchId
        ? t.assignedBatchIds?.includes(student.batchId)
        : false;
      const isMine = enrolledSet.has(t.id) || assigned || inBatch || myAttemptsByTest[t.id];
      if (!isMine) return false;
      if (tab === "completed" && !myAttemptsByTest[t.id]) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [tests, student, myAttemptsByTest, tab, search]);

  return (
    <StudentShell
      activeKey="my-tests"
      title="My Tests"
      subtitle="All IELTS & PTE tests you enrolled in or that were assigned by your institute"
      searchQuery={search}
      onSearchChange={setSearch}
      actions={
        <Link
          href="/student/tests"
          className="rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8]"
        >
          Explore More Tests
        </Link>
      }
    >
      <div className="space-y-5">
        {/* Highlight Cambridge 4-Part Listening */}
        <div className="rounded-xl border border-[#3157C8]/20 bg-[#EFF3FC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="h-9 w-9 rounded-lg bg-[#3157C8] text-white flex items-center justify-center shrink-0">
              <Headphones className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#0B1F4D]">
                IELTS Academic Listening (4-Part Audio Mock)
              </p>
              <p className="text-xs text-[#475569]">
                Interactive audio player with blanks, map/picture labelling, and MCQs.
              </p>
            </div>
          </div>
          <Link
            href="/student/listening/ielts-listen-cam-style-1"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] shrink-0"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            Launch Listening Test
          </Link>
        </div>

        {/* Tabs + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-white p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab("enrolled")}
              className={cn(
                "rounded-md px-3.5 py-1.5 cursor-pointer",
                tab === "enrolled" ? "bg-[#EFF3FC] text-[#3157C8]" : "text-[#64748B]"
              )}
            >
              Enrolled &amp; Assigned
            </button>
            <button
              type="button"
              onClick={() => setTab("completed")}
              className={cn(
                "rounded-md px-3.5 py-1.5 cursor-pointer",
                tab === "completed" ? "bg-[#EFF3FC] text-[#3157C8]" : "text-[#64748B]"
              )}
            >
              Completed ({Object.keys(myAttemptsByTest).length})
            </button>
          </div>
          <div className="relative sm:hidden w-full">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search my tests…"
              className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-white pl-9 pr-3 text-xs"
            />
          </div>
        </div>

        {/* Cards */}
        {myTests.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#0B1F4D]">No tests here yet</p>
            <p className="text-xs text-[#64748B]">
              Browse the catalog and enroll in IELTS &amp; PTE mock tests to start practicing.
            </p>
            <Link
              href="/student/tests"
              className="inline-block mt-2 rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myTests.map((t) => {
              const stat = myAttemptsByTest[t.id];
              return (
                <div
                  key={t.id}
                  className="rounded-xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-semibold text-[#64748B] bg-[#F5F7FA] px-2 py-0.5 rounded">
                        {t.code}
                      </span>
                      <DifficultyBadge difficulty={t.difficulty} />
                    </div>
                    <h3 className="text-sm font-bold text-[#0B1F4D] leading-snug">{t.title}</h3>
                    <p className="text-xs text-[#64748B]">{t.subject}</p>
                    <div className="flex items-center gap-3 text-[11px] text-[#64748B] pt-1">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {t.questionIds.length} Qs
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {t.durationMinutes} min
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5EAF1] flex items-center justify-between gap-2">
                    {stat ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A36A]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Best: {stat.best}%
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#64748B]">Not attempted</span>
                    )}
                    <div className="flex items-center gap-1.5">
                      {stat && (
                        <Link
                          href="/student/results"
                          className="rounded-lg border border-[#E5EAF1] px-2.5 py-1.5 text-[11px] font-semibold text-[#475569] hover:bg-[#F5F7FA]"
                        >
                          Result
                        </Link>
                      )}
                      <Link
                        href={`/student/test/${t.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#3157C8] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#2646A8]"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        {stat ? "Retake" : "Start Test"}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </StudentShell>
  );
}
