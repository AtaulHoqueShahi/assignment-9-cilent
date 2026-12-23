"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";

export default function AdminUsersPage() {
  const { users, toggleBlockUser } = useApp();
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("all");

  const filterClass =
    "px-3 py-2 rounded-xl bg-white border border-orange-900/15 text-sm font-medium focus:outline-none focus:border-brandRed";

  return (
    <div className="bg-white rounded-3xl border border-orange-900/10 p-6 space-y-4">
      <div className="flex flex-wrap gap-3 justify-between">
        <h3 className="font-display text-xl font-bold">Manage Users</h3>
        <div className="flex gap-2">
          <input
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
            placeholder="Search name or email..."
            className="px-3 py-1.5 rounded-xl border border-orange-900/15 text-sm"
          />
          <select
            value={userRoleFilter}
            onChange={(e) => setUserRoleFilter(e.target.value)}
            className={filterClass}
            aria-label="Filter users by role"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customer</option>
            <option value="vendor">Vendor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
      <div className="space-y-2.5">
        {users
          .filter((u) => (userRoleFilter === "all" ? true : u.role === userRoleFilter))
          .filter((u) =>
            !userSearch.trim()
              ? true
              : u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
                u.email.toLowerCase().includes(userSearch.toLowerCase()),
          )
          .map((u) => (
            <div
              key={u.id}
              className="p-3.5 rounded-2xl bg-brandCream flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-bold text-sm">
                  {u.name} <span className="text-xs text-brandMuted">({u.role})</span>
                </p>
                <p className="text-xs text-brandMuted">{u.email}</p>
              </div>
              {u.role !== "admin" && (
                <button
                  onClick={() => toggleBlockUser(u.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    u.isBlocked ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
                  }`}
                >
                  {u.isBlocked ? "Unblock" : "Block"}
                </button>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
