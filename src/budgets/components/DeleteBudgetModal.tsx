import React from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { Budget } from "../types";

interface DeleteBudgetModalProps {
  budget: Budget;
  onCancel: () => void;
  onConfirm: () => void;
}

const fmt = (n: number) =>
  "IDR " + n.toLocaleString("id-ID", { minimumFractionDigits: 0 });

const DeleteBudgetModal: React.FC<DeleteBudgetModalProps> = ({
  budget,
  onCancel,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-80 overflow-hidden">
        <div className="px-6 pt-6 pb-5 flex flex-col items-center text-center">
          {/* Icon */}
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
            <AlertTriangle size={22} className="text-red-500" />
          </div>

          <h2 className="text-base font-bold text-gray-900 mb-1">
            Delete Budget
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Are you sure you want to delete this budget?
            <br />
            This action cannot be undone.
          </p>

          {/* Budget preview */}
          <div className="w-full flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 mb-5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-lg">
                {budget.icon}
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-gray-800">
                  {budget.category}
                </p>
                <p className="text-[10px] text-gray-400">
                  {budget.month} {budget.year}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-gray-400">Budget</p>
              <p className="text-xs font-bold text-gray-800">{fmt(budget.budget)}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 w-full">
            <button
              onClick={onCancel}
              className="flex-1 py-2.5 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-bold transition shadow"
            >
              <Trash2 size={13} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteBudgetModal;