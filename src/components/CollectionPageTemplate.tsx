import React from "react";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";
import { ArrowRight, ShieldCheck } from "lucide-react";

export interface CollectionPageConfig {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  highlights: { title: string; detail: string }[];
  subCategories: string[];
  extraFilter?: "piercing" | "bridal";
}

export async function CollectionPageTemplate({
  config,
}: {
  config: CollectionPageConfig;
}) {
  const [{ settings, rateMap, categories }, cat, rawProducts] =
    await Promise.all([
      getSiteChromeData(),
      prisma.category.findUnique({ where: { slug: config.slug } }),
      prisma.product.findMany({
        where: { category: { slug: config.slug } },
        include: { category: { select: { name: true, slug: true } } },
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      }),
    ]);

  const enriched = rawProducts.map((p) =>
    enrichProduct(p, rateMap, settings?.gstPct ?? 3.0)
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        {/* Tailored Editorial Hero */}
        <section className="bg-[#0F2D32] py-16 text-white border-b border-[#1E4C52]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <nav className="mb-4 flex items-center gap-2 text-xs text-[#B8C9CB]">
                <Link href="/" className="hover:text-[#F0A514]">
                  Home
                </Link>
                <span>/</span>
                <Link href="/collections" className="hover:text-[#F0A514]">
                  Collections
                </Link>
                <span>/</span>
                <span className="text-[#F0A514]">{cat?.name || config.title}</span>
              </nav>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#F0A514]">
                {config.eyebrow}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
                {config.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E6EFEF]">
                {config.subtitle}
              </p>

              {/* Subcategory Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {config.subCategories.map((sub) => (
                  <Link
                    key={sub}
                    href={`/shop?q=${encodeURIComponent(sub)}`}
                    className="border border-[#2C656D] bg-[#163B40] px-3.5 py-1.5 text-[11px] text-[#E6EFEF] transition hover:border-[#F0A514] hover:text-[#F0A514]"
                  >
                    {sub}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#1E4C52]">
                <Image
                  src={config.heroImage}
                  alt={config.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Department Highlights Strip */}
        <section className="border-b border-[#CEDAD8] bg-white">
          <div className="mx-auto grid max-w-7xl divide-y divide-[#DCE5E3] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            {config.highlights.map((h) => (
              <div key={h.title} className="flex items-start gap-3 py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6200]" />
                <div>
                  <h2 className="font-serif text-lg font-medium text-[#0F2D32]">
                    {h.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#525257]">
                    {h.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Filtered Catalog */}
        <ShopCatalogClient
          products={enriched}
          categories={categories}
          initialCategory={config.slug}
          lockCategory
        />

        {/* Custom Atelier Callout */}
        <section className="border-t border-[#CEDAD8] bg-white py-12">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#0F2D32]">
                Looking for a custom weight or bespoke {config.title.toLowerCase()} piece?
              </h2>
              <p className="mt-1 text-xs text-[#525257]">
                Upload your reference design or visit our showroom at National Plaza, C.G. Road, Mithakhali, Ellisbridge.
              </p>
            </div>
            <Link
              href="/custom-jewellery"
              className="inline-flex items-center gap-2 bg-[#0F2D32] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0A514] hover:bg-[#F0A514] hover:text-[#0F2D32]"
            >
              <span>Request Custom Design</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
