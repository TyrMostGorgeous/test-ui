import React from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  BarChart2,
  Wallet,
  Settings,
  LogOut,
  Layers,
} from "lucide-react";

interface SidebarProps {
  activeNav: string;
  onNavChange: (id: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "reports", label: "Reports", icon: BarChart2 },
  { id: "budgets", label: "Budgets", icon: Wallet },
  { id: "settings", label: "Settings", icon: Settings },
];

const Sidebar: React.FC<SidebarProps> = ({ activeNav, onNavChange }) => {
  return (
    <aside className="w-52 min-h-screen bg-white border-r border-gray-100 flex flex-col py-5 px-4 fixed left-0 top-0 z-20">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8 px-1">
        <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
          <Layers size={15} className="text-white" />
        </div>
        <div>
          <span className="text-blue-600 font-bold text-base leading-none">Spendly</span>
          <p className="text-gray-400 text-[9px] leading-tight font-medium tracking-wide uppercase">
            Personal Finance
          </p>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              onClick={() => onNavChange(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 w-full text-left
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                }`}
            >
              <Icon size={16} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150 w-full">
        <LogOut size={16} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;