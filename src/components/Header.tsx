"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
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
  ChevronDown,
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

const COLLECTION_LINKS = [
  { label: "All Collections Hub", href: "/collections", sub: "Explore by department" },
  { label: "Full Shop Catalog", href: "/shop", sub: "100+ designs with filters" },
  { label: "22K & 18K Gold", href: "/gold", sub: "Necklaces, mangalsutra, bangles" },
  { label: "Diamond Atelier", href: "/diamond", sub: "IGI solitaires & fine studs" },
  { label: "Silver & Pooja", href: "/silver", sub: "925 payal, 999 idols & coins" },
  { label: "Bridal Trousseau", href: "/bridal", sub: "Kundan, polki & rani haar" },
  { label: "Men's Collection", href: "/mens", sub: "Rope chains, kadas & rings" },
  { label: "Kids & Baby", href: "/kids", sub: "Nazariya, baby bangles & studs" },
  { label: "Piercing Friendly", href: "/piercing", sub: "Sterile studs & nose pins" },
];

export function Header() {
  const { settings, rates, wishlist, locale, setLocale, t } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen || query.trim().length < 2) return;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/products?q=${encodeURIComponent(query.trim())}&limit=5`
        );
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

  const primaryLinks = [
    { label: t("gold"), href: "/gold" },
    { label: t("diamond"), href: "/diamond" },
    { label: t("silver"), href: "/silver" },
    { label: t("bridal"), href: "/bridal" },
    { label: "Custom", href: "/custom-jewellery" },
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
      {/* Top Utility Bar: Google Rating + Live Rates + Language + Phone */}
      <div className="bg-[#12100E] text-[#EAE3D2] border-b border-[#2B2620]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[11px] tracking-wide sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex items-center gap-1.5 text-[#C59B38] shrink-0">
              <Star className="h-3 w-3 fill-[#C59B38] text-[#C59B38]" />
              <span className="font-medium">
                {settings.googleRating}★ ({settings.googleReviewCount.toLocaleString("en-IN")}+)
              </span>
            </div>
            {settings.announcementEnabled && (
              <>
                <span className="hidden text-[#444448] md:inline">|</span>
                <span className="hidden truncate text-[#EAE3D2] md:inline max-w-md lg:max-w-lg">
                  {settings.announcementText}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {gold22k && (
              <span className="hidden sm:inline">
                22K:{" "}
                <strong className="text-[#C59B38]">
                  {formatINR(gold22k.ratePer10Gram)}/10g
                </strong>
              </span>
            )}
            {silver999 && (
              <span className="hidden lg:inline">
                Silver:{" "}
                <strong className="text-white">
                  {formatINR(silver999.ratePerGram)}/g
                </strong>
              </span>
            )}

            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1.5 text-[#EAE3D2] transition hover:text-[#C59B38] md:inline-flex"
            >
              <Phone className="h-3 w-3 text-[#C59B38]" />
              <span>{settings.phone}</span>
            </a>

            {/* Compact Language Switcher in Top Bar */}
            <div className="hidden items-center gap-1 border-l border-[#363028] pl-3 sm:flex">
              <Globe className="h-3 w-3 text-[#C59B38]" />
              {(["en", "gu", "hi"] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => setLocale(code)}
                  className={`min-h-[24px] min-w-[24px] px-1 transition ${
                    locale === code
                      ? "font-semibold text-[#C59B38] underline underline-offset-2"
                      : "text-[#C4BCA8] hover:text-white"
                  }`}
                >
                  {code === "en" ? "EN" : code === "gu" ? "ગુ" : "हि"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Spacious Editorial Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#DFD6C0] bg-white/95 shadow-sm backdrop-blur-md"
            : "border-b border-[#EBE3D0] bg-white/95 backdrop-blur-sm"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center text-[#12100E] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex shrink-0 items-center pr-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-header-dark.png"
              alt="Shreenathji Jewellers"
              width={240}
              height={48}
              className="h-11 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* Airy Single-Line Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 xl:gap-8 lg:flex"
          >
            {/* Collections Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
            >
              <Link
                href="/collections"
                className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-[11.5px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#8A6518] ${
                  pathname === "/collections" || pathname === "/shop"
                    ? "text-[#8A6518]"
                    : "text-[#1C1915]"
                }`}
              >
                <span>{t("collections")}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </Link>
            </div>

            {primaryLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap py-2 text-[11.5px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#8A6518] after:absolute after:bottom-1 after:left-0 after:h-[1px] after:bg-[#C59B38] after:transition-all ${
                    active
                      ? "text-[#8A6518] after:w-full"
                      : "text-[#1C1915] after:w-0 hover:after:w-full"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Clean Right Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery catalog"
              className="flex h-11 w-11 items-center justify-center text-[#12100E] transition hover:text-[#8A6518]"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-11 w-11 items-center justify-center text-[#12100E] transition hover:text-[#8A6518]"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C59B38] px-1 text-[10px] font-semibold text-[#12100E]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/shop"
              className="hidden whitespace-nowrap border border-[#12100E] bg-[#12100E] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#C59B38] transition hover:bg-[#C59B38] hover:text-[#12100E] xl:inline-flex"
            >
              Catalog
            </Link>
          </div>
        </div>

        {/* Luxury Collections Mega-Menu */}
        {megaOpen && (
          <div className="hidden border-t border-[#E8E0CD] bg-white shadow-xl lg:block">
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 py-8">
              <div className="col-span-8 grid grid-cols-3 gap-4">
                {COLLECTION_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMegaOpen(false)}
                    className="group border border-[#EFE9DA] bg-[#FCFBF7] p-3.5 transition hover:border-[#C59B38] hover:bg-white"
                  >
                    <p className="font-serif text-lg font-medium text-[#12100E] group-hover:text-[#8A6518]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#525257]">{item.sub}</p>
                  </Link>
                ))}
              </div>
              <div className="col-span-4 flex flex-col justify-between border border-[#2B2620] bg-[#12100E] p-6 text-white">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C59B38]">
                    Also Explore
                  </span>
                  <div className="mt-3 flex flex-col gap-2.5 text-sm">
                    <Link
                      href="/gallery"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#EAE3D2] hover:text-[#C59B38]"
                    >
                      Bridal & Studio Lookbook →
                    </Link>
                    <Link
                      href="/blog"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#EAE3D2] hover:text-[#C59B38]"
                    >
                      Jewellery Buying Journal →
                    </Link>
                    <Link
                      href="/faq"
                      onClick={() => setMegaOpen(false)}
                      className="text-[#EAE3D2] hover:text-[#C59B38]"
                    >
                      Purity & Piercing FAQs →
                    </Link>
                  </div>
                </div>
                <Link
                  href="/custom-jewellery"
                  onClick={() => setMegaOpen(false)}
                  className="mt-5 inline-flex items-center justify-center bg-[#C59B38] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#12100E]"
                >
                  Start Custom Design
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-[#12100E] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2B2620] pb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-header-white.png"
                alt="Shreenathji Jewellers"
                width={190}
                height={38}
                className="h-9 w-auto object-contain"
              />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="text-[#C4BCA8] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 border-b border-[#2B2620] pb-4">
              <span className="text-[11px] uppercase tracking-widest text-[#C4BCA8]">
                Language:
              </span>
              {(["en", "gu", "hi"] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => setLocale(code)}
                  className={`px-2 py-1 text-xs border ${
                    locale === code
                      ? "border-[#C59B38] text-[#C59B38]"
                      : "border-[#2B2620] text-[#C4BCA8]"
                  }`}
                >
                  {code === "en" ? "English" : code === "gu" ? "ગુજરાતી" : "हिन्दी"}
                </button>
              ))}
            </div>

            <nav className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto">
              {[
                { label: "Collections Hub", href: "/collections" },
                { label: "All Jewellery Catalog", href: "/shop" },
                { label: "22K & 18K Gold", href: "/gold" },
                { label: "Diamond Atelier", href: "/diamond" },
                { label: "Silver & Pooja", href: "/silver" },
                { label: "Bridal Trousseau", href: "/bridal" },
                { label: "Men's Collection", href: "/mens" },
                { label: "Kids & Baby", href: "/kids" },
                { label: "Custom Jewellery", href: "/custom-jewellery" },
                { label: "Piercing Studio", href: "/piercing" },
                { label: "Gallery", href: "/gallery" },
                { label: "Journal / Blog", href: "/blog" },
                { label: "About Us", href: "/about" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact Showroom", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#1C1915] py-3 text-xs uppercase tracking-[0.18em] text-[#EAE3D2] hover:text-[#C59B38]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C59B38]" />
                </Link>
              ))}
            </nav>

            <div className="mt-4 border-t border-[#2B2620] pt-4 text-xs text-[#C4BCA8]">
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
          <div className="w-full max-w-2xl border border-[#C59B38]/40 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DFD6C0] pb-3">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#525257]">
                Search Shreenathji Jewellers Atelier
              </span>
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-[#1C1915] hover:text-[#C59B38]"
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
                className="flex-1 border border-[#DFD6C0] bg-[#F7F3EA] px-4 py-3 text-sm text-[#12100E] outline-none focus:border-[#C59B38]"
              />
              <button
                type="submit"
                className="bg-[#12100E] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C59B38] hover:text-[#12100E]"
              >
                Search
              </button>
            </form>

            {visibleSuggestions.length > 0 && (
              <div className="mt-4 divide-y divide-[#EFE9DA] border border-[#EFE9DA]">
                {visibleSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 p-3 transition hover:bg-[#F7F3EA]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        item.images[0] || "/products/gold/bridal-necklace-1.webp"
                      }
                      alt={item.name}
                      className="h-12 w-12 object-cover bg-[#EFE9DA]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium text-[#12100E]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#525257]">
                        {item.purity} {item.metal} • {item.sku}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-[#12100E]">
                      {formatINR(item.finalPrice)}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Mangalsutra",
                "Solitaire",
                "Jhumka",
                "Payal",
                "Nose Pin",
                "Kada",
              ].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    router.push(`/shop?q=${encodeURIComponent(tag)}`);
                  }}
                  className="border border-[#DFD6C0] px-3 py-1 text-xs text-[#1C1915] transition hover:border-[#C59B38] hover:text-[#8A6518]"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
