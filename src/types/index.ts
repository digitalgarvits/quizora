export type UserRole = "student" | "institute";
export * from "./tenant";

export interface InstituteConfig {
  id: string;
  name: string;
  shortCode: string;
  tagline: string;
  description: string;
  logoText: string;
  logoUrl?: string;
  primaryColor: string;
  accentColor: string;
  supportEmail: string;
  phone: string;
  website: string;
  subdomain?: string;
  customDomain?: string;
  domainStatus?: "Not Connected" | "Pending DNS" | "Verified";
  domainVerifiedAt?: string;
  address: string;
  footerText: string;
  welcomeHeadline: string;
  welcomeSubtext: string;
  allowSelfRegistration: boolean;
  showLeaderboard: boolean;
  defaultNegativeMarking: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  instituteCode: string;
  avatarInitials: string;
  batchId?: string;
  enrolledTestIds: string[];
  joinedAt: string;
  status: "active" | "inactive";
  phone?: string;
  rollNumber?: string;
  feeTotal?: number;
  feePaid?: number;
  feeDueDate?: string;
}

export interface Batch {
  id: string;
  name: string;
  code: string;
  subjectFocus: string;
  schedule: string;
  studentIds: string[];
  assignedTestIds: string[];
  createdAt: string;
}

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Question {
  id: string;
  subject: string;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  marks: number;
  negativeMarks: number;
  explanation: string;
  createdAt: string;
}

export type TestStatus = "Published" | "Draft" | "Scheduled" | "Archived";

export interface Test {
  id: string;
  title: string;
  code: string;
  subject: string;
  category: string;
  description: string;
  durationMinutes: number;
  totalMarks: number;
  passingPercentage: number;
  negativeMarking: number;
  difficulty: Difficulty;
  status: TestStatus;
  questionIds: string[];
  assignedBatchIds: string[];
  assignedStudentIds: string[];
  scheduledDate: string;
  dueDate: string;
  shuffleQuestions: boolean;
  showResultImmediately: boolean;
  maxAttempts: number;
  allowSelfEnroll: boolean;
  instructions: string[];
  createdAt: string;
}

export interface TestAnswer {
  questionId: string;
  selectedIndex: number | null;
  markedForReview: boolean;
  visited: boolean;
}

export interface TestAttempt {
  id: string;
  testId: string;
  studentId: string;
  studentName: string;
  batchName: string;
  score: number;
  totalMarks: number;
  percentage: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  passed: boolean;
  timeTakenSeconds: number;
  submittedAt: string;
  answers: Record<string, number | null>;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: "success" | "info" | "warning" | "error";
}
