"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from "lucide-react";
import type {
  Batch,
  InstituteConfig,
  Question,
  Test,
  TestAttempt,
  ToastMessage,
  User,
  UserRole,
} from "@/types";
import {
  INITIAL_ATTEMPTS,
  INITIAL_BATCHES,
  INITIAL_INSTITUTE,
  INITIAL_QUESTIONS,
  INITIAL_TESTS,
  INITIAL_USERS,
} from "@/lib/seed-data";
import { buildBrandCssVars } from "@/lib/theme";
import { appendStudentActivity } from "@/lib/platform-store";

const STORAGE_KEY = "quizora_ielts_pte_state_v2";

interface PersistedState {
  institute: InstituteConfig;
  users: User[];
  batches: Batch[];
  questions: Question[];
  tests: Test[];
  attempts: TestAttempt[];
  currentUserId: string | null;
}

interface AppContextValue {
  hydrated: boolean;
  institute: InstituteConfig;
  users: User[];
  batches: Batch[];
  questions: Question[];
  tests: Test[];
  attempts: TestAttempt[];
  currentUser: User | null;
  // Auth
  login: (email: string, role: UserRole, instituteCode?: string) => { ok: boolean; error?: string; user?: User };
  registerStudent: (input: { name: string; email: string; instituteCode: string; batchId?: string }) => { ok: boolean; error?: string; user?: User };
  logout: () => void;
  // Branding
  updateInstitute: (patch: Partial<InstituteConfig>) => void;
  applyInstitutePreset: (preset: InstituteConfig) => void;
  // Student actions
  enrollInTest: (testId: string, studentId?: string) => void;
  submitTestAttempt: (testId: string, answers: Record<string, number | null>, timeTakenSeconds: number) => TestAttempt;
  // Institute CRUD
  addTest: (test: Omit<Test, "id" | "createdAt">) => Test;
  updateTest: (id: string, patch: Partial<Test>) => void;
  deleteTest: (id: string) => void;
  duplicateTest: (id: string) => void;
  addQuestion: (question: Omit<Question, "id" | "createdAt">) => Question;
  updateQuestion: (id: string, patch: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  addStudent: (input: {
    name: string;
    email: string;
    phone?: string;
    rollNumber?: string;
    batchId?: string;
    feeTotal?: number;
    feePaid?: number;
    feeDueDate?: string;
  }) => User;
  updateStudent: (id: string, patch: Partial<User>) => void;
  deleteStudent: (id: string) => void;
  addBatch: (input: { name: string; code: string; subjectFocus: string; schedule: string }) => Batch;
  assignTestToBatch: (testId: string, batchId: string) => void;
  assignTestToStudent: (testId: string, studentId: string) => void;
  // Utility
  resetDemoData: () => void;
  notify: (title: string, description?: string, tone?: ToastMessage["tone"]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("") || "ST";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [institute, setInstitute] = useState<InstituteConfig>(INITIAL_INSTITUTE);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [tests, setTests] = useState<Test[]>(INITIAL_TESTS);
  const [attempts, setAttempts] = useState<TestAttempt[]>(INITIAL_ATTEMPTS);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Hydrate from localStorage safely after mount
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          if (parsed.institute) setInstitute(parsed.institute);
          if (Array.isArray(parsed.users) && parsed.users.length > 0) setUsers(parsed.users);
          if (Array.isArray(parsed.batches)) setBatches(parsed.batches);
          if (Array.isArray(parsed.questions)) setQuestions(parsed.questions);
          if (Array.isArray(parsed.tests)) setTests(parsed.tests);
          if (Array.isArray(parsed.attempts)) setAttempts(parsed.attempts);
          if (parsed.currentUserId !== undefined) setCurrentUserId(parsed.currentUserId);
        }
      } catch {
        // Ignore corrupt storage and fall back to seed data
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Persist changes
  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedState = {
      institute,
      users,
      batches,
      questions,
      tests,
      attempts,
      currentUserId,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [hydrated, institute, users, batches, questions, tests, attempts, currentUserId]);

  // Apply dynamic institute CSS variables on :root
  useEffect(() => {
    const vars = buildBrandCssVars(institute.primaryColor, institute.accentColor);
    const root = document.documentElement;
    Object.entries(vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
  }, [institute.primaryColor, institute.accentColor]);

  const notify = useCallback(
    (title: string, description?: string, tone: ToastMessage["tone"] = "success") => {
      const id = makeId("toast");
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId]
  );

  const login = useCallback(
    (email: string, role: UserRole) => {
      const normalized = email.trim().toLowerCase();
      let found = users.find(
        (u) => u.email.toLowerCase() === normalized && u.role === role
      );
      // Friendly frontend-only demo fallback: pick the default role account if email doesn't match
      if (!found) {
        if (role === "institute") {
          found = users.find((u) => u.role === "institute");
        } else {
          found = users.find((u) => u.role === "student");
        }
      }
      if (!found) {
        return { ok: false, error: "No matching account found for this portal." };
      }
      setCurrentUserId(found.id);
      notify(
        `Welcome back, ${found.name}`,
        role === "institute"
          ? `Signed in to ${institute.name} Admin CMS`
          : `Signed in to ${institute.name} Student Portal`,
        "success"
      );
      return { ok: true, user: found };
    },
    [users, institute.name, notify]
  );

  const registerStudent = useCallback(
    (input: { name: string; email: string; instituteCode: string; batchId?: string }) => {
      const cleanEmail = input.email.trim().toLowerCase();
      if (!input.name.trim() || !cleanEmail) {
        return { ok: false, error: "Please provide your full name and email address." };
      }
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: "An account with this email already exists." };
      }
      const newUser: User = {
        id: makeId("stu"),
        name: input.name.trim(),
        email: cleanEmail,
        role: "student",
        instituteCode: input.instituteCode.trim() || institute.shortCode,
        avatarInitials: getInitials(input.name),
        batchId: input.batchId || batches[0]?.id,
        enrolledTestIds: tests.filter((t) => t.status === "Published" && t.allowSelfEnroll).slice(0, 1).map((t) => t.id),
        joinedAt: new Date().toISOString(),
        status: "active",
        rollNumber: `APX-26-${String(users.filter((u) => u.role === "student").length + 1).padStart(3, "0")}`,
      };
      setUsers((prev) => [newUser, ...prev]);
      if (newUser.batchId) {
        setBatches((prev) =>
          prev.map((b) =>
            b.id === newUser.batchId
              ? { ...b, studentIds: [...b.studentIds, newUser.id] }
              : b
          )
        );
      }
      setCurrentUserId(newUser.id);
      appendStudentActivity({
        instituteCode: newUser.instituteCode,
        studentId: newUser.id,
        studentName: newUser.name,
        studentEmail: newUser.email,
        type: "student_registered",
        title: `New student registered (${newUser.instituteCode})`,
        description: `${newUser.name} joined your institute portal and awaits onboarding verification.`,
      });
      notify("Student account created", `Welcome to ${institute.name}!`, "success");
      return { ok: true, user: newUser };
    },
    [users, batches, tests, institute.shortCode, institute.name, notify]
  );

