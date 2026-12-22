import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PiercingBookingForm } from "@/components/PiercingBookingForm";
import { ProductCard } from "@/components/ProductCard";
import { ShieldCheck, Sparkles, Clock, Heart } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Painless & Hygienic Ear & Nose Piercing in C.G. Road, Ellisbridge, Ahmedabad",
  description:
    "Quick, painless ear piercing for babies, kids & adults and nose piercing in C.G. Road, Ellisbridge, Ahmedabad using single-use sterile cartridges & 18K/22K gold studs.",
};

export default async function PiercingPage() {
  const [{ settings, rateMap }, rawPiercing] = await Promise.all([
    getSiteChromeData(),
    prisma.product.findMany({
      where: { isPiercingFriendly: true },
      include: { category: { select: { name: true, slug: true } } },
      orderBy: { isFeatured: "desc" },
    }),
  ]);

  const products = rawPiercing.map((p) =>
    enrichProduct(p, rateMap, settings?.gstPct ?? 3.0)
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        {/* Hero */}
        <section className="bg-[#0F2D32] py-16 text-white border-b border-[#1E4C52]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#F0A514]">
                Ellisbridge&apos;s Most Trusted Piercing Studio
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
                Painless, Quick & Hygienic Ear & Nose Piercing
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#E6EFEF]">
                Families across Ahmedabad trust Rajendra Jewellers Pvt. Ltd. for gentle
                baby ear piercing, upper-ear helix styling, and nose piercing
                using sealed single-use sterile cartridges and skin-safe 18K/22K
                gold studs.
              </p>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1E4C52]">
              <Image
                src="/images/editorial/piercing-studio.webp"
                alt="Hygienic sterile ear and nose piercing studio on C.G. Road, Ellisbridge, Ahmedabad"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Hygiene Protocol + Pricing + Booking */}
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-medium text-[#0F2D32]">
                Our 4-Step Clinical Hygiene Protocol
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  [
                    ShieldCheck,
                    "1. Sealed Single-Use Cartridge",
                    "Every piercing uses a fresh factory-sterilized cartridge opened right before your eyes.",
                  ],
                  [
                    Sparkles,
                    "2. Precision Symmetry Marking",
                    "Careful caliper alignment ensures balanced placement on ear lobes, helix, or nose.",
                  ],
                  [
                    Clock,
                    "3. Instant & Gentle Release",
                    "Silent, rapid springless mechanism minimizes discomfort — ideal for infants and kids.",
                  ],
                  [
                    Heart,
                    "4. Hypoallergenic Gold & Care",
                    "Nickel-free 18K/22K studs with complete post-piercing antiseptic aftercare tips.",
                  ],
                ].map(([Icon, title, desc]) => {
                  const Ic = Icon as typeof ShieldCheck;
                  return (
                    <div
                      key={String(title)}
                      className="border border-[#CEDAD8] bg-white p-5"
                    >
                      <Ic className="h-5 w-5 text-[#F0A514]" />
                      <h3 className="mt-3 font-serif text-xl font-medium text-[#0F2D32]">
                        {String(title)}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4F]">
                        {String(desc)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Transparent Service Pricing */}
            <div className="border border-[#CEDAD8] bg-white p-6">
              <h3 className="font-serif text-2xl font-medium text-[#0F2D32]">
                Transparent Piercing Pricing
              </h3>
              <div className="mt-4 divide-y divide-[#E7ECEB] text-sm">
                {[
                  ["Medical-Grade Sterile Ear Stud Piercing (Pair)", "₹600 + Stud"],
                  ["Kids / Infant Gentle Ear Piercing", "₹700 + Stud"],
                  ["Nose Piercing (Cartilage / Nostril)", "₹500 + Gold/Diamond Pin"],
                  ["Upper Ear / Helix Piercing", "₹550 + 18K Stud"],
                  ["18K / 22K Gold Piercing Jewellery", "From ₹5,500 onwards"],
                ].map(([svc, price]) => (
                  <div key={svc} className="flex justify-between py-3">
                    <span className="text-[#163B40]">{svc}</span>
                    <span className="font-semibold text-[#0F2D32]">{price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PiercingBookingForm />
          </div>
        </section>

        {/* Piercing-Friendly Jewellery Grid */}
        <section className="border-t border-[#CEDAD8] bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[#F0A514]">
              Skin-Safe 18K & 22K Collection
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#0F2D32]">
              Piercing-Friendly Studs, Nose Pins & Baby Earrings
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
