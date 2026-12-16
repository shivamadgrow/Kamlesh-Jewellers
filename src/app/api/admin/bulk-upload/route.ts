import { NextRequest, NextResponse } from "next/server";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { prisma } from "@/lib/prisma";
import { getAdminFromRequest } from "@/lib/auth";
import { buildAutoProductSEO, slugify } from "@/lib/pricing";

export async function POST(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "CSV or Excel file required" }, { status: 400 });
    }

    const buf = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    let rows: Record<string, unknown>[] = [];

    if (ext === "csv") {
      const parsed = Papa.parse<Record<string, unknown>>(buf.toString("utf-8"), {
        header: true,
        skipEmptyLines: true,
      });
      rows = parsed.data;
    } else if (ext === "xlsx" || ext === "xls") {
      const wb = XLSX.read(buf, { type: "buffer" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);
    } else {
      return NextResponse.json(
        { error: "Unsupported format. Please upload .csv or .xlsx" },
        { status: 400 }
      );
    }

    const categories = await prisma.category.findMany();
    const catBySlug = new Map(categories.map((c) => [c.slug.toLowerCase(), c.id]));
    const defaultCatId = categories[0]?.id;
    if (!defaultCatId) {
      return NextResponse.json({ error: "No categories found" }, { status: 400 });
    }

    let created = 0;
    let updated = 0;

    for (const row of rows) {
      const name = String(row.name || row.Name || "").trim();
      const sku = String(row.sku || row.SKU || "").trim().toUpperCase();
      if (!name || !sku) continue;

      const catKey = String(row.category || row.Category || "gold")
        .trim()
        .toLowerCase();
      const categoryId = catBySlug.get(catKey) || defaultCatId;
      const metal = String(row.metal || row.Metal || "Gold").trim();
      const purity = String(row.purity || row.Purity || "22K").trim();
      const subCategory = String(
        row.subCategory || row.SubCategory || "Jewellery"
      ).trim();
      const weightGrams = Number(row.weightGrams || row.Weight || 5);
      const occasion = String(row.occasion || row.Occasion || "Festive").trim();

      const autoSeo = buildAutoProductSEO({
        name,
        metal,
        purity,
        subCategory,
        weightGrams,
        occasion,
      });

      const data = {
        name,
        slug: `${slugify(name)}-${sku.toLowerCase()}`,
        categoryId,
        subCategory,
        metal,
        purity,
        weightGrams,
        diamondCarat: row.diamondCarat ? Number(row.diamondCarat) : null,
        basePrice: Number(row.basePrice || row.Price || 25000),
        autoPriceEnabled: String(row.autoPriceEnabled ?? "true").toLowerCase() !== "false",
        makingChargePct: Number(row.makingChargePct || 12),
        shortDescription: String(row.shortDescription || autoSeo.seoDescription),
        description: String(row.description || autoSeo.seoDescription),
        occasion,
        gender: String(row.gender || "Women").trim(),
        isPiercingFriendly:
          String(row.isPiercingFriendly || "").toLowerCase() === "true",
        stockStatus: String(row.stockStatus || "IN_STOCK").trim(),
        isFeatured: String(row.isFeatured || "").toLowerCase() === "true",
        isNewArrival: String(row.isNewArrival || "").toLowerCase() === "true",
        isBestseller: String(row.isBestseller || "").toLowerCase() === "true",
        tags: String(row.tags || ""),
        images: row.images
          ? JSON.stringify(
              String(row.images)
                .split("|")
                .map((s) => s.trim())
                .filter(Boolean)
            )
          : JSON.stringify(["/products/gold/bridal-necklace-1.webp"]),
        altText: autoSeo.altText,
        seoTitle: autoSeo.seoTitle,
        seoDescription: autoSeo.seoDescription,
      };

      const existing = await prisma.product.findUnique({ where: { sku } });
      if (existing) {
        await prisma.product.update({ where: { sku }, data });
        updated += 1;
      } else {
        await prisma.product.create({ data: { sku, ...data } });
        created += 1;
      }
    }

    return NextResponse.json({
      ok: true,
      processed: created + updated,
      created,
      updated,
    });
  } catch (err) {
    console.error("Bulk upload error:", err);
    return NextResponse.json({ error: "Bulk import failed" }, { status: 500 });
  }
}