  const logout = useCallback(() => {
    setCurrentUserId(null);
    notify("Signed out", "Your session has been cleared safely.", "info");
  }, [notify]);

  const updateInstitute = useCallback(
    (patch: Partial<InstituteConfig>) => {
      setInstitute((prev) => ({ ...prev, ...patch }));
      notify("Branding updated", "Your institute theme is now live across all portals.", "success");
    },
    [notify]
  );

  const applyInstitutePreset = useCallback(
    (preset: InstituteConfig) => {
      setInstitute(preset);
      notify(`Switched to ${preset.name}`, "Live white-label theme applied.", "info");
    },
    [notify]
  );

  const enrollInTest = useCallback(
    (testId: string, studentId?: string) => {
      const targetId = studentId || currentUserId || "stu-1";
      const targetTest = tests.find((t) => t.id === testId);
      const stu = users.find((u) => u.id === targetId);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetId && !u.enrolledTestIds.includes(testId)
            ? { ...u, enrolledTestIds: [...u.enrolledTestIds, testId] }
            : u
        )
      );
      if (stu) {
        appendStudentActivity({
          instituteCode: stu.instituteCode || institute.shortCode,
          studentId: stu.id,
          studentName: stu.name,
          studentEmail: stu.email,
          type: "test_enrolled",
          title: `Enrolled in ${targetTest?.title || "a test"}`,
          description: `Automatically assigned to ${stu.instituteCode || institute.shortCode} for tracking.`,
          testId,
        });
      }
      notify(
        "Enrolled successfully",
        targetTest ? `You can now launch "${targetTest.title}".` : "Test added to your dashboard.",
        "success"
      );
    },
    [currentUserId, tests, users, institute.shortCode, notify]
  );

  const submitTestAttempt = useCallback(
    (testId: string, answers: Record<string, number | null>, timeTakenSeconds: number): TestAttempt => {
      const test = tests.find((t) => t.id === testId);
      const student =
        users.find((u) => u.id === currentUserId) ||
        users.find((u) => u.role === "student") ||
        INITIAL_USERS[1];
      const batch = batches.find((b) => b.id === student.batchId);
      const testQuestions = test
        ? test.questionIds
            .map((qid) => questions.find((q) => q.id === qid))
            .filter((q): q is Question => Boolean(q))
        : [];

      let correctCount = 0;
      let wrongCount = 0;
      let skippedCount = 0;
      let rawScore = 0;
      let totalMarks = 0;

      testQuestions.forEach((q) => {
        totalMarks += q.marks;
        const selected = answers[q.id];
        if (selected === null || selected === undefined) {
          skippedCount += 1;
        } else if (selected === q.correctIndex) {
          correctCount += 1;
          rawScore += q.marks;
        } else {
          wrongCount += 1;
          rawScore -= test ? test.negativeMarking : q.negativeMarks;
        }
      });

      const finalScore = Math.max(0, Number(rawScore.toFixed(2)));
      const effectiveTotal = totalMarks || test?.totalMarks || 1;
      const percentage = Number(((finalScore / effectiveTotal) * 100).toFixed(1));
      const passed = percentage >= (test?.passingPercentage ?? 50);

      const attempt: TestAttempt = {
        id: makeId("att"),
        testId,
        studentId: student.id,
        studentName: student.name,
        batchName: batch?.name || "General Batch",
        score: finalScore,
        totalMarks: effectiveTotal,
        percentage,
        correctCount,
        wrongCount,
        skippedCount,
        passed,
        timeTakenSeconds,
        submittedAt: new Date().toISOString(),
        answers,
      };

      setAttempts((prev) => [attempt, ...prev]);
      appendStudentActivity({
        instituteCode: student.instituteCode || institute.shortCode,
        studentId: student.id,
        studentName: student.name,
        studentEmail: student.email,
        type: "test_submitted",
        title: `Submitted ${test?.title || "an assessment"}`,
        description: `Result recorded for institute review: ${finalScore}/${effectiveTotal} (${percentage}%).`,
        testId,
        scoreLabel: `${finalScore}/${effectiveTotal} (${percentage}%)`,
      });
      notify(
        passed ? "Test submitted — Passed!" : "Test submitted",
        `You scored ${finalScore}/${effectiveTotal} (${percentage}%)`,
        passed ? "success" : "info"
      );
      return attempt;
    },
    [tests, users, currentUserId, batches, questions, notify, institute.shortCode]
  );

  const addTest = useCallback(
    (input: Omit<Test, "id" | "createdAt">): Test => {
      const created: Test = {
        ...input,
        id: makeId("test"),
        createdAt: new Date().toISOString(),
      };
      setTests((prev) => [created, ...prev]);
      notify("Test created", `"${created.title}" has been saved.`, "success");
      return created;
    },
    [notify]
  );

  const updateTest = useCallback(
    (id: string, patch: Partial<Test>) => {
      setTests((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
      notify("Test updated", "Changes saved to your CMS catalog.", "success");
    },
    [notify]
  );

  const deleteTest = useCallback(
    (id: string) => {
      setTests((prev) => prev.filter((t) => t.id !== id));
      notify("Test deleted", "Removed from the institute test catalog.", "info");
    },
    [notify]
  );

  const duplicateTest = useCallback(
    (id: string) => {
      const source = tests.find((t) => t.id === id);
      if (!source) return;
      const copy: Test = {
        ...source,
        id: makeId("test"),
        title: `${source.title} (Copy)`,
        code: `${source.code}-C`,
        status: "Draft",
        createdAt: new Date().toISOString(),
      };
      setTests((prev) => [copy, ...prev]);
      notify("Test duplicated", `Created draft "${copy.title}".`, "success");
    },
    [tests, notify]
  );

  const addQuestion = useCallback(
    (input: Omit<Question, "id" | "createdAt">): Question => {
      const created: Question = {
        ...input,
        id: makeId("q"),
        createdAt: new Date().toISOString(),
      };
      setQuestions((prev) => [created, ...prev]);
      notify("Question added", `Added to ${created.subject} question bank.`, "success");
      return created;
    },
    [notify]
  );

  const updateQuestion = useCallback(
    (id: string, patch: Partial<Question>) => {
      setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
      notify("Question updated", "Question bank changes saved.", "success");
    },
    [notify]
  );

  const deleteQuestion = useCallback(
    (id: string) => {
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      setTests((prev) =>
        prev.map((t) => ({
          ...t,
          questionIds: t.questionIds.filter((qid) => qid !== id),
        }))
      );
      notify("Question removed", "Updated affected tests automatically.", "info");
    },
    [notify]
  );

  const addStudent = useCallback(
    (input: {
      name: string;
      email: string;
      phone?: string;
      rollNumber?: string;
      batchId?: string;
      feeTotal?: number;
      feePaid?: number;
      feeDueDate?: string;
    }): User => {
      const newStudent: User = {
        id: makeId("stu"),
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        role: "student",
        instituteCode: institute.shortCode,
        avatarInitials: getInitials(input.name),
        batchId: input.batchId || batches[0]?.id,
        enrolledTestIds: [],
        joinedAt: new Date().toISOString(),
        status: "active",
        phone: input.phone?.trim(),
        rollNumber:
          input.rollNumber?.trim() ||
          `APX-26-${String(users.filter((u) => u.role === "student").length + 1).padStart(3, "0")}`,
        feeTotal: input.feeTotal ?? 250,
        feePaid: input.feePaid ?? 0,
        feeDueDate: input.feeDueDate || "2027-01-15",
      };
      setUsers((prev) => [newStudent, ...prev]);
      if (newStudent.batchId) {
        setBatches((prev) =>
          prev.map((b) =>
            b.id === newStudent.batchId
              ? { ...b, studentIds: [...b.studentIds, newStudent.id] }
              : b
          )
        );
      }
      notify("Student added", `${newStudent.name} is now enrolled in your institute.`, "success");
      return newStudent;
    },
    [institute.shortCode, batches, users, notify]
  );

  const updateStudent = useCallback(
    (id: string, patch: Partial<User>) => {
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)));
      notify("Student updated", "Profile changes saved.", "success");
    },
    [notify]
  );

  const deleteStudent = useCallback(
    (id: string) => {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setBatches((prev) =>
        prev.map((b) => ({
          ...b,
          studentIds: b.studentIds.filter((sid) => sid !== id),
        }))
      );
      notify("Student removed", "Student has been removed from the roster.", "info");
    },
    [notify]
  );

  const addBatch = useCallback(
    (input: { name: string; code: string; subjectFocus: string; schedule: string }): Batch => {
      const created: Batch = {
        id: makeId("batch"),
        ...input,
        studentIds: [],
        assignedTestIds: [],
        createdAt: new Date().toISOString(),
      };
      setBatches((prev) => [created, ...prev]);
      notify("Batch created", `"${created.name}" is ready for student assignments.`, "success");
      return created;
    },
    [notify]
  );

  const assignTestToBatch = useCallback(
    (testId: string, batchId: string) => {
      setTests((prev) =>
        prev.map((t) =>
          t.id === testId && !t.assignedBatchIds.includes(batchId)
            ? { ...t, assignedBatchIds: [...t.assignedBatchIds, batchId] }
            : t
        )
      );
      setBatches((prev) =>
        prev.map((b) =>
          b.id === batchId && !b.assignedTestIds.includes(testId)
            ? { ...b, assignedTestIds: [...b.assignedTestIds, testId] }
            : b
        )
      );
      const batch = batches.find((b) => b.id === batchId);
      notify("Test assigned to batch", batch ? `Assigned to ${batch.name}.` : "Batch updated.", "success");
    },
    [batches, notify]
  );

  const assignTestToStudent = useCallback(
    (testId: string, studentId: string) => {
      setTests((prev) =>
        prev.map((t) =>
          t.id === testId && !t.assignedStudentIds.includes(studentId)
            ? { ...t, assignedStudentIds: [...t.assignedStudentIds, studentId] }
            : t
        )
      );
      setUsers((prev) =>
        prev.map((u) =>
          u.id === studentId && !u.enrolledTestIds.includes(testId)
            ? { ...u, enrolledTestIds: [...u.enrolledTestIds, testId] }
            : u
        )
      );
      notify("Test assigned", "Student can now see and launch this test.", "success");
    },
    [notify]
  );

  const resetDemoData = useCallback(() => {
    setInstitute(INITIAL_INSTITUTE);
    setUsers(INITIAL_USERS);
    setBatches(INITIAL_BATCHES);
    setQuestions(INITIAL_QUESTIONS);
    setTests(INITIAL_TESTS);
    setAttempts(INITIAL_ATTEMPTS);
    setCurrentUserId(null);
    window.localStorage.removeItem(STORAGE_KEY);
    notify("Demo data reset", "Restored default institute, tests, and results.", "info");
  }, [notify]);

  const value = useMemo<AppContextValue>(
    () => ({
      hydrated,
      institute,
      users,
      batches,
      questions,
      tests,
      attempts,
      currentUser,
      login,
      registerStudent,
      logout,
      updateInstitute,
      applyInstitutePreset,
      enrollInTest,
      submitTestAttempt,
      addTest,
      updateTest,
      deleteTest,
      duplicateTest,
      addQuestion,
      updateQuestion,
      deleteQuestion,
      addStudent,
      updateStudent,
      deleteStudent,
      addBatch,
      assignTestToBatch,
      assignTestToStudent,
      resetDemoData,
      notify,
    }),
    [
      hydrated,
      institute,
      users,
      batches,
      questions,
      tests,
      attempts,
      currentUser,
      login,
      registerStudent,
      logout,
      updateInstitute,
      applyInstitutePreset,
      enrollInTest,
      submitTestAttempt,
      addTest,
      updateTest,
      deleteTest,
      duplicateTest,
      addQuestion,
      updateQuestion,
      deleteQuestion,
      addStudent,
      updateStudent,
      deleteStudent,
      addBatch,
      assignTestToBatch,
      assignTestToStudent,
      resetDemoData,
      notify,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto animate-fade-in-up flex items-start gap-3 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-md p-3.5 shadow-xl shadow-slate-900/10"
          >
            {toast.tone === "success" && (
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            )}
            {toast.tone === "info" && (
              <Info className="h-5 w-5 text-[var(--brand)] shrink-0 mt-0.5" />
            )}
            {toast.tone === "warning" && (
              <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            )}
            {toast.tone === "error" && (
              <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-slate-500 mt-0.5">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside <AppProvider>");
  }
  return ctx;
}
