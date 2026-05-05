import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { StatCardData } from "../types";

interface StatCardProps extends StatCardData {}

const StatCard: React.FC<StatCardProps> = ({ label, value, trend }) => {
  const hasTrend = trend !== undefined;
  const isPositive = hasTrend && trend! >= 0;

  return (
    <div className="bg-white rounded-xl border border-gray-100 px-5 py-4 flex-1 min-w-0 shadow-sm">
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1">
        {label}
      </p>
      <p className="text-xl font-bold text-gray-900 leading-tight truncate">
        {value}
      </p>
      {hasTrend && (
        <div
          className={`flex items-center gap-1 mt-1.5 text-xs font-semibold ${
            isPositive ? "text-emerald-500" : "text-red-500"
          }`}
        >
          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{Math.abs(trend!)}%</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;