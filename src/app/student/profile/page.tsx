"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Building2, GraduationCap, Save, Target } from "lucide-react";
import { StudentShell } from "@/components/student-dashboard/StudentShell";
import { useApp } from "@/context/AppContext";

const TARGET_STORAGE_KEY = "quizora_student_target_score_v1";

export default function StudentProfilePage() {
  const { institute, currentUser, users, batches, attempts, updateStudent, notify } = useApp();

  const student = useMemo(
    () =>
      (currentUser && currentUser.role === "student"
        ? currentUser
        : users.find((u) => u.role === "student")) || null,
    [currentUser, users]
  );

  const batch = batches.find((b) => b.id === student?.batchId);
  const myAttempts = attempts.filter((a) => a.studentId === student?.id);

  const [name, setName] = useState(student?.name || "Rahul Sharma");
  const [phone, setPhone] = useState(student?.phone || "+91 98765 11223");
  const [targetExam, setTargetExam] = useState("IELTS Academic");
  const [targetScore, setTargetScore] = useState("Band 7.5");

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(TARGET_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { targetExam?: string; targetScore?: string };
          if (parsed.targetExam) setTargetExam(parsed.targetExam);
          if (parsed.targetScore) setTargetScore(parsed.targetScore);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (student) {
      updateStudent(student.id, { name: name.trim(), phone: phone.trim() });
    }
    try {
      window.localStorage.setItem(
        TARGET_STORAGE_KEY,
        JSON.stringify({ targetExam, targetScore })
      );
    } catch {
      // ignore storage errors
    }
    notify("Profile saved", "Your contact info and target score have been updated.", "success");
  };

  return (
    <StudentShell
      activeKey="profile"
      title="Profile"
      subtitle="Manage your personal information, coaching batch, and target IELTS/PTE score"
    >
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Profile Card */}
        <div className="lg:col-span-4 rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-14 rounded-2xl bg-[#3157C8] text-white flex items-center justify-center text-lg font-bold shrink-0">
              {student?.avatarInitials || "RS"}
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-[#0B1F4D] truncate">{name}</h2>
              <p className="text-xs text-[#64748B] truncate">{student?.email}</p>
              <p className="text-[11px] font-mono text-[#3157C8] mt-0.5">
                {student?.rollNumber || "QZ-26-001"}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E5EAF1] text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                <Building2 className="h-3.5 w-3.5" />
                Institute
              </span>
              <span className="font-semibold text-[#0B1F4D] truncate">{institute.name}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                <GraduationCap className="h-3.5 w-3.5" />
                Batch
              </span>
              <span className="font-medium text-[#172033]">{batch?.name || "General Batch"}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                <Target className="h-3.5 w-3.5" />
                Goal
              </span>
              <span className="font-semibold text-[#16A36A]">
                {targetExam} · {targetScore}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E5EAF1]">
            <div className="rounded-lg bg-[#F5F7FA] p-3 text-center">
              <p className="text-[10px] text-[#64748B]">Enrolled Tests</p>
              <p className="text-lg font-bold text-[#0B1F4D] tabular-nums">
                {student?.enrolledTestIds.length ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-[#F5F7FA] p-3 text-center">
              <p className="text-[10px] text-[#64748B]">Attempts</p>
              <p className="text-lg font-bold text-[#0B1F4D] tabular-nums">
                {myAttempts.length}
              </p>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-8 rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-5"
        >
          <h3 className="text-sm font-bold text-[#0B1F4D]">Edit Profile Details</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Email (Issued by Institute)
              </label>
              <input
                type="email"
                value={student?.email || ""}
                readOnly
                disabled
                className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm text-[#64748B] cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Institute Code
              </label>
              <input
                type="text"
                value={institute.shortCode}
                readOnly
                disabled
                className="h-10 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm font-mono text-[#64748B] cursor-not-allowed"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5EAF1] grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Target Exam</label>
              <select
                value={targetExam}
                onChange={(e) => setTargetExam(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              >
                <option value="IELTS Academic">IELTS Academic</option>
                <option value="IELTS General Training">IELTS General Training</option>
                <option value="PTE Academic">PTE Academic</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Target Band / Score
              </label>
              <input
                type="text"
                value={targetScore}
                onChange={(e) => setTargetScore(e.target.value)}
                placeholder="e.g., Band 7.5 or PTE 79"
                className="h-10 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </StudentShell>
  );
}
