"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Award,
  CheckCircle2,
  Clock,
  Headphones,
  Send,
  Volume2,
  XCircle,
} from "lucide-react";
import { QuizoraLogo } from "@/components/brand/QuizoraLogo";
import { SAMPLE_IELTS_LISTENING_TESTS } from "@/data/ielts-listening";
import { loadListeningTests } from "@/lib/listening-store";
import {
  getTestQuestionNumbers,
  gradeListeningTest,
  type IeltsListeningTest,
  type ListeningAnswerMap,
} from "@/types/ielts-listening";
import { cn } from "@/lib/utils";

function formatClock(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function ListeningPlayerContent() {
  const params = useParams<{ id: string }>();
  const testId = params?.id || "";

  const [test, setTest] = useState<IeltsListeningTest>(SAMPLE_IELTS_LISTENING_TESTS[0]);
  const [activePartNum, setActivePartNum] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<ListeningAnswerMap>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [speed, setSpeed] = useState(1);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const found =
        loadListeningTests().find((t) => t.id === testId) ??
        SAMPLE_IELTS_LISTENING_TESTS[0];
      setTest(found);
    }, 0);
    return () => window.clearTimeout(id);
  }, [testId]);

  useEffect(() => {
    if (submitted) return;
    const t = window.setInterval(() => setElapsedSeconds((p) => p + 1), 1000);
    return () => window.clearInterval(t);
  }, [submitted]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  const totalSeconds = test.durationMinutes * 60;
  const secondsLeft = Math.max(0, totalSeconds - elapsedSeconds);
  const allQuestionNums = useMemo(() => getTestQuestionNumbers(test), [test]);
  const activePart = test.parts.find((p) => p.partNumber === activePartNum) ?? test.parts[0];
  const currentAudioUrl = activePart?.audioUrl || test.fullAudioUrl;

  const setSingleAnswer = useCallback((qNum: number, val: string) => {
    setAnswers((prev) => ({ ...prev, [qNum]: val }));
  }, []);

  const toggleMultiOption = useCallback((qNum: number, letter: string) => {
    setAnswers((prev) => {
      const cur = (prev[qNum] || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const exists = cur.includes(letter);
      const next = exists ? cur.filter((x) => x !== letter) : [...cur, letter].slice(-2);
      return { ...prev, [qNum]: next.sort().join(",") };
    });
  }, []);

  const graded = useMemo(
    () => (submitted ? gradeListeningTest(test, answers) : null),
    [submitted, test, answers]
  );

  if (submitted && graded) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] py-10 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="rounded-xl border border-[#E5EAF1] bg-white p-8 text-center">
            <div className="h-14 w-14 rounded-xl bg-[#EFF3FC] text-[#3157C8] mx-auto flex items-center justify-center mb-3">
              <Award className="h-7 w-7" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
              IELTS Listening Result Summary
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-[#172033]">{test.title}</h1>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-4">
                <p className="text-[11px] text-[#64748B]">Raw Score</p>
                <p className="text-2xl font-semibold text-[#172033] mt-0.5 tabular-nums">
                  {graded.correctCount} / {graded.totalCount}
                </p>
              </div>
              <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-4">
                <p className="text-[11px] text-[#64748B]">Accuracy</p>
                <p className="text-2xl font-semibold text-[#3157C8] mt-0.5 tabular-nums">
                  {graded.percentage}%
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-4">
                <p className="text-[11px] text-[#16A36A]">Est. IELTS Band</p>
                <p className="text-2xl font-semibold text-[#16A36A] mt-0.5 tabular-nums">
                  {graded.estimatedBand.toFixed(1)}
                </p>
              </div>
              <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-4">
                <p className="text-[11px] text-[#64748B]">Time Taken</p>
                <p className="text-2xl font-semibold text-[#172033] mt-0.5 tabular-nums">
                  {formatClock(elapsedSeconds)}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/student"
                className="rounded-lg bg-[#3157C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2646A8]"
              >
                Student Dashboard
              </Link>
              <Link
                href="/institute/listening-builder"
                className="rounded-lg border border-[#E5EAF1] bg-white px-5 py-2.5 text-sm font-semibold text-[#172033] hover:bg-[#F5F7FA]"
              >
                Edit in Builder
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E5EAF1]">
              <h2 className="text-sm font-semibold text-[#172033]">Answer Key Review</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] border-b border-[#E5EAF1] text-[#64748B]">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Q#</th>
                    <th className="px-4 py-2.5 font-medium">Part</th>
                    <th className="px-4 py-2.5 font-medium">Your Answer</th>
                    <th className="px-4 py-2.5 font-medium">Correct Answer</th>
                    <th className="px-4 py-2.5 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF1]">
                  {graded.results.map((r) => (
                    <tr key={r.questionNumber} className="hover:bg-[#F8FAFC]">
                      <td className="px-4 py-2.5 font-mono font-semibold text-[#172033]">
                        {r.questionNumber}
                      </td>
                      <td className="px-4 py-2.5 text-[#64748B]">Part {r.partNumber}</td>
                      <td className="px-4 py-2.5 font-medium text-[#172033]">{r.userAnswer}</td>
                      <td className="px-4 py-2.5 font-medium text-[#16A36A]">{r.correctAnswer}</td>
                      <td className="px-4 py-2.5 text-right">
                        {r.isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 text-[#16A36A] inline" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[#DC5555] inline" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#172033]">
      {/* Exam Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5EAF1] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <QuizoraLogo size="sm" />
            <div className="hidden sm:block border-l border-[#E5EAF1] pl-3 min-w-0">
              <p className="text-sm font-semibold text-[#172033] truncate">{test.title}</p>
              <p className="text-[11px] text-[#64748B]">
                IELTS {test.module} Listening · {allQuestionNums.length} Questions
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] px-3 py-1.5 font-mono text-xs font-semibold text-[#172033]">
              <Clock className="h-3.5 w-3.5 text-[#3157C8]" />
              {formatClock(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2646A8] cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Submit
            </button>
          </div>
        </div>

        {/* Listening Audio Player Strip */}
        <div className="border-t border-[#E5EAF1] bg-[#F8FAFC]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3157C8]">
              <Headphones className="h-4 w-4" />
              Part {activePart.partNumber} Audio
            </span>

            {currentAudioUrl ? (
              <>
                <audio
                  ref={audioRef}
                  src={currentAudioUrl}
                  controls
                  className="h-8 flex-1 min-w-[200px]"
                />
                <select
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  aria-label="Playback speed"
                  className="h-8 rounded border border-[#E5EAF1] bg-white px-2 text-xs font-medium"
                >
                  <option value={0.75}>0.75x</option>
                  <option value={1}>1.0x</option>
                  <option value={1.25}>1.25x</option>
                </select>
              </>
            ) : (
              <div className="flex-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5" />
                  No audio uploaded yet for this demo test. Institutes can upload MP3/WAV files in the{" "}
                  <Link href="/institute/listening-builder" className="text-[#3157C8] font-medium hover:underline">
                    Listening Builder
                  </Link>
                  .
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Question Sheet */}
      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-6 pb-28 space-y-5">
        <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#3157C8]">
            Part {activePart.partNumber}
          </p>
          <h1 className="text-xl font-semibold text-[#172033] mt-0.5">{activePart.title}</h1>
          <p className="text-xs text-[#64748B] mt-1">{activePart.context}</p>
        </div>

        {activePart.blocks.map((block) => (
          <section
            key={block.id}
            className="rounded-xl border border-[#E5EAF1] bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="border-b border-[#E5EAF1] pb-3">
              <h2 className="text-base font-semibold text-[#172033]">{block.title}</h2>
              <p className="text-xs text-[#64748B] mt-0.5">{block.instruction}</p>
            </div>

            {/* 1. Fill in the Blanks */}
            {block.type === "fill_blanks" && block.blanks && (
              <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-4 sm:p-5 space-y-3.5">
                {block.blanks.map((bl) => (
                  <div
                    key={bl.id}
                    className="flex flex-wrap items-center gap-2 text-sm text-[#172033]"
                  >
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-[#EFF3FC] border border-[#3157C8]/25 font-mono text-[11px] font-bold text-[#3157C8] px-1">
                      {bl.questionNumber}
                    </span>
                    <span>{bl.labelBefore}</span>
                    <input
                      type="text"
                      value={answers[bl.questionNumber] || ""}
                      onChange={(e) => setSingleAnswer(bl.questionNumber, e.target.value)}
                      placeholder={`Answer ${bl.questionNumber}`}
                      className="h-8 w-44 rounded-md border border-[#CBD5E1] bg-white px-2.5 text-sm font-medium text-[#172033] focus:outline-none focus:border-[#3157C8] focus:ring-2 focus:ring-[#3157C8]/15"
                    />
                    {bl.labelAfter && <span className="text-[#475569]">{bl.labelAfter}</span>}
                  </div>
                ))}
              </div>
            )}

            {/* 2. Map / Picture Labelling & Matching */}
            {(block.type === "map_labelling" || block.type === "matching") && (
              <div
                className={cn(
                  "grid gap-5",
                  block.imageUrl ? "lg:grid-cols-12 items-start" : "lg:grid-cols-2"
                )}
              >
                {block.imageUrl && (
                  <div className="lg:col-span-7 rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3 space-y-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={block.imageUrl}
                      alt={block.title}
                      className="w-full h-auto rounded border border-[#E5EAF1] bg-white"
                    />
                    {block.imageCaption && (
                      <p className="text-[11px] text-[#64748B] text-center">
                        {block.imageCaption}
                      </p>
                    )}
                  </div>
                )}

                <div className={cn("space-y-4", block.imageUrl ? "lg:col-span-5" : "lg:col-span-2 grid md:grid-cols-2 gap-5 space-y-0")}>
                  {block.optionBox && (
                    <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3.5 space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                        Options
                      </p>
                      {block.optionBox.map((opt) => (
                        <div key={opt.letter} className="flex items-start gap-2 text-xs">
                          <span className="font-bold text-[#3157C8] w-4">{opt.letter}.</span>
                          <span className="text-[#172033]">{opt.text}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {block.labels && (
                    <div className="space-y-2.5">
                      {block.labels.map((lb) => (
                        <div
                          key={lb.id}
                          className="flex items-center justify-between gap-3 rounded-lg border border-[#E5EAF1] bg-white px-3.5 py-2.5"
                        >
                          <span className="text-xs font-medium text-[#172033]">
                            <strong className="font-mono text-[#3157C8] mr-2">
                              {lb.questionNumber}.
                            </strong>
                            {lb.label}
                          </span>
                          <select
                            value={answers[lb.questionNumber] || ""}
                            onChange={(e) => setSingleAnswer(lb.questionNumber, e.target.value)}
                            className="h-8 rounded border border-[#CBD5E1] bg-[#F5F7FA] px-2 text-xs font-semibold text-[#172033]"
                          >
                            <option value="">Select</option>
                            {(block.optionBox || [{ letter: "A", text: "A" }]).map((o) => (
                              <option key={o.letter} value={o.letter}>
                                {o.letter}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. MCQ (Single / Multi) */}
            {(block.type === "mcq_single" || block.type === "mcq_multi") && block.mcqs && (
              <div className="space-y-4">
                {block.imageUrl && (
                  <div className="rounded-lg border border-[#E5EAF1] bg-[#F5F7FA] p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={block.imageUrl}
                      alt={block.title}
                      className="max-h-72 mx-auto rounded border border-[#E5EAF1] bg-white"
                    />
                  </div>
                )}
                {block.mcqs.map((m) => {
                  const selectedList = (answers[m.questionNumber] || "")
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);
                  return (
                    <div key={m.id} className="space-y-2.5">
                      <p className="text-sm font-semibold text-[#172033]">
                        <span className="font-mono text-[#3157C8] mr-2">{m.questionNumber}.</span>
                        {m.prompt}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {m.options.map((opt) => {
                          const isChecked = selectedList.includes(opt.letter);
                          return (
                            <button
                              key={opt.letter}
                              type="button"
                              onClick={() =>
                                block.type === "mcq_multi"
                                  ? toggleMultiOption(m.questionNumber, opt.letter)
                                  : setSingleAnswer(m.questionNumber, opt.letter)
                              }
                              className={cn(
                                "text-left flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs transition-colors cursor-pointer",
                                isChecked
                                  ? "border-[#3157C8] bg-[#EFF3FC] text-[#172033] font-semibold"
                                  : "border-[#E5EAF1] bg-white text-[#475569] hover:bg-[#F5F7FA]"
                              )}
                            >
                              <span
                                className={cn(
                                  "h-6 w-6 rounded flex items-center justify-center text-[11px] font-bold shrink-0",
                                  isChecked
                                    ? "bg-[#3157C8] text-white"
                                    : "bg-[#F5F7FA] text-[#64748B]"
                                )}
                              >
                                {opt.letter}
                              </span>
                              <span>{opt.text}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ))}
      </main>

      {/* Bottom Cambridge Computer-Delivered IELTS Navigator */}
      <footer className="fixed bottom-0 inset-x-0 z-30 border-t border-[#E5EAF1] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {([1, 2, 3, 4] as const).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => {
                  setActivePartNum(num);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer",
                  activePartNum === num
                    ? "bg-[#3157C8] text-white"
                    : "bg-[#F5F7FA] text-[#475569] hover:text-[#172033]"
                )}
              >
                Part {num}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 overflow-x-auto">
            {allQuestionNums.map((num) => {
              const answered = Boolean((answers[num] || "").trim());
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    const partMatch = test.parts.find((p) =>
                      p.blocks.some(
                        (b) =>
                          b.blanks?.some((x) => x.questionNumber === num) ||
                          b.mcqs?.some((x) => x.questionNumber === num) ||
                          b.labels?.some((x) => x.questionNumber === num)
                      )
                    );
                    if (partMatch) setActivePartNum(partMatch.partNumber);
                  }}
                  className={cn(
                    "h-7 min-w-7 rounded border px-1 text-[11px] font-semibold cursor-pointer",
                    answered
                      ? "bg-[#16A36A] text-white border-[#16A36A]"
                      : "bg-white text-[#64748B] border-[#E5EAF1]"
                  )}
                >
                  {num}
                </button>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function IeltsListeningPlayerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA] text-sm text-[#64748B]">
          Loading IELTS Listening Player…
        </div>
      }
    >
      <ListeningPlayerContent />
    </Suspense>
  );
}
