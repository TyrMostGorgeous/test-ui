import React from "react";
import { User, Bell } from "lucide-react";
import { SettingsTab } from "../types";

interface SettingsSidebarProps {
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
}

const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: "general", label: "General", icon: <User size={14} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={14} /> },
];

const SettingsSidebar: React.FC<SettingsSidebarProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="w-48 shrink-0">
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-2 flex flex-col gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all w-full text-left ${
              activeTab === tab.id
                ? "bg-blue-50 text-blue-600"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SettingsSidebar;