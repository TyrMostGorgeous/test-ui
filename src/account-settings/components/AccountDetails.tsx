import React, { useState } from "react";
import { ChevronDown, Save } from "lucide-react";
import { AccountDetailsForm } from "../types";

interface AccountDetailsProps {
  initial: AccountDetailsForm;
  onSave: (form: AccountDetailsForm) => void;
}

const CURRENCIES = [
  "IDR – Indonesia Rupiah",
  "USD – US Dollar",
  "EUR – Euro",
  "SGD – Singapore Dollar",
  "MYR – Malaysian Ringgit",
  "JPY – Japanese Yen",
];

const AccountDetails: React.FC<AccountDetailsProps> = ({ initial, onSave }) => {
  const [form, setForm] = useState<AccountDetailsForm>(initial);
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState<Partial<AccountDetailsForm>>({});

  const set = <K extends keyof AccountDetailsForm>(
    k: K,
    v: AccountDetailsForm[K]
  ) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
    setSaved(false);
  };

  const validate = () => {
    const e: Partial<AccountDetailsForm> = {};
    if (!form.fullName.trim()) e.fullName = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-4">
      <h3 className="text-sm font-bold text-gray-800 mb-5">Account Details</h3>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Full Name */}
        <div>
          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            className={`w-full px-3 py-2.5 bg-gray-50 border rounded-xl text-xs font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-100 transition ${
              errors.fullName ? "border-red-300" : "border-gray-200"
            }`}
          />
          {errors.fullName && (
            <p className="text-red-400 text-[10px] mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={`w-full px-3 py-2.5 bg-gray-50 border rounded-xl text-xs font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-100 transition ${
              errors.email ? "border-red-300" : "border-gray-200"
            }`}
          />
          {errors.email && (
            <p className="text-red-400 text-[10px] mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Currency */}
      <div className="mb-5">
        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
          Currency Preference
        </label>
        <div className="relative">
          <select
            value={form.currency}
            onChange={(e) => set("currency", e.target.value)}
            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
          >
            {CURRENCIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <ChevronDown
            size={13}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Save button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition shadow ${
            saved
              ? "bg-emerald-500 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          <Save size={12} />
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default AccountDetails;