import React from "react";
import { CategorySpending } from "../types";

interface SpendingByCategoryProps {
  categories: CategorySpending[];
  total: string;
}

// Build SVG donut segments from percent array
const buildDonut = (
  categories: CategorySpending[],
  cx: number,
  cy: number,
  r: number,
  innerR: number
) => {
  let cumulativePercent = 0;

  return categories.map((cat) => {
    const startPercent = cumulativePercent;
    cumulativePercent += cat.percent;

    const start = percentToXY(startPercent, cx, cy, r);
    const end = percentToXY(cumulativePercent, cx, cy, r);
    const innerStart = percentToXY(cumulativePercent, cx, cy, innerR);
    const innerEnd = percentToXY(startPercent, cx, cy, innerR);

    const largeArc = cat.percent > 50 ? 1 : 0;

    const d = [
      `M ${start.x} ${start.y}`,
      `A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`,
      `L ${innerStart.x} ${innerStart.y}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerEnd.x} ${innerEnd.y}`,
      "Z",
    ].join(" ");

    return { d, color: cat.color };
  });
};

const percentToXY = (percent: number, cx: number, cy: number, r: number) => {
  const angle = (percent / 100) * 2 * Math.PI - Math.PI / 2;
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
};

const SpendingByCategory: React.FC<SpendingByCategoryProps> = ({
  categories,
  total,
}) => {
  const segments = buildDonut(categories, 75, 75, 65, 44);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm w-64 shrink-0">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Spending by Category
      </h3>

      <div className="flex flex-col items-center">
        {/* Donut */}
        <div className="relative">
          <svg width={150} height={150} viewBox="0 0 150 150">
            {segments.map((seg, i) => (
              <path key={i} d={seg.d} fill={seg.color} />
            ))}
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-[9px] text-gray-400 font-medium">Total</p>
            <p className="text-xs font-bold text-gray-800 leading-tight">
              {total}
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-3 w-full space-y-1.5">
          {categories.map((cat) => (
            <div key={cat.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full inline-block shrink-0"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-xs text-gray-600">{cat.label}</span>
              </div>
              <span className="text-xs font-semibold text-gray-700">
                {cat.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpendingByCategory;