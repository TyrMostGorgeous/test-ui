import React, { useState } from "react";
import { X, Calendar, ArrowRight } from "lucide-react";

interface DatePickerModalProps {
  onClose: () => void;
  onSave: (date: string) => void;
  initialDate?: string;
}

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const DatePickerModal: React.FC<DatePickerModalProps> = ({
  onClose,
  onSave,
  initialDate,
}) => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    initialDate ? new Date(initialDate) : new Date()
  );
  const [selected, setSelected] = useState<number | null>(
    initialDate ? new Date(initialDate).getDate() : today.getDate()
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () =>
    setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () =>
    setViewDate(new Date(year, month + 1, 1));

  const handleSave = () => {
    if (!selected) return;
    const d = new Date(year, month, selected);
    const formatted = d.toLocaleDateString("en-US", {
      month: "short", day: "2-digit", year: "numeric",
    });
    onSave(formatted);
    onClose();
  };

  const isToday = (d: number) =>
    d === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-gray-50 rounded-2xl shadow-2xl w-72 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Calendar size={16} className="text-white" />
            </div>
            <h2 className="text-base font-bold text-gray-900">Select Date</h2>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-gray-500 transition"
          >
            <X size={13} />
          </button>
        </div>

        {/* Calendar */}
        <div className="bg-white mx-4 rounded-xl p-4 mb-3 shadow-sm border border-gray-100">
          {/* Month nav */}
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={prevMonth}
              className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 text-sm font-bold transition"
            >
              ‹
            </button>
            <span className="text-sm font-semibold text-gray-700">
              {MONTHS[month]} {year}
            </span>
            <button
              onClick={nextMonth}
              className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 text-sm font-bold transition"
            >
              ›
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map((d) => (
              <div
                key={d}
                className="text-center text-[10px] font-semibold text-gray-400 py-1"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-y-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
              const isSel = d === selected;
              const itToday = isToday(d);
              return (
                <button
                  key={d}
                  onClick={() => setSelected(d)}
                  className={`w-8 h-8 mx-auto flex items-center justify-center rounded-full text-xs font-medium transition
                    ${isSel ? "bg-blue-600 text-white font-bold shadow" : ""}
                    ${itToday && !isSel ? "border border-blue-400 text-blue-600 font-semibold" : ""}
                    ${!isSel && !itToday ? "text-gray-700 hover:bg-gray-100" : ""}
                  `}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>

        {/* Today label */}
        <div className="flex justify-center mb-3">
          <span className="text-[11px] text-gray-400">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5 mb-0.5" />
            Today: {MONTHS[today.getMonth()]} {today.getDate()}, {today.getFullYear()}
          </span>
        </div>

        {/* Save button */}
        <div className="px-4 pb-5">
          <button
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-sm shadow"
          >
            Save Date
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DatePickerModal;