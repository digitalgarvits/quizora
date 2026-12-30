import type { TenantConfig } from "@/types/tenant";

/**
 * Dummy multi-tenant IELTS & PTE coaching institute configurations.
 */
export const DUMMY_TENANTS: TenantConfig[] = [
  {
    id: "tenant-global-ielts",
    slug: "global-ielts-pte",
    name: "Global IELTS & PTE Academy",
    shortCode: "GIP2026",
    domain: "global.quizora.com",
    description:
      "Specialised IELTS Academic, IELTS General Training, and PTE Academic coaching institute with daily sectional mocks.",
    status: "active",
    plan: "Growth",
    branding: {
      logoText: "GI",
      primaryColor: "#3157C8",
      secondaryColor: "#172033",
      accentColor: "#2646A8",
      tagline: "Focused Band & Score Preparation.",
    },
    contact: {
      email: "admissions@globalieltsprep.edu",
      phone: "+91 98765 43210",
      website: "https://globalieltsprep.edu",
      address: "42 Park Avenue, Sector 17, Chandigarh 160017",
    },
    features: {
      selfEnrollment: true,
      liveProctoring: false,
      customDomain: true,
      leaderboard: true,
      negativeMarking: false,
      csvReports: true,
    },
    limits: {
      maxStudents: 1500,
      maxTests: 250,
      maxQuestions: 10000,
      maxAdmins: 10,
    },
    createdAt: "2026-01-15T09:00:00Z",
  },
  {
    id: "tenant-crown-english",
    slug: "crown-english",
    name: "Crown English Prep Centre",
    shortCode: "CEP2026",
    domain: "crown.quizora.com",
    description:
      "Dedicated PTE Academic & IELTS training centre offering full-length timed mock exams and structured skill feedback.",
    status: "active",
    plan: "Enterprise",
    branding: {
      logoText: "CE",
      primaryColor: "#16A36A",
      secondaryColor: "#172033",
      accentColor: "#0F766E",
      tagline: "Real Exam Practice for Global Mobility.",
    },
    contact: {
      email: "portal@crownenglish.org",
      phone: "+91 98111 22334",
      website: "https://crownenglish.org",
      address: "18 Connaught Enclave, New Delhi 110001",
    },
    features: {
      selfEnrollment: true,
      liveProctoring: true,
      customDomain: true,
      leaderboard: true,
      negativeMarking: false,
      csvReports: true,
    },
    limits: {
      maxStudents: 10000,
      maxTests: 1000,
      maxQuestions: 50000,
      maxAdmins: 40,
    },
    createdAt: "2026-02-10T11:30:00Z",
  },
];

export const DEFAULT_TENANT: TenantConfig = DUMMY_TENANTS[0];

export function getTenantBySlug(slug: string): TenantConfig | undefined {
  return DUMMY_TENANTS.find((t) => t.slug === slug);
}

export function getTenantByCode(code: string): TenantConfig | undefined {
  const normalized = code.trim().toUpperCase();
  return DUMMY_TENANTS.find((t) => t.shortCode === normalized);
}
