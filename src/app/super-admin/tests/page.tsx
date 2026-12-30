"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Building2, Edit3, Plus, Search, Trash2, Users } from "lucide-react";
import { SuperAdminShell } from "@/components/SuperAdminShell";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import {
  INITIAL_MANAGED_INSTITUTES,
  INITIAL_PLATFORM_TESTS,
} from "@/data/platform-seed";
import {
  loadManagedInstitutes,
  loadPlatformTests,
  makePlatformId,
  savePlatformTests,
} from "@/lib/platform-store";
import type {
  ManagedInstitute,
  PlatformTest,
  PlatformTestExam,
  PlatformTestModule,
} from "@/types/platform";
import { cn } from "@/lib/utils";

const EXAMS: PlatformTestExam[] = [
  "IELTS Academic",
  "IELTS General Training",
  "PTE Academic",
];
const MODULES: PlatformTestModule[] = [
  "Full Mock",
  "Listening",
  "Reading",
  "Writing",
  "Speaking",
];

export default function SuperAdminTestsPage() {
  const { notify } = useApp();
  const [tests, setTests] = useState<PlatformTest[]>(INITIAL_PLATFORM_TESTS);
  const [institutes, setInstitutes] = useState<ManagedInstitute[]>(INITIAL_MANAGED_INSTITUTES);

  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState<"All" | "IELTS" | "PTE">("All");

  // Create/Edit modal
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [exam, setExam] = useState<PlatformTestExam>("IELTS Academic");
  const [moduleType, setModuleType] = useState<PlatformTestModule>("Listening");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [durationMinutes, setDurationMinutes] = useState(40);
  const [questionsCount, setQuestionsCount] = useState(40);
  const [totalMarks, setTotalMarks] = useState(40);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Published" | "Draft">("Published");

  // Assign to institutes modal
  const [assigningTest, setAssigningTest] = useState<PlatformTest | null>(null);
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setTests(loadPlatformTests());
      setInstitutes(loadManagedInstitutes());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tests.filter((t) => {
      const matchesExam =
        examFilter === "All" ||
        (examFilter === "IELTS" && t.exam.startsWith("IELTS")) ||
        (examFilter === "PTE" && t.exam.startsWith("PTE"));
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.exam.toLowerCase().includes(q) ||
        t.module.toLowerCase().includes(q);
      return matchesExam && matchesSearch;
    });
  }, [tests, search, examFilter]);

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setCode("");
    setExam("IELTS Academic");
    setModuleType("Listening");
    setDifficulty("Medium");
    setDurationMinutes(40);
    setQuestionsCount(40);
    setTotalMarks(40);
    setDescription("");
    setStatus("Published");
    setFormOpen(true);
  };

  const openEdit = (t: PlatformTest) => {
    setEditingId(t.id);
    setTitle(t.title);
    setCode(t.code);
    setExam(t.exam);
    setModuleType(t.module);
    setDifficulty(t.difficulty);
    setDurationMinutes(t.durationMinutes);
    setQuestionsCount(t.questionsCount);
    setTotalMarks(t.totalMarks);
    setDescription(t.description);
    setStatus(t.status);
    setFormOpen(true);
  };

  const handleSaveTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const finalCode = (code.trim() || `QZ-${exam.startsWith("PTE") ? "PTE" : "IELTS"}-${tests.length + 1}`).toUpperCase();

    if (editingId) {
      const next = tests.map((t) =>
        t.id === editingId
          ? {
              ...t,
              title: title.trim(),
              code: finalCode,
              exam,
              module: moduleType,
              difficulty,
              durationMinutes: Number(durationMinutes) || 30,
              questionsCount: Number(questionsCount) || 20,
              totalMarks: Number(totalMarks) || 40,
              description: description.trim(),
              status,
            }
          : t
      );
      setTests(next);
      savePlatformTests(next);
      notify("Master test updated", `"${title.trim()}" saved.`, "success");
    } else {
      const created: PlatformTest = {
        id: makePlatformId("ptest"),
        code: finalCode,
        title: title.trim(),
        exam,
        module: moduleType,
        difficulty,
        durationMinutes: Number(durationMinutes) || 30,
        questionsCount: Number(questionsCount) || 20,
        totalMarks: Number(totalMarks) || 40,
        description:
          description.trim() ||
          `Owner-created ${exam} ${moduleType} assessment ready to assign to partner institutes.`,
        assignedInstituteCodes: [],
        status,
        createdAt: new Date().toISOString(),
      };
      const next = [created, ...tests];
      setTests(next);
      savePlatformTests(next);
      notify("Test created", `"${created.title}" added to master catalog.`, "success");
    }
    setFormOpen(false);
  };

  const handleToggleStatus = (t: PlatformTest) => {
    const nextStatus: "Published" | "Draft" = t.status === "Published" ? "Draft" : "Published";
    const next = tests.map((item) => (item.id === t.id ? { ...item, status: nextStatus } : item));
    setTests(next);
    savePlatformTests(next);
    notify(
      nextStatus === "Published" ? "Test published" : "Moved to draft",
      `"${t.title}" is now ${nextStatus.toLowerCase()}.`,
      "info"
    );
  };

  const handleDeleteTest = (id: string) => {
    const next = tests.filter((t) => t.id !== id);
    setTests(next);
    savePlatformTests(next);
    notify("Test removed", "Deleted from master test library.", "info");
  };

  const openAssign = (t: PlatformTest) => {
    setAssigningTest(t);
    setSelectedCodes(t.assignedInstituteCodes);
  };

  const toggleCode = (instCode: string) => {
    setSelectedCodes((prev) =>
      prev.includes(instCode) ? prev.filter((c) => c !== instCode) : [...prev, instCode]
    );
  };

  const handleSaveAssignments = () => {
    if (!assigningTest) return;
    const next = tests.map((t) =>
      t.id === assigningTest.id ? { ...t, assignedInstituteCodes: selectedCodes } : t
    );
    setTests(next);
    savePlatformTests(next);
    notify(
      "Institutes assigned",
      `"${assigningTest.title}" assigned to ${selectedCodes.length} partner institute(s).`,
      "success"
    );
    setAssigningTest(null);
  };

  return (
    <SuperAdminShell
      title="Tests"
      subtitle="Add IELTS & PTE master tests manually and assign them to specific partner institutes"
      actions={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Test
        </button>
      }
    >
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Master Tests", value: tests.length },
            { label: "IELTS Tests", value: tests.filter((t) => t.exam.startsWith("IELTS")).length },
            { label: "PTE Tests", value: tests.filter((t) => t.exam.startsWith("PTE")).length },
            {
              label: "Total Partner Assignments",
              value: tests.reduce((s, t) => s + t.assignedInstituteCodes.length, 0),
            },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-[#E5EAF1] bg-white p-4">
              <p className="text-xs text-[#64748B]">{s.label}</p>
              <p className="text-2xl font-bold text-[#0B1F4D] mt-1 tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {(["All", "IELTS", "PTE"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setExamFilter(tab)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors",
                  examFilter === tab
                    ? "bg-[#3157C8] text-white border-[#3157C8]"
                    : "bg-white text-[#475569] border-[#E5EAF1] hover:bg-[#F8FAFC]"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tests by title or code…"
              className="h-9 w-64 rounded-lg border border-[#E5EAF1] bg-white pl-8 pr-3 text-xs"
            />
          </div>
        </div>

        {/* Tests Table */}
        <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
                <tr>
                  <th className="px-5 py-3 font-medium">Test Details</th>
                  <th className="px-5 py-3 font-medium">Exam &amp; Module</th>
                  <th className="px-5 py-3 font-medium">Format</th>
                  <th className="px-5 py-3 font-medium">Assigned Institutes</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3.5 max-w-xs">
                      <p className="font-semibold text-[#0B1F4D]">{t.title}</p>
                      <p className="text-[11px] font-mono text-[#64748B] mt-0.5">{t.code}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={cn(
                          "inline-block rounded border px-2 py-0.5 text-[10px] font-semibold",
                          t.exam.startsWith("IELTS")
                            ? "bg-[#EFF3FC] text-[#3157C8] border-[#3157C8]/20"
                            : "bg-teal-50 text-teal-700 border-teal-200"
                        )}
                      >
                        {t.exam}
                      </span>
                      <p className="text-[11px] text-[#475569] mt-1">{t.module}</p>
                    </td>
                    <td className="px-5 py-3.5 text-[#475569] whitespace-nowrap">
                      <p>
                        {t.questionsCount} Qs · {t.durationMinutes} min
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {t.totalMarks} marks · {t.difficulty}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      {t.assignedInstituteCodes.length === 0 ? (
                        <span className="text-[11px] text-[#64748B]">Not assigned</span>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {t.assignedInstituteCodes.map((c) => (
                            <span
                              key={c}
                              className="inline-flex items-center gap-1 rounded bg-[#F5F7FA] border border-[#E5EAF1] px-2 py-0.5 text-[10px] font-mono font-semibold text-[#0B1F4D]"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(t)}
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold cursor-pointer transition-opacity hover:opacity-80",
                          t.status === "Published"
                            ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        )}
                        title="Click to toggle Published / Draft"
                      >
                        {t.status}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openAssign(t)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#EFF3FC] border border-[#3157C8]/20 px-2.5 py-1 text-[11px] font-semibold text-[#3157C8] hover:bg-[#3157C8] hover:text-white transition-colors cursor-pointer"
                        >
                          <Building2 className="h-3 w-3" />
                          Assign
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(t)}
                          className="p-1.5 rounded-lg border border-[#E5EAF1] text-[#64748B] hover:text-[#0B1F4D] hover:bg-[#F5F7FA] cursor-pointer"
                          title="Edit test"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteTest(t.id)}
                          className="p-1.5 rounded-lg border border-[#E5EAF1] text-[#64748B] hover:text-[#DC5555] hover:bg-red-50 cursor-pointer"
                          title="Delete test"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-xs text-[#64748B]">
                      No tests found. Click <strong>Add Test</strong> to create an IELTS or PTE master test.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Test Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? "Edit Master Test" : "Add New IELTS / PTE Test"}
        description="Manually create a test and assign it to partner institutes."
        size="md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="owner-test-form"
              className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {editingId ? "Save Test" : "Create Test"}
            </button>
          </>
        }
      >
        <form id="owner-test-form" onSubmit={handleSaveTest} className="space-y-3">
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Test Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g., IELTS Academic Writing Mock #05"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Test Code
              </label>
              <input
                type="text"
                placeholder="QZ-IELTS-W05"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-mono uppercase"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Exam Type
              </label>
              <select
                value={exam}
                onChange={(e) => setExam(e.target.value as PlatformTestExam)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2.5 text-xs"
              >
                {EXAMS.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Module
              </label>
              <select
                value={moduleType}
                onChange={(e) => setModuleType(e.target.value as PlatformTestModule)}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2.5 text-xs"
              >
                {MODULES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as "Easy" | "Medium" | "Hard")}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2.5 text-xs"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <div>
              <label className="block text-[10px] text-[#64748B] mb-1">Duration (min)</label>
              <input
                type="number"
                min={5}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#64748B] mb-1">Questions</label>
              <input
                type="number"
                min={1}
                value={questionsCount}
                onChange={(e) => setQuestionsCount(Number(e.target.value))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#64748B] mb-1">Total Marks</label>
              <input
                type="number"
                min={1}
                value={totalMarks}
                onChange={(e) => setTotalMarks(Number(e.target.value))}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] text-[#64748B] mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "Published" | "Draft")}
                className="h-9 w-full rounded-lg border border-[#E5EAF1] px-2 text-xs"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summarize passages, audio parts, or task prompts included in this test..."
              className="w-full rounded-lg border border-[#E5EAF1] p-2.5 text-xs"
            />
          </div>
        </form>
      </Modal>

      {/* Assign Test to Institutes Modal */}
      <Modal
        open={Boolean(assigningTest)}
        onClose={() => setAssigningTest(null)}
        title="Assign Test to Institutes"
        description={
          assigningTest
            ? `Choose which partner institutes receive "${assigningTest.title}".`
            : ""
        }
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setAssigningTest(null)}
              className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveAssignments}
              className="rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Save Assignments ({selectedCodes.length})
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#64748B]">
              <Users className="h-3.5 w-3.5" />
              {institutes.length} partner institutes
            </span>
            <button
              type="button"
              onClick={() =>
                setSelectedCodes(
                  selectedCodes.length === institutes.length
                    ? []
                    : institutes.map((i) => i.code)
                )
              }
              className="font-semibold text-[#3157C8] hover:underline cursor-pointer"
            >
              {selectedCodes.length === institutes.length ? "Clear All" : "Select All"}
            </button>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {institutes.map((inst) => {
              const checked = selectedCodes.includes(inst.code);
              return (
                <label
                  key={inst.id}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-2.5 cursor-pointer transition-colors",
                    checked
                      ? "border-[#3157C8] bg-[#EFF3FC]"
                      : "border-[#E5EAF1] bg-white hover:bg-[#F8FAFC]"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCode(inst.code)}
                    className="h-4 w-4 accent-[#3157C8]"
                  />
                  <span
                    className="h-7 w-7 rounded-md text-white text-[10px] font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: inst.brandColor }}
                  >
                    {inst.logoText}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#0B1F4D] truncate">{inst.name}</p>
                    <p className="text-[10px] font-mono text-[#64748B]">
                      {inst.code} · {inst.domain}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </Modal>
    </SuperAdminShell>
  );
}
