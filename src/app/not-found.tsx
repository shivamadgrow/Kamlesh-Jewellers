import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center bg-[#0F2D32] px-4 py-24 text-center text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/monogram-white.png"
          alt="Rajendra Jewellers Pvt. Ltd."
          className="h-14 w-14 object-contain opacity-90"
        />
        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[#F0A514]">
          404 • Piece Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
          This Page Has Moved to the Vault
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#B8C9CB]">
          The collection or jewellery piece you are looking for may have been
          archived or sold. Explore our current showroom pieces below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="bg-[#F0A514] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D32]"
          >
            Return Home
          </Link>
          <Link
            href="/shop"
            className="border border-[#2C656D] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white hover:border-[#F0A514]"
          >
            Explore Catalog
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
