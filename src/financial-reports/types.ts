// ─── Financial Reports Types ─────────────────────────────────────────────────

export interface ReportStat {
  label: string;
  value: string;
  trend: number; // positive = up, negative = down
  trendLabel: string;
  icon: string;
  note?: string;
}

export interface WeeklyDataPoint {
  week: string;
  income: number;
  expense: number;
}

export interface ExpenseCategory {
  label: string;
  color: string;
  percent: number;
}

export interface CategoryRow {
  id: number;
  icon: string;
  iconBg: string;
  name: string;
  amount: string;
  percent: number;
  status: "UNDER BUDGET" | "WARNING" | "OVER BUDGET";
}