import React, { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";

interface DeleteAccountModalProps {
  email: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  email,
  onCancel,
  onConfirm,
}) => {
  const [input, setInput] = useState("");
  const confirmed = input === email;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-80 overflow-hidden">
        <div className="px-6 pt-6 pb-5 flex flex-col items-center text-center">
          {/* Icon */}
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
            <AlertTriangle size={22} className="text-red-500" />
          </div>

          <h2 className="text-base font-bold text-gray-900 mb-1">
            Delete Account
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            This action is <span className="font-bold text-red-500">permanent</span> and cannot be undone.
            All your data will be deleted.
          </p>

          {/* Confirm input */}
          <div className="w-full mb-5 text-left">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
              Type your email to confirm
            </label>
            <input
              type="email"
              placeholder={email}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-300 transition placeholder:text-gray-300"
            />
            {input.length > 0 && !confirmed && (
              <p className="text-red-400 text-[10px] mt-1">Email doesn't match</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 w-full">
            <button
              onClick={onCancel}
              className="flex-1 py-2.5 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={!confirmed}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition shadow ${
                confirmed
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-red-100 text-red-300 cursor-not-allowed"
              }`}
            >
              <Trash2 size={13} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccountModal;