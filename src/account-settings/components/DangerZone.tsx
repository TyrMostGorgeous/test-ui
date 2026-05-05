import React from "react";

interface DangerZoneProps {
  onDeleteAccount: () => void;
  onLogout: () => void;
}

const DangerZone: React.FC<DangerZoneProps> = ({
  onDeleteAccount,
  onLogout,
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-bold text-red-500 mb-1">Danger Zone</h3>
      <p className="text-[11px] text-gray-400 mb-4">
        Once you delete your account, there is no going back. Please be certain.
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={onDeleteAccount}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-bold transition shadow"
        >
          Delete Account
        </button>
        <button
          onClick={onLogout}
          className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-bold transition"
        >
          Logout Account
        </button>
      </div>
    </div>
  );
};

export default DangerZone;