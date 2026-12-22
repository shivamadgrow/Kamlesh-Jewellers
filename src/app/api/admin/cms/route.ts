import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminFromRequest } from "@/lib/auth";
import { slugify } from "@/lib/pricing";

export async function GET(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [settings, banners, testimonials, blogs, gallery, categories] =
    await Promise.all([
      prisma.siteSettings.findUnique({ where: { id: "main" } }),
      prisma.banner.findMany({ orderBy: { displayOrder: "asc" } }),
      prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.galleryItem.findMany({ orderBy: { displayOrder: "asc" } }),
      prisma.category.findMany({ orderBy: { displayOrder: "asc" } }),
    ]);

  return NextResponse.json({
    settings,
    banners,
    testimonials,
    blogs,
    gallery,
    categories,
  });
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { entity, action, data, id } = body;

  if (entity === "settings") {
    const updated = await prisma.siteSettings.update({
      where: { id: "main" },
      data: {
        brandName: data.brandName,
        tagline: data.tagline,
        phone: data.phone,
        whatsapp: data.whatsapp,
        email: data.email,
        address: data.address,
        openingHours: data.openingHours,
        announcementText: data.announcementText,
        announcementEnabled: Boolean(data.announcementEnabled),
        popupTitle: data.popupTitle,
        popupSubtitle: data.popupSubtitle,
        popupOfferCode: data.popupOfferCode,
        popupEnabled: Boolean(data.popupEnabled),
        defaultMakingGoldPct: Number(data.defaultMakingGoldPct),
        defaultMakingDiamondPct: Number(data.defaultMakingDiamondPct),
        defaultMakingSilverPct: Number(data.defaultMakingSilverPct),
        gstPct: Number(data.gstPct),
        watermarkEnabled: Boolean(data.watermarkEnabled),
        googleRating: Number(data.googleRating),
        googleReviewCount: Number(data.googleReviewCount),
        instagramUrl: data.instagramUrl,
        facebookUrl: data.facebookUrl,
      },
    });
    return NextResponse.json({ settings: updated });
  }

  if (entity === "banner") {
    if (action === "delete" && id) {
      await prisma.banner.delete({ where: { id } });
      return NextResponse.json({ ok: true });
    }
    if (action === "create") {
      const banner = await prisma.banner.create({
        data: {
          title: data.title,
          subtitle: data.subtitle,
          ctaText: data.ctaText || "Explore",
          ctaHref: data.ctaHref || "/shop",
          secondaryCtaText: data.secondaryCtaText || "",
          secondaryCtaHref: data.secondaryCtaHref || "",
          image: data.image || "/images/editorial/hero-gold.webp",
          placement: "HERO_SLIDER",
          displayOrder: Number(data.displayOrder || 1),
          isActive: data.isActive ?? true,
        },
      });
      return NextResponse.json({ banner });
    }
    if (action === "toggle" && id) {
      const b = await prisma.banner.update({
        where: { id },
        data: { isActive: Boolean(data.isActive) },
      });
      return NextResponse.json({ banner: b });
    }
  }

  if (entity === "testimonial") {
    if (action === "delete" && id) {
      await prisma.testimonial.delete({ where: { id } });
      return NextResponse.json({ ok: true });
    }
    if (action === "create") {
      const item = await prisma.testimonial.create({
        data: {
          customerName: data.customerName,
          rating: Number(data.rating || 5),
          reviewText: data.reviewText,
          serviceTag: data.serviceTag || "Verified Customer",
          visitDate: data.visitDate || "December 2026",
          isFeatured: true,
        },
      });
      return NextResponse.json({ testimonial: item });
    }
  }

  if (entity === "blog") {
    if (action === "delete" && id) {
      await prisma.blogPost.delete({ where: { id } });
      return NextResponse.json({ ok: true });
    }
    if (action === "create") {
      const post = await prisma.blogPost.create({
        data: {
          title: data.title,
          slug: `${slugify(data.title)}-${Date.now().toString(36)}`,
          excerpt: data.excerpt,
          content: data.content,
          coverImage: data.coverImage || "/images/editorial/hero-gold.webp",
          category: data.category || "Jewellery Guide",
          tags: data.tags || "",
          seoTitle: `${data.title} | Rajendra Jewellers Pvt. Ltd.`,
          seoDescription: data.excerpt,
          published: true,
        },
      });
      return NextResponse.json({ post });
    }
  }

  if (entity === "gallery") {
    if (action === "delete" && id) {
      await prisma.galleryItem.delete({ where: { id } });
      return NextResponse.json({ ok: true });
    }
    if (action === "create") {
      const item = await prisma.galleryItem.create({
        data: {
          title: data.title,
          caption: data.caption || "",
          image: data.image || "/images/editorial/hero-gold.webp",
          category: data.category || "Bridal",
          displayOrder: Number(data.displayOrder || 1),
          isActive: true,
        },
      });
      return NextResponse.json({ item });
    }
  }

  return NextResponse.json({ error: "Invalid CMS action" }, { status: 400 });
}
