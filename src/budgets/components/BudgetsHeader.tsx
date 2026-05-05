import React from "react";
import { Plus } from "lucide-react";

interface BudgetsHeaderProps {
  onAdd: () => void;
  month: string;
  year: string;
}

const BudgetsHeader: React.FC<BudgetsHeaderProps> = ({ onAdd, month, year }) => {
  return (
    <div className="flex items-center justify-between mb-5">
      <div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Monthly Overview
        </p>
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          {month} {year}
        </h1>
      </div>
      <button
        onClick={onAdd}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow transition"
      >
        <Plus size={14} />
        New Budget
      </button>
    </div>
  );
};

export default BudgetsHeader;