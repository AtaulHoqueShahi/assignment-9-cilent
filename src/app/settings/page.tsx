"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function SettingsPage() {
  const router = useRouter();
  const { currentUser, updateDisplayName, notify } = useApp();
  const [displayName, setDisplayName] = useState(currentUser?.name ?? "");

  useEffect(() => {
    if (!currentUser) {
      router.replace("/auth?mode=signin");
    }
  }, [currentUser, router]);

  // Re-seed the input when a different user becomes active.
  const [prevUserId, setPrevUserId] = useState(currentUser?.id);
  if (currentUser && prevUserId !== currentUser.id) {
    setPrevUserId(currentUser.id);
    setDisplayName(currentUser.name);
  }

  if (!currentUser) return null;

  const handleSave = () => {
    updateDisplayName(displayName);
    notify("Profile updated (role & subscription remain server-protected).");
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-14">
      <div className="bg-white rounded-3xl border border-orange-900/10 p-8 shadow-sm space-y-5">
        <h2 className="font-display text-2xl font-bold">Profile Settings</h2>
        <div className="flex items-center gap-4">
          <Image
            src={currentUser.image}
            alt={currentUser.name}
            width={64}
            height={64}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <p className="font-bold text-lg">{currentUser.name}</p>
            <p className="text-sm text-brandMuted capitalize">
              Role locked: {currentUser.role}
            </p>
          </div>
        </div>
        <div>
          <label
            className="block text-xs font-bold uppercase text-brandMuted mb-1"
            htmlFor="display-name"
          >
            Display Name
          </label>
          <input
            id="display-name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-orange-900/15 text-sm"
          />
        </div>
        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-brandRed text-white text-sm font-semibold"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
