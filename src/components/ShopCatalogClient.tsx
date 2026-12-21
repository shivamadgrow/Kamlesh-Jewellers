"use client";

import React, { useMemo, useState } from "react";
import { EnrichedProduct } from "@/lib/store-data";
import { ProductCard } from "./ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface CategoryOption {
  id: string;
  name: string;
  slug: string;
}

export function ShopCatalogClient({
  products,
  categories,
  initialCategory = "all",
  initialQuery = "",
  lockCategory = false,
}: {
  products: EnrichedProduct[];
  categories: CategoryOption[];
  initialCategory?: string;
  initialQuery?: string;
  lockCategory?: boolean;
}) {
  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [metal, setMetal] = useState("all");
  const [purity, setPurity] = useState("all");
  const [occasion, setOccasion] = useState("all");
  const [gender, setGender] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [weightRange, setWeightRange] = useState("all");
  const [piercingOnly, setPiercingOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(20);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const purities = useMemo(
    () => Array.from(new Set(products.map((p) => p.purity))),
    [products]
  );
  const occasions = useMemo(
    () => Array.from(new Set(products.map((p) => p.occasion))),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (metal !== "all" && p.metal.toLowerCase() !== metal.toLowerCase())
        return false;
      if (purity !== "all" && p.purity !== purity) return false;
      if (occasion !== "all" && p.occasion !== occasion) return false;
      if (gender !== "all" && p.gender !== gender) return false;
      if (piercingOnly && !p.isPiercingFriendly) return false;

      if (priceRange === "under-25k" && p.finalPrice >= 25000) return false;
      if (
        priceRange === "25k-75k" &&
        (p.finalPrice < 25000 || p.finalPrice >= 75000)
      )
        return false;
      if (
        priceRange === "75k-200k" &&
        (p.finalPrice < 75000 || p.finalPrice >= 200000)
      )
        return false;
      if (priceRange === "200k-plus" && p.finalPrice < 200000) return false;

      if (weightRange === "under-5" && p.weightGrams >= 5) return false;
      if (
        weightRange === "5-15" &&
        (p.weightGrams < 5 || p.weightGrams >= 15)
      )
        return false;
      if (
        weightRange === "15-35" &&
        (p.weightGrams < 15 || p.weightGrams >= 35)
      )
        return false;
      if (weightRange === "35-plus" && p.weightGrams < 35) return false;

      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const hay = `${p.name} ${p.sku} ${p.subCategory} ${p.metal} ${p.purity} ${p.tags} ${p.occasion}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.finalPrice - b.finalPrice);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.finalPrice - a.finalPrice);
    } else if (sortBy === "weight-asc") {
      list = [...list].sort((a, b) => a.weightGrams - b.weightGrams);
    } else if (sortBy === "newest") {
      list = [...list].sort(
        (a, b) => Number(b.isNewArrival) - Number(a.isNewArrival)
      );
    } else {
      list = [...list].sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          Number(b.isBestseller) - Number(a.isBestseller)
      );
    }
    return list;
  }, [
    products,
    category,
    metal,
    purity,
    occasion,
    gender,
    priceRange,
    weightRange,
    piercingOnly,
    search,
    sortBy,
  ]);

  const resetFilters = () => {
    if (!lockCategory) setCategory("all");
    setMetal("all");
    setPurity("all");
    setOccasion("all");
    setGender("all");
    setPriceRange("all");
    setWeightRange("all");
    setPiercingOnly(false);
    setSearch("");
  };

  const filterPanel = (
    <div className="space-y-6 text-sm">
      <div className="flex items-center justify-between border-b border-[#DFD6C0] pb-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#12100E]">
          Refine Collection
        </span>
        <button
          type="button"
          onClick={resetFilters}
          className="text-[11px] uppercase tracking-wider text-[#A88128] hover:underline"
        >
          Reset
        </button>
      </div>

      {!lockCategory && (
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B70]">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-2 w-full border border-[#DFD6C0] bg-white px-3 py-2.5 text-xs text-[#12100E] outline-none focus:border-[#C59B38]"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B70]">
          Metal
        </label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["all", "Gold", "Diamond", "Silver"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMetal(m)}
              className={`border px-3 py-1.5 text-xs transition ${
                metal === m
                  ? "border-[#12100E] bg-[#12100E] text-[#C59B38]"
                  : "border-[#DFD6C0] bg-white text-[#1C1915] hover:border-[#C59B38]"
              }`}
            >
              {m === "all" ? "All" : m}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B70]">
          Purity
        </label>
        <select
          value={purity}
          onChange={(e) => setPurity(e.target.value)}
          className="mt-2 w-full border border-[#DFD6C0] bg-white px-3 py-2.5 text-xs text-[#12100E] outline-none focus:border-[#C59B38]"
        >
          <option value="all">All Purities</option>
          {purities.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B70]">
          Price Range
        </label>
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="mt-2 w-full border border-[#DFD6C0] bg-white px-3 py-2.5 text-xs text-[#12100E] outline-none focus:border-[#C59B38]"
        >
          <option value="all">Any Price</option>
          <option value="under-25k">Under ₹25,000</option>
          <option value="25k-75k">₹25,000 – ₹75,000</option>
          <option value="75k-200k">₹75,000 – ₹2,00,000</option>
          <option value="200k-plus">₹2,00,000+</option>
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B70]">
          Weight (Grams)
        </label>
        <select
          value={weightRange}
          onChange={(e) => setWeightRange(e.target.value)}
          className="mt-2 w-full border border-[#DFD6C0] bg-white px-3 py-2.5 text-xs text-[#12100E] outline-none focus:border-[#C59B38]"
        >
          <option value="all">Any Weight</option>
          <option value="under-5">Lightweight (&lt; 5g)</option>
          <option value="5-15">Daily / Medium (5g – 15g)</option>
          <option value="15-35">Statement (15g – 35g)</option>
          <option value="35-plus">Bridal / Heavy (35g+)</option>
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B70]">
          Occasion
        </label>
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          className="mt-2 w-full border border-[#DFD6C0] bg-white px-3 py-2.5 text-xs text-[#12100E] outline-none focus:border-[#C59B38]"
        >
          <option value="all">All Occasions</option>
          {occasions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B70]">
          Wearer
        </label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="mt-2 w-full border border-[#DFD6C0] bg-white px-3 py-2.5 text-xs text-[#12100E] outline-none focus:border-[#C59B38]"
        >
          <option value="all">Everyone</option>
          <option value="Women">Women</option>
          <option value="Men">Men</option>
          <option value="Kids">Kids</option>
          <option value="Unisex">Unisex</option>
        </select>
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 border border-[#DFD6C0] bg-white p-3 text-xs">
        <input
          type="checkbox"
          checked={piercingOnly}
          onChange={(e) => setPiercingOnly(e.target.checked)}
          className="accent-[#C59B38]"
        />
        <span>Piercing-Friendly Pieces Only</span>
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Search + Sort Bar */}
      <div className="mb-8 flex flex-col gap-4 border-b border-[#DFD6C0] pb-6 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7A7D]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, SKU, mangalsutra, kundan, payal..."
            className="w-full border border-[#DFD6C0] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#C59B38]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-[#12100E] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
          </button>

          <span className="text-xs text-[#6B6B70]">
            Showing <strong className="text-[#12100E]">{filtered.length}</strong>{" "}
            designs
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="border border-[#DFD6C0] bg-white px-3 py-2 text-xs text-[#12100E] outline-none focus:border-[#C59B38]"
          >
            <option value="featured">Sort: Curated Featured</option>
            <option value="newest">Sort: Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="weight-asc">Weight: Lightest First</option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">{filterPanel}</aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="border border-[#DFD6C0] bg-white p-12 text-center">
              <p className="font-serif text-2xl text-[#12100E]">
                No matching pieces found
              </p>
              <p className="mt-2 text-sm text-[#6B6B70]">
                Try clearing a filter or enquire with our Delhi Darwaja atelier for
                custom made-to-order options.
              </p>
              <button
                onClick={resetFilters}
                className="mt-5 bg-[#12100E] px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-white hover:bg-[#C59B38] hover:text-[#12100E]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
                {filtered.slice(0, visibleCount).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 16)}
                    className="border border-[#12100E] bg-white px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#12100E] transition hover:bg-[#12100E] hover:text-[#C59B38]"
                  >
                    Load More Designs ({filtered.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto bg-[#F7F3EA] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-serif text-xl font-medium">Filters</span>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
