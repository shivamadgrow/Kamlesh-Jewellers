"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Share2,
  Calendar,
  ShieldCheck,
  Sparkles,
  Check,
  X,
} from "lucide-react";
import { EnrichedProduct } from "@/lib/store-data";
import { buildWhatsAppUrl, formatINR } from "@/lib/pricing";
import { useStore } from "./StoreContext";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: EnrichedProduct;
  related: EnrichedProduct[];
}) {
  const { settings, isWishlisted, toggleWishlist } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [copied, setCopied] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);
  const [visitSent, setVisitSent] = useState(false);
  const [visitForm, setVisitForm] = useState({
    name: "",
    phone: "",
    preferredDate: "",
    preferredTime: "11:00 AM",
    message: "",
  });

  useEffect(() => {
    fetch(`/api/products/${product.slug}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "view" }),
    }).catch(() => {});
  }, [product.slug]);

  const wishlisted = isWishlisted(product.id);
  const currentImg = product.images[activeIdx] || product.images[0];

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://rajendrajewellers.in/product/${product.slug}`;

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Hello Rajendra Jewellers Pvt. Ltd., I would like to enquire about:\n*${product.name}*\nSKU: ${product.sku}\nMetal: ${product.purity} ${product.metal}\nWeight: ${product.weightGrams}g\nApprox Price: ${formatINR(product.finalPrice)}\nLink: ${shareUrl}`
  );

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `${product.name} (${product.purity} ${product.metal}) at Rajendra Jewellers Pvt. Ltd.`,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  const handleVisitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "STORE_VISIT",
        ...visitForm,
        productSlug: product.slug,
      }),
    });
    if (res.ok) setVisitSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Breadcrumb */}
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6B6B70]">
        <Link href="/" className="hover:text-[#0F2D32]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/${product.categorySlug}`} className="hover:text-[#0F2D32]">
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="text-[#0F2D32] font-medium">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Image Gallery with Interactive Lens Zoom */}
        <div className="lg:col-span-6 space-y-4">
          <div
            className="relative aspect-square w-full cursor-zoom-in overflow-hidden border border-[#DCE5E3] bg-[#E7ECEB]"
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setZoomOrigin({ x, y });
            }}
          >
            <Image
              src={currentImg}
              alt={product.altText}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
              className={`object-cover transition-transform duration-300 ${
                zoomed ? "scale-150" : "scale-100"
              }`}
            />
            {product.isPiercingFriendly && (
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 bg-white/95 px-3 py-1 text-[11px] font-medium text-[#0F2D32] shadow-xs">
                <Sparkles className="h-3 w-3 text-[#F0A514]" /> Piercing Friendly
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  onClick={() => setActiveIdx(i)}
                  className={`relative h-20 w-20 overflow-hidden border bg-[#E7ECEB] transition ${
                    i === activeIdx
                      ? "border-[#F0A514] ring-1 ring-[#F0A514]"
                      : "border-[#CEDAD8] opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Specifications & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#F0A514]">
              <span>{product.subCategory}</span>
              <span>•</span>
              <span className="text-[#7A7A7D]">SKU: {product.sku}</span>
            </div>
            <h1 className="mt-2 font-serif text-3xl font-medium text-[#0F2D32] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4A4F]">
              {product.shortDescription}
            </p>
          </div>

          {/* Price Box */}
          <div className="border border-[#CEDAD8] bg-white p-6">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#7A7A7D]">
                  Estimated Showroom Price
                </span>
                <p className="mt-1 font-serif text-4xl font-semibold text-[#0F2D32]">
                  {formatINR(product.finalPrice)}
                </p>
              </div>
              <span className="border border-[#F0A514]/50 bg-[#F0A514]/10 px-3 py-1 text-xs font-medium text-[#0F2D32]">
                {product.stockStatus === "MADE_TO_ORDER"
                  ? "Made to Order (10–15 Days)"
                  : "Available in Showroom"}
              </span>
            </div>

            {/* Transparent Price Breakdown */}
            <div className="mt-5 space-y-2 border-t border-[#E7ECEB] pt-4 text-xs text-[#4A4A4F]">
              <div className="flex justify-between">
                <span>
                  Metal Value ({product.weightGrams}g × {product.purity}{" "}
                  {product.metal})
                </span>
                <span>{formatINR(product.metalValue)}</span>
              </div>
              {product.diamondValue > 0 && (
                <div className="flex justify-between">
                  <span>Natural Diamonds ({product.diamondCarat} ct VVS-EF)</span>
                  <span>{formatINR(product.diamondValue)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Making Charges ({product.makingChargePct}%)</span>
                <span>{formatINR(product.makingCharges)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (3%)</span>
                <span>{formatINR(product.gstAmount)}</span>
              </div>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
            {[
              ["Metal", product.metal],
              ["Purity", product.purity],
              ["Net Weight", `${product.weightGrams} Grams`],
              ["Occasion", product.occasion],
              ["Wearer", product.gender],
              ["Certification", "BIS HUID Hallmarked"],
            ].map(([label, val]) => (
              <div key={label} className="border border-[#DCE5E3] bg-[#F1F5F4] p-3">
                <span className="block text-[10px] uppercase tracking-widest text-[#7A7A7D]">
                  {label}
                </span>
                <span className="mt-1 block font-medium text-[#0F2D32]">
                  {val}
                </span>
              </div>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                fetch(`/api/products/${product.slug}/track`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ event: "whatsapp" }),
                }).catch(() => {});
              }}
              className="flex flex-1 items-center justify-center gap-2 bg-[#0F2D32] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F0A514] transition hover:bg-[#F0A514] hover:text-[#0F2D32]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setVisitOpen(true)}
              className="flex flex-1 items-center justify-center gap-2 border border-[#0F2D32] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D32] transition hover:border-[#F0A514] hover:text-[#C88306]"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Store Visit</span>
            </button>
          </div>

          {/* Wishlist & Share */}
          <div className="flex items-center gap-4 border-b border-[#DCE5E3] pb-6 text-xs">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="inline-flex items-center gap-2 text-[#163B40] hover:text-[#C88306]"
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlisted ? "fill-[#F0A514] text-[#F0A514]" : ""
                }`}
              />
              <span>{wishlisted ? "Saved in Wishlist" : "Add to Wishlist"}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 text-[#163B40] hover:text-[#C88306]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  <span>Share Design</span>
                </>
              )}
            </button>
          </div>

          {/* Full Story & Trust */}
          <div className="space-y-3 text-sm leading-relaxed text-[#4A4A4F]">
            <h2 className="font-serif text-xl font-medium text-[#0F2D32]">
              Craftsmanship & Assurance
            </h2>
            <p>{product.description}</p>
            <div className="flex items-center gap-2 pt-2 text-xs text-[#0F2D32]">
              <ShieldCheck className="h-4 w-4 text-[#F0A514]" />
              <span>
                100% Old Gold Exchange Value &amp; Lifetime Cleaning at
                Rajendra Jewellers Pvt. Ltd., C.G. Road, Ellisbridge.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[#CEDAD8] pt-14">
          <h2 className="font-serif text-3xl font-medium text-[#0F2D32]">
            You May Also Adore
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Book Store Visit Modal */}
      {visitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md border border-[#F0A514]/40 bg-white p-7 shadow-2xl">
            <button
              onClick={() => {
                setVisitOpen(false);
                setVisitSent(false);
              }}
              aria-label="Close modal"
              className="absolute right-4 top-4 text-[#7A7A7D] hover:text-[#0F2D32]"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-serif text-2xl font-medium text-[#0F2D32]">
              Book Private Viewing
            </h3>
            <p className="mt-1 text-xs text-[#6B6B70]">
              Reserve &ldquo;{product.name}&rdquo; at our C.G. Road, Mithakhali, Ellisbridge
              showroom.
            </p>

            {visitSent ? (
              <div className="mt-6 border border-[#F0A514] bg-[#F1F5F4] p-5 text-center">
                <Check className="mx-auto h-7 w-7 text-[#C88306]" />
                <p className="mt-2 font-serif text-xl text-[#0F2D32]">
                  Appointment Reserved
                </p>
                <p className="mt-1 text-xs text-[#6B6B70]">
                  Our Ellisbridge team will confirm your slot shortly on WhatsApp.
                </p>
              </div>
            ) : (
              <form onSubmit={handleVisitSubmit} className="mt-5 space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Your Full Name"
                  value={visitForm.name}
                  onChange={(e) =>
                    setVisitForm({ ...visitForm, name: e.target.value })
                  }
                  className="w-full border border-[#CEDAD8] px-3 py-2.5 text-sm outline-none focus:border-[#F0A514]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / WhatsApp Number"
                  value={visitForm.phone}
                  onChange={(e) =>
                    setVisitForm({ ...visitForm, phone: e.target.value })
                  }
                  className="w-full border border-[#CEDAD8] px-3 py-2.5 text-sm outline-none focus:border-[#F0A514]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="date"
                    value={visitForm.preferredDate}
                    onChange={(e) =>
                      setVisitForm({
                        ...visitForm,
                        preferredDate: e.target.value,
                      })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2.5 text-sm outline-none focus:border-[#F0A514]"
                  />
                  <select
                    value={visitForm.preferredTime}
                    onChange={(e) =>
                      setVisitForm({
                        ...visitForm,
                        preferredTime: e.target.value,
                      })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2.5 text-sm outline-none focus:border-[#F0A514]"
                  >
                    <option>10:30 AM</option>
                    <option>12:00 PM</option>
                    <option>04:00 PM</option>
                    <option>06:30 PM</option>
                    <option>08:00 PM</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  placeholder="Any sizing or customization note..."
                  value={visitForm.message}
                  onChange={(e) =>
                    setVisitForm({ ...visitForm, message: e.target.value })
                  }
                  className="w-full border border-[#CEDAD8] px-3 py-2.5 text-sm outline-none focus:border-[#F0A514]"
                />
                <button
                  type="submit"
                  className="w-full bg-[#0F2D32] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F0A514] transition hover:bg-[#F0A514] hover:text-[#0F2D32]"
                >
                  Confirm Showroom Visit
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
