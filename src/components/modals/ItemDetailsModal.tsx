"use client";

import Image from "next/image";
import { useApp } from "@/context/AppContext";
import ModalShell from "./ModalShell";

export default function ItemDetailsModal() {
  const { detailItem, setDetailItem, openOrderModal } = useApp();
  if (!detailItem) return null;

  const close = () => setDetailItem(null);

  return (
    <ModalShell onClose={close}>
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl">
        <div className="relative w-full h-60 bg-stone-100">
          <Image
            src={detailItem.images[0]}
            alt={detailItem.itemName}
            fill
            sizes="(max-width: 640px) 100vw, 576px"
            className="object-cover"
          />
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase text-brandOrange">
                {detailItem.category}
              </p>
              <h3 className="font-display text-2xl font-bold">{detailItem.itemName}</h3>
              <p className="text-xs text-brandMuted">
                {detailItem.vendorName} • {detailItem.location}
              </p>
            </div>
            <span className="font-display text-2xl font-extrabold text-brandRed">
              ${detailItem.price.toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-brandMuted leading-relaxed">
            {detailItem.description}
          </p>
          <div className="flex gap-3 pt-2">
            <button
              onClick={close}
              className="flex-1 py-2.5 rounded-xl border border-orange-900/15 font-semibold text-sm"
            >
              Close
            </button>
            <button
              onClick={() => {
                const target = detailItem;
                setDetailItem(null);
                openOrderModal(target);
              }}
              className="flex-1 py-2.5 rounded-xl bg-brandRed text-white font-semibold text-sm hover:bg-red-800"
            >
              Order This Pizza
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
