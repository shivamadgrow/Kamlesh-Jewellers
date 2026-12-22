export interface RateMap {
  [metalKey: string]: number; // ratePerGram
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function resolveRateKey(metal: string, purity: string): string | null {
  const m = metal.toLowerCase();
  const p = purity.toLowerCase();
  if (m.includes("silver")) {
    if (p.includes("999")) return "SILVER_999";
    return "SILVER_925";
  }
  if (m.includes("gold") || m.includes("diamond")) {
    if (p.includes("24")) return "GOLD_24K";
    if (p.includes("22")) return "GOLD_22K";
    if (p.includes("18")) return "GOLD_18K";
    if (p.includes("14")) return "GOLD_14K";
    return m.includes("diamond") ? "GOLD_18K" : "GOLD_22K";
  }
  return null;
}

export function calculateProductPrice(params: {
  metal: string;
  purity: string;
  weightGrams: number;
  diamondCarat?: number | null;
  basePrice: number;
  autoPriceEnabled: boolean;
  makingChargePct: number;
  gstPct: number;
  rates: RateMap;
}): {
  finalPrice: number;
  metalValue: number;
  makingCharges: number;
  diamondValue: number;
  gstAmount: number;
  isLiveCalculated: boolean;
} {
  const {
    metal,
    purity,
    weightGrams,
    diamondCarat,
    basePrice,
    autoPriceEnabled,
    makingChargePct,
    gstPct,
    rates,
  } = params;

  const rateKey = resolveRateKey(metal, purity);
  const ratePerGram = rateKey ? rates[rateKey] : undefined;

  if (!autoPriceEnabled || !ratePerGram || weightGrams <= 0) {
    const preTax = Math.round(basePrice / (1 + gstPct / 100));
    return {
      finalPrice: basePrice,
      metalValue: Math.round(preTax * 0.85),
      makingCharges: Math.round(preTax * 0.15),
      diamondValue: 0,
      gstAmount: basePrice - preTax,
      isLiveCalculated: false,
    };
  }

  const metalValue = Math.round(weightGrams * ratePerGram);
  const makingCharges = Math.round(metalValue * (makingChargePct / 100));
  // Estimate natural VVS-EF diamond value (~₹68,000 per carat) when diamondCarat is specified
  const diamondValue =
    diamondCarat && diamondCarat > 0 ? Math.round(diamondCarat * 68000) : 0;
  const subTotal = metalValue + makingCharges + diamondValue;
  const gstAmount = Math.round(subTotal * (gstPct / 100));
  const finalPrice = subTotal + gstAmount;

  return {
    finalPrice,
    metalValue,
    makingCharges,
    diamondValue,
    gstAmount,
    isLiveCalculated: true,
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function buildAutoProductSEO(input: {
  name: string;
  metal: string;
  purity: string;
  subCategory: string;
  weightGrams: number;
  occasion: string;
}) {
  const seoTitle = `${input.name} (${input.purity} ${input.metal}) | Rajendra Jewellers Pvt. Ltd. Ahmedabad`;
  const seoDescription = `Shop ${input.name} in certified ${input.purity} ${input.metal} (${input.weightGrams}g) for ${input.occasion}. Crafted by Rajendra Jewellers Pvt. Ltd., National Plaza, Chimanlal Girdharlal Rd, Mithakhali, Ellisbridge, Ahmedabad. BIS Hallmarked with fair transparent pricing.`;
  const altText = `${input.name} - ${input.purity} ${input.metal} ${input.subCategory} at Rajendra Jewellers Pvt. Ltd. Ahmedabad`;
  return { seoTitle, seoDescription, altText };
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  const normalized = digits.startsWith("91") ? digits : `91${digits}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function safeParseImages(imagesJson: string): string[] {
  try {
    const parsed = JSON.parse(imagesJson);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter((x) => typeof x === "string" && x.length > 0);
    }
  } catch {
    // ignore
  }
  return ["/products/gold/bridal-necklace-1.webp"];
}
