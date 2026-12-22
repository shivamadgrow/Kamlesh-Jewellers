"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Scale,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  Camera,
} from "lucide-react";
import { EnrichedProduct } from "@/lib/store-data";
import { ProductCard } from "./ProductCard";
import { useStore } from "./StoreContext";
import { buildWhatsAppUrl, formatINR } from "@/lib/pricing";
import { FadeUp } from "./MotionPrimitives";

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  image: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  metalType: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  rating: number;
  reviewText: string;
  serviceTag: string;
  visitDate: string;
}

export interface GalleryCardItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  category: string;
}

export function HeroSlider({ banners }: { banners: BannerItem[] }) {
  const { settings, t } = useStore();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % banners.length), 6500);
    return () => clearInterval(id);
  }, [banners.length]);

  const current = banners[index] || {
    id: "default",
    title: "Heirlooms Forged in Pure Gold & Quiet Luxury",
    subtitle:
      "BIS HUID 22K Gold, Certified Diamonds & Pure Silver — Trusted by 2,659+ families in C.G. Road, Ellisbridge, Ahmedabad.",
    ctaText: t("exploreCollection"),
    ctaHref: "/shop",
    secondaryCtaText: t("bookWhatsapp"),
    secondaryCtaHref: buildWhatsAppUrl(
      settings.whatsapp,
      "Hello Rajendra Jewellers Pvt. Ltd., I would like to explore your collection or book a showroom visit."
    ),
    image: "/images/editorial/hero-gold.webp",
  };

  const waUrl = current.secondaryCtaHref.startsWith("http")
    ? current.secondaryCtaHref
    : current.secondaryCtaHref;

  return (
    <section className="relative min-h-[82vh] w-full overflow-hidden bg-[#0F2D32] text-white sm:min-h-[86vh]">
      <div className="absolute inset-0">
        <Image
          src={current.image}
          alt={current.title}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-55 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2D32]/92 via-[#0F2D32]/65 to-[#0F2D32]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D32] via-transparent to-[#0F2D32]/40" />
      </div>

      {/* Subtle ambient sparkle points */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="sparkle-dot absolute left-[18%] top-[24%] h-1.5 w-1.5 rounded-full bg-[#F0A514]" />
        <span
          className="sparkle-dot absolute right-[22%] top-[34%] h-2 w-2 rounded-full bg-[#F0A514]"
          style={{ animationDelay: "1.1s" }}
        />
        <span
          className="sparkle-dot absolute right-[35%] bottom-[28%] h-1.5 w-1.5 rounded-full bg-white/80"
          style={{ animationDelay: "2.1s" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center px-4 py-20 sm:min-h-[86vh] sm:px-6">
        <div className="max-w-2xl">
          {/* Google Rating Trust Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 border border-[#F0A514]/45 bg-[#163B40]/80 px-4 py-2 text-xs backdrop-blur-xs">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-[#F0A514] text-[#F0A514]"
                />
              ))}
            </div>
            <span className="font-medium text-white">
              {settings.googleRating}★ Google Rated
            </span>
            <span className="text-[#B8C9CB]">•</span>
            <span className="text-[#F0A514]">
              {settings.googleReviewCount.toLocaleString("en-IN")}+ Reviews on C.G. Road, Ellisbridge, Ahmedabad
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[64px]">
            {current.title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E6EFEF] sm:text-lg">
            {current.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={current.ctaHref}
              className="inline-flex items-center gap-2 bg-[#F0A514] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D32] transition hover:bg-[#C88306]"
            >
              <span>{current.ctaText}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            {waUrl.startsWith("http") ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/40 bg-white/5 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white backdrop-blur-xs transition hover:border-[#F0A514] hover:text-[#F0A514]"
              >
                <MessageCircle className="h-4 w-4 text-[#F0A514]" />
                <span>{current.secondaryCtaText || t("bookWhatsapp")}</span>
              </a>
            ) : (
              <Link
                href={waUrl}
                className="inline-flex items-center gap-2 border border-white/40 bg-white/5 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white backdrop-blur-xs transition hover:border-[#F0A514] hover:text-[#F0A514]"
              >
                <span>{current.secondaryCtaText}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Slide Controls */}
        {banners.length > 1 && (
          <div className="mt-12 flex items-center gap-4">
            <div className="flex items-center gap-2">
              {banners.map((b, i) => (
                <button
                  key={b.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-[2px] transition-all duration-300 ${
                    i === index ? "w-10 bg-[#F0A514]" : "w-5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-mono text-[#B8C9CB]">
              0{index + 1} / 0{banners.length}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

export function CategoryShowcase({ categories }: { categories: CategoryItem[] }) {
  const { t } = useStore();
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp className="flex flex-col items-start justify-between gap-4 border-b border-[#DCE5E3] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#9A6200]">
              Curated Departments
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2D32] sm:text-4xl">
              {t("shopByCategory")}
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#0F2D32] transition hover:text-[#9A6200]"
          >
            <span>View All Collections</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </FadeUp>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.slug}`}
              className="group flex flex-col border border-[#DCE5E3] bg-[#F1F5F4] p-3 transition-all duration-300 hover:border-[#F0A514] hover:bg-white hover:shadow-md"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#E7ECEB]">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 45vw, 15vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-108"
                />
              </div>
              <div className="mt-3 text-center">
                <h3 className="font-serif text-base font-medium text-[#0F2D32] group-hover:text-[#C88306]">
                  {cat.name}
                </h3>
                <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em] text-[#525257]">
                  Explore
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProductsSection({
  featured,
  newArrivals,
  bestsellers,
}: {
  featured: EnrichedProduct[];
  newArrivals: EnrichedProduct[];
  bestsellers: EnrichedProduct[];
}) {
  const { t } = useStore();
  const [tab, setTab] = useState<"featured" | "new" | "bestsellers">("featured");

  const items =
    tab === "featured" ? featured : tab === "new" ? newArrivals : bestsellers;

  return (
    <section className="bg-[#F1F5F4] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#CEDAD8] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#9A6200]">
              Atelier Selection
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2D32] sm:text-4xl">
              {t("featuredPieces")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: "featured", label: "Featured" },
              { key: "new", label: "New Arrivals" },
              { key: "bestsellers", label: "Bestsellers" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setTab(item.key as typeof tab)}
                className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition ${
                  tab === item.key
                    ? "bg-[#0F2D32] text-[#F0A514]"
                    : "border border-[#CEDAD8] bg-white text-[#163B40] hover:border-[#F0A514]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border border-[#0F2D32] bg-[#0F2D32] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:border-[#F0A514] hover:bg-[#F0A514] hover:text-[#0F2D32]"
          >
            <span>Browse All 100+ Pieces</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MetalHighlightBanners() {
  const cards = [
    {
      metal: "22K & 18K Gold",
      title: "Pure Gold Heritage",
      desc: "Bridal chokers, temple harams, mangalsutras, bangles & 24K coins with HUID hallmarking.",
      href: "/gold",
      image: "/products/gold/bridal-necklace-1.webp",
      dark: true,
    },
    {
      metal: "IGI Certified",
      title: "Diamond Radiance",
      desc: "Natural VVS-EF solitaire rings, engagement bands, tennis bracelets & fine pendants.",
      href: "/diamond",
      image: "/products/diamond/solitaire-ring-1.webp",
      dark: false,
    },
    {
      metal: "925 & 999 Silver",
      title: "Sterling & Pooja Silver",
      desc: "Ghungroo payals, men's kadas, sacred Ganesha idols, coins & silver giftware.",
      href: "/silver",
      image: "/products/silver/payal-ghungroo-1.webp",
      dark: true,
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={`group relative flex flex-col justify-between overflow-hidden border p-8 transition-all duration-300 ${
                c.dark
                  ? "border-[#1E4C52] bg-[#0F2D32] text-white hover:border-[#F0A514]"
                  : "border-[#CEDAD8] bg-[#F1F5F4] text-[#0F2D32] hover:border-[#F0A514]"
              }`}
            >
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#F0A514]">
                  {c.metal}
                </span>
                <h3 className="mt-2 font-serif text-3xl font-medium">
                  {c.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    c.dark ? "text-[#B8C9CB]" : "text-[#4A4A4F]"
                  }`}
                >
                  {c.desc}
                </p>
              </div>

              <div className="relative my-6 aspect-square w-full overflow-hidden bg-[#E7ECEB]">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F0A514]">
                <span>Explore {c.title.split(" ")[0]}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CustomAndPiercingSplit() {
  return (
    <>
      {/* Custom Jewellery Section (Dark) */}
      <section className="bg-[#0F2D32] py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <FadeUp className="relative aspect-[4/3] w-full overflow-hidden border border-[#1E4C52]">
            <Image
              src="/images/editorial/custom-craft.webp"
              alt="Custom made-to-order gold and diamond jewellery craftsmanship in Ahmedabad"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </FadeUp>

          <FadeUp delay={0.1} className="space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#F0A514]">
              Bespoke Atelier • Made to Order
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-5xl">
              Your Vision, Crafted in Certified Gold & Diamonds
            </h2>
            <p className="text-sm leading-relaxed text-[#E6EFEF] sm:text-base">
              Share a bridal lehenga swatch, family heirloom sketch, or reference
              photograph. Our karigars and designers in Ahmedabad craft
              one-of-a-kind pieces tailored to your exact weight, purity, and
              budget — with transparent progress updates.
            </p>
            <ul className="space-y-2.5 text-sm text-[#E6EFEF]">
              {[
                "Upload your reference design or sketch online",
                "3D CAD proportion preview & exact gold weight estimate",
                "BIS HUID Hallmarking & fair making charges",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F0A514]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/custom-jewellery"
                className="inline-flex items-center gap-2 bg-[#F0A514] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D32] transition hover:bg-[#C88306]"
              >
                <span>Start Custom Order</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Hygienic Piercing Studio Section (Light Platinum) */}
      <section className="bg-[#F1F5F4] py-20 text-[#0F2D32]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <FadeUp className="space-y-6 order-2 lg:order-1">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#9A6200]">
              Ellisbridge&apos;s Trusted Studio
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-5xl">
              Painless, Quick & 100% Hygienic Piercing
            </h2>
            <p className="text-sm leading-relaxed text-[#4A4A4F] sm:text-base">
              Celebrated across Ellisbridge for gentle baby ear piercing, upper-ear
              helix styling, and traditional nose piercing. Every session uses
              sealed single-use sterile cartridges paired with skin-safe 18K or
              22K gold studs.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                ["Sealed Sterile Cartridge", "Zero cross-contact, medical-grade hygiene"],
                ["Gentle & Quick", "Ideal for infants, kids & adults"],
                ["18K / 22K Gold Studs", "Hypoallergenic & screw-back options"],
                ["Symmetry Marking", "Precision caliper alignment"],
              ].map(([title, sub]) => (
                <div key={title} className="border border-[#CEDAD8] bg-white p-4">
                  <p className="font-serif text-lg font-medium text-[#0F2D32]">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-[#6B6B70]">{sub}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/piercing"
                className="inline-flex items-center gap-2 bg-[#0F2D32] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#F0A514] hover:text-[#0F2D32]"
              >
                <span>Book Piercing Slot</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/piercing"
                className="inline-flex items-center gap-2 border border-[#0F2D32] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#0F2D32] transition hover:border-[#F0A514] hover:text-[#C88306]"
              >
                <span>Shop Piercing Studs</span>
              </Link>
            </div>
          </FadeUp>

          <FadeUp
            delay={0.1}
            className="relative aspect-[4/3] w-full overflow-hidden border border-[#CEDAD8] order-1 lg:order-2"
          >
            <Image
              src="/images/editorial/piercing-studio.webp"
              alt="Hygienic painless ear and nose piercing studio at Rajendra Jewellers Pvt. Ltd. Ellisbridge"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </FadeUp>
        </div>
      </section>
    </>
  );
}

export function WhyChooseUsSection() {
  const pillars = [
    {
      icon: Sparkles,
      title: "Unique & Modern Designs",
      desc: "Curated contemporary daily wear alongside regal heritage bridal & temple masterpieces.",
    },
    {
      icon: Scale,
      title: "Fair & Transparent Pricing",
      desc: "Exact BIS HUID purity, net gold weight clarity, and honest making charges with zero hidden deductions.",
    },
    {
      icon: ShieldCheck,
      title: "Hygienic Piercing Setup",
      desc: "Sterile, single-use cartridges and hypoallergenic 18K/22K gold studs trusted by parents across Ahmedabad.",
    },
    {
      icon: HeartHandshake,
      title: "Polite, Cooperative Staff",
      desc: "Warm, patient guidance without sales pressure — reflected in 2,659+ five-star Google reviews.",
    },
  ];

  return (
    <section className="bg-[#163B40] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#F0A514]">
            Why Families Choose Us
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium sm:text-5xl">
            The Rajendra Standard of Trust
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="border border-[#26585F] bg-[#0F2D32] p-7 transition hover:border-[#F0A514]/60"
            >
              <p.icon className="h-6 w-6 text-[#F0A514]" />
              <h3 className="mt-5 font-serif text-2xl font-medium text-white">
                {p.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8C9CB]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LiveRatesWidget() {
  const { rates } = useStore();
  return (
    <section className="bg-white py-20 border-b border-[#DCE5E3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#9A6200]">
              Live Bullion Desk • Ahmedabad
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2D32] sm:text-4xl">
              Today&apos;s Gold & Silver Rates
            </h2>
          </div>
          <p className="text-xs text-[#525257] max-w-md">
            Catalog estimates dynamically adjust with live bullion rates + making
            charges + 3% GST. Visit our showroom for locked-in billing.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rates.map((r) => (
            <div
              key={r.metalKey}
              className="flex items-center justify-between border border-[#CEDAD8] bg-[#F1F5F4] p-5 transition hover:border-[#F0A514]"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6200]">
                  {r.purity}
                </span>
                <p className="mt-1 font-serif text-xl font-medium text-[#0F2D32]">
                  {r.label}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-[#0F2D32]">
                  {formatINR(r.ratePer10Gram)}
                  <span className="text-xs font-normal text-[#6B6B70]"> /10g</span>
                </p>
                <p className="text-xs text-[#6B6B70]">
                  {formatINR(r.ratePerGram)} /gram
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSlider({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const { settings } = useStore();
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(testimonials.length / perPage));
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="bg-[#0F2D32] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1E4C52] pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#F0A514]">
              <Star className="h-3.5 w-3.5 fill-[#F0A514]" />
              <span>
                {settings.googleRating}★ Rating •{" "}
                {settings.googleReviewCount.toLocaleString("en-IN")}+ Google Reviews
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">
              Words From Our Ellisbridge Families
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous testimonials"
              className="flex h-10 w-10 items-center justify-center border border-[#2C656D] text-white transition hover:border-[#F0A514] hover:text-[#F0A514]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              aria-label="Next testimonials"
              className="flex h-10 w-10 items-center justify-center border border-[#2C656D] text-white transition hover:border-[#F0A514] hover:text-[#F0A514]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <a
              href={settings.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 border border-[#F0A514] px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F0A514] transition hover:bg-[#F0A514] hover:text-[#0F2D32]"
            >
              Google Profile
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {visible.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between border border-[#1E4C52] bg-[#163B40] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#F0A514] text-[#F0A514]"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#F0A514]">
                    {rev.serviceTag}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#E6EFEF]">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-[#1E4C52] pt-4 flex items-center justify-between text-xs">
                <span className="font-medium text-white">{rev.customerName}</span>
                <span className="text-[#7A7A7D]">{rev.visitDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InstagramGallerySection({ items }: { items: GalleryCardItem[] }) {
  const { settings } = useStore();
  return (
    <section className="bg-[#F1F5F4] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#9A6200]">
              @rajendrajewellers
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2D32] sm:text-4xl">
              From Our Atelier & Brides
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#0F2D32] hover:text-[#F0A514]"
            >
              <Camera className="h-4 w-4 text-[#F0A514]" />
              <span>Follow on Instagram</span>
            </a>
            <Link
              href="/gallery"
              className="text-xs font-medium uppercase tracking-[0.18em] underline decoration-[#F0A514] underline-offset-4 hover:text-[#C88306]"
            >
              Full Gallery
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {items.slice(0, 8).map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group relative aspect-square overflow-hidden bg-[#E7ECEB]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 48vw, 24vw"
                className="object-cover transition-transform duration-500 group-hover:scale-108"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F0A514]">
                  {item.category}
                </span>
                <p className="mt-1 font-serif text-base text-white">{item.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShowroomLocationSection() {
  const { settings } = useStore();
  const [loadMap, setLoadMap] = useState(false);
  const mapWrapRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mapWrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoadMap(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    "Hello Rajendra Jewellers Pvt. Ltd., I would like directions or to book a showroom visit at C.G. Road, Mithakhali, Ellisbridge."
  );

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between border border-[#CEDAD8] bg-[#0F2D32] p-8 text-white lg:col-span-5 sm:p-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#F0A514]">
              Visit Our Showroom
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">
              C.G. Road, Ellisbridge, Ahmedabad
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B8C9CB]">
              Experience our latest 22K gold, certified diamond, and pure silver
              collections in person with personalized family hospitality.
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A514]" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#F0A514]" />
                <span>{settings.openingHours}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A514]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#F0A514]"
                  >
                    {settings.phone}
                  </a>
                  <span className="text-[#2C656D]">•</span>
                  <a href="tel:9825218893" className="hover:text-[#F0A514]">
                    98252 18893
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={settings.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-[#F0A514] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#0F2D32] transition hover:bg-[#C88306]"
            >
              Get Directions
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border border-[#2C656D] px-5 py-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:border-[#F0A514] hover:text-[#F0A514]"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div
          ref={mapWrapRef}
          className="min-h-[360px] overflow-hidden border border-[#CEDAD8] bg-[#E7ECEB] lg:col-span-7 flex items-center justify-center"
        >
          {loadMap ? (
            <iframe
              title="Rajendra Jewellers Pvt. Ltd. Ellisbridge Ahmedabad Location Map"
              src={settings.googleMapsEmbedUrl}
              className="h-full min-h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="p-8 text-center">
              <MapPin className="mx-auto h-7 w-7 text-[#9A6200]" />
              <p className="mt-3 font-serif text-2xl text-[#0F2D32]">
                C.G. Road, Mithakhali, Ellisbridge, Ahmedabad
              </p>
              <button
                type="button"
                onClick={() => setLoadMap(true)}
                className="mt-4 bg-[#0F2D32] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F0A514]"
              >
                Load Interactive Map
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
