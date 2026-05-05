import React from "react";
import { Search, Bell, HelpCircle } from "lucide-react";

interface HeaderProps {
  userName?: string;
  userRole?: string;
  avatarUrl?: string;
}

const Header: React.FC<HeaderProps> = ({
  userName = "Alex Sterling",
  userRole = "Premium User",
}) => {
  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-6 fixed top-0 left-52 right-0 z-10">
      {/* Search */}
      <div className="relative w-64">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search analytics..."
          className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Notification */}
        <button className="relative w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition">
          <Bell size={15} className="text-gray-500" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>

        {/* Help */}
        <button className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition">
          <HelpCircle size={15} className="text-gray-500" />
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-200 mx-1" />

        {/* User info */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="text-right">
            <p className="text-xs font-semibold text-gray-800 leading-tight">
              {userName}
            </p>
            <p className="text-[10px] text-gray-400 leading-tight">{userRole}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold text-sm ring-2 ring-orange-200 group-hover:ring-orange-300 transition">
            {userName.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;