"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckSquare,
  ExternalLink,
  Image as ImageIcon,
  ListChecks,
  Map as MapIcon,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Type,
  Upload,
  Volume2,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { useApp } from "@/context/AppContext";
import {
  SAMPLE_FLOOR_PLAN_SVG,
  SAMPLE_IELTS_LISTENING_TESTS,
} from "@/data/ielts-listening";
import { loadListeningTests, saveListeningTests } from "@/lib/listening-store";
import type {
  IeltsListeningTest,
  ListeningBlock,
  ListeningBlockType,
} from "@/types/ielts-listening";
import { getTestQuestionNumbers } from "@/types/ielts-listening";
import { cn } from "@/lib/utils";

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

const BLOCK_TYPE_META: Record<
  ListeningBlockType,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  fill_blanks: { label: "Fill in the Blanks", icon: Type },
  mcq_single: { label: "MCQ (Single)", icon: ListChecks },
  mcq_multi: { label: "MCQ (Choose Two)", icon: CheckSquare },
  map_labelling: { label: "Map / Picture Label", icon: MapIcon },
  matching: { label: "Matching", icon: ListChecks },
};

export default function InstituteListeningBuilderPage() {
  const { notify } = useApp();
  const [tests, setTests] = useState<IeltsListeningTest[]>(SAMPLE_IELTS_LISTENING_TESTS);
  const [activeTestId, setActiveTestId] = useState<string>(SAMPLE_IELTS_LISTENING_TESTS[0].id);
  const [activePartNum, setActivePartNum] = useState<1 | 2 | 3 | 4>(1);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const stored = loadListeningTests();
      setTests(stored);
      if (stored[0]) setActiveTestId(stored[0].id);
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const activeTest = tests.find((t) => t.id === activeTestId) ?? tests[0];
  const activePart = activeTest?.parts.find((p) => p.partNumber === activePartNum);

  const persistTests = (next: IeltsListeningTest[]) => {
    setTests(next);
    saveListeningTests(next);
  };

  const updateActiveTest = (updater: (test: IeltsListeningTest) => IeltsListeningTest) => {
    const next = tests.map((t) => (t.id === activeTest.id ? updater(t) : t));
    persistTests(next);
  };

  const nextQuestionNumber = () => {
    const existing = activeTest ? getTestQuestionNumbers(activeTest) : [];
    return existing.length ? Math.max(...existing) + 1 : 1;
  };

  const handleCreateNewTest = () => {
    const created: IeltsListeningTest = {
      id: uid("ielts-l"),
      title: `New IELTS Listening Mock #${tests.length + 1}`,
      code: `IELTS-L-0${tests.length + 1}`,
      module: "Academic",
      durationMinutes: 30,
      allowReplay: true,
      status: "Draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      parts: [1, 2, 3, 4].map((num) => ({
        id: uid(`p${num}`),
        partNumber: num as 1 | 2 | 3 | 4,
        title: `Part ${num} Section`,
        context: "Add recording context or speaker instructions here.",
        blocks: [],
      })),
    };
    const next = [created, ...tests];
    persistTests(next);
    setActiveTestId(created.id);
    setActivePartNum(1);
    notify("Listening test created", "Add audio and question blocks to Parts 1–4.", "success");
  };

  const handleAudioUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    scope: "full" | "part"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Preview immediately via object URL; note Step 2 backend uploads MP3 to cloud/storage
    const objUrl = URL.createObjectURL(file);
    if (scope === "full") {
      updateActiveTest((t) => ({
        ...t,
        fullAudioUrl: objUrl,
        fullAudioFileName: file.name,
        updatedAt: new Date().toISOString(),
      }));
    } else {
      updateActiveTest((t) => ({
        ...t,
        parts: t.parts.map((p) =>
          p.partNumber === activePartNum
            ? { ...p, audioUrl: objUrl, audioFileName: file.name }
            : p
        ),
        updatedAt: new Date().toISOString(),
      }));
    }
    notify("Audio attached", `${file.name} loaded for live preview.`, "success");
  };

  const handleBlockImageUpload = (
    blockId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateActiveTest((t) => ({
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
        notify("Picture uploaded", "Diagram/map added to the question block.", "success");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddBlock = (type: ListeningBlockType) => {
    const qStart = nextQuestionNumber();
    let newBlock: ListeningBlock;

    if (type === "fill_blanks") {
      newBlock = {
        id: uid("blk"),
        type,
        title: `Questions ${qStart}–${qStart + 1} · Note Completion`,
        instruction: "Write ONE WORD AND/OR A NUMBER for each answer.",
        blanks: [
          {
            id: uid("bl"),
            questionNumber: qStart,
            labelBefore: "Booking reference:",
            labelAfter: "",
            correctAnswers: ["AX24"],
          },
          {
            id: uid("bl"),
            questionNumber: qStart + 1,
            labelBefore: "Arrival day:",
            labelAfter: "morning",
            correctAnswers: ["Monday"],
          },
        ],
      };
    } else if (type === "mcq_single") {
      newBlock = {
        id: uid("blk"),
        type,
        title: `Question ${qStart} · Multiple Choice`,
        instruction: "Choose the correct letter, A, B or C.",
        mcqs: [
          {
            id: uid("mcq"),
            questionNumber: qStart,
            prompt: "What does the speaker recommend bringing to the session?",
            options: [
              { letter: "A", text: "Printed handouts" },
              { letter: "B", text: "A laptop or tablet" },
              { letter: "C", text: "Photo identification only" },
            ],
            correctLetters: ["B"],
          },
        ],
      };
    } else if (type === "mcq_multi") {
      newBlock = {
        id: uid("blk"),
        type,
        title: `Question ${qStart} · Multiple Choice (Choose TWO)`,
        instruction: "Choose TWO letters, A–E.",
        mcqs: [
          {
            id: uid("mcq"),
            questionNumber: qStart,
            prompt: "Which TWO facilities are open after 6:00 PM?",
            options: [
              { letter: "A", text: "Main library desk" },
              { letter: "B", text: "Quiet reading lounge" },
              { letter: "C", text: "Media lab" },
              { letter: "D", text: "Bookstore" },
              { letter: "E", text: "Lecture hall" },
            ],
            correctLetters: ["B", "C"],
          },
        ],
      };
    } else if (type === "map_labelling") {
      newBlock = {
        id: uid("blk"),
        type,
        title: `Questions ${qStart}–${qStart + 1} · Map Labelling`,
        instruction: "Label the plan below. Choose the correct letter, A–G.",
        imageUrl: SAMPLE_FLOOR_PLAN_SVG,
        imageCaption: "Upload your own floor plan / diagram image above",
        optionBox: [
          { letter: "A", text: "Zone A" },
          { letter: "B", text: "Zone B" },
          { letter: "C", text: "Zone C" },
          { letter: "D", text: "Zone D" },
          { letter: "E", text: "Zone E" },
          { letter: "F", text: "Zone F" },
          { letter: "G", text: "Zone G" },
        ],
        labels: [
          { id: uid("lb"), questionNumber: qStart, label: "Reception Desk", correctLetter: "F" },
          { id: uid("lb"), questionNumber: qStart + 1, label: "Main Gallery", correctLetter: "B" },
        ],
      };
    } else {
      newBlock = {
        id: uid("blk"),
        type,
        title: `Questions ${qStart}–${qStart + 1} · Matching`,
        instruction: "Match each item with the correct option, A–D.",
        optionBox: [
          { letter: "A", text: "Recommended for beginners" },
          { letter: "B", text: "Recently renovated" },
          { letter: "C", text: "Requires advance booking" },
          { letter: "D", text: "Available on weekends only" },
        ],
        labels: [
          { id: uid("lb"), questionNumber: qStart, label: "Audio Lab", correctLetter: "C" },
          { id: uid("lb"), questionNumber: qStart + 1, label: "Speaking Booth", correctLetter: "B" },
        ],
      };
    }

    updateActiveTest((t) => ({
      ...t,
      parts: t.parts.map((p) =>
        p.partNumber === activePartNum ? { ...p, blocks: [...p.blocks, newBlock] } : p
      ),
      updatedAt: new Date().toISOString(),
    }));
    notify("Block added", `${BLOCK_TYPE_META[type].label} added to Part ${activePartNum}.`, "success");
  };

  const deleteBlock = (blockId: string) => {
    updateActiveTest((t) => ({
      ...t,
      parts: t.parts.map((p) =>
        p.partNumber === activePartNum
          ? { ...p, blocks: p.blocks.filter((b) => b.id !== blockId) }
          : p
      ),
    }));
  };

  const updateBlock = (blockId: string, updater: (b: ListeningBlock) => ListeningBlock) => {
    updateActiveTest((t) => ({
      ...t,
      parts: t.parts.map((p) =>
        p.partNumber === activePartNum
          ? { ...p, blocks: p.blocks.map((b) => (b.id === blockId ? updater(b) : b)) }
          : p
      ),
    }));
  };

  const handleResetDemo = () => {
    persistTests(SAMPLE_IELTS_LISTENING_TESTS);
    setActiveTestId(SAMPLE_IELTS_LISTENING_TESTS[0].id);
    setActivePartNum(1);
    notify("Sample restored", "Loaded default 4-part IELTS Listening mock test.", "info");
  };

  const totalQs = activeTest ? getTestQuestionNumbers(activeTest).length : 0;

  return (
    <PortalShell
      role="institute"
      title="IELTS Listening Builder"
      subtitle="Build Cambridge-format 4-Part tests with Audio, Fill in the Blanks, MCQs & Map/Picture Labelling"
      actions={
        <>
          <button
            type="button"
            onClick={handleResetDemo}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#F5F7FA] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Sample
          </button>
          <Link
            href={`/student/listening/${activeTest?.id || "ielts-listen-cam-style-1"}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#3157C8]/25 bg-[#EFF3FC] px-3.5 py-2 text-xs font-semibold text-[#3157C8] hover:bg-[#E1E8FA]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview as Student
          </Link>
          <button
            type="button"
            onClick={() => {
              saveListeningTests(tests);
              notify("Saved locally", `"${activeTest.title}" (${totalQs} questions) saved.`, "success");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            Save Test
          </button>
        </>
      }
    >
      {!loaded ? (
        <div className="rounded-xl border border-[#E5EAF1] bg-white p-8 text-sm text-[#64748B]">
          Loading IELTS Listening Builder…
        </div>
      ) : (
        <div className="space-y-5">
          {/* Test Selector & Metadata */}
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={activeTestId}
                  onChange={(e) => setActiveTestId(e.target.value)}
                  className="h-9 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 text-sm font-medium text-[#172033]"
                >
                  {tests.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.code} — {t.title}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleCreateNewTest}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 h-9 text-xs font-semibold text-[#172033] hover:bg-[#F5F7FA] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 text-[#3157C8]" />
                  New Test
                </button>
              </div>
              <span className="text-xs font-medium text-[#64748B]">
                Total Questions: <strong className="text-[#172033]">{totalQs}</strong> · Auto-saved locally
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#E5EAF1]">
              <div className="lg:col-span-2">
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Test Title</label>
                <input
                  type="text"
                  value={activeTest.title}
                  onChange={(e) => updateActiveTest((t) => ({ ...t, title: e.target.value }))}
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm text-[#172033] focus:outline-none focus:border-[#3157C8]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Module</label>
                <select
                  value={activeTest.module}
                  onChange={(e) =>
                    updateActiveTest((t) => ({
                      ...t,
                      module: e.target.value as "Academic" | "General Training",
                    }))
                  }
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-white px-3 text-sm"
                >
                  <option value="Academic">Academic</option>
                  <option value="General Training">General Training</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Duration (min)</label>
                <input
                  type="number"
                  min={5}
                  value={activeTest.durationMinutes}
                  onChange={(e) =>
                    updateActiveTest((t) => ({
                      ...t,
                      durationMinutes: Number(e.target.value) || 30,
                    }))
                  }
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm"
                />
              </div>
            </div>

            {/* Full-Test Audio Upload / URL */}
            <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3.5 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#172033] shrink-0">
                <Volume2 className="h-4 w-4 text-[#3157C8]" />
                Full-Test Audio
              </div>
              <input
                type="url"
                value={activeTest.fullAudioUrl || ""}
                onChange={(e) =>
                  updateActiveTest((t) => ({ ...t, fullAudioUrl: e.target.value }))
                }
                placeholder="Paste MP3 URL or upload audio file →"
                className="h-8 flex-1 rounded-lg border border-[#E5EAF1] bg-white px-3 text-xs"
              />
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 h-8 text-xs font-semibold text-[#172033] hover:bg-slate-50 cursor-pointer shrink-0">
                <Upload className="h-3.5 w-3.5 text-[#3157C8]" />
                Upload MP3/WAV
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => handleAudioUpload(e, "full")}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Part 1–4 Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {([1, 2, 3, 4] as const).map((num) => {
              const part = activeTest.parts.find((p) => p.partNumber === num);
              const isSelected = activePartNum === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setActivePartNum(num)}
                  className={cn(
                    "rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                    isSelected
                      ? "bg-[#3157C8] text-white border-[#3157C8]"
                      : "bg-white text-[#475569] border-[#E5EAF1] hover:bg-[#F5F7FA]"
                  )}
                >
                  Part {num} ({part?.blocks.length || 0} blocks)
                </button>
              );
            })}
          </div>

          {/* Active Part Editor */}
          {activePart && (
            <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-5">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Part {activePart.partNumber} Title
                  </label>
                  <input
                    type="text"
                    value={activePart.title}
                    onChange={(e) =>
                      updateActiveTest((t) => ({
                        ...t,
                        parts: t.parts.map((p) =>
                          p.partNumber === activePartNum ? { ...p, title: e.target.value } : p
                        ),
                      }))
                    }
                    className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                    Part Audio File (Optional override)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={activePart.audioFileName || activePart.audioUrl || ""}
                      onChange={(e) =>
                        updateActiveTest((t) => ({
                          ...t,
                          parts: t.parts.map((p) =>
                            p.partNumber === activePartNum
                              ? { ...p, audioUrl: e.target.value, audioFileName: "" }
                              : p
                          ),
                        }))
                      }
                      placeholder="Part audio URL or upload →"
                      className="h-9 flex-1 rounded-lg border border-[#E5EAF1] px-3 text-xs"
                    />
                    <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 h-9 text-xs font-medium text-[#172033] cursor-pointer shrink-0">
                      <Upload className="h-3.5 w-3.5" />
                      Audio
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={(e) => handleAudioUpload(e, "part")}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                  Recording Context / Scenario
                </label>
                <input
                  type="text"
                  value={activePart.context}
                  onChange={(e) =>
                    updateActiveTest((t) => ({
                      ...t,
                      parts: t.parts.map((p) =>
                        p.partNumber === activePartNum ? { ...p, context: e.target.value } : p
                      ),
                    }))
                  }
                  className="h-9 w-full rounded-lg border border-[#E5EAF1] px-3 text-xs text-[#475569]"
                />
              </div>

              {/* Add Question Block Toolbar */}
              <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F5F7FA] p-3.5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#172033] mr-1">Add Block:</span>
                {(Object.keys(BLOCK_TYPE_META) as ListeningBlockType[]).map((type) => {
                  const meta = BLOCK_TYPE_META[type];
                  const Icon = meta.icon;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleAddBlock(type)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-white px-3 py-1.5 text-xs font-medium text-[#172033] hover:border-[#3157C8]/40 hover:text-[#3157C8] cursor-pointer"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      + {meta.label}
                    </button>
                  );
                })}
              </div>

              {/* Existing Blocks */}
              <div className="space-y-4">
                {activePart.blocks.length === 0 ? (
                  <p className="text-center text-sm text-[#64748B] py-8">
                    No question blocks in Part {activePart.partNumber} yet. Use the buttons above to add Fill in the Blanks, MCQs, Map Labelling, or Matching.
                  </p>
                ) : (
                  activePart.blocks.map((block) => (
                    <div
                      key={block.id}
                      className="rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 grid sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            value={block.title}
                            onChange={(e) =>
                              updateBlock(block.id, (b) => ({ ...b, title: e.target.value }))
                            }
                            className="h-8 rounded-lg border border-[#E5EAF1] bg-white px-3 text-xs font-semibold text-[#172033]"
                          />
                          <input
                            type="text"
                            value={block.instruction}
                            onChange={(e) =>
                              updateBlock(block.id, (b) => ({ ...b, instruction: e.target.value }))
                            }
                            className="h-8 rounded-lg border border-[#E5EAF1] bg-white px-3 text-xs text-[#64748B]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteBlock(block.id)}
                          className="rounded-lg p-1.5 text-[#64748B] hover:bg-red-50 hover:text-[#DC5555] cursor-pointer"
                          title="Delete block"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Optional Picture Upload for Map / MCQ */}
                      {(block.type === "map_labelling" ||
                        block.type === "mcq_single" ||
                        block.type === "mcq_multi") && (
                        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#E5EAF1] bg-white p-3">
                          <ImageIcon className="h-4 w-4 text-[#3157C8] shrink-0" />
                          <span className="text-xs font-medium text-[#172033]">
                            {block.imageUrl ? "Picture attached" : "Optional diagram/map picture"}
                          </span>
                          <label className="inline-flex items-center gap-1.5 rounded-md border border-[#E5EAF1] bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-semibold text-[#172033] cursor-pointer">
                            <Upload className="h-3 w-3" />
                            Upload Image
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleBlockImageUpload(block.id, e)}
                              className="sr-only"
                            />
                          </label>
                          {block.imageUrl && (
                            <button
                              type="button"
                              onClick={() => updateBlock(block.id, (b) => ({ ...b, imageUrl: undefined }))}
                              className="text-[11px] font-medium text-[#DC5555] hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          )}
                          {block.imageUrl && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={block.imageUrl}
                              alt="Question diagram preview"
                              className="h-14 w-auto rounded border border-[#E5EAF1] object-contain ml-auto"
                            />
                          )}
                        </div>
                      )}

                      {/* Fill in the Blanks Rows */}
                      {block.type === "fill_blanks" && block.blanks && (
                        <div className="space-y-2">
                          {block.blanks.map((bl) => (
                            <div
                              key={bl.id}
                              className="grid sm:grid-cols-12 gap-2 items-center bg-white rounded-lg border border-[#E5EAF1] p-2.5 text-xs"
                            >
                              <span className="sm:col-span-1 font-mono font-bold text-[#3157C8]">
                                Q{bl.questionNumber}
                              </span>
                              <input
                                type="text"
                                value={bl.labelBefore}
                                placeholder="Text before blank"
                                onChange={(e) =>
                                  updateBlock(block.id, (b) => ({
                                    ...b,
                                    blanks: b.blanks?.map((x) =>
                                      x.id === bl.id ? { ...x, labelBefore: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="sm:col-span-4 h-8 rounded border border-[#E5EAF1] px-2"
                              />
                              <input
                                type="text"
                                value={bl.correctAnswers.join(" / ")}
                                placeholder="Answer(s) e.g. centre / center"
                                onChange={(e) =>
                                  updateBlock(block.id, (b) => ({
                                    ...b,
                                    blanks: b.blanks?.map((x) =>
                                      x.id === bl.id
                                        ? {
                                            ...x,
                                            correctAnswers: e.target.value
                                              .split("/")
                                              .map((s) => s.trim())
                                              .filter(Boolean),
                                          }
                                        : x
                                    ),
                                  }))
                                }
                                className="sm:col-span-4 h-8 rounded border border-emerald-300 bg-[#ECFDF5] px-2 font-medium text-[#16A36A]"
                              />
                              <input
                                type="text"
                                value={bl.labelAfter || ""}
                                placeholder="Text after (optional)"
                                onChange={(e) =>
                                  updateBlock(block.id, (b) => ({
                                    ...b,
                                    blanks: b.blanks?.map((x) =>
                                      x.id === bl.id ? { ...x, labelAfter: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="sm:col-span-3 h-8 rounded border border-[#E5EAF1] px-2"
                              />
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(block.id, (b) => ({
                                ...b,
                                blanks: [
                                  ...(b.blanks || []),
                                  {
                                    id: uid("bl"),
                                    questionNumber: nextQuestionNumber(),
                                    labelBefore: "New item:",
                                    labelAfter: "",
                                    correctAnswers: ["answer"],
                                  },
                                ],
                              }))
                            }
                            className="text-xs font-semibold text-[#3157C8] hover:underline cursor-pointer"
                          >
                            + Add Blank Question
                          </button>
                        </div>
                      )}

                      {/* Map Labelling / Matching Rows */}
                      {(block.type === "map_labelling" || block.type === "matching") &&
                        block.labels && (
                          <div className="space-y-2">
                            {block.labels.map((lb) => (
                              <div
                                key={lb.id}
                                className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-white rounded-lg border border-[#E5EAF1] p-2.5 text-xs"
                              >
                                <span className="font-mono font-bold text-[#3157C8] w-10 shrink-0">
                                  Q{lb.questionNumber}
                                </span>
                                <input
                                  type="text"
                                  value={lb.label}
                                  onChange={(e) =>
                                    updateBlock(block.id, (b) => ({
                                      ...b,
                                      labels: b.labels?.map((x) =>
                                        x.id === lb.id ? { ...x, label: e.target.value } : x
                                      ),
                                    }))
                                  }
                                  className="h-8 flex-1 rounded border border-[#E5EAF1] px-2.5"
                                />
                                <span className="text-[11px] text-[#64748B]">Correct:</span>
                                <input
                                  type="text"
                                  maxLength={1}
                                  value={lb.correctLetter}
                                  onChange={(e) =>
                                    updateBlock(block.id, (b) => ({
                                      ...b,
                                      labels: b.labels?.map((x) =>
                                        x.id === lb.id
                                          ? { ...x, correctLetter: e.target.value.toUpperCase() }
                                          : x
                                      ),
                                    }))
                                  }
                                  className="h-8 w-12 rounded border border-emerald-300 bg-[#ECFDF5] text-center font-bold uppercase text-[#16A36A]"
                                />
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() =>
                                updateBlock(block.id, (b) => ({
                                  ...b,
                                  labels: [
                                    ...(b.labels || []),
                                    {
                                      id: uid("lb"),
                                      questionNumber: nextQuestionNumber(),
                                      label: "New location / item",
                                      correctLetter: "A",
                                    },
                                  ],
                                }))
                              }
                              className="text-xs font-semibold text-[#3157C8] hover:underline cursor-pointer"
                            >
                              + Add Label Row
                            </button>
                          </div>
                        )}

                      {/* MCQ Rows */}
                      {(block.type === "mcq_single" || block.type === "mcq_multi") && block.mcqs && (
                        <div className="space-y-3">
                          {block.mcqs.map((m) => (
                            <div
                              key={m.id}
                              className="bg-white rounded-lg border border-[#E5EAF1] p-3 space-y-2 text-xs"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-[#3157C8]">
                                  Q{m.questionNumber}
                                </span>
                                <input
                                  type="text"
                                  value={m.prompt}
                                  onChange={(e) =>
                                    updateBlock(block.id, (b) => ({
                                      ...b,
                                      mcqs: b.mcqs?.map((x) =>
                                        x.id === m.id ? { ...x, prompt: e.target.value } : x
                                      ),
                                    }))
                                  }
                                  className="h-8 flex-1 rounded border border-[#E5EAF1] px-2.5 font-medium"
                                />
                                <input
                                  type="text"
                                  value={m.correctLetters.join(",")}
                                  title="Correct letter(s), comma-separated e.g. A or B,D"
                                  onChange={(e) =>
                                    updateBlock(block.id, (b) => ({
                                      ...b,
                                      mcqs: b.mcqs?.map((x) =>
                                        x.id === m.id
                                          ? {
                                              ...x,
                                              correctLetters: e.target.value
                                                .toUpperCase()
                                                .split(",")
                                                .map((s) => s.trim())
                                                .filter(Boolean),
                                            }
                                          : x
                                      ),
                                    }))
                                  }
                                  className="h-8 w-16 rounded border border-emerald-300 bg-[#ECFDF5] text-center font-bold uppercase text-[#16A36A]"
                                />
                              </div>
                              <div className="grid sm:grid-cols-2 gap-1.5">
                                {m.options.map((opt) => (
                                  <div key={opt.letter} className="flex items-center gap-1.5">
                                    <span className="font-bold text-[#64748B] w-4">
                                      {opt.letter}.
                                    </span>
                                    <input
                                      type="text"
                                      value={opt.text}
                                      onChange={(e) =>
                                        updateBlock(block.id, (b) => ({
                                          ...b,
                                          mcqs: b.mcqs?.map((x) =>
                                            x.id === m.id
                                              ? {
                                                  ...x,
                                                  options: x.options.map((o) =>
                                                    o.letter === opt.letter
                                                      ? { ...o, text: e.target.value }
                                                      : o
                                                  ),
                                                }
                                              : x
                                          ),
                                        }))
                                      }
                                      className="h-7 flex-1 rounded border border-[#E5EAF1] px-2"
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </PortalShell>
  );
}
