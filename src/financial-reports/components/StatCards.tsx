import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { ReportStat } from "../types";

interface StatCardsProps {
  stats: ReportStat[];
}

const StatCards: React.FC<StatCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-5">
      {stats.map((stat, i) => {
        const isPositive = stat.trend >= 0;
        return (
          <div
            key={i}
            className="bg-white rounded-xl border border-gray-100 px-5 py-4 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{stat.icon}</span>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                {stat.label}
              </p>
            </div>
            <p className="text-2xl font-bold text-gray-900 leading-tight">
              {stat.value}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <div
                className={`flex items-center gap-0.5 text-xs font-semibold ${
                  isPositive ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {isPositive ? (
                  <TrendingUp size={12} />
                ) : (
                  <TrendingDown size={12} />
                )}
                <span>{Math.abs(stat.trend)}%</span>
              </div>
              <span className="text-[10px] text-gray-400">{stat.trendLabel}</span>
            </div>
            {stat.note && (
              <p className="text-[10px] text-emerald-500 font-medium mt-0.5">
                ✦ {stat.note}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;