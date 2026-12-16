import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Lookbook & Bridal Gallery",
  description:
    "Explore bridal sets, diamond solitaires, custom creations, and sterile piercing studio highlights from Kamlesh Jewellers, Chandkheda.",
};

export default async function GalleryPage() {
  const items = await prisma.galleryItem.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: "asc" },
  });

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F4F4F5]">
        <section className="bg-[#0E0E0F] py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C9A96E]">
              Atelier Lookbook
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              Craftsmanship & Bridal Gallery
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <figure
                key={item.id}
                className="group overflow-hidden border border-[#D9D9DB] bg-white"
              >
                <div className="relative aspect-square overflow-hidden bg-[#EFEFF1]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                    {item.category}
                  </span>
                  <h2 className="mt-1 font-serif text-xl font-medium text-[#0E0E0F]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B6B70]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
