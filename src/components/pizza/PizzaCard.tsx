"use client";

import Image from "next/image";
import { MapPin, Store } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { MenuItem } from "@/types";

export default function PizzaCard({ item }: { item: MenuItem }) {
  const { setDetailItem, openOrderModal } = useApp();

  return (
    <div className="bg-white rounded-3xl border border-orange-900/10 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col h-full">
      <div className="relative h-52 w-full overflow-hidden bg-stone-100">
        <Image
          src={item.images[0]}
          alt={item.itemName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover hover:scale-105 transition duration-500"
        />
        {item.vendorPlan === "premium" && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brandOrange text-white text-xs font-bold shadow">
            Premium Kitchen
          </span>
        )}
        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-brandInk/85 text-white text-sm font-bold">
          ${item.price.toFixed(2)}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-brandOrange mb-1">
          <span>{item.category}</span>
          <span className="text-brandMuted flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {item.location}
          </span>
        </div>
        <h3 className="font-display text-xl font-bold text-brandInk mb-1.5">
          {item.itemName}
        </h3>
        <p className="text-sm text-brandMuted line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>
        <div className="text-xs text-brandMuted mb-4 flex items-center gap-1.5">
          <Store className="w-3.5 h-3.5 text-brandRed" />
          <span>{item.vendorName}</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-orange-900/10">
          <button
            onClick={() => setDetailItem(item)}
            className="px-3 py-2.5 rounded-xl border border-orange-900/15 text-sm font-semibold hover:bg-brandCream transition"
          >
            View Details
          </button>
          <button
            onClick={() => openOrderModal(item)}
            className="px-3 py-2.5 rounded-xl bg-brandRed text-white text-sm font-semibold hover:bg-red-800 transition"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}
