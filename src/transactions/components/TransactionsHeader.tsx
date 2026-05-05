import React from "react";
import { Plus } from "lucide-react";

interface TransactionsHeaderProps {
  onAddTransaction: () => void;
}

const TransactionsHeader: React.FC<TransactionsHeaderProps> = ({
  onAddTransaction,
}) => {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 leading-tight">
          Transactions
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          Manage and track your organization's financial flow
        </p>
      </div>
      <button
        onClick={onAddTransaction}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow transition"
      >
        <Plus size={14} />
        Add Transaction
      </button>
    </div>
  );
};

export default TransactionsHeader;