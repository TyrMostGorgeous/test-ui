import React from "react";
import { Mail } from "lucide-react";
import { NotificationSettings } from "../types";

interface NotificationPreferencesProps {
  settings: NotificationSettings;
  onChange: (settings: NotificationSettings) => void;
}

const Toggle: React.FC<{ value: boolean; onChange: (v: boolean) => void }> = ({
  value,
  onChange,
}) => (
  <button
    onClick={() => onChange(!value)}
    className={`relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none ${
      value ? "bg-blue-600" : "bg-gray-200"
    }`}
  >
    <span
      className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
        value ? "translate-x-5" : "translate-x-0"
      }`}
    />
  </button>
);

const NotificationPreferences: React.FC<NotificationPreferencesProps> = ({
  settings,
  onChange,
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-4">
      <h3 className="text-sm font-bold text-gray-800 mb-4">
        Notification Preferences
      </h3>

      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
            <Mail size={14} className="text-blue-500" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-800">
              Email Notifications
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">
              Receive weekly summary and security alerts
            </p>
          </div>
        </div>
        <Toggle
          value={settings.emailNotifications}
          onChange={(v) => onChange({ ...settings, emailNotifications: v })}
        />
      </div>
    </div>
  );
};

export default NotificationPreferences;