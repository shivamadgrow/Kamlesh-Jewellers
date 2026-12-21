import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { getAdminFromRequest } from "@/lib/auth";
import { buildAutoProductSEO, slugify } from "@/lib/pricing";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const category = searchParams.get("category")?.trim() || "";
  const limit = Math.min(Number(searchParams.get("limit") || 50), 200);
  const ids = searchParams.get("ids")?.split(",").filter(Boolean) || null;

  const [{ settings, rateMap }, raw] = await Promise.all([
    getSiteChromeData(),
    prisma.product.findMany({
      where: {
        ...(ids ? { id: { in: ids } } : {}),
        ...(category && category !== "all"
          ? { category: { slug: category } }
          : {}),
      },
      include: { category: { select: { name: true, slug: true } } },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    }),
  ]);

  let enriched = raw.map((p) =>
    enrichProduct(p, rateMap, settings?.gstPct ?? 3.0)
  );

  if (q) {
    enriched = enriched.filter((p) =>
      `${p.name} ${p.sku} ${p.subCategory} ${p.metal} ${p.purity} ${p.tags}`
        .toLowerCase()
        .includes(q)
    );
  }

  return NextResponse.json({
    products: enriched.slice(0, limit),
    total: enriched.length,
  });
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const sku = String(body.sku || `SNJ-${Date.now().toString().slice(-6)}`).trim().toUpperCase();
    const name = String(body.name || "").trim();
    if (!name || !body.categoryId) {
      return NextResponse.json(
        { error: "Product name and categoryId are required" },
        { status: 400 }
      );
    }

    const metal = String(body.metal || "Gold");
    const purity = String(body.purity || "22K");
    const subCategory = String(body.subCategory || "Jewellery");
    const weightGrams = Number(body.weightGrams || 5);
    const occasion = String(body.occasion || "Festive");

    const autoSeo = buildAutoProductSEO({
      name,
      metal,
      purity,
      subCategory,
      weightGrams,
      occasion,
    });

    const slug = `${slugify(name)}-${sku.toLowerCase()}`;
    const images = Array.isArray(body.images)
      ? JSON.stringify(body.images)
      : typeof body.images === "string"
        ? body.images
        : JSON.stringify(["/products/gold/bridal-necklace-1.webp"]);

    const product = await prisma.product.create({
      data: {
        sku,
        name,
        slug,
        categoryId: String(body.categoryId),
        subCategory,
        metal,
        purity,
        weightGrams,
        diamondCarat: body.diamondCarat ? Number(body.diamondCarat) : null,
        basePrice: Number(body.basePrice || 25000),
        autoPriceEnabled: body.autoPriceEnabled ?? true,
        makingChargePct: Number(body.makingChargePct ?? 12),
        shortDescription: String(body.shortDescription || autoSeo.seoDescription),
        description: String(body.description || autoSeo.seoDescription),
        occasion,
        gender: String(body.gender || "Women"),
        isPiercingFriendly: Boolean(body.isPiercingFriendly),
        stockStatus: String(body.stockStatus || "IN_STOCK"),
        isFeatured: Boolean(body.isFeatured),
        isNewArrival: Boolean(body.isNewArrival),
        isBestseller: Boolean(body.isBestseller),
        tags: String(body.tags || ""),
        images,
        altText: String(body.altText || autoSeo.altText),
        seoTitle: String(body.seoTitle || autoSeo.seoTitle),
        seoDescription: String(body.seoDescription || autoSeo.seoDescription),
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("Create product error:", err);
    return NextResponse.json(
      { error: "Failed to create product. Ensure SKU is unique." },
      { status: 500 }
    );
  }
}
