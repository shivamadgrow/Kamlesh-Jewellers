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
      <main className="flex-1 bg-[#F7F3EA]">
        <section className="bg-[#12100E] py-16 text-white border-b border-[#2B2620]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <nav className="mb-4 flex items-center gap-2 text-xs text-[#C4BCA8]">
              <Link href="/" className="hover:text-[#C59B38]">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-[#C59B38]">
                Collections
              </Link>
              <span>/</span>
              <span className="text-[#C59B38]">{cat.name}</span>
            </nav>
            <h1 className="font-serif text-4xl font-medium sm:text-5xl">
              {cat.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EAE3D2]">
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
