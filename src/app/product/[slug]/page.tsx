import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await prisma.product.findUnique({ where: { slug } });
  if (!p) return { title: "Piece Not Found" };
  let firstImg = "/products/gold/bridal-necklace-1.webp";
  try {
    const arr = JSON.parse(p.images);
    if (Array.isArray(arr) && arr[0]) firstImg = arr[0];
  } catch {
    // ignore
  }
  return {
    title: p.seoTitle,
    description: p.seoDescription,
    openGraph: {
      title: p.seoTitle,
      description: p.seoDescription,
      images: [{ url: firstImg, alt: p.altText }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ settings, rateMap }, rawProduct] = await Promise.all([
    getSiteChromeData(),
    prisma.product.findUnique({
      where: { slug },
      include: { category: { select: { name: true, slug: true } } },
    }),
  ]);

  if (!rawProduct) {
    notFound();
  }

  const gstPct = settings?.gstPct ?? 3.0;
  const product = enrichProduct(rawProduct, rateMap, gstPct);

  const relatedRaw = await prisma.product.findMany({
    where: {
      categoryId: rawProduct.categoryId,
      id: { not: rawProduct.id },
    },
    include: { category: { select: { name: true, slug: true } } },
    take: 4,
    orderBy: { isFeatured: "desc" },
  });
  const related = relatedRaw.map((r) => enrichProduct(r, rateMap, gstPct));

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://rajendrajewellers.in";

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: product.images.map((img) => `${SITE_URL}${img}`),
    description: product.seoDescription,
    brand: {
      "@type": "Brand",
      name: "Rajendra Jewellers Pvt. Ltd.",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.finalPrice,
      availability:
        product.stockStatus === "OUT_OF_STOCK"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url: `${SITE_URL}/product/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Header />
      <main className="flex-1 bg-[#FAFBF9]">
        <ProductDetailClient product={product} related={related} />
      </main>
      <Footer />
    </>
  );
}
