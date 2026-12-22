import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections — Gold, Diamond, Silver & Bridal Jewellery",
  description:
    "Browse 100+ BIS Hallmarked 22K gold necklaces, mangalsutras, bangles, IGI diamond solitaires, 925 silver payals, and piercing-safe studs at Rajendra Jewellers Pvt. Ltd., Ellisbridge.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const [{ settings, rateMap, categories }, rawProducts] = await Promise.all([
    getSiteChromeData(),
    prisma.product.findMany({
      include: { category: { select: { name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const enriched = rawProducts.map((p) =>
    enrichProduct(p, rateMap, settings?.gstPct ?? 3.0)
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        <section className="bg-[#0F2D32] py-14 text-white border-b border-[#1E4C52]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#F0A514]">
              Rajendra Jewellers Pvt. Ltd. • Ellisbridge Atelier
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              The Complete Jewellery Collection
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[#B8C9CB]">
              Filter by metal, purity (22K, 18K, 14K, 925/999 Silver), weight,
              occasion, or budget. Prices reflect live Ahmedabad bullion rates.
            </p>
          </div>
        </section>

        <ShopCatalogClient
          products={enriched}
          categories={categories}
          initialCategory={sp.category || "all"}
          initialQuery={sp.q || ""}
        />
      </main>
      <Footer />
    </>
  );
}
