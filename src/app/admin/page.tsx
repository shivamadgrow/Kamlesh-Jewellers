import React from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { enrichProduct, getSiteChromeData } from "@/lib/store-data";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [
    { settings, rates, rateMap, categories },
    rawProducts,
    leads,
    banners,
    testimonials,
    blogs,
    gallery,
  ] = await Promise.all([
    getSiteChromeData(),
    prisma.product.findMany({
      include: { category: { select: { name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.banner.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.galleryItem.findMany({ orderBy: { displayOrder: "asc" } }),
  ]);

  const enrichedProducts = rawProducts.map((p) =>
    enrichProduct(p, rateMap, settings?.gstPct ?? 3.0)
  );

  return (
    <AdminDashboardClient
      adminName={session.name}
      initialProducts={enrichedProducts}
      categories={categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
      }))}
      initialRates={rates.map((r) => ({
        id: r.id,
        metalKey: r.metalKey,
        label: r.label,
        purity: r.purity,
        ratePerGram: r.ratePerGram,
        ratePer10Gram: r.ratePer10Gram,
        source: r.source,
      }))}
      initialLeads={leads.map((l) => ({
        ...l,
        createdAt: l.createdAt.toISOString(),
      }))}
      initialSettings={{
        brandName: settings?.brandName || "Rajendra Jewellers Pvt. Ltd.",
        tagline: settings?.tagline || "",
        phone: settings?.phone || "97120 57444",
        whatsapp: settings?.whatsapp || "919712057444",
        email: settings?.email || "",
        address: settings?.address || "",
        openingHours: settings?.openingHours || "Open Daily: 10:00 AM – 9:00 PM",
        announcementText: settings?.announcementText || "",
        announcementEnabled: settings?.announcementEnabled ?? true,
        popupTitle: settings?.popupTitle || "",
        popupSubtitle: settings?.popupSubtitle || "",
        popupOfferCode: settings?.popupOfferCode || "",
        popupEnabled: settings?.popupEnabled ?? true,
        defaultMakingGoldPct: settings?.defaultMakingGoldPct ?? 12,
        defaultMakingDiamondPct: settings?.defaultMakingDiamondPct ?? 16,
        defaultMakingSilverPct: settings?.defaultMakingSilverPct ?? 18,
        gstPct: settings?.gstPct ?? 3,
        watermarkEnabled: settings?.watermarkEnabled ?? false,
        googleRating: settings?.googleRating ?? 4.9,
        googleReviewCount: settings?.googleReviewCount ?? 2659,
        instagramUrl: settings?.instagramUrl || "",
        facebookUrl: settings?.facebookUrl || "",
      }}
      initialBanners={banners}
      initialTestimonials={testimonials}
      initialBlogs={blogs}
      initialGallery={gallery}
    />
  );
}
