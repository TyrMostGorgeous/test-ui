import React, { useRef } from "react";
import { Mail, Pencil } from "lucide-react";
import { UserProfile } from "../types";

interface ProfileHeaderProps {
  profile: UserProfile;
  onAvatarChange: (url: string) => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profile,
  onAvatarChange,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onAvatarChange(url);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-6 py-5 flex items-center gap-5 mb-5">
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl font-bold text-white">
              {profile.fullName.charAt(0)}
            </span>
          )}
        </div>
        {/* Edit avatar button */}
        <button
          onClick={() => fileRef.current?.click()}
          className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow transition"
        >
          <Pencil size={10} className="text-white" />
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h2 className="text-lg font-bold text-gray-900 leading-tight">
          {profile.fullName}
        </h2>
        <div className="flex items-center gap-1.5 mt-0.5">
          <Mail size={11} className="text-gray-400" />
          <span className="text-xs text-gray-400">{profile.email}</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2.5 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full uppercase tracking-wide">
            {profile.memberType}
          </span>
          <span className="text-[10px] text-gray-400 font-medium">
            ID: {profile.memberId}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;