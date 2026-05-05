import React from "react";
import { Calendar } from "lucide-react";

interface ReportsHeaderProps {
  period?: string;
}

const ReportsHeader: React.FC<ReportsHeaderProps> = ({
  period = "October 2023",
}) => {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 leading-tight">
          Financial Performance
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          Insights and visual analytics for your wealth
        </p>
      </div>
      <button className="flex items-center gap-2 border border-gray-200 bg-white rounded-lg px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition shadow-sm">
        <Calendar size={13} className="text-gray-400" />
        {period}
      </button>
    </div>
  );
};

export default ReportsHeader;