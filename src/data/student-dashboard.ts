import type { Difficulty } from "@/types";

export interface StudentProfile {
  name: string;
  email: string;
  initials: string;
  batch: string;
  rollNumber: string;
}

export interface BannerSlide {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaTarget: string;
}

export interface PopularTestItem {
  id: string;
  title: string;
  subject: string;
  category:
    | "listening"
    | "reading"
    | "writing"
    | "speaking"
    | "ielts-mock"
    | "pte-mock";
  questionsCount: number;
  durationMinutes: number;
  enrolledCount: number;
  difficulty: Difficulty;
  readinessPercent: number;
  dateLabel: string;
  accentHex: string;
  softBg: string;
}

export interface UpcomingExamItem {
  id: string;
  title: string;
  dateLabel: string;
  durationMinutes: number;
  progressPercent: number;
  status: "in-progress" | "available" | "scheduled";
  actionLabel: "Continue" | "Start Test";
  linkedTestId: string;
}

export interface RecentActivityItem {
  id: string;
  testName: string;
  subject: string;
  marks: string;
  percentage: number;
  date: string;
  status: "Passed" | "Needs Review";
}

export interface PerformanceStatItem {
  id: string;
  label: string;
  value: string;
  helper: string;
}

export interface RecentScoreBar {
  name: string;
  score: number;
  average: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  unread: boolean;
}

export const STUDENT_PROFILE: StudentProfile = {
  name: "Rahul Sharma",
  email: "rahul@student.quizora.app",
  initials: "RS",
  batch: "IELTS Academic Morning A",
  rollNumber: "QZ-26-001",
};

export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: "slide-1",
    eyebrow: "Global IELTS & PTE Academy · GIP2026",
    heading: "Welcome back, Rahul!",
    description:
      "Ready to improve your IELTS Band and PTE Academic score today?",
    ctaLabel: "Explore Available Tests",
    ctaTarget: "#popular-tests",
  },
  {
    id: "slide-2",
    eyebrow: "Weekly Mock Series",
    heading: "Two IELTS & PTE mocks queued",
    description:
      "Finish your Listening sectional and PTE Speaking sprint before Sunday to keep your streak on track.",
    ctaLabel: "View Upcoming Exams",
    ctaTarget: "#upcoming-exams",
  },
];

export const POPULAR_TESTS: PopularTestItem[] = [
  {
    id: "pt-ielts-l",
    title: "IELTS Listening Sectional Test",
    subject: "IELTS Academic",
    category: "listening",
    questionsCount: 40,
    durationMinutes: 30,
    enrolledCount: 1420,
    difficulty: "Easy",
    readinessPercent: 82,
    dateLabel: "24 Dec 2026",
    accentHex: "#3157C8",
    softBg: "#EFF3FC",
  },
  {
    id: "pt-ielts-r",
    title: "IELTS Academic Reading Mock",
    subject: "IELTS Reading",
    category: "reading",
    questionsCount: 40,
    durationMinutes: 60,
    enrolledCount: 1185,
    difficulty: "Hard",
    readinessPercent: 71,
    dateLabel: "26 Dec 2026",
    accentHex: "#172033",
    softBg: "#EEF2F6",
  },
  {
    id: "pt-ielts-w",
    title: "IELTS Writing Task 1 & Task 2",
    subject: "IELTS Writing",
    category: "writing",
    questionsCount: 2,
    durationMinutes: 60,
    enrolledCount: 980,
    difficulty: "Medium",
    readinessPercent: 68,
    dateLabel: "27 Dec 2026",
    accentHex: "#E5A12B",
    softBg: "#FFFBEB",
  },
  {
    id: "pt-ielts-s",
    title: "IELTS Speaking Cue Card Practice",
    subject: "IELTS Speaking",
    category: "speaking",
    questionsCount: 12,
    durationMinutes: 15,
    enrolledCount: 1290,
    difficulty: "Easy",
    readinessPercent: 84,
    dateLabel: "28 Dec 2026",
    accentHex: "#16A36A",
    softBg: "#ECFDF5",
  },
  {
    id: "pt-pte-sw",
    title: "PTE Speaking: Read Aloud & RS",
    subject: "PTE Academic",
    category: "pte-mock",
    questionsCount: 25,
    durationMinutes: 35,
    enrolledCount: 1060,
    difficulty: "Medium",
    readinessPercent: 75,
    dateLabel: "29 Dec 2026",
    accentHex: "#3157C8",
    softBg: "#EFF3FC",
  },
  {
    id: "pt-ielts-full",
    title: "IELTS General Training Full Mock",
    subject: "IELTS General",
    category: "ielts-mock",
    questionsCount: 80,
    durationMinutes: 150,
    enrolledCount: 890,
    difficulty: "Hard",
    readinessPercent: 66,
    dateLabel: "30 Dec 2026",
    accentHex: "#16A36A",
    softBg: "#ECFDF5",
  },
];

export const UPCOMING_EXAMS: UpcomingExamItem[] = [
  {
    id: "up-1",
    title: "IELTS Academic Full Mock #01",
    dateLabel: "23 Dec 2026 · 10:00 AM",
    durationMinutes: 15,
    progressPercent: 72,
    status: "in-progress",
    actionLabel: "Continue",
    linkedTestId: "test-1",
  },
  {
    id: "up-2",
    title: "IELTS Listening & Reading Drill",
    dateLabel: "25 Dec 2026 · 02:30 PM",
    durationMinutes: 12,
    progressPercent: 30,
    status: "in-progress",
    actionLabel: "Continue",
    linkedTestId: "test-2",
  },
  {
    id: "up-3",
    title: "PTE Speaking & Writing Mock",
    dateLabel: "28 Dec 2026 · 09:00 AM",
    durationMinutes: 10,
    progressPercent: 0,
    status: "available",
    actionLabel: "Start Test",
    linkedTestId: "test-3",
  },
];

export const RECENT_ACTIVITY_ROWS: RecentActivityItem[] = [
  {
    id: "act-1",
    testName: "IELTS Listening Sectional #04",
    subject: "IELTS Listening",
    marks: "34 / 40",
    percentage: 85,
    date: "20 Dec 2026",
    status: "Passed",
  },
  {
    id: "act-2",
    testName: "PTE Academic Read Aloud Set",
    subject: "PTE Speaking",
    marks: "3 / 4",
    percentage: 75,
    date: "18 Dec 2026",
    status: "Passed",
  },
  {
    id: "act-3",
    testName: "IELTS Academic Full Mock #01",
    subject: "IELTS Academic",
    marks: "7 / 8",
    percentage: 88,
    date: "16 Dec 2026",
    status: "Passed",
  },
  {
    id: "act-4",
    testName: "PTE Reading & Listening Drill",
    subject: "PTE Listening",
    marks: "1.5 / 4",
    percentage: 38,
    date: "14 Dec 2026",
    status: "Needs Review",
  },
];

export const PERFORMANCE_STATS: PerformanceStatItem[] = [
  {
    id: "stat-attempted",
    label: "Tests Attempted",
    value: "24",
    helper: "+4 this month",
  },
  {
    id: "stat-avg",
    label: "Average Score",
    value: "78.4%",
    helper: "+5.2% vs last month",
  },
  {
    id: "stat-best",
    label: "Best Band / Score",
    value: "88%",
    helper: "IELTS Listening",
  },
  {
    id: "stat-time",
    label: "Total Study Time",
    value: "42.5h",
    helper: "12.4h this week",
  },
];

export const RECENT_SCORE_CHART_DATA: RecentScoreBar[] = [
  { name: "Listening", score: 85, average: 70 },
  { name: "Reading", score: 74, average: 64 },
  { name: "Writing", score: 69, average: 62 },
  { name: "Speaking", score: 82, average: 68 },
  { name: "PTE", score: 78, average: 66 },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "PTE Mock Test Released",
    description: "New PTE Academic Speaking & Writing mock is now open for enrollment.",
    timeAgo: "12m ago",
    unread: true,
  },
  {
    id: "notif-2",
    title: "IELTS Listening In Progress",
    description: "You have 28% remaining in IELTS Academic Full Mock #01.",
    timeAgo: "2h ago",
    unread: true,
  },
  {
    id: "notif-3",
    title: "Scorecard Published",
    description: "IELTS Listening Sectional #04 result: 85% accuracy.",
    timeAgo: "1d ago",
    unread: false,
  },
];
