import React, { useState } from "react";
import { X, Calendar, FileText, CheckCircle } from "lucide-react";
import { AddTransactionForm, TransactionCategory } from "../types";
import DatePickerModal from "./DatePickerModal";

interface AddTransactionModalProps {
  onClose: () => void;
  onSave: (form: AddTransactionForm) => void;
  initial?: Partial<AddTransactionForm>;
}

const categories: TransactionCategory[] = [
  "Software Subscription","Client Income","Marketing","Office Rent",
  "Internal","Shopping","Food & Drinks","Transport","Housing",
  "Entertainment","Other",
];

const categoryIcons: Record<string, string> = {
  "Software Subscription": "💻",
  "Client Income": "💼",
  Marketing: "📣",
  "Office Rent": "🏢",
  Internal: "🔁",
  Shopping: "🛍️",
  "Food & Drinks": "🍔",
  Transport: "🚗",
  Housing: "🏠",
  Entertainment: "🎬",
  Other: "📦",
};

const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  onClose,
  onSave,
  initial,
}) => {
  const [form, setForm] = useState<AddTransactionForm>({
    mode: initial?.mode ?? "Expense",
    amount: initial?.amount ?? "",
    category: initial?.category ?? "Shopping",
    date: initial?.date ?? "",
    description: initial?.description ?? "",
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof AddTransactionForm, string>>>({});

  const set = <K extends keyof AddTransactionForm>(
    key: K,
    value: AddTransactionForm[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const errs: typeof errors = {};
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      errs.amount = "Enter a valid amount";
    if (!form.date) errs.date = "Select a date";
    if (!form.description.trim()) errs.description = "Description is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/25 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl w-96 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
            <h2 className="text-base font-bold text-gray-900">
              {initial ? "Edit Transaction" : "Add Transaction"}
            </h2>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition"
            >
              <X size={13} />
            </button>
          </div>

          <div className="px-6 py-5 space-y-4">
            {/* Mode toggle */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              {(["Expense", "Income"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => set("mode", m)}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition ${
                    form.mode === m
                      ? m === "Expense"
                        ? "bg-white text-red-500 shadow"
                        : "bg-white text-emerald-500 shadow"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Amount */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                Transaction Amount
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-300">
                  IDR
                </span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => set("amount", e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 bg-gray-50 border rounded-xl text-sm font-semibold text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-100 transition ${
                    errors.amount ? "border-red-300" : "border-gray-200"
                  }`}
                />
              </div>
              {errors.amount && (
                <p className="text-red-400 text-[10px] mt-1">{errors.amount}</p>
              )}
            </div>

            {/* Category + Date row */}
            <div className="grid grid-cols-2 gap-3">
              {/* Category */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                  Category
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">
                    {categoryIcons[form.category]}
                  </span>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      set("category", e.target.value as TransactionCategory)
                    }
                    className="w-full pl-8 pr-6 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                  Date
                </label>
                <button
                  onClick={() => setShowDatePicker(true)}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 bg-gray-50 border rounded-xl text-xs font-medium transition ${
                    errors.date
                      ? "border-red-300 text-red-400"
                      : "border-gray-200 text-gray-500 hover:border-blue-300"
                  }`}
                >
                  <Calendar size={13} className="text-gray-400 shrink-0" />
                  <span className={form.date ? "text-gray-700" : "text-gray-400"}>
                    {form.date || "mm/dd/yyyy"}
                  </span>
                </button>
                {errors.date && (
                  <p className="text-red-400 text-[10px] mt-1">{errors.date}</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                Description
              </label>
              <div className="relative">
                <FileText
                  size={13}
                  className="absolute left-3 top-3 text-gray-300"
                />
                <textarea
                  placeholder="Add more description on your transaction"
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  rows={3}
                  className={`w-full pl-8 pr-4 py-2.5 bg-gray-50 border rounded-xl text-xs font-medium text-gray-700 placeholder:text-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-blue-100 transition ${
                    errors.description ? "border-red-300" : "border-gray-200"
                  }`}
                />
              </div>
              {errors.description && (
                <p className="text-red-400 text-[10px] mt-1">
                  {errors.description}
                </p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-3 px-6 pb-5">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white transition shadow ${
                form.mode === "Income"
                  ? "bg-emerald-500 hover:bg-emerald-600"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              <CheckCircle size={13} />
              Save {form.mode}
            </button>
          </div>
        </div>
      </div>

      {/* Date Picker */}
      {showDatePicker && (
        <DatePickerModal
          onClose={() => setShowDatePicker(false)}
          onSave={(date) => set("date", date)}
          initialDate={form.date}
        />
      )}
    </>
  );
};

export default AddTransactionModal;