import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = await prisma.category.findUnique({ where: { slug } });
  if (!cat) return { title: "Collection Not Found" };
  return {
    title: cat.seoTitle,
    description: cat.seoDescription,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const [{ settings, rateMap, categories }, cat] = await Promise.all([
    getSiteChromeData(),
    prisma.category.findUnique({ where: { slug } }),
  ]);

  if (!cat) {
    notFound();
  }

  const rawProducts = await prisma.product.findMany({
    where: { categoryId: cat.id },
    include: { category: { select: { name: true, slug: true } } },
    orderBy: { isFeatured: "desc" },
  });

  const enriched = rawProducts.map((p) =>
    enrichProduct(p, rateMap, settings?.gstPct ?? 3.0)
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        <section className="bg-[#0F2D32] py-16 text-white border-b border-[#1E4C52]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <nav className="mb-4 flex items-center gap-2 text-xs text-[#B8C9CB]">
              <Link href="/" className="hover:text-[#F0A514]">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-[#F0A514]">
                Collections
              </Link>
              <span>/</span>
              <span className="text-[#F0A514]">{cat.name}</span>
            </nav>
            <h1 className="font-serif text-4xl font-medium sm:text-5xl">
              {cat.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E6EFEF]">
              {cat.description}
            </p>
          </div>
        </section>

        <ShopCatalogClient
          products={enriched}
          categories={categories}
          initialCategory={cat.slug}
          lockCategory
        />
      </main>
      <Footer />
    </>
  );
}
