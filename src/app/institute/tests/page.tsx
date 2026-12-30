"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckSquare,
  ClipboardCheck,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  Image as ImageIcon,
  ListChecks,
  Map as MapIcon,
  Plus,
  Search,
  Trash2,
  Type,
  Upload,
  UserCheck,
  Users,
  Volume2,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { StatusBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import {
  SAMPLE_FLOOR_PLAN_SVG,
  SAMPLE_IELTS_LISTENING_TESTS,
} from "@/data/ielts-listening";
import { loadListeningTests, saveListeningTests } from "@/lib/listening-store";
import { loadPlatformTests } from "@/lib/platform-store";
import { useInstituteEntitlements } from "@/lib/entitlements";
import type { Difficulty, Test, TestStatus } from "@/types";
import type { PlatformTest } from "@/types/platform";
import {
  getTestQuestionNumbers,
  type IeltsListeningTest,
  type ListeningBlock,
  type ListeningBlockType,
} from "@/types/ielts-listening";
import { cn } from "@/lib/utils";

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

const BLOCK_META: Record<
  ListeningBlockType,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  fill_blanks: { label: "Fill in Blanks", icon: Type },
  mcq_single: { label: "MCQ (Single)", icon: ListChecks },
  mcq_multi: { label: "MCQ (Choose Two)", icon: CheckSquare },
  map_labelling: { label: "Map / Picture", icon: MapIcon },
  matching: { label: "Matching", icon: ListChecks },
};

type UnifiedRow = {
  kind: "listening" | "standard";
  id: string;
  title: string;
  code: string;
  categoryLabel: string;
  examGroup: "IELTS" | "PTE";
  questionCount: number;
  durationMinutes: number;
  status: TestStatus;
  assignedBatchIds: string[];
  assignedStudentIds: string[];
  previewHref: string;
};

