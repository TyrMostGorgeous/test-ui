import React from "react";

interface BudgetOverviewProps {
  totalBudgeted: number;
  totalSpent: number;
}

const fmt = (n: number) =>
  "IDR " +
  n.toLocaleString("id-ID", { minimumFractionDigits: 2 });

// SVG donut helper
const Donut: React.FC<{ percent: number }> = ({ percent }) => {
  const r = 52;
  const cx = 64;
  const cy = 64;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg width={128} height={128} viewBox="0 0 128 128">
      {/* Track */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth={13}
      />
      {/* Progress */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="#6366f1"
        strokeWidth={13}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
      />
    </svg>
  );
};

const BudgetOverview: React.FC<BudgetOverviewProps> = ({
  totalBudgeted,
  totalSpent,
}) => {
  const remaining = totalBudgeted - totalSpent;
  const percent = Math.min(100, Math.round((totalSpent / totalBudgeted) * 100));

  return (
    <div className="flex gap-4 mb-6">
      {/* Stats card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex-1 px-6 py-5 flex items-center gap-10">
        <div>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            Total Budgeted
          </p>
          <p className="text-xl font-bold text-gray-900">{fmt(totalBudgeted)}</p>
        </div>
        <div className="w-px h-10 bg-gray-100" />
        <div>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            Total Spent
          </p>
          <p className="text-xl font-bold text-gray-900">{fmt(totalSpent)}</p>
        </div>
      </div>

      {/* Donut card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-6 py-4 flex items-center gap-4">
        <div className="relative">
          <Donut percent={percent} />
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-lg font-bold text-gray-900">{percent}%</span>
            <span className="text-[9px] text-gray-400 font-medium">USED</span>
          </div>
        </div>
        <div>
          <p className="text-[9px] text-gray-400 font-semibold uppercase tracking-widest mb-1">
            Remaining to spend
          </p>
          <p className="text-base font-bold text-gray-800">{fmt(remaining)}</p>
        </div>
      </div>
    </div>
  );
};

export default BudgetOverview;