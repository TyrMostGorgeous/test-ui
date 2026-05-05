import React, { useState, useMemo } from "react";
import BudgetsHeader from "./components/BudgetsHeader";
import BudgetOverview from "./components/BudgetOverview";
import BudgetGrid from "./components/BudgetGrid";
import AddBudgetModal from "./components/AddBudgetModal";
import EditBudgetModal from "./components/EditBudgetModal";
import DeleteBudgetModal from "./components/DeleteBudgetModal";
import { Budget, AddBudgetForm, EditBudgetForm } from "./types";

// ─── Seed Data ────────────────────────────────────────────────────────────────
const SEED: Budget[] = [
  { id: 1, category: "Basic Needs", icon: "🏠", spent: 3400, budget: 4600, month: "August", year: "2024", status: "ON TRACK" },
  { id: 2, category: "Transport", icon: "🚌", spent: 640, budget: 800, month: "August", year: "2024", status: "APPROACHING LIMIT" },
  { id: 3, category: "Health", icon: "🏥", spent: 2150, budget: 2000, month: "August", year: "2024", status: "OVERBUDGET" },
  { id: 4, category: "Entertainment", icon: "🎬", spent: 420, budget: 1200, month: "August", year: "2024", status: "ON TRACK" },
  { id: 5, category: "Groceries", icon: "🛒", spent: 1400, budget: 1800, month: "August", year: "2024", status: "ON TRACK" },
  { id: 6, category: "Savings", icon: "💰", spent: 0, budget: 0, month: "August", year: "2024", status: "NOT STARTED", goal: 1200 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const deriveStatus = (spent: number, budget: number): Budget["status"] => {
  if (budget === 0) return "NOT STARTED";
  const pct = (spent / budget) * 100;
  if (pct >= 100) return "OVERBUDGET";
  if (pct >= 80) return "APPROACHING LIMIT";
  return "ON TRACK";
};

const CATEGORY_ICONS: Record<string, string> = {
  "Basic Needs": "🏠", Transport: "🚌", Health: "🏥",
  Dining: "🍴", Entertainment: "🎬", Groceries: "🛒",
  Savings: "💰", Other: "📦",
};

// ─── BudgetsPage ──────────────────────────────────────────────────────────────
const BudgetsPage: React.FC = () => {
  const [budgets, setBudgets] = useState<Budget[]>(SEED);
  const [showAdd, setShowAdd] = useState(false);
  const [editBudget, setEditBudget] = useState<Budget | null>(null);
  const [deleteBudget, setDeleteBudget] = useState<Budget | null>(null);

  const currentMonth = budgets[0]?.month ?? "August";
  const currentYear = budgets[0]?.year ?? "2024";

  const totalBudgeted = useMemo(
    () => budgets.reduce((s, b) => s + b.budget, 0),
    [budgets]
  );
  const totalSpent = useMemo(
    () => budgets.reduce((s, b) => s + b.spent, 0),
    [budgets]
  );

  const handleAdd = (form: AddBudgetForm) => {
    const amount = Number(form.amount.replace(/\./g, ""));
    const newB: Budget = {
      id: Date.now(),
      category: form.category,
      icon: CATEGORY_ICONS[form.category] ?? "📦",
      spent: 0,
      budget: amount,
      month: form.month,
      year: form.year,
      status: "NOT STARTED",
      notes: form.notes,
    };
    setBudgets((prev) => [...prev, newB]);
  };

  const handleEdit = (form: EditBudgetForm) => {
    if (!editBudget) return;
    const amount = Number(form.amount.replace(/\./g, ""));
    setBudgets((prev) =>
      prev.map((b) =>
        b.id === editBudget.id
          ? {
              ...b,
              category: form.category,
              icon: CATEGORY_ICONS[form.category] ?? "📦",
              budget: amount,
              month: form.month,
              year: form.year,
              status: deriveStatus(b.spent, amount),
            }
          : b
      )
    );
    setEditBudget(null);
  };

  const handleDelete = () => {
    if (!deleteBudget) return;
    setBudgets((prev) => prev.filter((b) => b.id !== deleteBudget.id));
    setDeleteBudget(null);
  };

  return (
    <main className="flex-1 bg-gray-50 min-h-screen px-7 py-6">
      <BudgetsHeader
        onAdd={() => setShowAdd(true)}
        month={currentMonth}
        year={currentYear}
      />

      <BudgetOverview totalBudgeted={totalBudgeted} totalSpent={totalSpent} />

      <BudgetGrid
        budgets={budgets}
        onEdit={setEditBudget}
        onDelete={setDeleteBudget}
      />

      {showAdd && (
        <AddBudgetModal onClose={() => setShowAdd(false)} onSave={handleAdd} />
      )}

      {editBudget && (
        <EditBudgetModal
          budget={editBudget}
          onClose={() => setEditBudget(null)}
          onSave={handleEdit}
        />
      )}

      {deleteBudget && (
        <DeleteBudgetModal
          budget={deleteBudget}
          onCancel={() => setDeleteBudget(null)}
          onConfirm={handleDelete}
        />
      )}
    </main>
  );
};

export default BudgetsPage;