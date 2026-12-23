"use client";

import type { FormEvent } from "react";
import { X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import ModalShell from "./ModalShell";

export default function StripeModal() {
  const { stripeModalOpen, setStripeModalOpen, upgradeToPremium } = useApp();
  if (!stripeModalOpen) return null;

  const close = () => setStripeModalOpen(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    upgradeToPremium();
  };

  return (
    <ModalShell onClose={close}>
      <form
        onSubmit={onSubmit}
        className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-indigo-600">
              Stripe Checkout (Vendor Subscription)
            </p>
            <h3 className="font-display text-xl font-bold">
              Upgrade to Premium — $29.00
            </h3>
          </div>
          <button
            type="button"
            onClick={close}
            className="text-brandMuted hover:text-brandInk"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-3.5 rounded-2xl bg-brandCream text-xs text-brandMuted space-y-1">
          <p>• Unlimited active menu items</p>
          <p>• Webhook-verified subscription activation</p>
          <p>• Demo test card: 4242 •••• •••• 4242</p>
        </div>
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
        >
          Complete Test Payment
        </button>
      </form>
    </ModalShell>
  );
}
