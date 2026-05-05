import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Budget } from "../types";

interface BudgetCategoryCardProps {
  budget: Budget;
  onEdit: (b: Budget) => void;
  onDelete: (b: Budget) => void;
}

const statusConfig = {
  "ON TRACK": {
    bar: "bg-emerald-400",
    badge: "bg-emerald-50 text-emerald-600",
  },
  "APPROACHING LIMIT": {
    bar: "bg-yellow-400",
    badge: "bg-yellow-50 text-yellow-600",
  },
  OVERBUDGET: {
    bar: "bg-red-500",
    badge: "bg-red-50 text-red-500",
  },
  "NOT STARTED": {
    bar: "bg-gray-200",
    badge: "bg-gray-100 text-gray-400",
  },
};

const fmt = (n: number) =>
  "IDR " + n.toLocaleString("id-ID", { minimumFractionDigits: 0 });

const BudgetCategoryCard: React.FC<BudgetCategoryCardProps> = ({
  budget,
  onEdit,
  onDelete,
}) => {
  const percent = Math.min(
    100,
    budget.budget > 0 ? Math.round((budget.spent / budget.budget) * 100) : 0
  );
  const remaining = budget.budget - budget.spent;
  const cfg = statusConfig[budget.status];

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-lg">
          {budget.icon}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(budget)}
            className="w-6 h-6 flex items-center justify-center rounded-lg text-gray-300 hover:text-blue-500 hover:bg-blue-50 transition"
          >
            <Pencil size={11} />
          </button>
          <button
            onClick={() => onDelete(budget)}
            className="w-6 h-6 flex items-center justify-center rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition"
          >
            <Trash2 size={11} />
          </button>
        </div>
      </div>

      {/* Category name */}
      <p className="text-sm font-bold text-gray-800">{budget.category}</p>

      {/* Spent / Budget */}
      <div className="flex items-center justify-between text-[10px]">
        <div>
          <p className="text-gray-400 font-medium">Spent:</p>
          <p className="font-bold text-gray-800">{fmt(budget.spent)}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-400 font-medium">Budget:</p>
          <p className="font-bold text-gray-800">{fmt(budget.budget)}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${cfg.bar}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Status + remaining */}
      <div className="flex items-center justify-between">
        <span
          className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${cfg.badge}`}
        >
          {budget.status}
        </span>
        {budget.status === "NOT STARTED" && budget.goal ? (
          <span className="text-[10px] text-gray-400 font-medium">
            {fmt(budget.goal)} to save
          </span>
        ) : (
          <span
            className={`text-[10px] font-semibold ${
              remaining < 0 ? "text-red-500" : "text-gray-500"
            }`}
          >
            {remaining < 0
              ? `-${fmt(Math.abs(remaining))} over`
              : `${fmt(remaining)} left`}
          </span>
        )}
      </div>
    </div>
  );
};

export default BudgetCategoryCard;