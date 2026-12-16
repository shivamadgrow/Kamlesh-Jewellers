import React from "react";
import { prisma } from "@/lib/prisma";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import {
  HeroSlider,
  CategoryShowcase,
  FeaturedProductsSection,
  MetalHighlightBanners,
  CustomAndPiercingSplit,
  WhyChooseUsSection,
  LiveRatesWidget,
  TestimonialsSlider,
  InstagramGallerySection,
  ShowroomLocationSection,
} from "@/components/HomeSections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ settings, rateMap, categories }, banners, rawProducts, testimonials, gallery] =
    await Promise.all([
      getSiteChromeData(),
      prisma.banner.findMany({
        where: { isActive: true, placement: "HERO_SLIDER" },
        orderBy: { displayOrder: "asc" },
      }),
      prisma.product.findMany({
        include: { category: { select: { name: true, slug: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.testimonial.findMany({
        where: { isFeatured: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.galleryItem.findMany({
        where: { isActive: true },
        orderBy: { displayOrder: "asc" },
      }),
    ]);

  const gstPct = settings?.gstPct ?? 3.0;
  const enriched = rawProducts.map((p) => enrichProduct(p, rateMap, gstPct));

  const featured = enriched.filter((p) => p.isFeatured).slice(0, 8);
  const newArrivals = enriched.filter((p) => p.isNewArrival).slice(0, 8);
  const bestsellers = enriched.filter((p) => p.isBestseller).slice(0, 8);

  return (
    <>
      <Preloader />
      <Header />
      <main className="flex-1">
        <HeroSlider banners={banners} />
        <CategoryShowcase categories={categories} />
        <FeaturedProductsSection
          featured={featured}
          newArrivals={newArrivals}
          bestsellers={bestsellers}
        />
        <MetalHighlightBanners />
        <CustomAndPiercingSplit />
        <WhyChooseUsSection />
        <LiveRatesWidget />
        <TestimonialsSlider testimonials={testimonials} />
        <InstagramGallerySection items={gallery} />
        <ShowroomLocationSection />
      </main>
      <Footer />
    </>
  );
}
