// ─── Budget Types ─────────────────────────────────────────────────────────────

export type BudgetStatus = "ON TRACK" | "APPROACHING LIMIT" | "OVERBUDGET" | "NOT STARTED";

export type BudgetCategory =
  | "Basic Needs"
  | "Transport"
  | "Health"
  | "Entertainment"
  | "Groceries"
  | "Savings"
  | "Dining"
  | "Other";

export interface Budget {
  id: number;
  category: BudgetCategory;
  icon: string;
  spent: number;
  budget: number;
  month: string;
  year: string;
  status: BudgetStatus;
  goal?: number; // for savings
  notes?: string;
}

export interface AddBudgetForm {
  amount: string;
  category: BudgetCategory;
  month: string;
  year: string;
  notes?: string;
}

export interface EditBudgetForm {
  category: BudgetCategory;
  amount: string;
  month: string;
  year: string;
}