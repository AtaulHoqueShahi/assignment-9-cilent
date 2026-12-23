"use client";

import { useApp } from "@/context/AppContext";
import StatusBadge from "@/components/ui/StatusBadge";

export default function AdminTransactionsPage() {
  const { transactions } = useApp();

  return (
    <div className="bg-white rounded-3xl border border-orange-900/10 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-bold">Platform Transactions</h3>
        <span className="text-xs font-semibold text-brandMuted bg-brandCream px-3 py-1 rounded-full">
          Read-only Ledger
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-orange-900/10 text-xs uppercase text-brandMuted">
              <th className="py-2">Vendor</th>
              <th className="py-2">Plan</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Status</th>
              <th className="py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="border-b border-orange-900/5">
                <td className="py-3 font-semibold">{t.vendorName}</td>
                <td className="py-3 uppercase">{t.plan}</td>
                <td className="py-3">${t.amount.toFixed(2)}</td>
                <td className="py-3">
                  <StatusBadge status={t.status} />
                </td>
                <td className="py-3 text-brandMuted">{t.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
