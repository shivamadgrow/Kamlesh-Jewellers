"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "./StoreContext";
import { formatINR } from "@/lib/pricing";
import {
  Search,
  Heart,
  Menu,
  X,
  Phone,
  Star,
  Globe,
  ArrowRight,
} from "lucide-react";

interface SearchSuggestion {
  id: string;
  name: string;
  slug: string;
  sku: string;
  metal: string;
  purity: string;
  finalPrice: number;
  images: string[];
}

export function Header() {
  const { settings, rates, wishlist, locale, setLocale, t } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen || query.trim().length < 2) return;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(query.trim())}&limit=5`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.products || []);
        }
      } catch {
        // ignore
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  const visibleSuggestions = query.trim().length >= 2 ? suggestions : [];

  const gold22k = rates.find((r) => r.metalKey === "GOLD_22K");
  const silver999 = rates.find((r) => r.metalKey === "SILVER_999");

  const navItems = [
    { label: t("collections"), href: "/shop" },
    { label: t("gold"), href: "/gold" },
    { label: t("diamond"), href: "/diamond" },
    { label: t("silver"), href: "/silver" },
    { label: t("bridal"), href: "/bridal" },
    { label: t("customJewellery"), href: "/custom-jewellery" },
    { label: t("piercing"), href: "/piercing" },
    { label: t("about"), href: "/about" },
    { label: t("contact"), href: "/contact" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      {/* Top Announcement & Live Rate Bar */}
      {settings.announcementEnabled && (
        <div className="bg-[#0E0E0F] text-[#D9D9DB] border-b border-[#252528]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] tracking-wide">
            <div className="flex items-center gap-2 text-[#C9A96E]">
              <Star className="h-3 w-3 fill-[#C9A96E] text-[#C9A96E]" />
              <span className="font-medium">
                {settings.googleRating}★ ({settings.googleReviewCount.toLocaleString("en-IN")}+ Google Reviews)
              </span>
              <span className="hidden text-[#B8B8BA] sm:inline">|</span>
              <span className="hidden text-[#D9D9DB] sm:inline truncate max-w-md lg:max-w-xl">
                {settings.announcementText}
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              {gold22k && (
                <span>
                  22K Gold:{" "}
                  <strong className="text-[#C9A96E]">
                    {formatINR(gold22k.ratePer10Gram)}/10g
                  </strong>
                </span>
              )}
              {silver999 && (
                <span className="hidden sm:inline">
                  Silver 999:{" "}
                  <strong className="text-white">
                    {formatINR(silver999.ratePerGram)}/g
                  </strong>
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Editorial Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#D9D9DB] bg-white/95 shadow-sm backdrop-blur-md"
            : "border-b border-[#E8E8EA] bg-white/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center text-[#0E0E0F] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-dark.png"
              alt="Kamlesh Jewellers"
              width={187}
              height={44}
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 xl:gap-6 lg:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[#1A1A1C] transition-colors hover:text-[#C9A96E] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C9A96E] after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div className="hidden items-center gap-1 border border-[#D9D9DB] px-2 py-1 text-[11px] sm:flex">
              <Globe className="h-3.5 w-3.5 text-[#8A682D]" />
              {(["en", "gu", "hi"] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => setLocale(code)}
                  className={`min-h-[26px] min-w-[26px] px-1.5 py-0.5 transition ${
                    locale === code
                      ? "font-semibold text-[#0E0E0F] underline decoration-[#8A682D]"
                      : "text-[#525257] hover:text-[#0E0E0F]"
                  }`}
                >
                  {code === "en" ? "EN" : code === "gu" ? "ગુ" : "हि"}
                </button>
              ))}
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery catalog"
              className="flex h-11 w-11 items-center justify-center text-[#0E0E0F] transition hover:text-[#C9A96E]"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-11 w-11 items-center justify-center text-[#0E0E0F] transition hover:text-[#C9A96E]"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9A96E] px-1 text-[10px] font-semibold text-[#0E0E0F]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1.5 border border-[#0E0E0F] bg-[#0E0E0F] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0E0E0F] xl:flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call Showroom</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-[#0E0E0F] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#252528] pb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-white.png"
                alt="Kamlesh Jewellers"
                className="h-9 w-auto object-contain"
              />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="text-[#B8B8BA] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 border-b border-[#252528] pb-4">
              <span className="text-[11px] uppercase tracking-widest text-[#B8B8BA]">
                Language:
              </span>
              {(["en", "gu", "hi"] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => setLocale(code)}
                  className={`px-2 py-1 text-xs border ${
                    locale === code
                      ? "border-[#C9A96E] text-[#C9A96E]"
                      : "border-[#252528] text-[#B8B8BA]"
                  }`}
                >
                  {code === "en" ? "English" : code === "gu" ? "ગુજરાતી" : "हिन्दी"}
                </button>
              ))}
            </div>

            <nav className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto">
              {[
                ...navItems,
                { label: "Men's Collection", href: "/mens" },
                { label: "Kids & Baby", href: "/kids" },
                { label: "Gallery", href: "/gallery" },
                { label: "Journal / Blog", href: "/blog" },
                { label: "FAQ", href: "/faq" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#1A1A1C] py-3 text-xs uppercase tracking-[0.18em] text-[#D9D9DB] hover:text-[#C9A96E]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C9A96E]" />
                </Link>
              ))}
            </nav>

            <div className="mt-4 border-t border-[#252528] pt-4 text-xs text-[#B8B8BA]">
              <p className="text-white font-medium">{settings.openingHours}</p>
              <p className="mt-1">{settings.phone}</p>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal with Live Suggestions */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Search Jewellery"
        >
          <div className="w-full max-w-2xl border border-[#C9A96E]/40 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D9D9DB] pb-3">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#7A7A7D]">
                Search Kamlesh Jewellers Atelier
              </span>
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-[#1A1A1C] hover:text-[#C9A96E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mt-4 flex gap-2">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="flex-1 border border-[#D9D9DB] bg-[#F4F4F5] px-4 py-3 text-sm text-[#0E0E0F] outline-none focus:border-[#C9A96E]"
              />
              <button
                type="submit"
                className="bg-[#0E0E0F] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E] hover:text-[#0E0E0F]"
              >
                Search
              </button>
            </form>

            {visibleSuggestions.length > 0 && (
              <div className="mt-4 divide-y divide-[#EFEFF1] border border-[#EFEFF1]">
                {visibleSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 p-3 transition hover:bg-[#F4F4F5]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.images[0] || "/products/gold/bridal-necklace-1.webp"}
                      alt={item.name}
                      className="h-12 w-12 object-cover bg-[#EFEFF1]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium text-[#0E0E0F]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#7A7A7D]">
                        {item.purity} {item.metal} • {item.sku}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-[#0E0E0F]">
                      {formatINR(item.finalPrice)}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {["Mangalsutra", "Solitaire", "Jhumka", "Payal", "Nose Pin", "Kada"].map(
                (tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/shop?q=${encodeURIComponent(tag)}`);
                    }}
                    className="border border-[#D9D9DB] px-3 py-1 text-xs text-[#1A1A1C] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  >
                    {tag}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
