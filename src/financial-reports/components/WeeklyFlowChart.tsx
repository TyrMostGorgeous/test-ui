import React from "react";
import { WeeklyDataPoint } from "../types";

interface WeeklyFlowChartProps {
  data: WeeklyDataPoint[];
}

const WeeklyFlowChart: React.FC<WeeklyFlowChartProps> = ({ data }) => {
  const maxVal = Math.max(...data.flatMap((d) => [d.income, d.expense]));
  const chartH = 120;
  const barW = 18;
  const gap = 10;
  const groupW = barW * 2 + gap + 28;
  const svgW = data.length * groupW + 20;

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex-1">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Weekly Flow</h3>
          <p className="text-[10px] text-gray-400 mt-0.5">
            Income vs Expenses over the month
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
            <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">
              Income
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
            <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">
              Expense
            </span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <svg
        width="100%"
        viewBox={`0 0 ${svgW} ${chartH + 28}`}
        className="overflow-visible mt-2"
      >
        {data.map((d, i) => {
          const incH = Math.round((d.income / maxVal) * chartH);
          const expH = Math.round((d.expense / maxVal) * chartH);
          const x = i * groupW + 10;

          return (
            <g key={d.week}>
              {/* Income bar */}
              <rect
                x={x}
                y={chartH - incH}
                width={barW}
                height={incH}
                rx={5}
                fill="#3b82f6"
                opacity={0.8}
              />
              {/* Expense bar */}
              <rect
                x={x + barW + gap}
                y={chartH - expH}
                width={barW}
                height={expH}
                rx={5}
                fill="#f87171"
                opacity={0.8}
              />
              {/* Week label */}
              <text
                x={x + barW + gap / 2}
                y={chartH + 18}
                textAnchor="middle"
                fontSize={10}
                fill="#9ca3af"
                fontWeight={500}
                fontFamily="inherit"
              >
                {d.week}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default WeeklyFlowChart;