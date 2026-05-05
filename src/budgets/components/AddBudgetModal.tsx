import React, { useState } from "react";
import { X, Plus, ChevronDown } from "lucide-react";
import { AddBudgetForm, BudgetCategory } from "../types";

interface AddBudgetModalProps {
  onClose: () => void;
  onSave: (form: AddBudgetForm) => void;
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

const AddBudgetModal: React.FC<AddBudgetModalProps> = ({ onClose, onSave }) => {
  const [form, setForm] = useState<AddBudgetForm>({
    amount: "",
    category: "Basic Needs",
    month: "April",
    year: "2023",
    notes: "",
  });
  const [showNotes, setShowNotes] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof AddBudgetForm, string>>>({});

  const set = <K extends keyof AddBudgetForm>(k: K, v: AddBudgetForm[K]) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!form.amount || isNaN(Number(form.amount.replace(/\./g, ""))) || Number(form.amount.replace(/\./g, "")) <= 0)
      e.amount = "Enter a valid amount";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
    onClose();
  };

  // Format number input with dots
  const handleAmountChange = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    set("amount", formatted);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-[420px] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-1">
          <h2 className="text-lg font-bold text-gray-900">
            Add Monthly <br /> Budget
          </h2>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition"
          >
            <X size={13} />
          </button>
        </div>

        <div className="px-6 py-4 space-y-5">
          {/* Amount */}
          <div>
            <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
              Allocated Amount
            </label>
            <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 px-4 py-3 gap-2 focus-within:ring-2 focus-within:ring-blue-100">
              <span className="text-sm font-bold text-gray-400">IDR</span>
              <input
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={form.amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className={`flex-1 bg-transparent text-2xl font-bold text-gray-900 focus:outline-none placeholder:text-gray-200 ${
                  errors.amount ? "text-red-400" : ""
                }`}
              />
            </div>
            {errors.amount && (
              <p className="text-red-400 text-[10px] mt-1">{errors.amount}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.label}
                  onClick={() => set("category", c.label)}
                  className={`flex flex-col items-center gap-1 px-3 py-2.5 rounded-xl border text-xs font-semibold transition w-16
                    ${
                      form.category === c.label
                        ? "border-blue-500 bg-blue-50 text-blue-600"
                        : "border-gray-200 bg-gray-50 text-gray-500 hover:border-blue-200"
                    }`}
                >
                  <span className="text-lg">{c.icon}</span>
                  <span className="text-[9px] text-center leading-tight">{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Month + Year */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                Month
              </label>
              <div className="relative">
                <select
                  value={form.month}
                  onChange={(e) => set("month", e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                >
                  {MONTHS.map((m) => <option key={m}>{m}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                Year
              </label>
              <div className="relative">
                <select
                  value={form.year}
                  onChange={(e) => set("year", e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                >
                  {YEARS.map((y) => <option key={y}>{y}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Optional Notes */}
          <div>
            <button
              onClick={() => setShowNotes((p) => !p)}
              className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-500 hover:text-blue-700 transition"
            >
              <Plus size={12} />
              ADD OPTIONAL NOTES
            </button>
            {showNotes && (
              <textarea
                placeholder="Add notes..."
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                rows={2}
                className="mt-2 w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-700 placeholder:text-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-6 pb-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow"
          >
            Save Budget
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBudgetModal;