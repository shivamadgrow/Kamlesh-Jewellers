import React from "react";
import type { Metadata } from "next";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Men's Gold Chains, Kadas, Bracelets & Rings in Ahmedabad",
  description:
    "Shop men's 22K gold rope & Indo-Italian chains, solid matte & engraved kadas, diamond signet rings, and pendants at Rajendra Jewellers Pvt. Ltd., Ellisbridge.",
};

export default function MensPage() {
  return (
    <CollectionPageTemplate
      config={{
        slug: "mens",
        eyebrow: "Crafted for Modern Gentlemen",
        title: "Men's Collection",
        subtitle:
          "Substantial 22K gold rope and Indo-Italian chains, solid matte-finish and lion-engraved kadas, 18K diamond signet rings, and refined heritage pendants.",
        heroImage: "/products/mens/mens-kada-chain-1.webp",
        highlights: [
          {
            title: "Heavy-Link Durability",
            detail: "Engineered clasps and solid-core 22K kadas built for effortless everyday wear.",
          },
          {
            title: "Custom Kada & Ring Sizing",
            detail: "Exact wrist and finger sizing tailored in-store or made-to-order.",
          },
          {
            title: "Diamond Signet Craft",
            detail: "Subtle dual-tone 18K gold and VVS-EF diamond rings for engagements and milestones.",
          },
        ],
        subCategories: ["Chains", "Kada", "Rings", "Bracelets", "Pendants"],
      }}
    />
  );
}
