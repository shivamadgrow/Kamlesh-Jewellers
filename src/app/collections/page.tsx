import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections — Gold, Diamond, Silver, Bridal, Men's, Kids & Piercing",
  description:
    "Explore all jewellery collections at Rajendra Jewellers Pvt. Ltd., C.G. Road, Ellisbridge, Ahmedabad — separate departments for 22K Gold, Certified Diamonds, Pure Silver, Bridal Sets, Men's, Kids, and Piercing-Safe pieces.",
};

const JEWELLERY_TYPES = [
  { name: "Bridal Sets & Chokers", query: "Bridal", tag: "22K Gold & Kundan" },
  { name: "Mangalsutra", query: "Mangalsutra", tag: "Gold & Diamond" },
  { name: "Jhumka & Chandbali", query: "Jhumka", tag: "22K Heritage" },
  { name: "Solitaire Rings", query: "Solitaire", tag: "18K IGI Diamond" },
  { name: "Bangles & Kadas", query: "Bangles", tag: "22K & Men's" },
  { name: "925 Silver Payal", query: "Payal", tag: "Sterling Silver" },
  { name: "999 Silver Idols & Pooja", query: "Pooja", tag: "Gifting & Sacred" },
  { name: "24K Gold Coins & Bars", query: "Coin", tag: "999 Investment" },
  { name: "Nose Pins & Piercing Studs", query: "Piercing", tag: "Hypoallergenic" },
];

export default async function CollectionsHubPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { displayOrder: "asc" },
  });

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        {/* Editorial Header */}
        <section className="bg-[#0F2D32] py-16 text-white border-b border-[#1E4C52]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#F0A514]">
              Rajendra Jewellers Pvt. Ltd. • Dedicated Departments
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              Explore Every Collection
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E6EFEF]">
              Each jewellery department has its own dedicated showcase, purity
              standards, and curated designs — or browse all 100+ creations in
              our unified catalog.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#F0A514] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F2D32] hover:bg-[#C88306]"
              >
                <span>Open Full Filterable Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/custom-jewellery"
                className="border border-[#2C656D] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white hover:border-[#F0A514] hover:text-[#F0A514]"
              >
                Custom Made-to-Order
              </Link>
            </div>
          </div>
        </section>

        {/* Dedicated Category Pages Grid */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.slug}`}
                className="group flex flex-col overflow-hidden border border-[#CEDAD8] bg-white transition hover:border-[#F0A514] hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7ECEB]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-[#0F2D32]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F0A514]">
                    {cat._count.products} Designs
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-[#0F2D32] group-hover:text-[#9A6200]">
                      {cat.name}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#525257]">
                      {cat.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F2D32] group-hover:text-[#9A6200]">
                    <span>View {cat.name} Page</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Browse by Signature Jewellery Type */}
        <section className="border-t border-[#CEDAD8] bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#9A6200]">
              Quick Type Directory
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2D32]">
              Shop by Jewellery Type
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {JEWELLERY_TYPES.map((jt) => (
                <Link
                  key={jt.name}
                  href={`/shop?q=${encodeURIComponent(jt.query)}`}
                  className="flex items-center justify-between border border-[#DCE5E3] bg-[#F1F5F4] p-5 transition hover:border-[#F0A514] hover:bg-white"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A6200]">
                      {jt.tag}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-medium text-[#0F2D32]">
                      {jt.name}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#9A6200]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
