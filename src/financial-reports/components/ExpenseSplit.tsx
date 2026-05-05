import React from "react";
import { ExpenseCategory } from "../types";

interface ExpenseSplitProps {
  categories: ExpenseCategory[];
  analyzed?: number;
}

const toXY = (pct: number, cx: number, cy: number, r: number) => {
  const angle = (pct / 100) * 2 * Math.PI - Math.PI / 2;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
};

const buildSegments = (
  cats: ExpenseCategory[],
  cx: number,
  cy: number,
  r: number,
  ir: number
) => {
  let cum = 0;
  return cats.map((c) => {
    const start = cum;
    cum += c.percent;
    const s1 = toXY(start, cx, cy, r);
    const e1 = toXY(cum, cx, cy, r);
    const s2 = toXY(cum, cx, cy, ir);
    const e2 = toXY(start, cx, cy, ir);
    const lg = c.percent > 50 ? 1 : 0;
    const d = `M ${s1.x} ${s1.y} A ${r} ${r} 0 ${lg} 1 ${e1.x} ${e1.y} L ${s2.x} ${s2.y} A ${ir} ${ir} 0 ${lg} 0 ${e2.x} ${e2.y} Z`;
    return { d, color: c.color };
  });
};

const ExpenseSplit: React.FC<ExpenseSplitProps> = ({
  categories,
  analyzed = 100,
}) => {
  const segs = buildSegments(categories, 75, 75, 65, 46);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm w-64 shrink-0">
      <h3 className="text-sm font-semibold text-gray-800">Expense Split</h3>
      <p className="text-[10px] text-gray-400 mt-0.5 mb-3">
        Proportional spending by category
      </p>

      {/* Donut */}
      <div className="flex justify-center mb-4 relative">
        <svg width={150} height={150} viewBox="0 0 150 150">
          {segs.map((s, i) => (
            <path key={i} d={s.d} fill={s.color} />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xl font-bold text-gray-800 leading-tight">
            {analyzed}%
          </p>
          <p className="text-[9px] text-gray-400 font-medium uppercase tracking-wide">
            Analysed
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2">
        {categories.map((c) => (
          <div key={c.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: c.color }}
              />
              <span className="text-xs text-gray-600">{c.label}</span>
            </div>
            <span className="text-xs font-semibold text-gray-700">
              {c.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseSplit;