"use client";

import { Search } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/mock";
import PizzaCard from "./PizzaCard";

const selectClass =
  "px-3 py-2 rounded-xl bg-white border border-orange-900/15 text-sm font-medium focus:outline-none focus:border-brandRed";

export default function MenuSection({ featured = false }: { featured?: boolean }) {
  const {
    publicMenu,
    locations,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    locationFilter,
    setLocationFilter,
    sortOrder,
    setSortOrder,
    resetFilters,
  } = useApp();

  const items = featured ? publicMenu.slice(0, 6) : publicMenu;

  return (
    <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brandOrange mb-1">
            {featured ? "Dynamic Menu Showcase" : "Full Catalog"}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brandInk">
            {featured ? "Featured Menu Items" : "Browse PizzaHub Menu"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-brandMuted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pizza or kitchen..."
              className="pl-9 pr-3.5 py-2 rounded-xl bg-white border border-orange-900/15 text-sm focus:outline-none focus:border-brandRed w-56"
            />
          </div>
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className={selectClass}
            aria-label="Filter by location"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === "All" ? "All Locations" : loc}
              </option>
            ))}
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as typeof sortOrder)}
            className={selectClass}
            aria-label="Sort menu"
          >
            <option value="default">Sort: Featured</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition border ${
              selectedCategory === cat
                ? "bg-brandRed text-white border-brandRed shadow-sm"
                : "bg-white text-brandInk border-orange-900/15 hover:border-brandOrange"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-orange-900/10 p-12 text-center">
          <p className="font-display text-xl font-bold mb-2">
            No pizzas match your filters
          </p>
          <p className="text-sm text-brandMuted mb-4">
            Try clearing your search or switching categories.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-brandRed text-white text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <PizzaCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
