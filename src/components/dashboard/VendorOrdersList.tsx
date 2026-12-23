"use client";

import { useApp } from "@/context/AppContext";
import StatusBadge from "@/components/ui/StatusBadge";

export default function VendorOrdersList() {
  const { orders, currentUser, vendorOrderDecision } = useApp();
  if (!currentUser) return null;

  return (
    <div className="bg-white rounded-3xl border border-orange-900/10 p-6 space-y-3">
      <h3 className="font-display text-xl font-bold mb-2">Customer Orders</h3>
      {orders
        .filter((o) => o.vendorId === currentUser.id)
        .map((o) => (
          <div
            key={o.id}
            className="p-4 rounded-2xl bg-brandCream border border-orange-900/10 flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <p className="font-bold">
                {o.itemName} — {o.customerName}
              </p>
              <p className="text-xs text-brandMuted">
                Delivery: {o.deliveryDate} • {o.deliveryAddress}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={o.status} />
              {o.status === "pending" && (
                <>
                  <button
                    onClick={() => vendorOrderDecision(o.id, "accepted")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => vendorOrderDecision(o.id, "rejected")}
                    className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold"
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
    </div>
  );
}