export default function ProfessionalInstituteTestsPage() {
  const {
    institute,
    tests: standardTests,
    questions,
    batches,
    users,
    addTest,
    updateTest,
    deleteTest,
    duplicateTest,
    notify,
  } = useApp();

  const [assignedMasterTests, setAssignedMasterTests] = useState<PlatformTest[]>([]);
  const entitlements = useInstituteEntitlements(institute.shortCode);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const code = institute.shortCode.toUpperCase();
      setAssignedMasterTests(
        loadPlatformTests().filter((t) =>
          t.assignedInstituteCodes.some((c) => c.toUpperCase() === code)
        )
      );
    }, 0);
    return () => window.clearTimeout(id);
  }, [institute.shortCode]);

  const students = useMemo(() => users.filter((u) => u.role === "student"), [users]);

  // Listening tests state (persisted via listening-store)
  const [listeningTests, setListeningTests] = useState<IeltsListeningTest[]>(
    SAMPLE_IELTS_LISTENING_TESTS
  );

  // View mode: list vs full-width Listening editor
  const [editingListeningId, setEditingListeningId] = useState<string | null>(null);
  const [activePartNum, setActivePartNum] = useState<1 | 2 | 3 | 4>(1);

  // List filters
  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState<"All" | "IELTS" | "PTE">("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "Published" | "Draft" | "Scheduled">("All");

  // Create chooser modal
  const [createMenuOpen, setCreateMenuOpen] = useState(false);

  // Standard IELTS/PTE create/edit modal
  const [stdModalOpen, setStdModalOpen] = useState(false);
  const [editingStdId, setEditingStdId] = useState<string | null>(null);
  const [stdForm, setStdForm] = useState({
    title: "",
    code: "IELTS-R-01",
    subject: "IELTS Reading",
    description: "",
    durationMinutes: 40,
    passingPercentage: 60,
    negativeMarking: 0,
    difficulty: "Medium" as Difficulty,
    status: "Published" as TestStatus,
    questionIds: [] as string[],
  });

  // Assign to specific students & batches modal
  const [assignTarget, setAssignTarget] = useState<UnifiedRow | null>(null);
  const [assignSearch, setAssignSearch] = useState("");
  const [selectedBatchIds, setSelectedBatchIds] = useState<string[]>([]);
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<UnifiedRow | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setListeningTests(loadListeningTests());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const persistListening = (next: IeltsListeningTest[]) => {
    setListeningTests(next);
    saveListeningTests(next);
  };

  // Combined unified test rows
  const allRows = useMemo<UnifiedRow[]>(() => {
    const lRows: UnifiedRow[] = listeningTests.map((t) => ({
      kind: "listening",
      id: t.id,
      title: t.title,
      code: t.code,
      categoryLabel: `IELTS ${t.module} Listening (4-Part)`,
      examGroup: "IELTS",
      questionCount: getTestQuestionNumbers(t).length,
      durationMinutes: t.durationMinutes,
      status: t.status,
      assignedBatchIds: t.assignedBatchIds || [],
      assignedStudentIds: t.assignedStudentIds || [],
      previewHref: `/student/listening/${t.id}`,
    }));

    const sRows: UnifiedRow[] = standardTests.map((t) => ({
      kind: "standard",
      id: t.id,
      title: t.title,
      code: t.code,
      categoryLabel: t.subject,
      examGroup: t.subject.toUpperCase().includes("PTE") ? "PTE" : "IELTS",
      questionCount: t.questionIds.length,
      durationMinutes: t.durationMinutes,
      status: t.status,
      assignedBatchIds: t.assignedBatchIds,
      assignedStudentIds: t.assignedStudentIds,
      previewHref: `/student/test/${t.id}`,
    }));

    return [...lRows, ...sRows];
  }, [listeningTests, standardTests]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allRows.filter((row) => {
      if (examFilter !== "All" && row.examGroup !== examFilter) return false;
      if (statusFilter !== "All" && row.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.title.toLowerCase().includes(q) ||
        row.code.toLowerCase().includes(q) ||
        row.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [allRows, search, examFilter, statusFilter]);

  const publishedCount = allRows.filter((r) => r.status === "Published").length;
  const totalAssignedStudents = new Set(
    allRows.flatMap((r) => r.assignedStudentIds)
  ).size;

  // --- Actions ---
  const openAssignModal = (row: UnifiedRow) => {
    setAssignTarget(row);
    setAssignSearch("");
    setSelectedBatchIds([...row.assignedBatchIds]);
    setSelectedStudentIds([...row.assignedStudentIds]);
  };

  const handleSaveAssignments = () => {
    if (!assignTarget) return;
    if (assignTarget.kind === "listening") {
      persistListening(
        listeningTests.map((t) =>
          t.id === assignTarget.id
            ? {
                ...t,
                assignedBatchIds: selectedBatchIds,
                assignedStudentIds: selectedStudentIds,
                updatedAt: new Date().toISOString(),
              }
            : t
        )
      );
    } else {
      updateTest(assignTarget.id, {
        assignedBatchIds: selectedBatchIds,
        assignedStudentIds: selectedStudentIds,
      });
    }
    notify(
      "Assignments saved",
      `Assigned "${assignTarget.title}" to ${selectedStudentIds.length} student(s) and ${selectedBatchIds.length} batch(es).`,
      "success"
    );
    setAssignTarget(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.kind === "listening") {
      persistListening(listeningTests.filter((t) => t.id !== deleteTarget.id));
      if (editingListeningId === deleteTarget.id) setEditingListeningId(null);
      notify("Test deleted", `"${deleteTarget.title}" has been removed.`, "info");
    } else {
      deleteTest(deleteTarget.id);
    }
    setDeleteTarget(null);
  };

  const handleToggleStatus = (row: UnifiedRow) => {
    const nextStatus = row.status === "Published" ? "Draft" : "Published";
    if (row.kind === "listening") {
      persistListening(
        listeningTests.map((t) =>
          t.id === row.id ? { ...t, status: nextStatus } : t
        )
      );
      notify(
        nextStatus === "Published" ? "Test published" : "Moved to Draft",
        `"${row.title}" is now ${nextStatus}.`,
        "success"
      );
    } else {
      updateTest(row.id, { status: nextStatus });
    }
  };

  const handleDuplicate = (row: UnifiedRow) => {
    if (row.kind === "listening") {
      const src = listeningTests.find((t) => t.id === row.id);
      if (!src) return;
      const copy: IeltsListeningTest = {
        ...src,
        id: uid("ielts-l"),
        title: `${src.title} (Copy)`,
        code: `${src.code}-C`,
        status: "Draft",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      persistListening([copy, ...listeningTests]);
      notify("Test duplicated", `Created draft "${copy.title}".`, "success");
    } else {
      duplicateTest(row.id);
    }
  };

  const openCreateStandard = (presetSubject: string) => {
    setCreateMenuOpen(false);
    setEditingStdId(null);
    setStdForm({
      title: "",
      code: presetSubject.includes("PTE") ? "PTE-01" : "IELTS-01",
      subject: presetSubject,
      description: "",
      durationMinutes: 30,
      passingPercentage: 60,
      negativeMarking: 0,
      difficulty: "Medium",
      status: "Published",
      questionIds: questions.slice(0, 4).map((q) => q.id),
    });
    setStdModalOpen(true);
  };

  const openEditStandard = (id: string) => {
    const t = standardTests.find((x) => x.id === id);
    if (!t) return;
    setEditingStdId(t.id);
    setStdForm({
      title: t.title,
      code: t.code,
      subject: t.subject,
      description: t.description,
      durationMinutes: t.durationMinutes,
      passingPercentage: t.passingPercentage,
      negativeMarking: t.negativeMarking,
      difficulty: t.difficulty,
      status: t.status,
      questionIds: t.questionIds,
    });
    setStdModalOpen(true);
  };

  const handleSaveStandard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stdForm.title.trim()) return;
    const totalMarks = stdForm.questionIds.reduce((sum, qid) => {
      const q = questions.find((x) => x.id === qid);
      return sum + (q?.marks ?? 1);
    }, 0);
    const payload: Omit<Test, "id" | "createdAt"> = {
      ...stdForm,
      category: stdForm.subject.includes("PTE") ? "PTE Practice" : "IELTS Mock",
      totalMarks,
      assignedBatchIds: editingStdId
        ? standardTests.find((x) => x.id === editingStdId)?.assignedBatchIds || []
        : [],
      assignedStudentIds: editingStdId
        ? standardTests.find((x) => x.id === editingStdId)?.assignedStudentIds || []
        : [],
      scheduledDate: "2026-12-24",
      dueDate: "2027-01-10",
      shuffleQuestions: false,
      showResultImmediately: true,
      maxAttempts: 2,
      allowSelfEnroll: true,
      instructions: [`Total duration: ${stdForm.durationMinutes} minutes.`],
    };
    if (editingStdId) updateTest(editingStdId, payload);
    else addTest(payload);
    setStdModalOpen(false);
  };

  // --- Full-screen Listening Builder Helpers ---
  const activeListening = listeningTests.find((t) => t.id === editingListeningId);
  const activePart = activeListening?.parts.find((p) => p.partNumber === activePartNum);

  const updateActiveListening = (fn: (t: IeltsListeningTest) => IeltsListeningTest) => {
    if (!activeListening) return;
    persistListening(listeningTests.map((t) => (t.id === activeListening.id ? fn(t) : t)));
  };

  const nextQNum = () => {
    const nums = activeListening ? getTestQuestionNumbers(activeListening) : [];
    return nums.length ? Math.max(...nums) + 1 : 1;
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>, scope: "full" | "part") => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (scope === "full") {
      updateActiveListening((t) => ({ ...t, fullAudioUrl: url, fullAudioFileName: file.name }));
    } else {
      updateActiveListening((t) => ({
        ...t,
        parts: t.parts.map((p) =>
          p.partNumber === activePartNum ? { ...p, audioUrl: url, audioFileName: file.name } : p
        ),
      }));
    }
    notify("Audio loaded", `${file.name} ready for preview.`, "success");
  };

  const handleImageUpload = (blockId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateActiveListening((t) => ({
          ...t,
          parts: t.parts.map((p) =>
            p.partNumber === activePartNum
              ? {
                  ...p,
                  blocks: p.blocks.map((b) =>
                    b.id === blockId ? { ...b, imageUrl: reader.result as string } : b
                  ),
                }
              : p
          ),
        }));
        notify("Picture added", "Diagram / map uploaded.", "success");
      }
    };
    reader.readAsDataURL(file);
  };

  const addBlock = (type: ListeningBlockType) => {
    const q = nextQNum();
    let block: ListeningBlock;
    if (type === "fill_blanks") {
      block = {
        id: uid("blk"),
        type,
        title: `Questions ${q}–${q + 1} · Fill in the Blanks`,
        instruction: "Write ONE WORD AND/OR A NUMBER for each answer.",
        blanks: [
          { id: uid("bl"), questionNumber: q, labelBefore: "Question prompt:", labelAfter: "", correctAnswers: ["answer"] },
          { id: uid("bl"), questionNumber: q + 1, labelBefore: "Next detail:", labelAfter: "", correctAnswers: ["value"] },
        ],
      };
    } else if (type === "mcq_single") {
      block = {
        id: uid("blk"),
        type,
        title: `Question ${q} · Multiple Choice`,
        instruction: "Choose the correct letter, A, B or C.",
        mcqs: [
          {
            id: uid("mcq"),
            questionNumber: q,
            prompt: "What does the speaker say about the schedule?",
            options: [
              { letter: "A", text: "Option A" },
              { letter: "B", text: "Option B" },
              { letter: "C", text: "Option C" },
            ],
            correctLetters: ["A"],
          },
        ],
      };
    } else if (type === "mcq_multi") {
      block = {
        id: uid("blk"),
        type,
        title: `Question ${q} · Choose TWO`,
        instruction: "Choose TWO letters, A–E.",
        mcqs: [
          {
            id: uid("mcq"),
            questionNumber: q,
            prompt: "Which TWO options are mentioned?",
            options: ["A", "B", "C", "D", "E"].map((l) => ({ letter: l, text: `Option ${l}` })),
            correctLetters: ["B", "D"],
          },
        ],
      };
    } else if (type === "map_labelling") {
      block = {
        id: uid("blk"),
        type,
        title: `Questions ${q}–${q + 1} · Map / Picture Labelling`,
        instruction: "Label the map below. Choose the correct letter, A–G.",
        imageUrl: SAMPLE_FLOOR_PLAN_SVG,
        optionBox: ["A", "B", "C", "D", "E", "F", "G"].map((l) => ({ letter: l, text: `Area ${l}` })),
        labels: [
          { id: uid("lb"), questionNumber: q, label: "Reception Desk", correctLetter: "F" },
          { id: uid("lb"), questionNumber: q + 1, label: "Main Hall", correctLetter: "B" },
        ],
      };
    } else {
      block = {
        id: uid("blk"),
        type,
        title: `Questions ${q}–${q + 1} · Matching`,
        instruction: "Match each item with the correct option.",
        optionBox: ["A", "B", "C", "D"].map((l) => ({ letter: l, text: `Description ${l}` })),
        labels: [
          { id: uid("lb"), questionNumber: q, label: "Item 1", correctLetter: "A" },
          { id: uid("lb"), questionNumber: q + 1, label: "Item 2", correctLetter: "B" },
        ],
      };
    }
    updateActiveListening((t) => ({
      ...t,
      parts: t.parts.map((p) =>
        p.partNumber === activePartNum ? { ...p, blocks: [...p.blocks, block] } : p
      ),
    }));
  };

  const updateBlock = (blockId: string, fn: (b: ListeningBlock) => ListeningBlock) => {
    updateActiveListening((t) => ({
      ...t,
      parts: t.parts.map((p) =>
        p.partNumber === activePartNum
          ? { ...p, blocks: p.blocks.map((b) => (b.id === blockId ? fn(b) : b)) }
          : p
      ),
    }));
  };

  const deleteBlock = (blockId: string) => {
    updateActiveListening((t) => ({
      ...t,
      parts: t.parts.map((p) =>
        p.partNumber === activePartNum
          ? { ...p, blocks: p.blocks.filter((b) => b.id !== blockId) }
          : p
      ),
    }));
  };

  // --- If editing a Cambridge IELTS Listening test, render the focused editor ---
  if (editingListeningId && activeListening && activePart) {
    const rowSnapshot = allRows.find((r) => r.id === activeListening.id)!;
    return (
      <PortalShell
        role="institute"
        title={activeListening.title}
        subtitle={`Cambridge 4-Part Editor · ${getTestQuestionNumbers(activeListening).length} questions · Auto-saved`}
        actions={
          <>
            <button
              type="button"
              onClick={() => setEditingListeningId(null)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-medium text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Tests
            </button>
            <button
              type="button"
              onClick={() => openAssignModal(rowSnapshot)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
            >
              <UserCheck className="h-3.5 w-3.5 text-[#3157C8]" />
              Assign Students
            </button>
            <Link
              href={`/student/listening/${activeListening.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Preview Test
            </Link>
          </>
        }
      >
        <div className="space-y-5">
          {/* Test Details & Full Audio */}
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="lg:col-span-2">
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Test Name</label>
                <input
                  type="text"
                  value={activeListening.title}
                  onChange={(e) => updateActiveListening((t) => ({ ...t, title: e.target.value }))}
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Module</label>
                <select
                  value={activeListening.module}
                  onChange={(e) => updateActiveListening((t) => ({ ...t, module: e.target.value as "Academic" | "General Training" }))}
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-white px-3 text-sm"
                >
                  <option value="Academic">Academic</option>
                  <option value="General Training">General Training</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Minutes</label>
                <input
                  type="number"
                  min={5}
                  value={activeListening.durationMinutes}
                  onChange={(e) => updateActiveListening((t) => ({ ...t, durationMinutes: Number(e.target.value) || 30 }))}
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Status</label>
                <select
                  value={activeListening.status}
                  onChange={(e) => updateActiveListening((t) => ({ ...t, status: e.target.value as "Published" | "Draft" }))}
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-white px-3 text-sm"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
            </div>

            <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3 flex flex-col md:flex-row md:items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172033] shrink-0">
                <Volume2 className="h-4 w-4 text-[#3157C8]" />
                Full Audio
              </span>
              <input
                type="url"
                value={activeListening.fullAudioUrl || ""}
                onChange={(e) => updateActiveListening((t) => ({ ...t, fullAudioUrl: e.target.value }))}
                placeholder="Paste MP3 URL or upload audio file →"
                className="h-8 flex-1 rounded-lg border border-[#E5EAF1] bg-white px-3 text-xs"
              />
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 h-8 text-xs font-semibold text-[#172033] cursor-pointer shrink-0">
                <Upload className="h-3.5 w-3.5 text-[#3157C8]" />
                Upload MP3
                <input type="file" accept="audio/*" onChange={(e) => handleAudioUpload(e, "full")} className="sr-only" />
              </label>
            </div>
          </div>

          {/* Part Tabs */}
          <div className="flex flex-wrap gap-2">
            {([1, 2, 3, 4] as const).map((num) => {
              const p = activeListening.parts.find((x) => x.partNumber === num);
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setActivePartNum(num)}
                  className={cn(
                    "rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer",
                    activePartNum === num
                      ? "bg-[#3157C8] text-white border-[#3157C8]"
                      : "bg-white text-[#475569] border-[#E5EAF1] hover:bg-[#F5F7FA]"
                  )}
                >
                  Part {num} ({p?.blocks.length || 0})
                </button>
              );
            })}
          </div>

          {/* Part Editor */}
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={activePart.title}
                onChange={(e) => updateActiveListening((t) => ({ ...t, parts: t.parts.map((p) => (p.partNumber === activePartNum ? { ...p, title: e.target.value } : p)) }))}
                placeholder={`Part ${activePartNum} Title`}
                className="h-9 rounded-lg border border-[#E5EAF1] px-3 text-sm font-semibold"
              />
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={activePart.audioFileName || activePart.audioUrl || ""}
                  onChange={(e) => updateActiveListening((t) => ({ ...t, parts: t.parts.map((p) => (p.partNumber === activePartNum ? { ...p, audioUrl: e.target.value, audioFileName: "" } : p)) }))}
                  placeholder={`Part ${activePartNum} audio (optional)`}
                  className="h-9 flex-1 rounded-lg border border-[#E5EAF1] px-3 text-xs"
                />
                <label className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 h-9 text-xs font-medium cursor-pointer shrink-0">
                  <Upload className="h-3.5 w-3.5" />
                  Audio
                  <input type="file" accept="audio/*" onChange={(e) => handleAudioUpload(e, "part")} className="sr-only" />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F5F7FA] p-3">
              <span className="text-xs font-semibold text-[#172033]">Add Question Block:</span>
              {(Object.keys(BLOCK_META) as ListeningBlockType[]).map((type) => {
                const Icon = BLOCK_META[type].icon;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => addBlock(type)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#172033] hover:border-[#3157C8]/40 hover:text-[#3157C8] cursor-pointer"
                  >
                    <Icon className="h-3.5 w-3.5" />+ {BLOCK_META[type].label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              {activePart.blocks.map((block) => (
                <div key={block.id} className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 grid sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={block.title}
                        onChange={(e) => updateBlock(block.id, (b) => ({ ...b, title: e.target.value }))}
                        className="h-8 rounded border border-[#E5EAF1] bg-white px-2.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={block.instruction}
                        onChange={(e) => updateBlock(block.id, (b) => ({ ...b, instruction: e.target.value }))}
                        className="h-8 rounded border border-[#E5EAF1] bg-white px-2.5 text-xs text-[#64748B]"
                      />
                    </div>
                    <button type="button" onClick={() => deleteBlock(block.id)} className="p-1.5 text-[#64748B] hover:text-[#DC5555] cursor-pointer" title="Delete block">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Picture Upload for Map / MCQ */}
                  {(block.type === "map_labelling" || block.type === "mcq_single" || block.type === "mcq_multi") && (
                    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#E5EAF1] bg-white p-2.5 text-xs">
                      <ImageIcon className="h-4 w-4 text-[#3157C8]" />
                      <span className="font-medium text-[#172033]">
                        {block.imageUrl ? "Picture attached" : "Upload diagram / map picture"}
                      </span>
                      <label className="rounded border border-[#E5EAF1] bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-semibold cursor-pointer">
                        Upload Image
                        <input type="file" accept="image/*" onChange={(e) => handleImageUpload(block.id, e)} className="sr-only" />
                      </label>
                      {block.imageUrl && (
                        <>
                          <button type="button" onClick={() => updateBlock(block.id, (b) => ({ ...b, imageUrl: undefined }))} className="text-[11px] text-[#DC5555] hover:underline cursor-pointer">
                            Remove
                          </button>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={block.imageUrl} alt="Diagram" className="h-12 rounded border border-[#E5EAF1] ml-auto" />
                        </>
                      )}
                    </div>
                  )}

                  {/* Fill in Blanks Editor */}
                  {block.type === "fill_blanks" && block.blanks && (
                    <div className="space-y-1.5">
                      {block.blanks.map((bl) => (
                        <div key={bl.id} className="grid sm:grid-cols-12 gap-2 items-center bg-white rounded border border-[#E5EAF1] p-2 text-xs">
                          <span className="sm:col-span-1 font-mono font-bold text-[#3157C8]">Q{bl.questionNumber}</span>
                          <input type="text" value={bl.labelBefore} onChange={(e) => updateBlock(block.id, (b) => ({ ...b, blanks: b.blanks?.map((x) => (x.id === bl.id ? { ...x, labelBefore: e.target.value } : x)) }))} className="sm:col-span-4 h-7 rounded border border-[#E5EAF1] px-2" />
                          <input type="text" value={bl.correctAnswers.join(" / ")} placeholder="Answer / synonym" onChange={(e) => updateBlock(block.id, (b) => ({ ...b, blanks: b.blanks?.map((x) => (x.id === bl.id ? { ...x, correctAnswers: e.target.value.split("/").map((s) => s.trim()).filter(Boolean) } : x)) }))} className="sm:col-span-3 h-7 rounded border border-emerald-300 bg-[#ECFDF5] px-2 font-medium text-[#16A36A]" />
                          <input type="text" value={bl.labelAfter || ""} placeholder="After blank" onChange={(e) => updateBlock(block.id, (b) => ({ ...b, blanks: b.blanks?.map((x) => (x.id === bl.id ? { ...x, labelAfter: e.target.value } : x)) }))} className="sm:col-span-3 h-7 rounded border border-[#E5EAF1] px-2" />
                          <button type="button" onClick={() => updateBlock(block.id, (b) => ({ ...b, blanks: b.blanks?.filter((x) => x.id !== bl.id) }))} className="sm:col-span-1 text-[#64748B] hover:text-[#DC5555] flex justify-center cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => updateBlock(block.id, (b) => ({ ...b, blanks: [...(b.blanks || []), { id: uid("bl"), questionNumber: nextQNum(), labelBefore: "New item:", labelAfter: "", correctAnswers: ["answer"] }] }))}
                        className="text-xs font-semibold text-[#3157C8] hover:underline cursor-pointer"
                      >
                        + Add Blank Row
                      </button>
                    </div>
                  )}

                  {/* Map / Matching Editor */}
                  {(block.type === "map_labelling" || block.type === "matching") && block.labels && (
                    <div className="space-y-1.5">
                      {block.labels.map((lb) => (
                        <div key={lb.id} className="flex items-center gap-2 bg-white rounded border border-[#E5EAF1] p-2 text-xs">
                          <span className="font-mono font-bold text-[#3157C8] w-8">Q{lb.questionNumber}</span>
                          <input type="text" value={lb.label} onChange={(e) => updateBlock(block.id, (b) => ({ ...b, labels: b.labels?.map((x) => (x.id === lb.id ? { ...x, label: e.target.value } : x)) }))} className="h-7 flex-1 rounded border border-[#E5EAF1] px-2" />
                          <span className="text-[11px] text-[#64748B]">Key:</span>
                          <input type="text" maxLength={1} value={lb.correctLetter} onChange={(e) => updateBlock(block.id, (b) => ({ ...b, labels: b.labels?.map((x) => (x.id === lb.id ? { ...x, correctLetter: e.target.value.toUpperCase() } : x)) }))} className="h-7 w-10 rounded border border-emerald-300 bg-[#ECFDF5] text-center font-bold uppercase text-[#16A36A]" />
                          <button type="button" onClick={() => updateBlock(block.id, (b) => ({ ...b, labels: b.labels?.filter((x) => x.id !== lb.id) }))} className="text-[#64748B] hover:text-[#DC5555] cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => updateBlock(block.id, (b) => ({ ...b, labels: [...(b.labels || []), { id: uid("lb"), questionNumber: nextQNum(), label: "New location / item", correctLetter: "A" }] }))}
                        className="text-xs font-semibold text-[#3157C8] hover:underline cursor-pointer"
                      >
                        + Add Row
                      </button>
                    </div>
                  )}

                  {/* MCQ Single / Multi Editor */}
                  {(block.type === "mcq_single" || block.type === "mcq_multi") && block.mcqs && (
                    <div className="space-y-2">
                      {block.mcqs.map((m) => (
                        <div key={m.id} className="bg-white rounded border border-[#E5EAF1] p-3 space-y-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[#3157C8]">Q{m.questionNumber}</span>
                            <input type="text" value={m.prompt} onChange={(e) => updateBlock(block.id, (b) => ({ ...b, mcqs: b.mcqs?.map((x) => (x.id === m.id ? { ...x, prompt: e.target.value } : x)) }))} className="h-7 flex-1 rounded border border-[#E5EAF1] px-2 font-medium" />
                            <input type="text" value={m.correctLetters.join(",")} title="Correct letter(s), e.g. A or B,D" onChange={(e) => updateBlock(block.id, (b) => ({ ...b, mcqs: b.mcqs?.map((x) => (x.id === m.id ? { ...x, correctLetters: e.target.value.toUpperCase().split(",").map((s) => s.trim()).filter(Boolean) } : x)) }))} className="h-7 w-14 rounded border border-emerald-300 bg-[#ECFDF5] text-center font-bold uppercase text-[#16A36A]" />
                            <button type="button" onClick={() => updateBlock(block.id, (b) => ({ ...b, mcqs: b.mcqs?.filter((x) => x.id !== m.id) }))} className="text-[#64748B] hover:text-[#DC5555] cursor-pointer">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="grid sm:grid-cols-2 gap-1.5">
                            {m.options.map((opt) => (
                              <div key={opt.letter} className="flex items-center gap-1.5">
                                <span className="font-bold text-[#64748B] w-4">{opt.letter}.</span>
                                <input type="text" value={opt.text} onChange={(e) => updateBlock(block.id, (b) => ({ ...b, mcqs: b.mcqs?.map((x) => (x.id === m.id ? { ...x, options: x.options.map((o) => (o.letter === opt.letter ? { ...o, text: e.target.value } : o)) } : x)) }))} className="h-7 flex-1 rounded border border-[#E5EAF1] px-2" />
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => updateBlock(block.id, (b) => ({ ...b, mcqs: [...(b.mcqs || []), { id: uid("mcq"), questionNumber: nextQNum(), prompt: "New question prompt", options: (block.type === "mcq_multi" ? ["A", "B", "C", "D", "E"] : ["A", "B", "C"]).map((l) => ({ letter: l, text: `Option ${l}` })), correctLetters: block.type === "mcq_multi" ? ["A", "C"] : ["A"] }] }))}
                        className="text-xs font-semibold text-[#3157C8] hover:underline cursor-pointer"
                      >
                        + Add MCQ Question
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </PortalShell>
    );
  }

  // --- Main Clean Unified Tests List View ---
  const filteredAssignStudents = students.filter((s) => {
    const q = assignSearch.trim().toLowerCase();
    if (!q) return true;
    return s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || (s.rollNumber || "").toLowerCase().includes(q);
  });

  return (
    <PortalShell
      role="institute"
      title="Tests"
      subtitle="Create, edit, delete, and assign IELTS & PTE tests to specific students or batches"
      actions={
        <button
          type="button"
          onClick={() => {
            if (allRows.length >= entitlements.maxTests) {
              notify(
                "Test limit reached",
                `Your ${entitlements.plan?.name || "current"} plan allows up to ${entitlements.maxTests} tests. Upgrade in Subscription & History.`,
                "warning"
              );
              return;
            }
            setCreateMenuOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Create Test
        </button>
      }
    >
      {/* Compact Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
        {[
          { label: "Assigned by Super Admin", value: assignedMasterTests.length },
          { label: "Your Institute Tests", value: `${allRows.length} / ${entitlements.maxTests}` },
          { label: "Published", value: publishedCount },
          { label: "Students Assigned", value: totalAssignedStudents },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-[#E5EAF1] bg-white px-4 py-3.5">
            <p className="text-xs text-[#64748B]">{stat.label}</p>
            <p className="text-2xl font-semibold text-[#172033] mt-0.5 tabular-nums">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Assigned by Super Admin Section */}
      {assignedMasterTests.length > 0 && (
        <div className="rounded-xl border border-[#3157C8]/20 bg-[#EFF3FC]/60 p-4 mb-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#0B1F4D]">
                Tests Assigned by Super Admin ({assignedMasterTests.length})
              </h2>
              <p className="text-xs text-[#475569]">
                Master IELTS &amp; PTE tests provided to <strong>{institute.shortCode}</strong> by the platform owner.
              </p>
            </div>
            <span className="rounded-full bg-white border border-[#3157C8]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#3157C8]">
              Synced from Super Admin
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {assignedMasterTests.map((mt) => (
              <div
                key={mt.id}
                className="rounded-lg border border-[#E5EAF1] bg-white p-3.5 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded border px-1.5 py-0.5 text-[10px] font-semibold",
                        mt.exam.startsWith("IELTS")
                          ? "bg-[#EFF3FC] text-[#3157C8] border-[#3157C8]/20"
                          : "bg-teal-50 text-teal-700 border-teal-200"
                      )}
                    >
                      {mt.exam}
                    </span>
                    <span className="text-[10px] font-mono text-[#64748B]">{mt.code}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#0B1F4D] mt-2 leading-snug">
                    {mt.title}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    {mt.module} · {mt.questionsCount} Qs · {mt.durationMinutes} min · {mt.difficulty}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#E5EAF1]">
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                      mt.status === "Published"
                        ? "bg-[#ECFDF5] text-[#16A36A] border-emerald-200"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                    )}
                  >
                    {mt.status}
                  </span>
                  <span className="text-[10px] font-medium text-[#64748B]">Owner Library</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-[#E5EAF1] bg-white p-3.5 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by test name, code, or module…"
            className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] pl-9 pr-3 text-sm focus:bg-white focus:outline-none focus:border-[#3157C8]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-0.5 text-xs font-semibold">
            {(["All", "IELTS", "PTE"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setExamFilter(g)}
                className={cn(
                  "rounded-md px-3 py-1 cursor-pointer",
                  examFilter === g ? "bg-white text-[#3157C8] shadow-xs" : "text-[#64748B]"
                )}
              >
                {g}
              </button>
            ))}
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="h-8 rounded-lg border border-[#E5EAF1] bg-white px-2.5 text-xs font-medium text-[#172033]"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Scheduled">Scheduled</option>
          </select>
        </div>
      </div>

      {/* Unified Professional Tests Table */}
      <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-xs text-[#64748B]">
              <tr>
                <th className="px-5 py-3 font-medium">Test Name</th>
                <th className="px-5 py-3 font-medium">Format</th>
                <th className="px-5 py-3 font-medium">Assigned To</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1]">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#64748B]">
                    No tests match your filter. Click <strong>Create Test</strong> to add one.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr key={`${row.kind}-${row.id}`} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="rounded border border-[#E5EAF1] bg-[#F5F7FA] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#172033]">
                          {row.code}
                        </span>
                        <span className="rounded bg-[#EFF3FC] px-1.5 py-0.5 text-[10px] font-semibold text-[#3157C8]">
                          {row.examGroup}
                        </span>
                      </div>
                      <p className="font-semibold text-[#172033] text-sm">{row.title}</p>
                      <p className="text-xs text-[#64748B]">{row.categoryLabel}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#64748B] whitespace-nowrap">
                      <p className="font-medium text-[#172033]">{row.questionCount} Questions</p>
                      <p>{row.durationMinutes} min</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <button
                        type="button"
                        onClick={() => openAssignModal(row)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#172033] hover:border-[#3157C8]/40 hover:text-[#3157C8] cursor-pointer"
                      >
                        <UserCheck className="h-3.5 w-3.5 text-[#3157C8]" />
                        {row.assignedStudentIds.length} students · {row.assignedBatchIds.length} batches
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(row)}
                        title="Click to publish/unpublish"
                        className="cursor-pointer"
                      >
                        <StatusBadge status={row.status} />
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={row.previewHref}
                          className="rounded-lg p-2 text-[#64748B] hover:text-[#3157C8] hover:bg-[#EFF3FC]"
                          title="Preview as student"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            row.kind === "listening"
                              ? setEditingListeningId(row.id)
                              : openEditStandard(row.id)
                          }
                          className="rounded-lg p-2 text-[#64748B] hover:text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
                          title="Edit test"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(row)}
                          className="rounded-lg p-2 text-[#64748B] hover:text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
                          title="Duplicate test"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(row)}
                          className="rounded-lg p-2 text-[#64748B] hover:text-[#DC5555] hover:bg-red-50 cursor-pointer"
                          title="Delete test"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal 1: Choose Test Type to Create */}
      <Modal
        open={createMenuOpen}
        onClose={() => setCreateMenuOpen(false)}
        title="Create a New Test"
        description="Choose the format you want to build for your students."
        size="md"
      >
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => openCreateStandard("IELTS Reading")}
            className="w-full text-left flex items-start gap-3.5 rounded-xl border border-[#E5EAF1] bg-white p-4 hover:bg-[#F5F7FA] transition-colors cursor-pointer"
          >
            <span className="h-10 w-10 rounded-lg bg-[#F5F7FA] border border-[#E5EAF1] text-[#3157C8] flex items-center justify-center shrink-0">
              <ClipboardCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#172033]">
                IELTS Reading / Writing / Speaking Test
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">
                Quick MCQ &amp; sectional quiz builder with timer and automatic scorecards.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openCreateStandard("PTE Academic")}
            className="w-full text-left flex items-start gap-3.5 rounded-xl border border-[#E5EAF1] bg-white p-4 hover:bg-[#F5F7FA] transition-colors cursor-pointer"
          >
            <span className="h-10 w-10 rounded-lg bg-[#F5F7FA] border border-[#E5EAF1] text-[#16A36A] flex items-center justify-center shrink-0">
              <ListChecks className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#172033]">
                PTE Academic Practice Test
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">
                Build PTE Speaking, Writing, Reading &amp; Listening readiness tests for batches.
              </p>
            </div>
          </button>
        </div>
      </Modal>

      {/* Modal 2: Assign to Specific Students & Batches */}
      <Modal
        open={Boolean(assignTarget)}
        onClose={() => setAssignTarget(null)}
        title="Assign Test to Students & Batches"
        description={assignTarget ? `${assignTarget.code} — ${assignTarget.title}` : undefined}
        size="md"
        footer={
          <>
            <button type="button" onClick={() => setAssignTarget(null)} className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-medium text-[#172033] cursor-pointer">
              Cancel
            </button>
            <button type="button" onClick={handleSaveAssignments} className="rounded-lg bg-[#3157C8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer">
              Save Assignments
            </button>
          </>
        }
      >
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#172033] mb-2 flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#3157C8]" />
              Assign Entire Batches
            </p>
            <div className="flex flex-wrap gap-2">
              {batches.map((b) => {
                const active = selectedBatchIds.includes(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() =>
                      setSelectedBatchIds((prev) =>
                        prev.includes(b.id) ? prev.filter((x) => x !== b.id) : [...prev, b.id]
                      )
                    }
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors",
                      active
                        ? "border-[#3157C8] bg-[#EFF3FC] text-[#3157C8]"
                        : "border-[#E5EAF1] bg-white text-[#475569]"
                    )}
                  >
                    {active ? "✓ " : ""}
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#E5EAF1] pt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#172033] flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-[#3157C8]" />
                Assign Specific Students ({selectedStudentIds.length} selected)
              </p>
              <button
                type="button"
                onClick={() =>
                  setSelectedStudentIds(
                    selectedStudentIds.length === students.length ? [] : students.map((s) => s.id)
                  )
                }
                className="text-[11px] font-medium text-[#3157C8] hover:underline cursor-pointer"
              >
                {selectedStudentIds.length === students.length ? "Clear all" : "Select all"}
              </button>
            </div>
            <input
              type="search"
              value={assignSearch}
              onChange={(e) => setAssignSearch(e.target.value)}
              placeholder="Search student name, email, or roll number…"
              className="h-8 w-full rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-xs"
            />
            <div className="max-h-56 overflow-y-auto rounded-lg border border-[#E5EAF1] divide-y divide-[#E5EAF1]">
              {filteredAssignStudents.map((stu) => {
                const checked = selectedStudentIds.includes(stu.id);
                return (
                  <label
                    key={stu.id}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 text-xs cursor-pointer transition-colors",
                      checked ? "bg-[#EFF3FC]/60" : "hover:bg-[#F8FAFC]"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedStudentIds((prev) =>
                          prev.includes(stu.id)
                            ? prev.filter((x) => x !== stu.id)
                            : [...prev, stu.id]
                        )
                      }
                      className="accent-[#3157C8]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[#172033]">{stu.name}</p>
                      <p className="text-[11px] text-[#64748B] truncate">
                        {stu.rollNumber} · {stu.email}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </Modal>

      {/* Modal 3: Standard IELTS/PTE Create/Edit */}
      <Modal
        open={stdModalOpen}
        onClose={() => setStdModalOpen(false)}
        title={editingStdId ? "Edit Test" : "Create IELTS / PTE Test"}
        size="md"
        footer={
          <>
            <button type="button" onClick={() => setStdModalOpen(false)} className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-medium cursor-pointer">
              Cancel
            </button>
            <button type="submit" form="std-modal-form" className="rounded-lg bg-[#3157C8] px-5 py-2 text-xs font-semibold text-white cursor-pointer">
              Save Test
            </button>
          </>
        }
      >
        <form id="std-modal-form" onSubmit={handleSaveStandard} className="space-y-3.5">
          <div className="grid sm:grid-cols-3 gap-3">
            <input type="text" required placeholder="Test title" value={stdForm.title} onChange={(e) => setStdForm((f) => ({ ...f, title: e.target.value }))} className="sm:col-span-2 h-9 rounded-lg border border-[#E5EAF1] px-3 text-sm" />
            <input type="text" required placeholder="Code" value={stdForm.code} onChange={(e) => setStdForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))} className="h-9 rounded-lg border border-[#E5EAF1] px-3 text-sm font-mono uppercase" />
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <select value={stdForm.subject} onChange={(e) => setStdForm((f) => ({ ...f, subject: e.target.value }))} className="h-9 rounded-lg border border-[#E5EAF1] px-3 text-xs">
              <option>IELTS Academic</option>
              <option>IELTS General</option>
              <option>IELTS Listening</option>
              <option>IELTS Reading</option>
              <option>IELTS Writing</option>
              <option>IELTS Speaking</option>
              <option>PTE Academic</option>
              <option>PTE Speaking</option>
              <option>PTE Writing</option>
              <option>PTE Reading</option>
              <option>PTE Listening</option>
            </select>
            <input type="number" min={5} value={stdForm.durationMinutes} onChange={(e) => setStdForm((f) => ({ ...f, durationMinutes: Number(e.target.value) || 30 }))} className="h-9 rounded-lg border border-[#E5EAF1] px-3 text-xs" />
            <select value={stdForm.status} onChange={(e) => setStdForm((f) => ({ ...f, status: e.target.value as TestStatus }))} className="h-9 rounded-lg border border-[#E5EAF1] px-3 text-xs">
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
              <option value="Scheduled">Scheduled</option>
            </select>
          </div>
          <textarea rows={2} placeholder="Short test description…" value={stdForm.description} onChange={(e) => setStdForm((f) => ({ ...f, description: e.target.value }))} className="w-full rounded-lg border border-[#E5EAF1] p-3 text-xs" />
          <div>
            <p className="text-[11px] font-semibold text-[#64748B] mb-1.5">
              Select Questions ({stdForm.questionIds.length} chosen)
            </p>
            <div className="max-h-40 overflow-y-auto rounded-lg border border-[#E5EAF1] divide-y divide-[#E5EAF1]">
              {questions.map((q) => {
                const checked = stdForm.questionIds.includes(q.id);
                return (
                  <label key={q.id} className="flex items-start gap-2.5 px-3 py-2 text-xs cursor-pointer hover:bg-[#F8FAFC]">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setStdForm((f) => ({
                          ...f,
                          questionIds: checked
                            ? f.questionIds.filter((id) => id !== q.id)
                            : [...f.questionIds, q.id],
                        }))
                      }
                      className="mt-0.5 accent-[#3157C8]"
                    />
                    <span className="text-[#172033]">{q.prompt}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </form>
      </Modal>

      {/* Modal 4: Confirm Delete */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Test?"
        description="This will remove the test permanently from your institute catalog."
        size="sm"
        footer={
          <>
            <button type="button" onClick={() => setDeleteTarget(null)} className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-medium cursor-pointer">
              Cancel
            </button>
            <button type="button" onClick={handleConfirmDelete} className="rounded-lg bg-[#DC5555] px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer">
              Yes, Delete
            </button>
          </>
        }
      >
        <p className="text-sm text-[#172033]">
          Are you sure you want to delete <strong>{deleteTarget?.title}</strong>?
        </p>
      </Modal>
    </PortalShell>
  );
}
