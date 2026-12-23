"use client";

import Image from "next/image";
import { useApp } from "@/context/AppContext";
import StatusBadge from "@/components/ui/StatusBadge";

export default function CustomerOrdersList() {
  const { orders, currentUser, cancelOrder } = useApp();
  if (!currentUser) return null;

  return (
    <div className="bg-white rounded-3xl border border-orange-900/10 p-6">
      <h3 className="font-display text-xl font-bold mb-4">My Orders</h3>
      <div className="space-y-3">
        {orders
          .filter((o) => o.customerId === currentUser.id)
          .map((o) => (
            <div
              key={o.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-brandCream border border-orange-900/10"
            >
              <div className="flex items-center gap-3.5">
                <Image
                  src={o.itemImage}
                  alt={o.itemName}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <p className="font-bold">{o.itemName}</p>
                  <p className="text-xs text-brandMuted">
                    {o.vendorName} • Delivery: {o.deliveryDate}
                  </p>
                  <p className="text-xs text-brandMuted">{o.deliveryAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={o.status} />
                {o.status === "pending" && (
                  <button
                    onClick={() => cancelOrder(o.id)}
                    className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
