"use client";

import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import StatusBadge from "@/components/ui/StatusBadge";

export default function VendorMenuItemsList() {
  const { menuItems, currentUser, deleteMenuItem } = useApp();
  if (!currentUser) return null;

  return (
    <div className="bg-white rounded-3xl border border-orange-900/10 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-bold">My Menu Items</h3>
        <Link
          href="/dashboard/vendor/add-item"
          className="px-4 py-2 rounded-xl bg-brandRed text-white text-xs font-semibold"
        >
          + Add Item
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {menuItems
          .filter((m) => m.vendorId === currentUser.id)
          .map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-2xl bg-brandCream border border-orange-900/10 flex gap-3"
            >
              <Image
                src={m.images[0]}
                alt={m.itemName}
                width={80}
                height={80}
                className="w-20 h-20 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold truncate">{m.itemName}</p>
                  <StatusBadge status={m.status} />
                </div>
                <p className="text-sm font-semibold text-brandOrange">
                  ${m.price.toFixed(2)}
                </p>
                <button
                  onClick={() => deleteMenuItem(m.id)}
                  className="mt-2 text-xs text-red-600 font-semibold hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
