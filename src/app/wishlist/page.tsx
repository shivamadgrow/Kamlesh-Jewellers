"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useStore } from "@/components/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { EnrichedProduct } from "@/lib/store-data";
import { Heart } from "lucide-react";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [products, setProducts] = useState<EnrichedProduct[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (wishlist.length === 0) return;
    let active = true;
    fetch(`/api/products?ids=${encodeURIComponent(wishlist.join(","))}`)
      .then((r) => r.json())
      .then((d) => {
        if (active) setProducts(d.products || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [wishlist]);

  const displayedProducts = wishlist.length === 0 ? [] : products;

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F7F3EA]">
        <section className="bg-[#12100E] py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C59B38]">
              Saved Favourites
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium">
              Your Jewellery Wishlist
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          {loading && wishlist.length > 0 ? (
            <p className="text-sm text-[#6B6B70]">Loading saved pieces...</p>
          ) : displayedProducts.length === 0 ? (
            <div className="border border-[#DFD6C0] bg-white p-14 text-center">
              <Heart className="mx-auto h-8 w-8 text-[#C59B38]" />
              <h2 className="mt-4 font-serif text-2xl text-[#12100E]">
                Your wishlist is empty
              </h2>
              <p className="mt-2 text-sm text-[#6B6B70]">
                Save your favourite rings, bridal sets, or payals while browsing
                the atelier.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-block bg-[#12100E] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B38]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
              {displayedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
