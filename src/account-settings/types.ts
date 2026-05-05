// ─── Account Settings Types ───────────────────────────────────────────────────

export interface UserProfile {
  fullName: string;
  email: string;
  currency: string;
  avatarUrl?: string;
  memberType: string;
  memberId: string;
}

export interface AccountDetailsForm {
  fullName: string;
  email: string;
  currency: string;
}

export interface ChangePasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface NotificationSettings {
  emailNotifications: boolean;
}

export type SettingsTab = "general" | "notifications";