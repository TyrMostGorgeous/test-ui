import React from "react";
import { Calendar, ChevronDown, SlidersHorizontal } from "lucide-react";
import { FilterState } from "../types";

interface TransactionsFilterProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
}

const dateRangeOptions = ["Last 30 Days", "Last 7 Days", "Last 90 Days", "This Year"];
const typeOptions = ["All Types", "Expense", "Income", "Transfer"];
const categoryOptions = [
  "All Categories",
  "Software Subscription",
  "Client Income",
  "Marketing",
  "Office Rent",
  "Internal",
  "Shopping",
  "Food & Drinks",
  "Transport",
  "Housing",
  "Entertainment",
  "Other",
];

const TransactionsFilter: React.FC<TransactionsFilterProps> = ({
  filters,
  onFilterChange,
}) => {
  return (
    <div className="flex items-center gap-3 mb-5 bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
      {/* Date Range */}
      <div className="flex flex-col gap-0.5">
        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest px-1">
          Date Range
        </label>
        <div className="relative">
          <Calendar
            size={12}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <select
            value={filters.dateRange}
            onChange={(e) => onFilterChange("dateRange", e.target.value)}
            className="pl-7 pr-7 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
          >
            {dateRangeOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <ChevronDown
            size={11}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Type */}
      <div className="flex flex-col gap-0.5">
        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest px-1">
          Type
        </label>
        <div className="relative">
          <select
            value={filters.type}
            onChange={(e) => onFilterChange("type", e.target.value)}
            className="pl-3 pr-7 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
          >
            {typeOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <ChevronDown
            size={11}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-0.5">
        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest px-1">
          Category
        </label>
        <div className="relative">
          <select
            value={filters.category}
            onChange={(e) => onFilterChange("category", e.target.value)}
            className="pl-3 pr-7 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
          >
            {categoryOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <ChevronDown
            size={11}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* More Filters */}
      <div className="ml-auto mt-4">
        <button className="flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-600 px-3 py-1.5 rounded-lg transition">
          <SlidersHorizontal size={12} />
          More Filters
        </button>
      </div>
    </div>
  );
};

export default TransactionsFilter;