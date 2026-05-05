import React, { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { ChangePasswordForm } from "../types";

interface ChangePasswordProps {
  onSave: (form: ChangePasswordForm) => void;
}

const ChangePassword: React.FC<ChangePasswordProps> = ({ onSave }) => {
  const [form, setForm] = useState<ChangePasswordForm>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [show, setShow] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [errors, setErrors] = useState<Partial<ChangePasswordForm>>({});
  const [success, setSuccess] = useState(false);

  const set = <K extends keyof ChangePasswordForm>(
    k: K,
    v: string
  ) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
    setSuccess(false);
  };

  const validate = () => {
    const e: Partial<ChangePasswordForm> = {};
    if (!form.currentPassword) e.currentPassword = "Required";
    if (form.newPassword.length < 8)
      e.newPassword = "Min 8 characters";
    if (form.newPassword !== form.confirmPassword)
      e.confirmPassword = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave(form);
    setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const Field = ({
    label,
    field,
    showKey,
  }: {
    label: string;
    field: keyof ChangePasswordForm;
    showKey: keyof typeof show;
  }) => (
    <div>
      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
        {label}
      </label>
      <div className={`relative flex items-center border rounded-xl bg-gray-50 focus-within:ring-2 focus-within:ring-blue-100 transition ${errors[field] ? "border-red-300" : "border-gray-200"}`}>
        <input
          type={show[showKey] ? "text" : "password"}
          value={form[field]}
          onChange={(e) => set(field, e.target.value)}
          placeholder="••••••••"
          className="flex-1 px-3 py-2.5 bg-transparent text-xs font-medium text-gray-800 focus:outline-none placeholder:text-gray-300"
        />
        <button
          type="button"
          onClick={() => setShow((p) => ({ ...p, [showKey]: !p[showKey] }))}
          className="px-3 text-gray-400 hover:text-gray-600 transition"
        >
          {show[showKey] ? <EyeOff size={13} /> : <Eye size={13} />}
        </button>
      </div>
      {errors[field] && (
        <p className="text-red-400 text-[10px] mt-1">{errors[field]}</p>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-4">
      <div className="flex items-center gap-2 mb-5">
        <Lock size={14} className="text-blue-500" />
        <h3 className="text-sm font-bold text-gray-800">Change Password</h3>
      </div>

      <div className="space-y-4 mb-5">
        <Field
          label="Current Password"
          field="currentPassword"
          showKey="current"
        />
        <div className="grid grid-cols-2 gap-4">
          <Field label="New Password" field="newPassword" showKey="new" />
          <Field
            label="Confirm New Password"
            field="confirmPassword"
            showKey="confirm"
          />
        </div>
      </div>

      {success && (
        <p className="text-emerald-500 text-xs font-semibold mb-3">
          ✓ Password updated successfully!
        </p>
      )}

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow"
        >
          Update Password
        </button>
      </div>
    </div>
  );
};

export default ChangePassword;