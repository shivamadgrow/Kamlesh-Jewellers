import React from "react";
import type { Metadata } from "next";
import { CollectionPageTemplate } from "@/components/CollectionPageTemplate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bridal Gold, Kundan & Polki Trousseau Jewellery in Ahmedabad",
  description:
    "Curated Gujarati & Indian bridal jewellery sets, Kundan Polki rani haars, antique temple chokers, bridal naths & maang tikkas at Rajendra Jewellers Pvt. Ltd., Ellisbridge.",
};

export default function BridalPage() {
  return (
    <CollectionPageTemplate
      config={{
        slug: "bridal",
        eyebrow: "The Wedding Atelier • 22K & Polki",
        title: "Bridal Trousseau",
        subtitle:
          "Regal Rajwada chokers, layered pearl & polki rani haars, temple heritage necklaces, bridal naths, and heirloom kadas crafted for unforgettable wedding ceremonies.",
        heroImage: "/products/gold/royal-haar-1.webp",
        highlights: [
          {
            title: "Private Family Consultations",
            detail: "Relaxed, unhurried styling sessions at our Ellisbridge showroom to match your wedding attire.",
          },
          {
            title: "Modular Detachable Sets",
            detail: "Convertible chokers and haars designed to be worn individually long after the wedding.",
          },
          {
            title: "Custom Karigar Matching",
            detail: "Customize meenakari colors, pearl drops, and bangle sizes to your exact trousseau palette.",
          },
        ],
        subCategories: [
          "Bridal sets",
          "Antique/Kundan/Polki",
          "Temple jewellery",
          "Maang tikka",
          "Nose pins/Nath",
          "Kada",
        ],
      }}
    />
  );
}
