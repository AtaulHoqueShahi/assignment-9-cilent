"use client";

import { useApp } from "@/context/AppContext";
import StatusBadge from "@/components/ui/StatusBadge";

export default function AdminMenuPage() {
  const { menuItems, updateMenuStatus, deleteMenuItem } = useApp();

  return (
    <div className="bg-white rounded-3xl border border-orange-900/10 p-6 space-y-3">
      <h3 className="font-display text-xl font-bold mb-2">Manage Menu Items</h3>
      {menuItems.map((m) => (
        <div
          key={m.id}
          className="p-4 rounded-2xl bg-brandCream flex flex-wrap items-center justify-between gap-3"
        >
          <div>
            <p className="font-bold">
              {m.itemName}{" "}
              <span className="text-xs text-brandMuted">by {m.vendorName}</span>
            </p>
            <StatusBadge status={m.status} />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => updateMenuStatus(m.id, "approved")}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
            >
              Approve
            </button>
            <button
              onClick={() => updateMenuStatus(m.id, "rejected")}
              className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold"
            >
              Reject
            </button>
            <button
              onClick={() => deleteMenuItem(m.id)}
              className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
