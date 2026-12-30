import type {
  ManagedInstitute,
  PlatformSubscriptionOrder,
  PlatformTest,
  StudentActivityEvent,
  SubscriptionPlanDef,
  WebsiteSettings,
} from "@/types/platform";
import {
  INITIAL_MANAGED_INSTITUTES,
  INITIAL_PLATFORM_TESTS,
  INITIAL_STUDENT_ACTIVITIES,
  INITIAL_SUBSCRIPTION_ORDERS,
  INITIAL_SUBSCRIPTION_PLANS,
  INITIAL_WEBSITE_SETTINGS,
} from "@/data/platform-seed";

const KEYS = {
  plans: "quizora_saas_plans_v1",
  institutes: "quizora_saas_institutes_v1",
  activities: "quizora_saas_activities_v1",
  orders: "quizora_saas_orders_v1",
  platformTests: "quizora_saas_platform_tests_v1",
  websiteSettings: "quizora_saas_website_settings_v1",
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}

export function loadPlans(): SubscriptionPlanDef[] {
  return readJson<SubscriptionPlanDef[]>(KEYS.plans, INITIAL_SUBSCRIPTION_PLANS);
}

export function savePlans(plans: SubscriptionPlanDef[]): void {
  writeJson(KEYS.plans, plans);
}

export function loadManagedInstitutes(): ManagedInstitute[] {
  return readJson<ManagedInstitute[]>(KEYS.institutes, INITIAL_MANAGED_INSTITUTES);
}

export function saveManagedInstitutes(list: ManagedInstitute[]): void {
  writeJson(KEYS.institutes, list);
}

export function loadActivities(): StudentActivityEvent[] {
  return readJson<StudentActivityEvent[]>(KEYS.activities, INITIAL_STUDENT_ACTIVITIES);
}

export function saveActivities(events: StudentActivityEvent[]): void {
  writeJson(KEYS.activities, events);
}

export function appendStudentActivity(
  event: Omit<StudentActivityEvent, "id" | "status" | "createdAt">
): StudentActivityEvent {
  const created: StudentActivityEvent = {
    ...event,
    id: `sact-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  const next = [created, ...loadActivities()];
  saveActivities(next);
  return created;
}

export function loadOrders(): PlatformSubscriptionOrder[] {
  return readJson<PlatformSubscriptionOrder[]>(KEYS.orders, INITIAL_SUBSCRIPTION_ORDERS);
}

export function saveOrders(orders: PlatformSubscriptionOrder[]): void {
  writeJson(KEYS.orders, orders);
}

export function createSubscriptionOrder(
  input: Omit<PlatformSubscriptionOrder, "id" | "invoice">
): PlatformSubscriptionOrder {
  return {
    ...input,
    id: `ord-${Date.now().toString(36)}`,
    invoice: `INV-2026-${Math.floor(1100 + Math.random() * 899)}`,
  };
}

export function loadPlatformTests(): PlatformTest[] {
  return readJson<PlatformTest[]>(KEYS.platformTests, INITIAL_PLATFORM_TESTS);
}

export function savePlatformTests(tests: PlatformTest[]): void {
  writeJson(KEYS.platformTests, tests);
}

export function makePlatformId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function loadWebsiteSettings(): WebsiteSettings {
  return readJson<WebsiteSettings>(KEYS.websiteSettings, INITIAL_WEBSITE_SETTINGS);
}

export function saveWebsiteSettings(settings: WebsiteSettings): void {
  writeJson(KEYS.websiteSettings, settings);
}

export function syncInstituteBrandingToPlatform(patch: {
  code: string;
  name: string;
  subdomain?: string;
  customDomain?: string;
  domainStatus?: "Not Connected" | "Pending DNS" | "Verified";
  brandColor: string;
  logoText: string;
  logoUrl?: string;
  baseDomain?: string;
}): void {
  const baseDomain = patch.baseDomain || loadWebsiteSettings().baseSubdomainDomain || "quizora.com";
  const list = loadManagedInstitutes();
  const normalizedCode = patch.code.trim().toUpperCase();
  const slug = (patch.subdomain || normalizedCode.toLowerCase()).trim().toLowerCase();
  const updated = list.map((inst) =>
    inst.code.toUpperCase() === normalizedCode
      ? {
          ...inst,
          name: patch.name,
          domain: `${slug}.${baseDomain}`,
          customDomain: patch.customDomain?.trim() || undefined,
          domainStatus: patch.domainStatus || (patch.customDomain?.trim() ? "Pending DNS" : "Not Connected"),
          brandColor: patch.brandColor,
          logoText: patch.logoText,
          logoUrl: patch.logoUrl,
        }
      : inst
  );
  saveManagedInstitutes(updated);
}
