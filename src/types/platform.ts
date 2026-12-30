export type SaaSRole = "owner" | "admin" | "user";

export interface SubscriptionPlanDef {
  id: string;
  name: string;
  priceMonthly: number;
  maxStudents: number;
  maxTests: number;
  customSubdomain: boolean;
  customDomainAllowed?: boolean;
  analyticsExportsAllowed?: boolean;
  features: string[];
  status: "Active" | "Archived";
  createdAt: string;
}

export interface ManagedInstitute {
  id: string;
  name: string;
  code: string;
  domain: string;
  customDomain?: string;
  domainStatus?: "Not Connected" | "Pending DNS" | "Verified";
  ownerEmail: string;
  planId: string;
  status: "Pending Approval" | "Active" | "Trial" | "Past Due" | "Suspended" | "Rejected";
  studentsCount: number;
  testsCount: number;
  brandColor: string;
  logoText: string;
  logoUrl?: string;
  joinedDate: string;
}

export type StudentActivityType =
  | "complaint"
  | "test_enrolled"
  | "test_submitted"
  | "student_registered"
  | "support_request";

export interface StudentActivityEvent {
  id: string;
  instituteCode: string; // Automatically routed to this institute
  studentId: string;
  studentName: string;
  studentEmail: string;
  type: StudentActivityType;
  title: string;
  description: string;
  testId?: string;
  scoreLabel?: string;
  status: "Pending" | "Resolved";
  resolutionNote?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface PlatformSubscriptionOrder {
  id: string;
  invoice: string;
  instituteCode: string;
  instituteName: string;
  planId: string;
  planName: string;
  amount: number;
  status: "Paid" | "Pending" | "Failed";
  date: string;
}

export type PlatformTestExam = "IELTS Academic" | "IELTS General Training" | "PTE Academic";
export type PlatformTestModule = "Full Mock" | "Listening" | "Reading" | "Writing" | "Speaking";

export interface PlatformTest {
  id: string;
  code: string;
  title: string;
  exam: PlatformTestExam;
  module: PlatformTestModule;
  difficulty: "Easy" | "Medium" | "Hard";
  durationMinutes: number;
  questionsCount: number;
  totalMarks: number;
  description: string;
  assignedInstituteCodes: string[]; // empty = unassigned, or list of partner codes
  status: "Published" | "Draft";
  createdAt: string;
}

export interface WebsiteSettings {
  siteName: string;
  tagline: string;
  announcementEnabled: boolean;
  announcementText: string;
  heroHeadline: string;
  heroSubheadline: string;
  supportEmail: string;
  supportPhone: string;
  officeAddress: string;
  footerCopyright: string;
  baseSubdomainDomain: string; // e.g. "quizora.com"
  cnameTarget: string; // e.g. "cname.quizora.com"
  allowInstituteSignup: boolean;
  maintenanceMode: boolean;
}
