import React from "react";
import type { Metadata } from "next";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "22K & 18K Gold Jewellery in C.G. Road, Ellisbridge, Ahmedabad",
  description:
    "Shop BIS HUID Hallmarked 22K gold necklaces, mangalsutras, jhumkas, chandbalis, bangles, chains, temple sets & 24K coins at Rajendra Jewellers Pvt. Ltd., Ellisbridge.",
};

export default function GoldPage() {
  return (
    <CollectionPageTemplate
      config={{
        slug: "gold",
        eyebrow: "BIS HUID 22K (916) & 18K (750) Gold",
        title: "Gold Jewellery Collection",
        subtitle:
          "From heritage Gujarati gokhru bangles, dual-vati mangalsutras, and temple necklaces to sleek daily chains, jhumkas, and 24K investment coins — crafted with live Ahmedabad bullion transparency.",
        heroImage: "/images/editorial/hero-gold.webp",
        highlights: [
          {
            title: "100% BIS HUID Hallmarked",
            detail: "Every 22K and 18K piece carries a verifiable 6-character HUID code you can scan in-store.",
          },
          {
            title: "Fair Making Charges",
            detail: "Transparent per-gram weight, net stone deduction, and competitive making charges.",
          },
          {
            title: "Zero-Deduction Old Gold Exchange",
            detail: "Bring ancestral gold ornaments for purity testing in your presence toward any new design.",
          },
        ],
        subCategories: [
          "Necklaces",
          "Chains",
          "Mangalsutra",
          "Jhumka",
          "Chandbali",
          "Bangles",
          "Bracelets",
          "Coins & Bars",
        ],
      }}
    />
  );
}
