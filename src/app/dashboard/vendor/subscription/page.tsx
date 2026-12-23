"use client";

import { useApp } from "@/context/AppContext";

export default function VendorSubscriptionPage() {
  const { currentUser, setStripeModalOpen } = useApp();
  if (!currentUser) return null;
  const isPremium = currentUser.subscriptionPlan === "premium";

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-3xl border border-orange-900/10 p-6">
        <p className="text-xs font-bold uppercase text-brandMuted">Current / Free</p>
        <h3 className="font-display text-2xl font-bold mt-1">Free Plan — $0</h3>
        <ul className="mt-4 space-y-2 text-sm text-brandMuted">
          <li>• Max 3 active menu items</li>
          <li>• Basic vendor dashboard &amp; order management</li>
        </ul>
      </div>
      <div className="bg-brandInk text-white rounded-3xl p-6 shadow-xl">
        <p className="text-xs font-bold uppercase text-brandOrange">Recommended</p>
        <h3 className="font-display text-2xl font-bold mt-1">Premium Plan — $29/mo</h3>
        <ul className="mt-4 space-y-2 text-sm text-stone-300">
          <li>• Unlimited active menu items</li>
          <li>• Premium Kitchen badge &amp; featured homepage placement</li>
          <li>• Stripe Checkout + Webhook verified</li>
        </ul>
        <button
          disabled={isPremium}
          onClick={() => setStripeModalOpen(true)}
          className="mt-6 w-full py-3 rounded-xl bg-brandOrange hover:bg-orange-600 disabled:bg-emerald-700 font-semibold text-sm transition"
        >
          {isPremium ? "Active Premium Plan" : "Upgrade to Premium"}
        </button>
      </div>
    </div>
  );
}
