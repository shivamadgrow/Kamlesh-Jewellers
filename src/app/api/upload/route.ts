import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import sharp from "sharp";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getAdminFromRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`upload:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = String(formData.get("folder") || "general").replace(
      /[^a-z0-9-_]/gi,
      ""
    );
    const applyWatermarkParam = formData.get("watermark") === "true";
    const autoMapSku = formData.get("autoMapSku") === "true";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Security: require admin for product/catalog uploads or bulk SKU mapping
    const admin = await getAdminFromRequest(req);
    if ((folder === "products" || autoMapSku) && !admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size must be under 8 MB" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const settings = await prisma.siteSettings.findUnique({
      where: { id: "main" },
    });
    const shouldWatermark =
      applyWatermarkParam || (Boolean(settings?.watermarkEnabled) && folder === "products");

    const baseName = path
      .basename(file.name, path.extname(file.name))
      .replace(/[^a-z0-9-_]/gi, "-")
      .toLowerCase();
    const uniqueSuffix = Date.now().toString(36);
    const outName = `${baseName}-${uniqueSuffix}.webp`;
    const thumbName = `${baseName}-${uniqueSuffix}-thumb.webp`;

    let pipeline = sharp(buffer)
      .rotate()
      .resize(1000, 1000, { fit: "inside", withoutEnlargement: true });

    if (shouldWatermark) {
      const wmPath = path.join(process.cwd(), "public", "images", "watermark.png");
      try {
        const wmExists = await fs
          .stat(wmPath)
          .then(() => true)
          .catch(() => false);
        if (wmExists) {
          const wmBuf = await sharp(wmPath)
            .resize({ width: 220 })
            .toBuffer();
          pipeline = pipeline.composite([
            { input: wmBuf, gravity: "southeast", blend: "over" },
          ]);
        }
      } catch {
        // non-blocking
      }
    }

    const outWebp = await pipeline.webp({ quality: 86 }).toBuffer();
    const thumbWebp = await sharp(buffer)
      .rotate()
      .resize(400, 400, { fit: "cover" })
      .webp({ quality: 80 })
      .toBuffer();

    let publicUrl = "";
    let thumbUrl = "";

    if (process.env.VERCEL) {
      publicUrl = `data:image/webp;base64,${outWebp.toString("base64")}`;
      thumbUrl = `data:image/webp;base64,${thumbWebp.toString("base64")}`;
    } else {
      const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, outName), outWebp);
      await fs.writeFile(path.join(uploadDir, thumbName), thumbWebp);
      publicUrl = `/uploads/${folder}/${outName}`;
      thumbUrl = `/uploads/${folder}/${thumbName}`;
    }

    // Optional SKU Auto-Mapping if filename starts with or matches SKU (e.g. SNJ-GLD-001.jpg or SNJ-GLD-001_2.png)
    let mappedSku: string | null = null;
    if (autoMapSku && admin) {
      const rawStem = path
        .basename(file.name, path.extname(file.name))
        .split(/[_.\s]/)[0]
        .toUpperCase();
      const product = await prisma.product.findUnique({
        where: { sku: rawStem },
      });
      if (product) {
        let imgs: string[] = [];
        try {
          imgs = JSON.parse(product.images);
        } catch {
          imgs = [];
        }
        imgs = [publicUrl, ...imgs.filter((x) => x !== publicUrl)].slice(0, 5);
        await prisma.product.update({
          where: { id: product.id },
          data: { images: JSON.stringify(imgs) },
        });
        mappedSku = product.sku;
      }
    }

    return NextResponse.json({
      url: publicUrl,
      thumbnailUrl: thumbUrl,
      mappedSku,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}
