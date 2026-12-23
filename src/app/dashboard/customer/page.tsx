"use client";

import { useApp } from "@/context/AppContext";
import StatCard from "@/components/dashboard/StatCard";
import CustomerOrdersList from "@/components/dashboard/CustomerOrdersList";

export default function CustomerOverviewPage() {
  const { orders, currentUser } = useApp();
  if (!currentUser) return null;

  const mine = orders.filter((o) => o.customerId === currentUser.id);

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Orders" value={mine.length} />
        <StatCard
          label="Pending"
          value={mine.filter((o) => o.status === "pending").length}
        />
        <StatCard
          label="Accepted"
          value={mine.filter((o) => o.status === "accepted").length}
        />
        <StatCard
          label="Cancelled"
          value={mine.filter((o) => o.status === "cancelled").length}
        />
      </div>
      <CustomerOrdersList />
    </>
  );
}
