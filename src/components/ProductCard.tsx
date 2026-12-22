"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, MessageCircle, Sparkles } from "lucide-react";
import { EnrichedProduct } from "@/lib/store-data";
import { buildWhatsAppUrl, formatINR } from "@/lib/pricing";
import { useStore } from "./StoreContext";

export function ProductCard({ product }: { product: EnrichedProduct }) {
  const { isWishlisted, toggleWishlist, settings } = useStore();
  const wishlisted = isWishlisted(product.id);
  const primaryImg = product.images[0] || "/products/gold/bridal-necklace-1.webp";
  const secondaryImg = product.images[1] || primaryImg;

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Hello Rajendra Jewellers Pvt. Ltd., I am interested in "${product.name}" (SKU: ${product.sku}, ${product.purity} ${product.metal}, ${product.weightGrams}g, approx. ${formatINR(product.finalPrice)}). Could you share availability?`
  );

  const trackWhatsapp = () => {
    fetch(`/api/products/${product.slug}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "whatsapp" }),
    }).catch(() => {});
  };

  return (
    <article className="group relative flex flex-col border border-[#DCE5E3] bg-white transition-all duration-300 hover:border-[#F0A514]/60 hover:shadow-[0_14px_34px_-16px_rgba(14,14,15,0.22)]">
      {/* Studio Image Container with Hover Zoom + Second Image Reveal */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#E7ECEB]">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={primaryImg}
            alt={product.altText}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          <Image
            src={secondaryImg}
            alt={`${product.name} alternate detail`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          <span className="bg-[#0F2D32]/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-xs">
            {product.purity}
          </span>
          {product.isNewArrival && (
            <span className="bg-[#F0A514] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F2D32]">
              New
            </span>
          )}
          {product.isPiercingFriendly && (
            <span className="inline-flex items-center gap-1 bg-white/90 px-2 py-0.5 text-[10px] font-medium text-[#0F2D32]">
              <Sparkles className="h-2.5 w-2.5 text-[#F0A514]" /> Piercing Safe
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0F2D32] shadow-sm transition hover:scale-110 hover:text-[#F0A514]"
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? "fill-[#F0A514] text-[#F0A514]" : ""
            }`}
          />
        </button>

        {/* Quick WhatsApp Hover Strip */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackWhatsapp}
          className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-1.5 bg-[#0F2D32]/92 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F0A514] transition-transform duration-300 group-hover:translate-y-0 hover:bg-[#F0A514] hover:text-[#0F2D32]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#525257]">
            <span>{product.subCategory}</span>
            <span>{product.weightGrams}g</span>
          </div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="mt-1.5 font-serif text-lg font-medium leading-snug text-[#0F2D32] transition-colors group-hover:text-[#C88306] line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 flex items-baseline justify-between border-t border-[#F1F5F4] pt-2.5">
          <div>
            <span className="text-sm font-semibold tracking-tight text-[#0F2D32]">
              {formatINR(product.finalPrice)}
            </span>
            <span className="ml-1.5 text-[10px] text-[#525257]">approx.</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider text-[#525257]">
            {product.stockStatus === "MADE_TO_ORDER" ? "Made to Order" : "In Showroom"}
          </span>
        </div>
      </div>
    </article>
  );
}
