// ─── Types / Interfaces ───────────────────────────────────────────────────────

export interface StatCardData {
  label: string;
  value: string;
  trend?: number; // percent, positive = up, negative = down
  highlight?: boolean;
}

export interface Transaction {
  id: number;
  icon: string;
  iconBg: string;
  title: string;
  category: string;
  date: string;
  amount: number; // negative = expense, positive = income
  status: "Completed" | "Pending" | "Failed";
}

export interface ChartDataPoint {
  month: string;
  income: number;
  expense: number;
}

export interface CategorySpending {
  label: string;
  percent: number;
  color: string;
}

export type NavItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
};