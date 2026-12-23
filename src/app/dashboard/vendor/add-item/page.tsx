"use client";

import { useState, type FormEvent } from "react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/mock";
import { inputClass, labelClass } from "@/components/dashboard/StatCard";

export default function VendorAddItemPage() {
  const { addMenuItem } = useApp();
  const [newItemName, setNewItemName] = useState("");
  const [newItemCategory, setNewItemCategory] = useState<string>("Classic Pizzas");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [newItemLocation, setNewItemLocation] = useState("Banani, Dhaka");
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemImageUrl, setNewItemImageUrl] = useState(
    "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=80",
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    addMenuItem({
      itemName: newItemName,
      category: newItemCategory,
      description: newItemDesc,
      price: parseFloat(newItemPrice) || 12.0,
      location: newItemLocation,
      imageUrl: newItemImageUrl,
    });
    setNewItemName("");
    setNewItemPrice("");
    setNewItemDesc("");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-3xl border border-orange-900/10 p-6 space-y-4"
    >
      <h3 className="font-display text-2xl font-bold">Add Menu Item</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="new-item-name">
            Item Name
          </label>
          <input
            id="new-item-name"
            required
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder="e.g. Truffle Burrata Pizza"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="new-item-category">
            Category
          </label>
          <select
            id="new-item-category"
            value={newItemCategory}
            onChange={(e) => setNewItemCategory(e.target.value)}
            className={inputClass}
          >
            {CATEGORIES.filter((c) => c !== "All").map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="new-item-price">
            Price (USD)
          </label>
          <input
            id="new-item-price"
            required
            type="number"
            step="0.01"
            value={newItemPrice}
            onChange={(e) => setNewItemPrice(e.target.value)}
            placeholder="16.50"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="new-item-location">
            Location
          </label>
          <input
            id="new-item-location"
            required
            value={newItemLocation}
            onChange={(e) => setNewItemLocation(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="new-item-image">
          ImgBB / Image URL
        </label>
        <input
          id="new-item-image"
          required
          value={newItemImageUrl}
          onChange={(e) => setNewItemImageUrl(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="new-item-desc">
          Description
        </label>
        <textarea
          id="new-item-desc"
          required
          rows={3}
          value={newItemDesc}
          onChange={(e) => setNewItemDesc(e.target.value)}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-brandRed text-white font-semibold hover:bg-red-800"
      >
        Submit for Approval
      </button>
    </form>
  );
}
