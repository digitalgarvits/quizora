"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Bell, Save, Send } from "lucide-react";
import { StudentShell } from "@/components/student-dashboard/StudentShell";
import { useApp } from "@/context/AppContext";
import { appendStudentActivity } from "@/lib/platform-store";

const PREFS_KEY = "quizora_student_prefs_v1";

interface StudentPrefs {
  emailReminders: boolean;
  resultAlerts: boolean;
  timerWarning: boolean;
  preferredTrack: "IELTS Academic" | "IELTS General Training" | "PTE Academic";
}

const DEFAULT_PREFS: StudentPrefs = {
  emailReminders: true,
  resultAlerts: true,
  timerWarning: true,
  preferredTrack: "IELTS Academic",
};

export default function StudentSettingsPage() {
  const { institute, currentUser, users, notify } = useApp();
  const [prefs, setPrefs] = useState<StudentPrefs>(DEFAULT_PREFS);

  // Raise a Complaint directly to the Institute's Complaints queue
  const [cTitle, setCTitle] = useState("");
  const [cDesc, setCDesc] = useState("");

  const student = useMemo(
    () =>
      (currentUser && currentUser.role === "student"
        ? currentUser
        : users.find((u) => u.role === "student")) || null,
    [currentUser, users]
  );

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(PREFS_KEY);
        if (raw) setPrefs({ ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<StudentPrefs>) });
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleSavePrefs = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }
    notify("Settings saved", "Your study and notification preferences were updated.", "success");
  };

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim()) return;
    appendStudentActivity({
      instituteCode: student?.instituteCode || institute.shortCode,
      studentId: student?.id || "stu-1",
      studentName: student?.name || "Rahul Sharma",
      studentEmail: student?.email || "rahul@student.quizora.app",
      type: "complaint",
      title: cTitle.trim(),
      description:
        cDesc.trim() || "Submitted from Student Settings and assigned to your institute.",
    });
    notify(
      "Complaint submitted",
      `Sent directly to ${institute.name} (${institute.shortCode}) Complaints queue.`,
      "success"
    );
    setCTitle("");
    setCDesc("");
  };

  return (
    <StudentShell
      activeKey="settings"
      title="Settings"
      subtitle="Manage study preferences and raise complaints directly to your coaching institute"
    >
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Study & Notification Preferences */}
        <form
          onSubmit={handleSavePrefs}
          className="lg:col-span-6 rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-5"
        >
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-[#3157C8]" />
            <h2 className="text-sm font-bold text-[#0B1F4D]">Preferences &amp; Alerts</h2>
          </div>

          <div className="space-y-3 text-xs text-[#172033]">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.emailReminders}
                onChange={(e) =>
                  setPrefs((p) => ({ ...p, emailReminders: e.target.checked }))
                }
                className="mt-0.5 h-4 w-4 accent-[#3157C8]"
              />
              <span>
                <strong className="block">Exam Schedule Reminders</strong>
                <span className="text-[#64748B]">
                  Get notified before assigned IELTS &amp; PTE mock tests begin.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.resultAlerts}
                onChange={(e) =>
                  setPrefs((p) => ({ ...p, resultAlerts: e.target.checked }))
                }
                className="mt-0.5 h-4 w-4 accent-[#3157C8]"
              />
              <span>
                <strong className="block">Scorecard &amp; Result Alerts</strong>
                <span className="text-[#64748B]">
                  Notify me when scorecards or trainer feedback are published.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.timerWarning}
                onChange={(e) =>
                  setPrefs((p) => ({ ...p, timerWarning: e.target.checked }))
                }
                className="mt-0.5 h-4 w-4 accent-[#3157C8]"
              />
              <span>
                <strong className="block">5-Minute Exam Timer Warning</strong>
                <span className="text-[#64748B]">
                  Highlight the countdown clock when less than 5 minutes remain.
                </span>
              </span>
            </label>
          </div>

          <div className="pt-3 border-t border-[#E5EAF1]">
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Default Practice Track
            </label>
            <select
              value={prefs.preferredTrack}
              onChange={(e) =>
                setPrefs((p) => ({
                  ...p,
                  preferredTrack: e.target.value as StudentPrefs["preferredTrack"],
                }))
              }
              className="h-10 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
            >
              <option value="IELTS Academic">IELTS Academic</option>
              <option value="IELTS General Training">IELTS General Training</option>
              <option value="PTE Academic">PTE Academic</option>
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            Save Preferences
          </button>
        </form>

        {/* Raise a Complaint -> Auto-assigned to Institute */}
        <form
          onSubmit={handleSubmitComplaint}
          className="lg:col-span-6 rounded-xl border border-[#E5EAF1] bg-white p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-[#B45309]" />
            <h2 className="text-sm font-bold text-[#0B1F4D]">Raise a Complaint</h2>
          </div>
          <p className="text-xs text-[#64748B]">
            Complaints submitted here are automatically assigned to{" "}
            <strong>{institute.name}</strong> ({institute.shortCode}) and appear immediately in
            their <strong>Complaints</strong> queue for resolution.
          </p>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Issue Title</label>
            <input
              type="text"
              required
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              placeholder="e.g., Audio playback issue in Listening Mock #01"
              className="h-10 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Details</label>
            <textarea
              rows={4}
              value={cDesc}
              onChange={(e) => setCDesc(e.target.value)}
              placeholder="Share details so your institute admin can resolve it quickly..."
              className="w-full rounded-lg border border-[#E5EAF1] p-3 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F4D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172033] cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Submit Complaint to Institute
          </button>
        </form>
      </div>
    </StudentShell>
  );
}
