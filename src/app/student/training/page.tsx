"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Headphones,
  Mic,
  PenTool,
  PlayCircle,
} from "lucide-react";
import { StudentShell } from "@/components/student-dashboard/StudentShell";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

type ExamTrack = "IELTS Academic" | "IELTS General" | "PTE Academic";

interface TrainingLesson {
  id: string;
  track: ExamTrack;
  module: "Listening" | "Reading" | "Writing" | "Speaking";
  title: string;
  summary: string;
  duration: string;
  practiceHref: string;
}

const TRAINING_LESSONS: TrainingLesson[] = [
  {
    id: "tr-ia-l1",
    track: "IELTS Academic",
    module: "Listening",
    title: "Form Completion & Map Labelling Mastery",
    summary: "Learn signposting cues, spelling accuracy rules, and directional phrases for Parts 1 & 2.",
    duration: "25 min",
    practiceHref: "/student/listening/ielts-listen-cam-style-1",
  },
  {
    id: "tr-ia-r1",
    track: "IELTS Academic",
    module: "Reading",
    title: "True / False / Not Given & Matching Headings",
    summary: "Timed skimming and scanning drills to finish three academic passages in 60 minutes.",
    duration: "35 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-ia-w1",
    track: "IELTS Academic",
    module: "Writing",
    title: "Task 1 Charts & Task 2 Essay Structure",
    summary: "Clear overview paragraphs, trend comparisons, and cohesive argument frameworks.",
    duration: "40 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-ia-s1",
    track: "IELTS Academic",
    module: "Speaking",
    title: "Part 2 Cue Cards & Fluency Connectors",
    summary: "Use the 1-minute prep sheet effectively and sustain natural 2-minute answers.",
    duration: "20 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-ig-l1",
    track: "IELTS General",
    module: "Listening",
    title: "Everyday Conversations & Workplace Audio",
    summary: "Identify distractors, phone numbers, dates, and correction clues with confidence.",
    duration: "20 min",
    practiceHref: "/student/listening/ielts-listen-cam-style-1",
  },
  {
    id: "tr-ig-r1",
    track: "IELTS General",
    module: "Reading",
    title: "Notices, Guides & Workplace Policies",
    summary: "Fast scanning tactics for Sections 1 & 2 to bank high scores before Passage 3.",
    duration: "30 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-ig-w1",
    track: "IELTS General",
    module: "Writing",
    title: "Formal, Semi-Formal & Informal Letter Tone",
    summary: "Opening salutations, bullet coverage, and sign-off conventions for GT Writing Task 1.",
    duration: "25 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-pte-s1",
    track: "PTE Academic",
    module: "Speaking",
    title: "Read Aloud, Repeat Sentence & Describe Image",
    summary: "Oral fluency pacing, stress timing, and reusable templates for high speaking scores.",
    duration: "30 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-pte-w1",
    track: "PTE Academic",
    module: "Writing",
    title: "Summarize Written Text & Write Essay",
    summary: "Craft concise single-sentence summaries (5–75 words) and 20-minute structured essays.",
    duration: "30 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-pte-r1",
    track: "PTE Academic",
    module: "Reading",
    title: "Fill in the Blanks & Re-order Paragraphs",
    summary: "Collocation awareness, pronoun tracking, and paragraph flow strategies.",
    duration: "25 min",
    practiceHref: "/student/tests",
  },
  {
    id: "tr-pte-l1",
    track: "PTE Academic",
    module: "Listening",
    title: "Summarize Spoken Text & Write From Dictation",
    summary: "High-weight listening drills focusing on note-taking shorthand and exact spelling.",
    duration: "30 min",
    practiceHref: "/student/tests",
  },
];

const MODULE_ICON = {
  Listening: Headphones,
  Reading: BookOpen,
  Writing: PenTool,
  Speaking: Mic,
};

const STORAGE_KEY = "quizora_student_training_done_v1";

export default function StudentTrainingPage() {
  const { notify } = useApp();
  const [track, setTrack] = useState<ExamTrack>("IELTS Academic");
  const [completed, setCompleted] = useState<string[]>(["tr-ia-l1"]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) setCompleted(JSON.parse(raw) as string[]);
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const toggleLesson = (lesson: TrainingLesson) => {
    setCompleted((prev) => {
      const next = prev.includes(lesson.id)
        ? prev.filter((x) => x !== lesson.id)
        : [...prev, lesson.id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      notify(
        next.includes(lesson.id) ? "Lesson completed" : "Marked incomplete",
        lesson.title,
        next.includes(lesson.id) ? "success" : "info"
      );
      return next;
    });
  };

  const trackLessons = TRAINING_LESSONS.filter((l) => l.track === track);
  const doneInTrack = trackLessons.filter((l) => completed.includes(l.id)).length;
  const pct = trackLessons.length ? Math.round((doneInTrack / trackLessons.length) * 100) : 0;

  return (
    <StudentShell
      activeKey="training"
      title="Training"
      subtitle="Structured IELTS & PTE skill guides with progress tracking and direct mock links"
    >
      <div className="space-y-5">
        {/* Track Selector + Progress */}
        <div className="rounded-xl border border-[#E5EAF1] bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(["IELTS Academic", "IELTS General", "PTE Academic"] as ExamTrack[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTrack(t)}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors",
                  track === t
                    ? "bg-[#3157C8] text-white border-[#3157C8]"
                    : "bg-[#F8FAFC] text-[#475569] border-[#E5EAF1] hover:bg-[#EFF3FC]"
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="min-w-[200px]">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#64748B]">{track} Progress</span>
              <span className="font-semibold text-[#0B1F4D] tabular-nums">
                {doneInTrack}/{trackLessons.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#E5EAF1] overflow-hidden">
              <div
                className="h-full bg-[#16A36A] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {trackLessons.map((lesson) => {
            const Icon = MODULE_ICON[lesson.module];
            const isDone = completed.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className={cn(
                  "rounded-xl border bg-white p-5 flex flex-col justify-between gap-4 transition-colors",
                  isDone ? "border-emerald-200 bg-[#ECFDF5]/30" : "border-[#E5EAF1]"
                )}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#EFF3FC] px-2.5 py-1 text-[11px] font-semibold text-[#3157C8]">
                      <Icon className="h-3.5 w-3.5" />
                      {lesson.module}
                    </span>
                    <span className="text-[11px] font-medium text-[#64748B]">{lesson.duration}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1F4D]">{lesson.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{lesson.summary}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E5EAF1]">
                  <button
                    type="button"
                    onClick={() => toggleLesson(lesson)}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer",
                      isDone ? "text-[#16A36A]" : "text-[#475569] hover:text-[#172033]"
                    )}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#94A3B8]" />
                    )}
                    {isDone ? "Completed" : "Mark Complete"}
                  </button>
                  <Link
                    href={lesson.practiceHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#3157C8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2646A8]"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    Practice Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StudentShell>
  );
}
