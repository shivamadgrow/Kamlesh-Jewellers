import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminFromRequest } from "@/lib/auth";
import { buildAutoProductSEO } from "@/lib/pricing";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { slug: idOrSlug } = await params;

  try {
    const body = await req.json();
    const existing = await prisma.product.findFirst({
      where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
    });
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const name = body.name ? String(body.name) : existing.name;
    const metal = body.metal ? String(body.metal) : existing.metal;
    const purity = body.purity ? String(body.purity) : existing.purity;
    const subCategory = body.subCategory
      ? String(body.subCategory)
      : existing.subCategory;
    const weightGrams =
      body.weightGrams !== undefined
        ? Number(body.weightGrams)
        : existing.weightGrams;
    const occasion = body.occasion ? String(body.occasion) : existing.occasion;

    const autoSeo = buildAutoProductSEO({
      name,
      metal,
      purity,
      subCategory,
      weightGrams,
      occasion,
    });

    const updated = await prisma.product.update({
      where: { id: existing.id },
      data: {
        name,
        sku: body.sku ? String(body.sku).trim().toUpperCase() : existing.sku,
        categoryId: body.categoryId ? String(body.categoryId) : existing.categoryId,
        subCategory,
        metal,
        purity,
        weightGrams,
        diamondCarat:
          body.diamondCarat !== undefined
            ? body.diamondCarat
              ? Number(body.diamondCarat)
              : null
            : existing.diamondCarat,
        basePrice:
          body.basePrice !== undefined ? Number(body.basePrice) : existing.basePrice,
        autoPriceEnabled:
          body.autoPriceEnabled !== undefined
            ? Boolean(body.autoPriceEnabled)
            : existing.autoPriceEnabled,
        makingChargePct:
          body.makingChargePct !== undefined
            ? Number(body.makingChargePct)
            : existing.makingChargePct,
        shortDescription:
          body.shortDescription !== undefined
            ? String(body.shortDescription)
            : existing.shortDescription,
        description:
          body.description !== undefined
            ? String(body.description)
            : existing.description,
        occasion,
        gender: body.gender ? String(body.gender) : existing.gender,
        isPiercingFriendly:
          body.isPiercingFriendly !== undefined
            ? Boolean(body.isPiercingFriendly)
            : existing.isPiercingFriendly,
        stockStatus: body.stockStatus
          ? String(body.stockStatus)
          : existing.stockStatus,
        isFeatured:
          body.isFeatured !== undefined
            ? Boolean(body.isFeatured)
            : existing.isFeatured,
        isNewArrival:
          body.isNewArrival !== undefined
            ? Boolean(body.isNewArrival)
            : existing.isNewArrival,
        isBestseller:
          body.isBestseller !== undefined
            ? Boolean(body.isBestseller)
            : existing.isBestseller,
        tags: body.tags !== undefined ? String(body.tags) : existing.tags,
        images: Array.isArray(body.images)
          ? JSON.stringify(body.images)
          : existing.images,
        altText: body.altText ? String(body.altText) : autoSeo.altText,
        seoTitle: body.seoTitle ? String(body.seoTitle) : autoSeo.seoTitle,
        seoDescription: body.seoDescription
          ? String(body.seoDescription)
          : autoSeo.seoDescription,
      },
    });

    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error("Update product error:", err);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { slug: idOrSlug } = await params;

  const existing = await prisma.product.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
  });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.product.delete({ where: { id: existing.id } });
  return NextResponse.json({ ok: true });
}
