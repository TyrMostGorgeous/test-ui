import React from "react";
import { Transaction } from "../types";

interface RecentTransactionsProps {
  transactions: Transaction[];
  onViewAll?: () => void;
}

const statusStyles: Record<Transaction["status"], string> = {
  Completed: "bg-emerald-50 text-emerald-600",
  Pending: "bg-amber-50 text-amber-600",
  Failed: "bg-red-50 text-red-500",
};

const RecentTransactions: React.FC<RecentTransactionsProps> = ({
  transactions,
  onViewAll,
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">
          Recent Transactions
        </h3>
        <button
          onClick={onViewAll}
          className="text-xs text-blue-500 font-semibold hover:text-blue-700 transition"
        >
          View All
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
          >
            {/* Icon */}
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0 ${tx.iconBg}`}
            >
              {tx.icon}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate leading-tight">
                {tx.title}
              </p>
              <p className="text-[10px] text-gray-400 truncate mt-0.5">
                {tx.category} • {tx.date}
              </p>
            </div>

            {/* Amount + Status */}
            <div className="text-right shrink-0">
              <p
                className={`text-xs font-bold ${
                  tx.amount < 0 ? "text-red-500" : "text-emerald-500"
                }`}
              >
                {tx.amount < 0 ? "-" : "+"}IDR{" "}
                {Math.abs(tx.amount).toLocaleString("id-ID", {
                  minimumFractionDigits: 2,
                })}
              </p>
              <span
                className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9px] font-semibold ${
                  statusStyles[tx.status]
                }`}
              >
                {tx.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;