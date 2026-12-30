export type PortalRole = "public" | "student" | "institute" | "super-admin";

export type SubscriptionPlan = "Starter" | "Growth" | "Enterprise";

export interface TenantBranding {
  logoText: string;
  logoUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  tagline: string;
}

export interface TenantFeatures {
  selfEnrollment: boolean;
  liveProctoring: boolean;
  customDomain: boolean;
  leaderboard: boolean;
  negativeMarking: boolean;
  csvReports: boolean;
}

export interface TenantLimits {
  maxStudents: number;
  maxTests: number;
  maxQuestions: number;
  maxAdmins: number;
}

export interface TenantConfig {
  id: string;
  slug: string;
  name: string;
  shortCode: string;
  domain: string;
  description: string;
  status: "active" | "trial" | "suspended";
  plan: SubscriptionPlan;
  branding: TenantBranding;
  contact: {
    email: string;
    phone: string;
    website: string;
    address: string;
  };
  features: TenantFeatures;
  limits: TenantLimits;
  createdAt: string;
}
