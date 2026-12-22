import React from "react";
import type { Metadata } from "next";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "925 Silver Payal, Chains & 999 Pooja Silver on C.G. Road, Ellisbridge, Ahmedabad",
  description:
    "Explore 925 sterling silver ghungroo payal, men's kadas, rings, and 999 pure silver Ganesha idols, pooja thalis, coins & baby giftware at Rajendra Jewellers Pvt. Ltd..",
};

export default function SilverPage() {
  return (
    <CollectionPageTemplate
      config={{
        slug: "silver",
        eyebrow: "925 Sterling & 999 Pure Fine Silver",
        title: "Silver & Sacred Pooja",
        subtitle:
          "Musical bridal ghungroo payals, contemporary 925 sterling chains and bracelets, alongside sacred 999 pure silver Ganesha & Lakshmi idols, pooja thalis, coins, and newborn giftware.",
        heroImage: "/products/silver/payal-ghungroo-1.webp",
        highlights: [
          {
            title: "925 Sterling & 999 Purity",
            detail: "Hallmarked sterling wearables and 999 fine silver for pooja, Dhanteras & auspicious gifting.",
          },
          {
            title: "Tarnish-Resistant Finishes",
            detail: "Rhodium-plated daily wear chains and hand-oxidised heritage silver pieces.",
          },
          {
            title: "Festive & Wedding Gifting",
            detail: "Velvet-boxed silver coins, newborn feeding spoons, and wedding silver thali sets.",
          },
        ],
        subCategories: [
          "Payal",
          "Chains",
          "Rings",
          "Bracelets",
          "Kada",
          "Idols & Pooja items",
          "Coins",
          "Utensils/gift items",
        ],
      }}
    />
  );
}
