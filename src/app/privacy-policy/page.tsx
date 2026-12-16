import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Kamlesh Jewellers, Chandkheda, Ahmedabad.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-5 text-sm leading-relaxed text-[#252528]">
          <h1 className="font-serif text-4xl font-medium text-[#0E0E0F]">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#6B6B70]">
            Last updated: December 2026 • Kamlesh Jewellers, Chandkheda, Ahmedabad
          </p>
          <p>
            Kamlesh Jewellers respects your privacy. Information submitted
            through our custom jewellery enquiry, piercing appointment, store
            visit, or contact forms (such as your name, phone number, email, and
            design preferences) is used solely to coordinate your showroom
            consultation and jewellery requests.
          </p>
          <p>
            We never sell, rent, or trade customer contact details with third
            parties. Essential browser storage is used locally to remember your
            wishlist items, language preference, and cookie consent choice.
          </p>
          <p>
            For any data deletion or privacy requests, please call +91 93751
            66133 or visit our showroom at Shop No. D-75, Chandannagar Society,
            IOC Road, Chandkheda, Ahmedabad 382424.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
