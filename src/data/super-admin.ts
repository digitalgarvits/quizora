export interface SuperAdminInstituteRow {
  id: string;
  name: string;
  code: string;
  domain: string;
  plan: "Starter" | "Growth" | "Enterprise";
  status: "Active" | "Trial" | "Past Due";
  studentsCount: number;
  testsCount: number;
  mrr: number;
  joinedDate: string;
  contactEmail: string;
  brandColor: string;
  logoText: string;
}

export interface PlatformSubscriptionPoint {
  month: string;
  mrr: number;
  institutes: number;
}

export interface PlatformPaymentRow {
  id: string;
  invoice: string;
  institute: string;
  plan: string;
  amount: number;
  date: string;
  status: "Paid" | "Pending" | "Failed";
}

export interface PlatformPlanCard {
  id: string;
  name: "Starter" | "Growth" | "Enterprise";
  priceLabel: string;
  activeInstitutes: number;
  studentLimit: string;
  testLimit: string;
  revenueShare: string;
}

export const SUPER_ADMIN_INSTITUTES: SuperAdminInstituteRow[] = [
  {
    id: "inst-1",
    name: "Global IELTS & PTE Academy",
    code: "GIP2026",
    domain: "global.quizora.com",
    plan: "Growth",
    status: "Active",
    studentsCount: 1240,
    testsCount: 86,
    mrr: 119,
    joinedDate: "15 Jan 2026",
    contactEmail: "exams@globalieltsprep.edu",
    brandColor: "#3157C8",
    logoText: "GI",
  },
  {
    id: "inst-2",
    name: "Crown English Prep Centre",
    code: "CEP2026",
    domain: "crown.quizora.com",
    plan: "Enterprise",
    status: "Active",
    studentsCount: 3480,
    testsCount: 214,
    mrr: 299,
    joinedDate: "10 Feb 2026",
    contactEmail: "portal@crownenglish.org",
    brandColor: "#16A36A",
    logoText: "CE",
  },
  {
    id: "inst-3",
    name: "Bridgeway IELTS Coaching",
    code: "BRW2026",
    domain: "bridgeway.quizora.com",
    plan: "Growth",
    status: "Active",
    studentsCount: 890,
    testsCount: 64,
    mrr: 119,
    joinedDate: "04 Mar 2026",
    contactEmail: "admin@bridgewayielts.in",
    brandColor: "#172033",
    logoText: "BW",
  },
  {
    id: "inst-4",
    name: "BrightBand PTE Studio",
    code: "BBND26",
    domain: "brightband.quizora.com",
    plan: "Starter",
    status: "Trial",
    studentsCount: 142,
    testsCount: 19,
    mrr: 0,
    joinedDate: "11 Dec 2026",
    contactEmail: "hello@brightbandpte.com",
    brandColor: "#E5A12B",
    logoText: "BB",
  },
  {
    id: "inst-5",
    name: "Horizon Study Abroad Prep",
    code: "HSA2026",
    domain: "horizon.quizora.com",
    plan: "Enterprise",
    status: "Active",
    studentsCount: 2610,
    testsCount: 148,
    mrr: 299,
    joinedDate: "22 May 2026",
    contactEmail: "ops@horizonabroad.edu",
    brandColor: "#0F766E",
    logoText: "HS",
  },
  {
    id: "inst-6",
    name: "SpeakRight English Academy",
    code: "SPK2026",
    domain: "speakright.quizora.com",
    plan: "Growth",
    status: "Past Due",
    studentsCount: 515,
    testsCount: 41,
    mrr: 119,
    joinedDate: "08 Aug 2026",
    contactEmail: "accounts@speakright.in",
    brandColor: "#DC5555",
    logoText: "SR",
  },
];

export const PLATFORM_REVENUE_TREND: PlatformSubscriptionPoint[] = [
  { month: "Jul", mrr: 656, institutes: 3 },
  { month: "Aug", mrr: 775, institutes: 4 },
  { month: "Sep", mrr: 836, institutes: 4 },
  { month: "Oct", mrr: 836, institutes: 5 },
  { month: "Nov", mrr: 955, institutes: 5 },
  { month: "Dec", mrr: 955, institutes: 6 },
];

export const PLATFORM_PAYMENTS: PlatformPaymentRow[] = [
  {
    id: "pay-1",
    invoice: "INV-2026-1042",
    institute: "Crown English Prep Centre",
    plan: "Enterprise",
    amount: 299,
    date: "18 Dec 2026",
    status: "Paid",
  },
  {
    id: "pay-2",
    invoice: "INV-2026-1041",
    institute: "Horizon Study Abroad Prep",
    plan: "Enterprise",
    amount: 299,
    date: "16 Dec 2026",
    status: "Paid",
  },
  {
    id: "pay-3",
    invoice: "INV-2026-1040",
    institute: "Global IELTS & PTE Academy",
    plan: "Growth",
    amount: 119,
    date: "15 Dec 2026",
    status: "Paid",
  },
  {
    id: "pay-4",
    invoice: "INV-2026-1039",
    institute: "SpeakRight English Academy",
    plan: "Growth",
    amount: 119,
    date: "12 Dec 2026",
    status: "Failed",
  },
  {
    id: "pay-5",
    invoice: "INV-2026-1038",
    institute: "Bridgeway IELTS Coaching",
    plan: "Growth",
    amount: 119,
    date: "10 Dec 2026",
    status: "Pending",
  },
];

export const PLATFORM_PLANS: PlatformPlanCard[] = [
  {
    id: "plan-starter",
    name: "Starter",
    priceLabel: "$49 / mo",
    activeInstitutes: 1,
    studentLimit: "Up to 100 students",
    testLimit: "IELTS & PTE question banks",
    revenueShare: "5%",
  },
  {
    id: "plan-growth",
    name: "Growth",
    priceLabel: "$119 / mo",
    activeInstitutes: 3,
    studentLimit: "Up to 1,000 students",
    testLimit: "Full test builder & subdomain",
    revenueShare: "31%",
  },
  {
    id: "plan-enterprise",
    name: "Enterprise",
    priceLabel: "$299 / mo",
    activeInstitutes: 2,
    studentLimit: "Unlimited students",
    testLimit: "White-label & SLA",
    revenueShare: "64%",
  },
];
