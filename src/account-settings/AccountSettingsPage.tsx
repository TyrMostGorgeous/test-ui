import React, { useState } from "react";
import ProfileHeader from "./components/ProfileHeader";
import SettingsSidebar from "./components/SettingsSidebar";
import AccountDetails from "./components/AccountDetails";
import ChangePassword from "./components/ChangePassword";
import NotificationPreferences from "./components/NotificationPreferences";
import DangerZone from "./components/DangerZone";
import LogoutModal from "./components/LogoutModal";
import DeleteAccountModal from "./components/DeleteAccountModal";
import {
  UserProfile,
  AccountDetailsForm,
  ChangePasswordForm,
  NotificationSettings,
  SettingsTab,
} from "./types";

// ─── Initial State ────────────────────────────────────────────────────────────
const INITIAL_PROFILE: UserProfile = {
  fullName: "Dahlan Ganteng",
  email: "Markroberto777@spendly.io",
  currency: "IDR – Indonesia Rupiah",
  memberType: "Premium Member",
  memberId: "FT-88291",
};

// ─── AccountSettingsPage ──────────────────────────────────────────────────────
const AccountSettingsPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
  });
  const [showLogout, setShowLogout] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const handleProfileSave = (form: AccountDetailsForm) => {
    setProfile((p) => ({ ...p, ...form }));
  };

  const handlePasswordSave = (_form: ChangePasswordForm) => {
    // In real app: call API
    console.log("Password updated");
  };

  const handleLogout = () => {
    setShowLogout(false);
    alert("Logged out! (integrate with auth system)");
  };

  const handleDeleteAccount = () => {
    setShowDelete(false);
    alert("Account deleted! (integrate with auth system)");
  };

  return (
    <main className="flex-1 bg-gray-50 min-h-screen px-7 py-6">
      {/* Profile Header */}
      <ProfileHeader
        profile={profile}
        onAvatarChange={(url) => setProfile((p) => ({ ...p, avatarUrl: url }))}
      />

      {/* Content */}
      <div className="flex gap-5">
        {/* Sidebar */}
        <SettingsSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {activeTab === "general" && (
            <>
              <AccountDetails
                initial={{
                  fullName: profile.fullName,
                  email: profile.email,
                  currency: profile.currency,
                }}
                onSave={handleProfileSave}
              />
              <ChangePassword onSave={handlePasswordSave} />
              <DangerZone
                onDeleteAccount={() => setShowDelete(true)}
                onLogout={() => setShowLogout(true)}
              />
            </>
          )}

          {activeTab === "notifications" && (
            <NotificationPreferences
              settings={notifications}
              onChange={setNotifications}
            />
          )}
        </div>
      </div>

      {/* Modals */}
      {showLogout && (
        <LogoutModal
          onCancel={() => setShowLogout(false)}
          onConfirm={handleLogout}
        />
      )}

      {showDelete && (
        <DeleteAccountModal
          email={profile.email}
          onCancel={() => setShowDelete(false)}
          onConfirm={handleDeleteAccount}
        />
      )}
    </main>
  );
};

export default AccountSettingsPage;