import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Star, ShieldCheck, Sparkles, Scale, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Heritage & Craftsmanship in Delhi Darwaja, Ahmedabad",
  description:
    "Discover Shreenathji Jewellers — established jewellery house on Old City, Delhi Chakla, Delhi Darwaja, Ahmedabad known for modern designs, custom jewellery, painless piercing, polite staff, and 4.9★ trust.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#FCFBF7]">
        <section className="bg-[#12100E] py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C59B38]">
              Our Story • Delhi Darwaja, Ahmedabad
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Crafted with Honesty, Celebrated for Generations
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#EAE3D2]">
              Located at 379, Old City, Delhi Chakla, Delhi darwaja,
              Shreenathji Jewellers is a trusted destination for BIS Hallmarked 22K
              &amp; 18K gold, certified diamonds, pure silver, bespoke bridal
              creations, and hygienic piercing.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#DFD6C0]">
            <Image
              src="/images/editorial/hero-gold.webp"
              alt="Shreenathji Jewellers luxury bridal gold craftsmanship"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 border border-[#C59B38] px-3 py-1.5 text-xs font-medium text-[#12100E]">
              <Star className="h-3.5 w-3.5 fill-[#C59B38] text-[#C59B38]" />
              <span>4.9★ Rated across 2,659+ Google Reviews</span>
            </div>
            <h2 className="font-serif text-3xl font-medium text-[#12100E]">
              Why Families Across Ahmedabad Trust Us
            </h2>
            <p className="text-sm leading-relaxed text-[#4A4A4F]">
              From your child&apos;s first painless ear piercing to bespoke
              bridal trousseau necklaces and daily lightweight diamond wear,
              our philosophy has always remained unchanged: genuine purity,
              transparent weight and making charges, and warm hospitality.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                [ShieldCheck, "BIS HUID Certified", "Every gold ornament carries verifiable HUID purity."],
                [Scale, "Fair Billing", "Live bullion rate clarity & zero hidden deductions."],
                [Sparkles, "Custom Karigari", "Made-to-order pieces tailored to your design."],
                [HeartHandshake, "Polite Guidance", "Patient, pressure-free family consultation."],
              ].map(([Icon, title, text]) => {
                const Ic = Icon as typeof ShieldCheck;
                return (
                  <div key={String(title)} className="border border-[#E8E0CD] bg-white p-4">
                    <Ic className="h-4 w-4 text-[#C59B38]" />
                    <p className="mt-2 font-serif text-lg font-medium text-[#12100E]">
                      {String(title)}
                    </p>
                    <p className="mt-1 text-xs text-[#6B6B70]">{String(text)}</p>
                  </div>
                );
              })}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="bg-[#12100E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B38] hover:bg-[#C59B38] hover:text-[#12100E]"
              >
                Explore Collections
              </Link>
              <Link
                href="/contact"
                className="border border-[#12100E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#12100E] hover:border-[#C59B38]"
              >
                Visit Showroom
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
