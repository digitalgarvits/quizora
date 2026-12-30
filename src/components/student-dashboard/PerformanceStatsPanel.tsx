"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RecentScoreBar } from "@/data/student-dashboard";

export interface PerformanceStatsPanelProps {
  chartData: RecentScoreBar[];
  onViewAll?: () => void;
}

export function PerformanceStatsPanel({
  chartData,
  onViewAll,
}: PerformanceStatsPanelProps) {
  return (
    <section id="performance-stats" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-[#172033]">Performance Analytics</h2>
        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-medium text-[#3157C8] hover:underline cursor-pointer"
          >
            Full Report
          </button>
        )}
      </div>

      <div className="rounded-lg border border-[#E5EAF1] bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <p className="text-xs font-medium text-[#64748B]">Score vs Batch Average (%)</p>
          <div className="flex items-center gap-2.5 text-[10px] font-medium text-[#64748B]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-xs bg-[#3157C8]" />
              You
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-xs bg-[#CBD5E1]" />
              Avg
            </span>
          </div>
        </div>

        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 4, right: 2, left: -26, bottom: 0 }} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF1" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(49, 87, 200, 0.05)" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #E5EAF1",
                  fontSize: "11px",
                  boxShadow: "0 4px 12px -4px rgba(23, 32, 51, 0.1)",
                }}
              />
              <Bar dataKey="score" name="Your Score (%)" fill="#3157C8" radius={[3, 3, 0, 0]} maxBarSize={14} />
              <Bar dataKey="average" name="Batch Avg (%)" fill="#CBD5E1" radius={[3, 3, 0, 0]} maxBarSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
