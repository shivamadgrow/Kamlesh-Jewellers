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
  try {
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
  } catch {
    const fallbackRates = [
      { id: "1", metalKey: "GOLD_24K", label: "24K Pure Gold (999)", purity: "24K", ratePerGram: 7980, ratePer10Gram: 79800, source: "FALLBACK", updatedAt: new Date() },
      { id: "2", metalKey: "GOLD_22K", label: "22K Hallmarked Gold (916)", purity: "22K", ratePerGram: 7310, ratePer10Gram: 73100, source: "FALLBACK", updatedAt: new Date() },
      { id: "3", metalKey: "GOLD_18K", label: "18K Fine Gold (750)", purity: "18K", ratePerGram: 5985, ratePer10Gram: 59850, source: "FALLBACK", updatedAt: new Date() },
      { id: "4", metalKey: "SILVER_999", label: "999 Fine Silver", purity: "999", ratePerGram: 96, ratePer10Gram: 960, source: "FALLBACK", updatedAt: new Date() },
    ];
    return {
      settings: null,
      rates: fallbackRates,
      rateMap: { GOLD_24K: 7980, GOLD_22K: 7310, GOLD_18K: 5985, SILVER_999: 96 },
      categories: [],
    };
  }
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
