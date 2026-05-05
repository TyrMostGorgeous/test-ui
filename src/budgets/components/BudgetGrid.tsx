import React from "react";
import { Budget } from "../types";
import BudgetCategoryCard from "./BudgetCategoryCard";

interface BudgetGridProps {
  budgets: Budget[];
  onEdit: (b: Budget) => void;
  onDelete: (b: Budget) => void;
}

const BudgetGrid: React.FC<BudgetGridProps> = ({ budgets, onEdit, onDelete }) => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base">📊</span>
        <h2 className="text-sm font-bold text-gray-800">Budget Categories</h2>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {budgets.map((b) => (
          <BudgetCategoryCard
            key={b.id}
            budget={b}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default BudgetGrid;