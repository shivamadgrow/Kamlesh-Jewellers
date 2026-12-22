import React from "react";
import type { Metadata } from "next";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kids & Newborn Baby Gold Bangles, Nazariya & Silver Anklets",
  description:
    "Shop skin-safe rounded-edge 22K baby gold bangles, black-bead nazariya bracelets, screw-back baby ear studs, and silver ghungroo anklets at Rajendra Jewellers Pvt. Ltd..",
};

export default function KidsPage() {
  return (
    <CollectionPageTemplate
      config={{
        slug: "kids",
        eyebrow: "Gentle, Rounded-Edge Fine Jewellery",
        title: "Kids & Baby Collection",
        subtitle:
          "Thoughtfully rounded 22K & 18K baby bangles, protective black-bead nazariya bracelets, comfortable screw-back ear studs, and musical 925 silver anklets for little ones.",
        heroImage: "/products/kids/kids-bangles-1.webp",
        highlights: [
          {
            title: "Baby-Safe Rounded Edges",
            detail: "Smooth, snag-free clasps and adjustable bangles designed for delicate newborn skin.",
          },
          {
            title: "Nickel-Free & Hypoallergenic",
            detail: "Pure 22K/18K gold and 925 silver safe for everyday wear and first ear piercing.",
          },
          {
            title: "Heirloom Naming & Birthday Gifts",
            detail: "Pair with our 999 pure silver feeding bowls & spoons for memorable blessings.",
          },
        ],
        subCategories: ["Baby bangles", "Chains", "Earrings", "Anklets"],
      }}
    />
  );
}
