"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import type { Question, TestAttempt } from "@/types";

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function TestRunnerContent() {
  const params = useParams<{ id: string }>();
  const testId = params?.id || "";
  const { tests, questions, submitTestAttempt } = useApp();

  const test = useMemo(() => tests.find((t) => t.id === testId), [tests, testId]);
  const testQuestions = useMemo<Question[]>(() => {
    if (!test) return [];
    return test.questionIds
      .map((qid) => questions.find((q) => q.id === qid))
      .filter((q): q is Question => Boolean(q));
  }, [test, questions]);

  const totalDurationSeconds = (test?.durationMinutes || 10) * 60;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState<TestAttempt | null>(null);

  const secondsLeft = Math.max(0, totalDurationSeconds - elapsedSeconds);
  const submittedRef = useRef(false);

  const goToQuestion = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(testQuestions.length - 1, index));
      const target = testQuestions[clamped];
      if (target) {
        setVisited((prev) => (prev[target.id] ? prev : { ...prev, [target.id]: true }));
      }
      setCurrentIndex(clamped);
    },
    [testQuestions]
  );

  const finalizeSubmit = useCallback(() => {
    if (!test || submittedRef.current) return;
    submittedRef.current = true;
    const elapsed = Math.max(1, elapsedSeconds);
    const attempt = submitTestAttempt(test.id, answers, elapsed);
    setResult(attempt);
    setConfirmOpen(false);
  }, [test, elapsedSeconds, answers, submitTestAttempt]);

  // Live countdown ticker
  useEffect(() => {
    if (!test || result) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= test.durationMinutes * 60) {
          window.clearInterval(id);
          return test.durationMinutes * 60;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [test, result]);

  // Auto-submit when timer reaches 0 (scheduled in callback to keep effect clean)
  useEffect(() => {
    if (test && !result && elapsedSeconds >= totalDurationSeconds && !submittedRef.current) {
      const t = window.setTimeout(() => finalizeSubmit(), 0);
      return () => window.clearTimeout(t);
    }
  }, [elapsedSeconds, totalDurationSeconds, test, result, finalizeSubmit]);

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto mb-3" />
          <h1 className="text-lg font-bold text-slate-900">Test not found</h1>
          <p className="text-sm text-slate-500 mt-1">
            This assessment may have been removed or unpublished.
          </p>
          <Link
            href="/student/tests"
            className="btn-brand mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            Back to Test Catalog
          </Link>
        </div>
      </div>
    );
  }

  const currentQuestion = testQuestions[currentIndex];
  const answeredCount = testQuestions.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] !== null
  ).length;
  const markedCount = testQuestions.filter((q) => marked[q.id]).length;
  const unansweredCount = testQuestions.length - answeredCount;
  const lowTime = secondsLeft <= 60;

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleClear = () => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: null }));
  };

  const handleToggleReview = () => {
    if (!currentQuestion) return;
    setMarked((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }));
  };

  // Result View after submission
  if (result) {
    return (
      <div className="min-h-screen bg-slate-50 py-10 px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-900/5">
            <div
              className={`h-16 w-16 rounded-2xl mx-auto flex items-center justify-center mb-4 ${
                result.passed ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
              }`}
            >
              <Award className="h-8 w-8" />
            </div>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                result.passed ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
              }`}
            >
              {result.passed ? "Assessment Passed" : "Keep Practicing"}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              {test.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Submitted in {Math.floor(result.timeTakenSeconds / 60)}m{" "}
              {result.timeTakenSeconds % 60}s
            </p>

            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                <p className="text-[11px] font-semibold uppercase text-slate-400">Final Score</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {result.score}/{result.totalMarks}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                <p className="text-[11px] font-semibold uppercase text-slate-400">Percentage</p>
                <p className="text-2xl font-bold text-[var(--brand)] mt-1">{result.percentage}%</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200/70 p-4">
                <p className="text-[11px] font-semibold uppercase text-emerald-600">Correct</p>
                <p className="text-2xl font-bold text-emerald-700 mt-1">{result.correctCount}</p>
              </div>
              <div className="rounded-2xl bg-rose-50 border border-rose-200/70 p-4">
                <p className="text-[11px] font-semibold uppercase text-rose-600">Wrong</p>
                <p className="text-2xl font-bold text-rose-700 mt-1">{result.wrongCount}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/student/results"
                className="btn-brand rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                View All Results
              </Link>
              <Link
                href="/student/tests"
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back to Catalog
              </Link>
            </div>
          </div>

          {/* Instant Answer Key */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Detailed Answer Review</h2>
            {testQuestions.map((q, idx) => {
              const selected = result.answers[q.id] ?? null;
              const isCorrect = selected === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      Q{idx + 1}. {q.prompt}
                    </p>
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const right = oIdx === q.correctIndex;
                      const picked = oIdx === selected;
                      return (
                        <div
                          key={oIdx}
                          className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                            right
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                              : picked && !right
                              ? "border-rose-300 bg-rose-50 text-rose-800"
                              : "border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          <span className="font-bold mr-1.5">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-600 bg-white rounded-lg border border-slate-100 p-2.5">
                    <span className="font-semibold text-slate-800">Explanation: </span>
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Exam Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <BrandLogo size="sm" />
            <div className="hidden sm:block border-l border-slate-200 pl-4 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{test.title}</p>
              <p className="text-[11px] text-slate-500">
                {test.code} · {test.subject} · {test.totalMarks} marks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-sm font-bold ${
                lowTime
                  ? "border-rose-300 bg-rose-50 text-rose-700 animate-pulse"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatClock(secondsLeft)}
            </div>
            <button
              onClick={() => setConfirmOpen(true)}
              className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Submit Test</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-6 grid lg:grid-cols-12 gap-6">
        {/* Question Card */}
        <section className="lg:col-span-8 flex flex-col">
          {currentQuestion ? (
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <span className="badge-brand rounded-full px-3 py-1 text-xs font-semibold">
                  Question {currentIndex + 1} of {testQuestions.length}
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-semibold text-emerald-700">
                    +{currentQuestion.marks} marks
                  </span>
                  <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 font-medium text-slate-600">
                    {test.negativeMarking > 0 ? `-${test.negativeMarking} wrong` : "No penalty"}
                  </span>
                </div>
              </div>

              <h2 className="mt-6 text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
                {currentQuestion.prompt}
              </h2>

              <div className="mt-6 space-y-3 flex-1">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = answers[currentQuestion.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left flex items-center gap-3.5 rounded-xl border-2 px-4 py-3.5 transition-all ${
                        isSelected
                          ? "border-[var(--brand)] bg-[var(--brand-softer)] shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                      }`}
                    >
                      <span
                        className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[var(--brand)] text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium text-slate-800">
                        {opt}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action Controls */}
              <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleReview}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      marked[currentQuestion.id]
                        ? "border-amber-300 bg-amber-50 text-amber-800"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    {marked[currentQuestion.id] ? "Marked" : "Mark for Review"}
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => goToQuestion(currentIndex - 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  {currentIndex < testQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => goToQuestion(currentIndex + 1)}
                      className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      Save & Next
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmOpen(true)}
                      className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      Finish & Submit
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              No questions are attached to this test yet.
            </div>
          )}
        </section>

        {/* Question Palette Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Question Palette</h3>
            <div className="grid grid-cols-5 gap-2">
              {testQuestions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined && answers[q.id] !== null;
                const isMarked = Boolean(marked[q.id]);
                const isVisited = Boolean(visited[q.id]) || idx === currentIndex;
                const isCurrent = idx === currentIndex;

                let paletteStyle = "bg-slate-100 text-slate-600 border-slate-200";
                if (isMarked) {
                  paletteStyle = "bg-amber-100 text-amber-800 border-amber-300";
                } else if (isAnswered) {
                  paletteStyle = "bg-emerald-500 text-white border-emerald-600";
                } else if (isVisited) {
                  paletteStyle = "bg-rose-50 text-rose-700 border-rose-200";
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`h-10 rounded-xl border text-xs font-bold transition-all ${paletteStyle} ${
                      isCurrent ? "ring-2 ring-[var(--brand)] ring-offset-2" : ""
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <span className="h-3 w-3 rounded bg-emerald-500 shrink-0" />
                Answered ({answeredCount})
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="h-3 w-3 rounded bg-amber-300 shrink-0" />
                Review ({markedCount})
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="h-3 w-3 rounded bg-rose-200 shrink-0" />
                Unanswered ({unansweredCount})
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="h-3 w-3 rounded bg-slate-200 shrink-0" />
                Not Visited
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-1.5">
                <span>Completion</span>
                <span>
                  {testQuestions.length
                    ? Math.round((answeredCount / testQuestions.length) * 100)
                    : 0}
                  %
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${
                      testQuestions.length ? (answeredCount / testQuestions.length) * 100 : 0
                    }%`,
                    backgroundColor: "var(--brand)",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Quick Rules
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {test.instructions.map((ins, i) => (
                <li key={i}>• {ins}</li>
              ))}
            </ul>
          </div>
        </aside>
      </main>

      {/* Confirm Submit Modal */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Submit Assessment?"
        description="Once submitted, your answers are locked and graded immediately."
        size="sm"
        footer={
          <>
            <button
              onClick={() => setConfirmOpen(false)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Keep Reviewing
            </button>
            <button
              onClick={finalizeSubmit}
              className="btn-brand rounded-xl px-5 py-2 text-sm font-semibold"
            >
              Yes, Submit Now
            </button>
          </>
        }
      >
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
            <p className="text-2xl font-bold text-emerald-700">{answeredCount}</p>
            <p className="text-[11px] font-medium text-emerald-700">Answered</p>
          </div>
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
            <p className="text-2xl font-bold text-rose-700">{unansweredCount}</p>
            <p className="text-[11px] font-medium text-rose-700">Skipped</p>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3">
            <p className="text-2xl font-bold text-amber-700">{markedCount}</p>
            <p className="text-[11px] font-medium text-amber-700">In Review</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function TestRunnerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading exam environment…
        </div>
      }
    >
      <TestRunnerContent />
    </Suspense>
  );
}
