import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeftRight,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Transaction } from "../types";

interface TransactionsTableProps {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (tx: Transaction) => void;
}

const ITEMS_PER_PAGE = 5;

const categoryStyles: Record<string, string> = {
  "Software Subscription": "bg-blue-50 text-blue-600",
  "Client Income": "bg-green-50 text-green-600",
  Marketing: "bg-yellow-50 text-yellow-600",
  "Office Rent": "bg-orange-50 text-orange-600",
  Internal: "bg-gray-100 text-gray-500",
  Shopping: "bg-pink-50 text-pink-600",
  "Food & Drinks": "bg-red-50 text-red-500",
  Transport: "bg-cyan-50 text-cyan-600",
  Housing: "bg-indigo-50 text-indigo-600",
  Entertainment: "bg-purple-50 text-purple-600",
  Other: "bg-gray-100 text-gray-500",
};

const typeIcon = (type: Transaction["type"]) => {
  if (type === "Income")
    return <ArrowUpRight size={13} className="text-emerald-500" />;
  if (type === "Expense")
    return <ArrowDownRight size={13} className="text-red-500" />;
  return <ArrowLeftRight size={13} className="text-blue-400" />;
};

const TransactionsTable: React.FC<TransactionsTableProps> = ({
  transactions,
  onEdit,
  onDelete,
}) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(transactions.length / ITEMS_PER_PAGE);
  const paginated = transactions.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Table */}
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-gray-100">
            {["DATE", "CATEGORY", "DESCRIPTION", "TYPE", "AMOUNT", "ACTIONS"].map(
              (h) => (
                <th
                  key={h}
                  className="text-left px-5 py-3 text-[9px] font-bold text-gray-400 uppercase tracking-widest"
                >
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {paginated.map((tx) => (
            <tr
              key={tx.id}
              className="border-b border-gray-50 hover:bg-gray-50/50 transition"
            >
              {/* Date */}
              <td className="px-5 py-3.5 text-xs font-medium text-gray-600 whitespace-nowrap">
                {tx.date}
              </td>

              {/* Category */}
              <td className="px-5 py-3.5">
                <span
                  className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                    categoryStyles[tx.category] ?? "bg-gray-100 text-gray-500"
                  }`}
                >
                  {tx.category}
                </span>
              </td>

              {/* Description */}
              <td className="px-5 py-3.5 text-xs text-gray-700 font-medium">
                {tx.description}
              </td>

              {/* Type */}
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-1.5">
                  {typeIcon(tx.type)}
                  <span
                    className={`text-xs font-semibold ${
                      tx.type === "Income"
                        ? "text-emerald-500"
                        : tx.type === "Expense"
                        ? "text-red-500"
                        : "text-blue-400"
                    }`}
                  >
                    {tx.type}
                  </span>
                </div>
              </td>

              {/* Amount */}
              <td className="px-5 py-3.5">
                <span
                  className={`text-xs font-bold ${
                    tx.type === "Income"
                      ? "text-emerald-600"
                      : tx.type === "Expense"
                      ? "text-red-500"
                      : "text-gray-700"
                  }`}
                >
                  {tx.type === "Income" ? "+" : tx.type === "Expense" ? "-" : ""}
                  IDR{" "}
                  {tx.amount.toLocaleString("id-ID", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </td>

              {/* Actions */}
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(tx)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-50 hover:bg-blue-50 hover:text-blue-500 text-gray-400 transition"
                  >
                    <Pencil size={12} />
                  </button>
                  <button
                    onClick={() => onDelete(tx)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-50 hover:bg-red-50 hover:text-red-500 text-gray-400 transition"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
        <p className="text-[11px] text-gray-400">
          Showing {(page - 1) * ITEMS_PER_PAGE + 1} to{" "}
          {Math.min(page * ITEMS_PER_PAGE, transactions.length)} of{" "}
          {transactions.length} entries
        </p>

        {/* Pagination */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition"
          >
            <ChevronLeft size={13} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-semibold border transition ${
                p === page
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {p}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-40 transition"
          >
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionsTable;