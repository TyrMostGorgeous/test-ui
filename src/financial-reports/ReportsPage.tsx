import React from "react";
import ReportsHeader from "./components/ReportsHeader";
import StatCards from "./components/StatCards";
import WeeklyFlowChart from "./components/WeeklyFlowChart";
import ExpenseSplit from "./components/ExpenseSplit";
import CategoryBreakdown from "./components/CategoryBreakdown";
import {
  ReportStat,
  WeeklyDataPoint,
  ExpenseCategory,
  CategoryRow,
} from "./types";

// ─── Static Data ─────────────────────────────────────────────────────────────

const stats: ReportStat[] = [
  {
    label: "Total Income",
    value: "IDR 12,450.00",
    trend: 8.2,
    trendLabel: "from last month",
    icon: "📈",
  },
  {
    label: "Total Expense",
    value: "IDR 8,210.45",
    trend: -2.4,
    trendLabel: "from last month",
    icon: "📉",
  },
  {
    label: "Net Savings",
    value: "IDR 4,239.55",
    trend: 5.1,
    trendLabel: "from last month",
    icon: "💰",
    note: "On track for goal",
  },
];

const weeklyData: WeeklyDataPoint[] = [
  { week: "Week 1", income: 3200, expense: 2100 },
  { week: "Week 2", income: 2800, expense: 1900 },
  { week: "Week 3", income: 3500, expense: 2400 },
  { week: "Week 4", income: 2950, expense: 1810 },
];

const expenseCategories: ExpenseCategory[] = [
  { label: "Housing", color: "#6366f1", percent: 45 },
  { label: "Food", color: "#3b82f6", percent: 25 },
  { label: "Others", color: "#e5e7eb", percent: 30 },
];

const categoryRows: CategoryRow[] = [
  {
    id: 1,
    icon: "🏠",
    iconBg: "bg-indigo-50",
    name: "Housing",
    amount: "IDR 3,694.70",
    percent: 45,
    status: "UNDER BUDGET",
  },
  {
    id: 2,
    icon: "🍴",
    iconBg: "bg-orange-50",
    name: "Food",
    amount: "IDR 2,052.61",
    percent: 90,
    status: "WARNING",
  },
  {
    id: 3,
    icon: "🎬",
    iconBg: "bg-blue-50",
    name: "Entertainment",
    amount: "IDR 1,231.57",
    percent: 15,
    status: "UNDER BUDGET",
  },
  {
    id: 4,
    icon: "🛍️",
    iconBg: "bg-red-50",
    name: "Shopping",
    amount: "IDR 1,231.57",
    percent: 100,
    status: "OVER BUDGET",
  },
];

// ─── ReportsPage ─────────────────────────────────────────────────────────────

const ReportsPage: React.FC = () => {
  return (
    <main className="flex-1 bg-gray-50 min-h-screen px-7 py-6">
      <ReportsHeader period="October 2023" />
      <StatCards stats={stats} />

      {/* Charts row */}
      <div className="flex gap-4 mb-5">
        <WeeklyFlowChart data={weeklyData} />
        <ExpenseSplit categories={expenseCategories} analyzed={100} />
      </div>

      {/* Category breakdown */}
      <CategoryBreakdown rows={categoryRows} />
    </main>
  );
};

export default ReportsPage;