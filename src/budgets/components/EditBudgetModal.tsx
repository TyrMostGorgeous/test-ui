import React, { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import { Budget, EditBudgetForm, BudgetCategory } from "../types";

interface EditBudgetModalProps {
  budget: Budget;
  onClose: () => void;
  onSave: (form: EditBudgetForm) => void;
}

const CATEGORIES: { label: BudgetCategory; icon: string }[] = [
  { label: "Basic Needs", icon: "🏠" },
  { label: "Transport", icon: "🚌" },
  { label: "Health", icon: "🏥" },
  { label: "Dining", icon: "🍴" },
  { label: "Entertainment", icon: "🎬" },
  { label: "Groceries", icon: "🛒" },
  { label: "Savings", icon: "💰" },
  { label: "Other", icon: "📦" },
];

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const YEARS = ["2023", "2024", "2025", "2026"];

const EditBudgetModal: React.FC<EditBudgetModalProps> = ({
  budget,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<EditBudgetForm>({
    category: budget.category,
    amount: budget.budget.toLocaleString("id-ID"),
    month: budget.month,
    year: budget.year,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EditBudgetForm, string>>>({});

  const set = <K extends keyof EditBudgetForm>(k: K, v: EditBudgetForm[K]) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const handleAmountChange = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    set("amount", formatted);
  };

  const validate = () => {
    const e: typeof errors = {};
    const num = Number(form.amount.replace(/\./g, ""));
    if (!form.amount || isNaN(num) || num <= 0) e.amount = "Enter a valid amount";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
    onClose();
  };

  const catIcon = CATEGORIES.find((c) => c.label === form.category)?.icon ?? "📦";

  // Projected spending percent
  const newBudget = Number(form.amount.replace(/\./g, "")) || 1;
  const projectedPct = Math.min(100, Math.round((budget.spent / newBudget) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-80 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-900">Edit Budget Allocation</h2>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition"
          >
            <X size={12} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Category */}
          <div>
            <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
              Category
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">{catIcon}</span>
              <select
                value={form.category}
                onChange={(e) => set("category", e.target.value as BudgetCategory)}
                className="w-full pl-9 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.label} value={c.label}>{c.label}</option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
              Amount
            </label>
            <div className={`flex items-center border rounded-xl bg-gray-50 px-3 py-2.5 gap-2 focus-within:ring-2 focus-within:ring-blue-100 ${errors.amount ? "border-red-300" : "border-gray-200"}`}>
              <span className="text-xs font-bold text-gray-400">IDR</span>
              <input
                type="text"
                inputMode="numeric"
                value={form.amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="flex-1 bg-transparent text-sm font-bold text-gray-900 focus:outline-none"
              />
            </div>
            {errors.amount && (
              <p className="text-red-400 text-[10px] mt-1">{errors.amount}</p>
            )}
          </div>

          {/* Month + Year */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Month</label>
              <div className="relative">
                <select
                  value={form.month}
                  onChange={(e) => set("month", e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                >
                  {MONTHS.map((m) => <option key={m}>{m}</option>)}
                </select>
                <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Year</label>
              <div className="relative">
                <select
                  value={form.year}
                  onChange={(e) => set("year", e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                >
                  {YEARS.map((y) => <option key={y}>{y}</option>)}
                </select>
                <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Projected spending bar */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                Projected Spending
              </p>
              <span className="text-[10px] font-bold text-blue-500">{projectedPct}% of total</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all"
                style={{ width: `${projectedPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-5 pb-5">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow"
          >
            💾 Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditBudgetModal;