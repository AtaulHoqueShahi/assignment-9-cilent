"use client";

import { useApp } from "@/context/AppContext";
import StatCard from "@/components/dashboard/StatCard";
import VendorMenuItemsList from "@/components/dashboard/VendorMenuItemsList";

export default function VendorOverviewPage() {
  const { menuItems, orders, currentUser } = useApp();
  if (!currentUser) return null;

  const mine = menuItems.filter((m) => m.vendorId === currentUser.id);

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="My Items" value={mine.length} />
        <StatCard
          label="Active Items"
          value={mine.filter((m) => m.active).length}
        />
        <StatCard
          label="Pending Orders"
          value={
            orders.filter((o) => o.vendorId === currentUser.id && o.status === "pending")
              .length
          }
        />
        <StatCard
          label="Plan"
          value={(currentUser.subscriptionPlan || "free").toUpperCase()}
        />
      </div>
      <VendorMenuItemsList />
    </>
  );
}
