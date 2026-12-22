import React from "react";
import type { Metadata } from "next";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Certified Diamond Jewellery & Solitaires in Ahmedabad",
  description:
    "Discover IGI-certified VVS-EF solitaire rings, engagement bands, diamond earrings, tennis bracelets, and contemporary diamond mangalsutras at Rajendra Jewellers Pvt. Ltd..",
};

export default function DiamondPage() {
  return (
    <CollectionPageTemplate
      config={{
        slug: "diamond",
        eyebrow: "IGI Certified Natural VVS-EF Diamonds",
        title: "Diamond Atelier",
        subtitle:
          "Brilliantly proportioned solitaire engagement rings, luminous halo bands, everyday office studs, tennis bracelets, and 18K contemporary diamond mangalsutras.",
        heroImage: "/images/editorial/hero-diamond.webp",
        highlights: [
          {
            title: "IGI Certified Grading",
            detail: "Verified cut, clarity (VVS-EF), color, and carat certification on every solitaire & bridal set.",
          },
          {
            title: "18K & 14K Fine Settings",
            detail: "Precision prong & micro-pavé craftsmanship in white, yellow, and rose gold.",
          },
          {
            title: "Custom Ring Sizing & Upgrades",
            detail: "Complimentary sizing consultation and lifetime ultrasonic cleaning at Ellisbridge.",
          },
        ],
        subCategories: [
          "Solitaire rings",
          "Engagement rings",
          "Earrings",
          "Pendants",
          "Necklace sets",
          "Bracelets",
          "Mangalsutra",
        ],
      }}
    />
  );
}
