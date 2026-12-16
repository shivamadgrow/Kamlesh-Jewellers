import { prisma } from "./prisma";
import { calculateProductPrice, RateMap, safeParseImages } from "./pricing";

export interface EnrichedProduct {
  id: string;
  sku: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  subCategory: string;
  metal: string;
  purity: string;
  weightGrams: number;
  diamondCarat: number | null;
  basePrice: number;
  finalPrice: number;
  metalValue: number;
  makingCharges: number;
  diamondValue: number;
  gstAmount: number;
  isLiveCalculated: boolean;
  autoPriceEnabled: boolean;
  makingChargePct: number;
  shortDescription: string;
  description: string;
  occasion: string;
  gender: string;
  isPiercingFriendly: boolean;
  stockStatus: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestseller: boolean;
  tags: string;
  images: string[];
  altText: string;
  seoTitle: string;
  seoDescription: string;
  viewCount: number;
  whatsappClicks: number;
}

export async function getSiteChromeData() {
  const [settings, rates, categories] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: "main" } }),
    prisma.metalRate.findMany({ orderBy: { metalKey: "asc" } }),
    prisma.category.findMany({ orderBy: { displayOrder: "asc" } }),
  ]);

  const rateMap: RateMap = {};
  for (const r of rates) {
    rateMap[r.metalKey] = r.ratePerGram;
  }

  return { settings, rates, rateMap, categories };
}

export function enrichProduct(
  p: {
    id: string;
    sku: string;
    name: string;
    slug: string;
    categoryId: string;
    category: { name: string; slug: string };
    subCategory: string;
    metal: string;
    purity: string;
    weightGrams: number;
    diamondCarat: number | null;
    basePrice: number;
    autoPriceEnabled: boolean;
    makingChargePct: number;
    shortDescription: string;
    description: string;
    occasion: string;
    gender: string;
    isPiercingFriendly: boolean;
    stockStatus: string;
    isFeatured: boolean;
    isNewArrival: boolean;
    isBestseller: boolean;
    tags: string;
    images: string;
    altText: string;
    seoTitle: string;
    seoDescription: string;
    viewCount: number;
    whatsappClicks: number;
  },
  rateMap: RateMap,
  gstPct = 3.0
): EnrichedProduct {
  const calc = calculateProductPrice({
    metal: p.metal,
    purity: p.purity,
    weightGrams: p.weightGrams,
    diamondCarat: p.diamondCarat,
    basePrice: p.basePrice,
    autoPriceEnabled: p.autoPriceEnabled,
    makingChargePct: p.makingChargePct,
    gstPct,
    rates: rateMap,
  });

  return {
    id: p.id,
    sku: p.sku,
    name: p.name,
    slug: p.slug,
    categoryId: p.categoryId,
    categoryName: p.category.name,
    categorySlug: p.category.slug,
    subCategory: p.subCategory,
    metal: p.metal,
    purity: p.purity,
    weightGrams: p.weightGrams,
    diamondCarat: p.diamondCarat,
    basePrice: p.basePrice,
    ...calc,
    autoPriceEnabled: p.autoPriceEnabled,
    makingChargePct: p.makingChargePct,
    shortDescription: p.shortDescription,
    description: p.description,
    occasion: p.occasion,
    gender: p.gender,
    isPiercingFriendly: p.isPiercingFriendly,
    stockStatus: p.stockStatus,
    isFeatured: p.isFeatured,
    isNewArrival: p.isNewArrival,
    isBestseller: p.isBestseller,
    tags: p.tags,
    images: safeParseImages(p.images),
    altText: p.altText,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    viewCount: p.viewCount,
    whatsappClicks: p.whatsappClicks,
  };
}
