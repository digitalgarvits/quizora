export interface NavConfigItem {
  label: string;
  href: string;
  icon:
    | "dashboard"
    | "tests"
    | "results"
    | "profile"
    | "questions"
    | "students"
    | "batches"
    | "assignments"
    | "branding"
    | "settings"
    | "tenants"
    | "billing"
    | "plans"
    | "payments"
    | "analytics"
    | "shield";
}

export const PUBLIC_NAV_ITEMS: Array<{ label: string; href: string }> = [
  { label: "IELTS", href: "/ielts" },
  { label: "PTE", href: "/pte" },
  { label: "Features", href: "/features" },
  { label: "For Institutes", href: "/for-institutes" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const STUDENT_NAV_ITEMS: NavConfigItem[] = [
  { label: "Dashboard", href: "/student", icon: "dashboard" },
  { label: "Explore Tests", href: "/student/tests", icon: "tests" },
  { label: "My Results", href: "/student/results", icon: "results" },
  { label: "Profile", href: "/student", icon: "profile" },
];

export const INSTITUTE_NAV_ITEMS: NavConfigItem[] = [
  { label: "Dashboard", href: "/institute", icon: "dashboard" },
  { label: "Students", href: "/institute/students", icon: "students" },
  { label: "Batches", href: "/institute/students", icon: "batches" },
  { label: "Question Bank", href: "/institute/questions", icon: "questions" },
  { label: "Tests", href: "/institute/tests", icon: "tests" },
  { label: "Assignments", href: "/institute/students", icon: "assignments" },
  { label: "Results", href: "/institute/results", icon: "results" },
  { label: "Analytics", href: "/institute/results", icon: "analytics" },
  { label: "Settings", href: "/institute/branding", icon: "settings" },
];

export const SUPER_ADMIN_NAV_ITEMS: NavConfigItem[] = [
  { label: "Overview", href: "/super-admin", icon: "dashboard" },
  { label: "Institutes", href: "/super-admin#institutes", icon: "tenants" },
  { label: "Subscriptions", href: "/super-admin#subscriptions", icon: "billing" },
  { label: "Plans", href: "/super-admin#plans", icon: "plans" },
  { label: "Payments", href: "/super-admin#payments", icon: "payments" },
  { label: "Reports", href: "/super-admin#reports", icon: "analytics" },
  { label: "Settings", href: "/super-admin#settings", icon: "settings" },
];
