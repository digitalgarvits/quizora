"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import {
  PerformanceStatsPanel,
  PopularTestCard,
  PromoBanner,
  StudentSidebar,
  StudentTopHeader,
  UpcomingExamCard,
  type StudentMenuKey,
} from "@/components/student-dashboard";
import { useApp } from "@/context/AppContext";
import {
  BANNER_SLIDES,
  INITIAL_NOTIFICATIONS,
  PERFORMANCE_STATS,
  POPULAR_TESTS,
  RECENT_ACTIVITY_ROWS,
  RECENT_SCORE_CHART_DATA,
  STUDENT_PROFILE,
  UPCOMING_EXAMS,
  type NotificationItem,
  type PopularTestItem,
  type UpcomingExamItem,
} from "@/data/student-dashboard";
import { cn } from "@/lib/utils";

const PAGE_TITLES: Record<StudentMenuKey, string> = {
  dashboard: "Student Dashboard",
  training: "Training",
  explore: "Explore Tests",
  "my-tests": "My Tests",
  ranking: "My Ranking",
  statistics: "Statistics",
  profile: "Profile",
  settings: "Settings",
  logout: "Student Dashboard",
};

export default function StudentDashboardHomePage() {
  const router = useRouter();
  const { institute, logout, notify } = useApp();

  const [activeNav, setActiveNav] = useState<StudentMenuKey>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [enrolledIds, setEnrolledIds] = useState<string[]>(["pt-ielts-l", "pt-ielts-s"]);
  const [skippedExamIds, setSkippedExamIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return POPULAR_TESTS.filter((t) => {
      if (activeNav === "my-tests" && !enrolledIds.includes(t.id)) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.difficulty.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeNav, enrolledIds]);

  const visibleUpcoming = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return UPCOMING_EXAMS.filter((exam) => {
      if (skippedExamIds.includes(exam.id)) return false;
      if (!q) return true;
      return exam.title.toLowerCase().includes(q);
    });
  }, [searchQuery, skippedExamIds]);

  const handleSelectNav = (key: StudentMenuKey) => {
    if (key === "logout") {
      logout();
      notify("Signed out", "Returning to the student login screen.", "info");
      router.push("/login?role=student");
      return;
    }
    const routes: Record<Exclude<StudentMenuKey, "logout">, string> = {
      dashboard: "/student",
      training: "/student/training",
      explore: "/student/tests",
      "my-tests": "/student/my-tests",
      ranking: "/student/ranking",
      statistics: "/student/results",
      profile: "/student/profile",
      settings: "/student/settings",
    };
    setActiveNav(key);
    router.push(routes[key]);
  };

  const handleExploreCta = (target: string) => {
    if (target.startsWith("#")) {
      document.getElementById(target.slice(1))?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    router.push("/student/tests");
  };

  const handleToggleEnroll = (test: PopularTestItem) => {
    if (enrolledIds.includes(test.id)) {
      setEnrolledIds((prev) => prev.filter((id) => id !== test.id));
      notify("Enrollment removed", `"${test.title}" removed from My Tests.`, "info");
    } else {
      setEnrolledIds((prev) => [...prev, test.id]);
      notify(
        "Enrolled successfully",
        `"${test.title}" added to My Tests (${test.questionsCount} Qs · ${test.durationMinutes} min).`,
        "success"
      );
    }
  };

  const handleUpcomingAction = (exam: UpcomingExamItem) => {
    notify(
      exam.actionLabel === "Continue" ? "Resuming exam" : "Opening exam",
      `Launching "${exam.title}"…`,
      "success"
    );
    router.push(`/student/test/${exam.linkedTestId}`);
  };

  const handleSkipUpcoming = (exam: UpcomingExamItem) => {
    setSkippedExamIds((prev) => [...prev, exam.id]);
    notify("Exam dismissed", `"${exam.title}" hidden from your queue.`, "info");
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172033] overflow-x-hidden">
      <StudentSidebar
        activeKey={activeNav}
        onSelect={handleSelectNav}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        instituteName={institute.name}
        instituteCode={institute.shortCode}
      />

      <div
        className={cn(
          "flex flex-col min-h-screen transition-[padding-left] duration-200",
          sidebarCollapsed ? "md:pl-[72px]" : "md:pl-[236px]"
        )}
      >
        <StudentTopHeader
          title={PAGE_TITLES[activeNav]}
          student={STUDENT_PROFILE}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onMarkAllRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))}
          onMarkRead={(id) =>
            setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)))
          }
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onProfileAction={handleSelectNav}
        />

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1440px] w-full mx-auto">
          {/* Mobile Search */}
          <div className="relative sm:hidden mb-4">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tests or subjects..."
              className="h-9 w-full rounded-lg border border-[#E5EAF1] bg-white pl-9 pr-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Center Column */}
            <div className="lg:col-span-8 space-y-6 min-w-0">
              {/* A. Welcome Banner */}
              <PromoBanner slides={BANNER_SLIDES} onExplore={handleExploreCta} />

              {/* B. My Performance (4 compact metrics) */}
              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-[#172033]">My Performance</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {PERFORMANCE_STATS.map((stat) => (
                    <div
                      key={stat.id}
                      className="rounded-xl border border-[#E5EAF1] bg-white p-4"
                    >
                      <p className="text-xs text-[#64748B]">{stat.label}</p>
                      <p className="text-2xl font-semibold tracking-tight text-[#172033] mt-1 tabular-nums">
                        {stat.value}
                      </p>
                      <p className="text-[11px] font-medium text-[#16A36A] mt-0.5 truncate">
                        {stat.id === "stat-attempted" ? `${enrolledIds.length} enrolled active` : stat.helper}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* C. Popular Tests */}
              <section id="popular-tests" className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#172033]">
                      {activeNav === "my-tests" ? "My Enrolled Tests" : "Popular Tests"}
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      {filteredTests.length} tests available · {enrolledIds.length} enrolled
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {activeNav === "my-tests" && (
                      <button
                        type="button"
                        onClick={() => setActiveNav("dashboard")}
                        className="text-xs font-medium text-[#64748B] hover:text-[#172033] cursor-pointer"
                      >
                        Show All
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => router.push("/student/tests")}
                      className="text-xs font-medium text-[#3157C8] hover:underline cursor-pointer"
                    >
                      View All Catalog
                    </button>
                  </div>
                </div>

                {filteredTests.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white py-10 px-4 text-center">
                    <p className="text-sm font-medium text-[#172033]">No matching tests found</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setActiveNav("dashboard");
                      }}
                      className="mt-2 text-xs font-medium text-[#3157C8] hover:underline cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredTests.map((test) => (
                      <PopularTestCard
                        key={test.id}
                        test={test}
                        enrolled={enrolledIds.includes(test.id)}
                        onEnroll={handleToggleEnroll}
                      />
                    ))}
                  </div>
                )}
              </section>

              {/* E. Recent Activity Table */}
              <section className="rounded-xl border border-[#E5EAF1] bg-white overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-[#172033]">Recent Activity</h2>
                  <button
                    type="button"
                    onClick={() => router.push("/student/results")}
                    className="text-xs font-medium text-[#3157C8] hover:underline cursor-pointer"
                  >
                    View Results
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E5EAF1]">
                      <tr>
                        <th className="px-5 py-2.5 font-medium">Test Name</th>
                        <th className="px-5 py-2.5 font-medium">Marks</th>
                        <th className="px-5 py-2.5 font-medium">Date</th>
                        <th className="px-5 py-2.5 font-medium text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5EAF1]">
                      {RECENT_ACTIVITY_ROWS.map((row) => (
                        <tr key={row.id} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="px-5 py-3">
                            <p className="font-medium text-[#172033]">{row.testName}</p>
                            <p className="text-[11px] text-[#64748B]">{row.subject}</p>
                          </td>
                          <td className="px-5 py-3 font-medium text-[#172033] tabular-nums">
                            {row.marks} ({row.percentage}%)
                          </td>
                          <td className="px-5 py-3 text-[#64748B] whitespace-nowrap">{row.date}</td>
                          <td className="px-5 py-3 text-right">
                            <span
                              className={cn(
                                "inline-block rounded border px-2 py-0.5 text-[11px] font-medium",
                                row.status === "Passed"
                                  ? "border-emerald-200 bg-[#ECFDF5] text-[#16A36A]"
                                  : "border-red-200 bg-[#FEF2F2] text-[#DC5555]"
                              )}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* Right Information Panel */}
            <aside className="lg:col-span-4 rounded-xl border border-[#E5EAF1] bg-white p-4 sm:p-5 space-y-6 lg:sticky lg:top-22 min-w-0">
              {/* D. Upcoming Exams */}
              <section id="upcoming-exams" className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#172033]">Upcoming Exams</h2>
                  {skippedExamIds.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setSkippedExamIds([])}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#3157C8] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Restore
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => router.push("/student/tests")}
                      className="text-xs font-medium text-[#3157C8] hover:underline cursor-pointer"
                    >
                      See Schedule
                    </button>
                  )}
                </div>

                {visibleUpcoming.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F5F7FA] p-5 text-center text-xs text-[#64748B]">
                    No exams currently queued.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {visibleUpcoming.map((exam) => (
                      <UpcomingExamCard
                        key={exam.id}
                        exam={exam}
                        onAction={handleUpcomingAction}
                        onSkip={handleSkipUpcoming}
                      />
                    ))}
                  </div>
                )}
              </section>

              <div className="border-t border-[#E5EAF1]" />

              {/* F. Performance Analytics */}
              <PerformanceStatsPanel
                chartData={RECENT_SCORE_CHART_DATA}
                onViewAll={() => router.push("/student/results")}
              />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
