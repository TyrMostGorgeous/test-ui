import React from "react";
import { CategoryRow } from "../types";

interface CategoryBreakdownProps {
  rows: CategoryRow[];
  onViewAll?: () => void;
}

const statusStyles: Record<CategoryRow["status"], string> = {
  "UNDER BUDGET": "text-emerald-600 bg-emerald-50",
  WARNING: "text-amber-600 bg-amber-50",
  "OVER BUDGET": "text-red-500 bg-red-50",
};

const barColors: Record<CategoryRow["status"], string> = {
  "UNDER BUDGET": "bg-blue-400",
  WARNING: "bg-orange-400",
  "OVER BUDGET": "bg-red-500",
};

const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  rows,
  onViewAll,
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">
          Category Breakdown
        </h3>
        <button
          onClick={onViewAll}
          className="text-xs text-blue-500 font-semibold hover:text-blue-700 transition"
        >
          View All Details
        </button>
      </div>

      {/* Table header */}
      <div className="grid grid-cols-4 gap-4 mb-2 px-1">
        {["CATEGORY", "AMOUNT SPENT", "PERCENTAGE OF TOTAL", "BUDGET STATUS"].map(
          (h) => (
            <p
              key={h}
              className="text-[9px] font-bold text-gray-400 uppercase tracking-widest"
            >
              {h}
            </p>
          )
        )}
      </div>

      {/* Rows */}
      <div className="space-y-1">
        {rows.map((row) => (
          <div
            key={row.id}
            className="grid grid-cols-4 gap-4 items-center py-3 border-t border-gray-50 px-1"
          >
            {/* Category */}
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0 ${row.iconBg}`}
              >
                {row.icon}
              </div>
              <span className="text-xs font-semibold text-gray-700">
                {row.name}
              </span>
            </div>

            {/* Amount */}
            <p className="text-xs font-semibold text-gray-800">{row.amount}</p>

            {/* Progress bar + percent */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${barColors[row.status]}`}
                  style={{ width: `${row.percent}%` }}
                />
              </div>
              <span className="text-xs text-gray-500 w-8 text-right shrink-0">
                {row.percent}%
              </span>
            </div>

            {/* Status badge */}
            <span
              className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-bold w-fit ${
                statusStyles[row.status]
              }`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBreakdown;  