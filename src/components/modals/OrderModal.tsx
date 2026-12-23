"use client";

import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { MenuItem } from "@/types";
import ModalShell from "./ModalShell";

export default function OrderModal() {
  const { orderItem, setOrderItem, currentUser, placeOrder } = useApp();
  if (!orderItem) return null;

  const close = () => setOrderItem(null);
  const initialAddress =
    currentUser?.role === "customer" ? "House 14, Road 7, Gulshan-1, Dhaka" : "";

  return (
    <ModalShell onClose={close}>
      <OrderForm
        key={`${orderItem.id}-${currentUser?.id ?? "guest"}`}
        item={orderItem}
        initialAddress={initialAddress}
        onClose={close}
        onSubmit={(input) => placeOrder(input)}
      />
    </ModalShell>
  );
}

function OrderForm({
  item,
  initialAddress,
  onClose,
  onSubmit,
}: {
  item: MenuItem;
  initialAddress: string;
  onClose: () => void;
  onSubmit: (input: {
    deliveryDate: string;
    deliveryAddress: string;
    message: string;
  }) => void;
}) {
  const [deliveryDate, setDeliveryDate] = useState("2026-12-25");
  const [deliveryAddress, setDeliveryAddress] = useState(initialAddress);
  const [orderMessage, setOrderMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ deliveryDate, deliveryAddress, message: orderMessage });
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl border border-orange-900/15 text-sm";
  const labelClass = "block text-xs font-bold uppercase text-brandMuted mb-1";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-bold">Order: {item.itemName}</h3>
        <button
          type="button"
          onClick={onClose}
          className="text-brandMuted hover:text-brandInk"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div>
        <label className={labelClass} htmlFor="delivery-date">
          Delivery Date
        </label>
        <input
          id="delivery-date"
          required
          type="date"
          value={deliveryDate}
          onChange={(e) => setDeliveryDate(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="delivery-address">
          Delivery Address
        </label>
        <input
          id="delivery-address"
          required
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          placeholder="Street, apartment, area"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="order-message">
          Special Instructions
        </label>
        <textarea
          id="order-message"
          rows={2}
          value={orderMessage}
          onChange={(e) => setOrderMessage(e.target.value)}
          placeholder="Optional notes for the kitchen..."
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-brandRed text-white font-semibold hover:bg-red-800"
      >
        Confirm Order (${item.price.toFixed(2)})
      </button>
    </form>
  );
}
