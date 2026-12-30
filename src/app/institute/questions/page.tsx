"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Edit3, Plus, Search, Trash2, Upload } from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { DifficultyBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import type { Difficulty, Question } from "@/types";

interface QForm {
  subject: string;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  marks: number;
  negativeMarks: number;
  explanation: string;
}

const DEFAULT_Q: QForm = {
  subject: "IELTS Listening",
  topic: "Section 1 · Form Completion",
  difficulty: "Medium",
  prompt: "",
  options: ["", "", "", ""],
  correctIndex: 0,
  marks: 1,
  negativeMarks: 0,
  explanation: "",
};

export default function InstituteQuestionsPage() {
  const { questions, addQuestion, updateQuestion, deleteQuestion, notify } = useApp();
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<QForm>(DEFAULT_Q);

  const subjects = useMemo(
    () => ["All", ...Array.from(new Set(questions.map((q) => q.subject)))],
    [questions]
  );

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (subject !== "All" && q.subject !== subject) return false;
      if (difficulty !== "All" && q.difficulty !== difficulty) return false;
      if (search.trim()) {
        const s = search.toLowerCase();
        return (
          q.prompt.toLowerCase().includes(s) ||
          q.topic.toLowerCase().includes(s) ||
          q.subject.toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [questions, subject, difficulty, search]);

  const openCreate = () => {
    setEditingId(null);
    setForm(DEFAULT_Q);
    setModalOpen(true);
  };

  const openEdit = (q: Question) => {
    setEditingId(q.id);
    setForm({
      subject: q.subject,
      topic: q.topic,
      difficulty: q.difficulty,
      prompt: q.prompt,
      options: [...q.options] as [string, string, string, string],
      correctIndex: q.correctIndex,
      marks: q.marks,
      negativeMarks: q.negativeMarks,
      explanation: q.explanation,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.prompt.trim()) return;
    if (editingId) {
      updateQuestion(editingId, form);
    } else {
      addQuestion(form);
    }
    setModalOpen(false);
  };

  const setOption = (idx: number, value: string) => {
    setForm((prev) => {
      const next = [...prev.options] as [string, string, string, string];
      next[idx] = value;
      return { ...prev, options: next };
    });
  };

  return (
    <PortalShell
      role="institute"
      title="Question Bank"
      subtitle={`${questions.length} reusable MCQ questions organized by subject, topic, and difficulty`}
      actions={
        <>
          <button
            onClick={() =>
              notify(
                "Bulk Import Ready for Step 2",
                "CSV/JSON batch upload connects directly to MongoDB in the backend phase.",
                "info"
              )
            }
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Upload className="h-4 w-4" />
            Import CSV
          </button>
          <button
            onClick={openCreate}
            className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold"
          >
            <Plus className="h-4 w-4" />
            Add Question
          </button>
        </>
      }
    >
      {/* Filters */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions or topics…"
            className="ring-brand w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 py-2 text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="ring-brand rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                Subject: {s}
              </option>
            ))}
          </select>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="ring-brand rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            {["All", "Easy", "Medium", "Hard"].map((d) => (
              <option key={d} value={d}>
                Difficulty: {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-3.5">
        {filtered.map((q, index) => (
          <div
            key={q.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm hover:border-[var(--brand-border)] transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                    #{index + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brand)]">
                    {q.subject} · {q.topic}
                  </span>
                  <DifficultyBadge difficulty={q.difficulty} />
                  <span className="text-[11px] text-slate-500">
                    +{q.marks} / -{q.negativeMarks}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-900">{q.prompt}</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
                  {q.options.map((opt, idx) => {
                    const correct = idx === q.correctIndex;
                    return (
                      <div
                        key={idx}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium flex items-center gap-1.5 ${
                          correct
                            ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                            : "border-slate-200 bg-slate-50 text-slate-600"
                        }`}
                      >
                        {correct && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                        <span className="font-bold">{String.fromCharCode(65 + idx)}.</span>
                        <span className="truncate">{opt}</span>
                      </div>
                    );
                  })}
                </div>
                {q.explanation && (
                  <p className="text-xs text-slate-500 pt-1">
                    <span className="font-semibold text-slate-700">Explanation: </span>
                    {q.explanation}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => openEdit(q)}
                  className="rounded-lg p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100"
                  title="Edit question"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteQuestion(q.id)}
                  className="rounded-lg p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  title="Delete question"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Question Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Question" : "Add New MCQ Question"}
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="question-form"
              className="btn-brand rounded-xl px-5 py-2 text-sm font-semibold"
            >
              {editingId ? "Save Question" : "Add to Bank"}
            </button>
          </>
        }
      >
        <form id="question-form" onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Topic</label>
              <input
                type="text"
                required
                value={form.topic}
                onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}
                className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Difficulty</label>
              <select
                value={form.difficulty}
                onChange={(e) =>
                  setForm((f) => ({ ...f, difficulty: e.target.value as Difficulty }))
                }
                className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Question Prompt
            </label>
            <textarea
              required
              rows={2}
              value={form.prompt}
              onChange={(e) => setForm((f) => ({ ...f, prompt: e.target.value }))}
              placeholder="Write the question clearly…"
              className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              Options (select the correct answer radio button)
            </label>
            {form.options.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <input
                  type="radio"
                  name="correctOption"
                  checked={form.correctIndex === idx}
                  onChange={() => setForm((f) => ({ ...f, correctIndex: idx }))}
                  className="accent-emerald-600 h-4 w-4"
                />
                <span className="text-xs font-bold text-slate-500 w-5">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <input
                  type="text"
                  required
                  value={opt}
                  onChange={(e) => setOption(idx, e.target.value)}
                  placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                  className="ring-brand flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Marks</label>
              <input
                type="number"
                min={1}
                value={form.marks}
                onChange={(e) => setForm((f) => ({ ...f, marks: Number(e.target.value) || 1 }))}
                className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Negative Marks
              </label>
              <input
                type="number"
                step="0.25"
                min={0}
                value={form.negativeMarks}
                onChange={(e) =>
                  setForm((f) => ({ ...f, negativeMarks: Number(e.target.value) || 0 }))
                }
                className="ring-brand w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Answer Explanation
            </label>
            <textarea
              rows={2}
              value={form.explanation}
              onChange={(e) => setForm((f) => ({ ...f, explanation: e.target.value }))}
              placeholder="Explain why the correct option is right…"
              className="ring-brand w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
        </form>
      </Modal>
    </PortalShell>
  );
}
