"use client";

import { useApp } from "@/context/AppContext";
import StatCard from "@/components/dashboard/StatCard";

export default function AdminOverviewPage() {
  const { users, menuItems, transactions } = useApp();

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Users" value={users.length} />
      <StatCard label="Menu Items" value={menuItems.length} />
      <StatCard
        label="Pending Review"
        value={menuItems.filter((m) => m.status === "pending").length}
      />
      <StatCard label="Transactions" value={transactions.length} />
    </div>
  );
}
