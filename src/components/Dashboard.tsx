import React, { useState } from "react";
import { Plus } from "lucide-react";
import StatCard from "./StatCard";
import IncomeExpensesChart from "./IncomeExpensesChart";
import SpendingByCategory from "./SpendingByCategory";
import RecentTransactions from "./RecentTransactions";
import { StatCardData, ChartDataPoint, CategorySpending, Transaction } from "../types";

// ─── Static Data ─────────────────────────────────────────────────────────────

const stats: StatCardData[] = [
  { label: "Total Balance", value: "IDR 124,592.00" },
  { label: "Monthly Income", value: "IDR 12,400.00" },
  { label: "Monthly Expenses", value: "IDR 4,281.50" },
  { label: "Savings Rate", value: "34.5%", trend: -2.1 },
];

const chartData: ChartDataPoint[] = [
  { month: "JAN", income: 9000, expense: 3500 },
  { month: "FEB", income: 11000, expense: 4200 },
  { month: "MAR", income: 10500, expense: 5000 },
  { month: "APR", income: 12000, expense: 3800 },
  { month: "MAY", income: 11500, expense: 4500 },
  { month: "JUN", income: 12400, expense: 4281 },
];

const categories: CategorySpending[] = [
  { label: "Housing", percent: 40, color: "#3b82f6" },
  { label: "Food & Drinks", percent: 26, color: "#a78bfa" },
  { label: "Transport", percent: 20, color: "#fb923c" },
  { label: "Other", percent: 16, color: "#6b7280" },
];

const transactions: Transaction[] = [
  {
    id: 1,
    icon: "🍎",
    iconBg: "bg-gray-100",
    title: "Apple Store – MacBook Pro",
    category: "Technology • Equipment",
    date: "Today",
    amount: -2499.0,
    status: "Completed",
  },
  {
    id: 2,
    icon: "🍔",
    iconBg: "bg-yellow-50",
    title: "Aldis Burger",
    category: "Food & Drinks • Lunch",
    date: "Today",
    amount: -64.2,
    status: "Completed",
  },
  {
    id: 3,
    icon: "💼",
    iconBg: "bg-emerald-50",
    title: "Monthly Salary – TechCoIDR",
    category: "Income • Yesterday",
    date: "Yesterday",
    amount: 8200.0,
    status: "Completed",
  },
  {
    id: 4,
    icon: "🎬",
    iconBg: "bg-blue-50",
    title: "Subscription Adobe Premiere",
    category: "Software • Completed",
    date: "Yesterday",
    amount: -52.99,
    status: "Pending",
  },
  {
    id: 5,
    icon: "🚗",
    iconBg: "bg-orange-50",
    title: "Uber ride",
    category: "Transport • 3 days ago",
    date: "3 days ago",
    amount: -24.5,
    status: "Completed",
  },
];

// ─── Dashboard Component ──────────────────────────────────────────────────────

const Dashboard: React.FC = () => {
  const [_showModal, setShowModal] = useState(false);

  return (
    <main className="flex-1 bg-gray-50 min-h-screen px-7 py-6">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 leading-tight">
            Financial Overview
          </h1>
          <p className="text-xs text-gray-400 mt-0.5">Welcome back, Alex.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow transition"
        >
          <Plus size={14} />
          Add Transaction
        </button>
      </div>

      {/* Stat cards row */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Charts row */}
      <div className="flex gap-4 mb-5">
        <IncomeExpensesChart data={chartData} />
        <SpendingByCategory categories={categories} total="IDR 4,281" />
      </div>

      {/* Recent transactions */}
      <RecentTransactions transactions={transactions} />
    </main>
  );
};

export default Dashboard;