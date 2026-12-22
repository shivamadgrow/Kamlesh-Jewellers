import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Rajendra Jewellers Pvt. Ltd., C.G. Road, Ellisbridge, Ahmedabad.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-5 text-sm leading-relaxed text-[#1E4C52]">
          <h1 className="font-serif text-4xl font-medium text-[#0F2D32]">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-[#6B6B70]">
            Rajendra Jewellers Pvt. Ltd. • Shop No. D-75, C.G. Road, Mithakhali, Ellisbridge, Ahmedabad 380006
          </p>
          <p>
            All jewellery prices shown on this catalog are dynamic estimates
            calculated from prevailing gold/silver bullion rates, approximate
            net weight, making charges, diamond grading, and applicable GST (3%).
            Final billing occurs at the showroom based on exact weighed piece
            weight and live bullion rate at the time of invoice.
          </p>
          <p>
            Custom made-to-order pieces require design confirmation and advance
            booking. Piercing services are performed following clinical single-use
            sterile protocols; parental presence is required for minors.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
