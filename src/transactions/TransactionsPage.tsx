import React, { useState, useMemo } from "react";
import TransactionsHeader from "./components/TransactionsHeader";
import TransactionsFilter from "./components/TransactionsFilter";
import TransactionsTable from "./components/TransactionsTable";
import AddTransactionModal from "./components/AddTransactionModal";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import { Transaction, FilterState, AddTransactionForm } from "./types";

// ─── Initial seed data ────────────────────────────────────────────────────────
const SEED: Transaction[] = [
  { id: 1, date: "Oct 24, 2023", category: "Software Subscription", description: "Monthly AWS Infrastructure", type: "Expense", amount: 1240 },
  { id: 2, date: "Oct 22, 2023", category: "Client Income", description: "Project Delta Phase 1", type: "Income", amount: 8500 },
  { id: 3, date: "Oct 20, 2023", category: "Marketing", description: "Google Ads Campaign", type: "Expense", amount: 2100 },
  { id: 4, date: "Oct 19, 2023", category: "Office Rent", description: "Headquarters Rent Q4", type: "Expense", amount: 15000 },
  { id: 5, date: "Oct 18, 2023", category: "Internal", description: "Savings Transfer", type: "Transfer", amount: 5000 },
  { id: 6, date: "Oct 17, 2023", category: "Food & Drinks", description: "Team Lunch", type: "Expense", amount: 320 },
  { id: 7, date: "Oct 15, 2023", category: "Client Income", description: "Consulting Fee – Alpha Corp", type: "Income", amount: 4500 },
  { id: 8, date: "Oct 14, 2023", category: "Transport", description: "Grab Business", type: "Expense", amount: 150 },
  { id: 9, date: "Oct 12, 2023", category: "Entertainment", description: "Netflix Team Sub", type: "Expense", amount: 85 },
  { id: 10, date: "Oct 10, 2023", category: "Shopping", description: "Office Supplies", type: "Expense", amount: 670 },
  { id: 11, date: "Oct 08, 2023", category: "Client Income", description: "Project Beta Milestone", type: "Income", amount: 6200 },
  { id: 12, date: "Oct 05, 2023", category: "Housing", description: "Server Room Maintenance", type: "Expense", amount: 900 },
];

// ─── TransactionsPage ─────────────────────────────────────────────────────────
const TransactionsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(SEED);
  const [filters, setFilters] = useState<FilterState>({
    dateRange: "Last 30 Days",
    type: "All Types",
    category: "All Categories",
  });
  const [showAdd, setShowAdd] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | null>(null);
  const [deleteTx, setDeleteTx] = useState<Transaction | null>(null);

  // Filter logic
  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      if (filters.type !== "All Types" && tx.type !== filters.type) return false;
      if (filters.category !== "All Categories" && tx.category !== filters.category) return false;
      return true;
    });
  }, [transactions, filters]);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleAdd = (form: AddTransactionForm) => {
    const newTx: Transaction = {
      id: Date.now(),
      date: form.date,
      category: form.category,
      description: form.description,
      type: form.mode,
      amount: parseFloat(form.amount),
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleEdit = (form: AddTransactionForm) => {
    if (!editTx) return;
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === editTx.id
          ? {
              ...tx,
              date: form.date,
              category: form.category,
              description: form.description,
              type: form.mode,
              amount: parseFloat(form.amount),
            }
          : tx
      )
    );
    setEditTx(null);
  };

  const handleDelete = () => {
    if (!deleteTx) return;
    setTransactions((prev) => prev.filter((tx) => tx.id !== deleteTx.id));
    setDeleteTx(null);
  };

  return (
    <main className="flex-1 bg-gray-50 min-h-screen px-7 py-6">
      <TransactionsHeader onAddTransaction={() => setShowAdd(true)} />
      <TransactionsFilter filters={filters} onFilterChange={handleFilterChange} />
      <TransactionsTable
        transactions={filtered}
        onEdit={(tx) => setEditTx(tx)}
        onDelete={(tx) => setDeleteTx(tx)}
      />

      {/* Add modal */}
      {showAdd && (
        <AddTransactionModal onClose={() => setShowAdd(false)} onSave={handleAdd} />
      )}

      {/* Edit modal */}
      {editTx && (
        <AddTransactionModal
          onClose={() => setEditTx(null)}
          onSave={handleEdit}
          initial={{
            mode: editTx.type === "Transfer" ? "Expense" : editTx.type,
            amount: editTx.amount.toString(),
            category: editTx.category,
            date: editTx.date,
            description: editTx.description,
          }}
        />
      )}

      {/* Delete modal */}
      {deleteTx && (
        <DeleteConfirmModal
          transaction={deleteTx}
          onCancel={() => setDeleteTx(null)}
          onConfirm={handleDelete}
        />
      )}
    </main>
  );
};

export default TransactionsPage;