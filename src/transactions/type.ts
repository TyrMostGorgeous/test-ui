// ─── Transactions Types ───────────────────────────────────────────────────────

export type TransactionType = "Expense" | "Income" | "Transfer";

export type TransactionCategory =
  | "Software Subscription"
  | "Client Income"
  | "Marketing"
  | "Office Rent"
  | "Internal"
  | "Shopping"
  | "Food & Drinks"
  | "Transport"
  | "Housing"
  | "Entertainment"
  | "Other";

export interface Transaction {
  id: number;
  date: string;
  category: TransactionCategory;
  description: string;
  type: TransactionType;
  amount: number;
}

export interface FilterState {
  dateRange: string;
  type: string;
  category: string;
}

export interface AddTransactionForm {
  mode: "Expense" | "Income";
  amount: string;
  category: TransactionCategory;
  date: string;
  description: string;
}