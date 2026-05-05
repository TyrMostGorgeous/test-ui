import React from "react";
import { ChartDataPoint } from "../types";

interface IncomeExpensesChartProps {
  data: ChartDataPoint[];
}

const IncomeExpensesChart: React.FC<IncomeExpensesChartProps> = ({ data }) => {
  const maxVal = Math.max(...data.flatMap((d) => [d.income, d.expense]));
  const chartHeight = 140;
  const barWidth = 14;
  const gap = 8;
  const groupWidth = barWidth * 2 + gap + 16;

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex-1">
      {/* Title + Legend */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">Income vs Expenses</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
            <span className="text-xs text-gray-500 font-medium">Income</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />
            <span className="text-xs text-gray-500 font-medium">Expense</span>
          </div>
        </div>
      </div>

      {/* SVG Chart */}
      <svg
        width="100%"
        viewBox={`0 0 ${data.length * groupWidth + 20} ${chartHeight + 24}`}
        className="overflow-visible"
      >
        {data.map((d, i) => {
          const incomeH = Math.round((d.income / maxVal) * chartHeight);
          const expenseH = Math.round((d.expense / maxVal) * chartHeight);
          const x = i * groupWidth + 10;

          return (
            <g key={d.month}>
              {/* Income bar */}
              <rect
                x={x}
                y={chartHeight - incomeH}
                width={barWidth}
                height={incomeH}
                rx={4}
                fill="#3b82f6"
                opacity={0.85}
              />
              {/* Expense bar */}
              <rect
                x={x + barWidth + gap}
                y={chartHeight - expenseH}
                width={barWidth}
                height={expenseH}
                rx={4}
                fill="#f87171"
                opacity={0.85}
              />
              {/* Month label */}
              <text
                x={x + barWidth + gap / 2}
                y={chartHeight + 16}
                textAnchor="middle"
                fontSize={10}
                fill="#9ca3af"
                fontFamily="inherit"
                fontWeight={500}
              >
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default IncomeExpensesChart;