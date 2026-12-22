"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BarChart3,
  Package,
  UploadCloud,
  TrendingUp,
  Users,
  Settings as SettingsIcon,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Download,
  RefreshCw,
  ExternalLink,
  X,
  Check,
  MessageCircle,
} from "lucide-react";
import { formatINR, buildWhatsAppUrl } from "@/lib/pricing";

interface AdminProps {
  adminName: string;
  initialProducts: {
    id: string;
    sku: string;
    name: string;
    slug: string;
    categoryId: string;
    categoryName: string;
    subCategory: string;
    metal: string;
    purity: string;
    weightGrams: number;
    diamondCarat: number | null;
    basePrice: number;
    finalPrice: number;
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
    viewCount: number;
    whatsappClicks: number;
  }[];
  categories: { id: string; name: string; slug: string }[];
  initialRates: {
    id: string;
    metalKey: string;
    label: string;
    purity: string;
    ratePerGram: number;
    ratePer10Gram: number;
    source: string;
  }[];
  initialLeads: {
    id: string;
    type: string;
    name: string;
    phone: string;
    email: string;
    message: string;
    metalPreference: string;
    budgetRange: string;
    occasion: string;
    piercingType: string;
    preferredDate: string;
    preferredTime: string;
    referenceImage: string;
    productSlug: string;
    status: string;
    adminNotes: string;
    createdAt: string;
  }[];
  initialSettings: {
    brandName: string;
    tagline: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    openingHours: string;
    announcementText: string;
    announcementEnabled: boolean;
    popupTitle: string;
    popupSubtitle: string;
    popupOfferCode: string;
    popupEnabled: boolean;
    defaultMakingGoldPct: number;
    defaultMakingDiamondPct: number;
    defaultMakingSilverPct: number;
    gstPct: number;
    watermarkEnabled: boolean;
    googleRating: number;
    googleReviewCount: number;
    instagramUrl: string;
    facebookUrl: string;
  };
  initialBanners: {
    id: string;
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
    image: string;
    isActive: boolean;
  }[];
  initialTestimonials: {
    id: string;
    customerName: string;
    rating: number;
    reviewText: string;
    serviceTag: string;
    visitDate: string;
  }[];
  initialBlogs: {
    id: string;
    title: string;
    slug: string;
    category: string;
    excerpt: string;
  }[];
  initialGallery: {
    id: string;
    title: string;
    category: string;
    image: string;
    caption: string;
  }[];
}

type TabKey = "analytics" | "products" | "bulk" | "rates" | "leads" | "cms";

export function AdminDashboardClient({
  adminName,
  initialProducts,
  categories,
  initialRates,
  initialLeads,
  initialSettings,
  initialBanners,
  initialTestimonials,
  initialBlogs,
  initialGallery,
}: AdminProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("analytics");
  const [products, setProducts] = useState(initialProducts);
  const [rates, setRates] = useState(initialRates);
  const [leads, setLeads] = useState(initialLeads);
  const [settings, setSettings] = useState(initialSettings);
  const [banners, setBanners] = useState(initialBanners);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [blogs, setBlogs] = useState(initialBlogs);
  const [gallery, setGallery] = useState(initialGallery);

  const [toast, setToast] = useState("");
  const [prodSearch, setProdSearch] = useState("");
  const [leadFilter, setLeadFilter] = useState("ALL");

  // Product modal state
  const [editingProd, setEditingProd] = useState<
    AdminProps["initialProducts"][0] | null
  >(null);
  const [prodModalOpen, setProdModalOpen] = useState(false);
  const [prodForm, setProdForm] = useState({
    sku: "",
    name: "",
    categoryId: categories[0]?.id || "",
    subCategory: "Necklaces",
    metal: "Gold",
    purity: "22K",
    weightGrams: 10,
    diamondCarat: 0,
    basePrice: 80000,
    autoPriceEnabled: true,
    makingChargePct: 12,
    shortDescription: "",
    description: "",
    occasion: "Festive",
    gender: "Women",
    isPiercingFriendly: false,
    stockStatus: "IN_STOCK",
    isFeatured: false,
    isNewArrival: true,
    isBestseller: false,
    tags: "",
    images: ["/products/gold/bridal-necklace-1.webp"],
  });

  // Bulk state
  const [bulkReport, setBulkReport] = useState("");
  const [skuImgReport, setSkuImgReport] = useState<string[]>([]);

  // CMS New forms
  const [newBanner, setNewBanner] = useState({
    title: "",
    subtitle: "",
    ctaText: "Explore Collection",
    ctaHref: "/shop",
    image: "/images/editorial/hero-gold.webp",
  });
  const [newReview, setNewReview] = useState({
    customerName: "",
    rating: 5,
    reviewText: "",
    serviceTag: "Bridal Gold",
  });
  const [newBlog, setNewBlog] = useState({
    title: "",
    category: "Jewellery Guide",
    excerpt: "",
    content: "",
    coverImage: "/images/editorial/hero-gold.webp",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // Analytics derivations
  const totalViews = useMemo(
    () => products.reduce((s, p) => s + p.viewCount, 0),
    [products]
  );
  const totalWhatsapp = useMemo(
    () => products.reduce((s, p) => s + p.whatsappClicks, 0),
    [products]
  );
  const topViewed = useMemo(
    () => [...products].sort((a, b) => b.viewCount - a.viewCount).slice(0, 6),
    [products]
  );
  const newLeadsCount = useMemo(
    () => leads.filter((l) => l.status === "NEW").length,
    [leads]
  );

  const filteredProducts = useMemo(() => {
    const q = prodSearch.toLowerCase().trim();
    if (!q) return products;
    return products.filter((p) =>
      `${p.name} ${p.sku} ${p.categoryName} ${p.metal} ${p.purity}`
        .toLowerCase()
        .includes(q)
    );
  }, [products, prodSearch]);

  const openCreateProduct = () => {
    setEditingProd(null);
    setProdForm({
      sku: `RJ-NEW-${Math.floor(100 + Math.random() * 899)}`,
      name: "",
      categoryId: categories[0]?.id || "",
      subCategory: "Necklaces",
      metal: "Gold",
      purity: "22K",
      weightGrams: 12,
      diamondCarat: 0,
      basePrice: 95000,
      autoPriceEnabled: true,
      makingChargePct: 12,
      shortDescription: "",
      description: "",
      occasion: "Festive",
      gender: "Women",
      isPiercingFriendly: false,
      stockStatus: "IN_STOCK",
      isFeatured: false,
      isNewArrival: true,
      isBestseller: false,
      tags: "",
      images: ["/products/gold/bridal-necklace-1.webp"],
    });
    setProdModalOpen(true);
  };

  const openEditProduct = (p: AdminProps["initialProducts"][0]) => {
    setEditingProd(p);
    setProdForm({
      sku: p.sku,
      name: p.name,
      categoryId: p.categoryId,
      subCategory: p.subCategory,
      metal: p.metal,
      purity: p.purity,
      weightGrams: p.weightGrams,
      diamondCarat: p.diamondCarat || 0,
      basePrice: p.basePrice,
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
      images: p.images,
    });
    setProdModalOpen(true);
  };

  const handleProductImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const uploadedUrls: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "products");
      fd.append("watermark", String(settings.watermarkEnabled));
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (res.ok) {
        const d = await res.json();
        uploadedUrls.push(d.url);
      }
    }
    if (uploadedUrls.length > 0) {
      setProdForm((f) => ({
        ...f,
        images: [...uploadedUrls, ...f.images].slice(0, 5),
      }));
      notify(`Uploaded ${uploadedUrls.length} WebP image(s)`);
    }
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingProd
      ? `/api/products/${editingProd.id}`
      : "/api/products";
    const method = editingProd ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prodForm),
    });
    if (res.ok) {
      setProdModalOpen(false);
      notify(editingProd ? "Product updated" : "Product created with Auto-SEO");
      const listRes = await fetch("/api/products?limit=200");
      if (listRes.ok) {
        const d = await listRes.json();
        setProducts(d.products);
      }
      router.refresh();
    } else {
      const err = await res.json();
      notify(err.error || "Failed to save product");
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Delete this product permanently?")) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      notify("Product deleted");
    }
  };

  // Bulk CSV/Excel Import
  const handleBulkFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/bulk-upload", {
      method: "POST",
      body: fd,
    });
    const d = await res.json();
    if (res.ok) {
      setBulkReport(
        `Processed ${d.processed} rows (${d.created} created, ${d.updated} updated).`
      );
      const listRes = await fetch("/api/products?limit=200");
      if (listRes.ok) setProducts((await listRes.json()).products);
    } else {
      setBulkReport(d.error || "Bulk import failed");
    }
  };

  const handleBulkSkuImages = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (!files) return;
    const logs: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "products");
      fd.append("autoMapSku", "true");
      fd.append("watermark", String(settings.watermarkEnabled));
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const d = await res.json();
      if (res.ok) {
        logs.push(
          d.mappedSku
            ? `✓ ${file.name} → WebP mapped to SKU ${d.mappedSku}`
            : `• ${file.name} → WebP uploaded (${d.url}), no matching SKU`
        );
      }
    }
    setSkuImgReport(logs);
  };

  const downloadSampleCsv = () => {
    const csv =
      "sku,name,category,subCategory,metal,purity,weightGrams,diamondCarat,basePrice,makingChargePct,occasion,gender,isPiercingFriendly,isFeatured,isNewArrival,tags\n" +
      "RJ-GLD-901,Aashna 22K Kundan Choker,gold,Choker sets,Gold,22K,34.5,0,295000,13,Bridal,Women,false,true,true,\"choker,kundan,bridal\"\n" +
      "RJ-SLV-902,Diya 925 Silver Anklet,silver,Payal,Silver,925 Sterling,28.0,0,3200,20,Festive,Women,false,false,true,\"payal,silver\"";
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "rajendra-jewellers-bulk-template.csv";
    a.click();
  };

  // Rates
  const saveManualRates = async () => {
    const res = await fetch("/api/rates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rates }),
    });
    if (res.ok) {
      setRates((await res.json()).rates);
      notify("Bullion rates updated & storefront prices recalculated");
    }
  };

  const syncRatesApi = async () => {
    const res = await fetch("/api/rates/sync", { method: "POST" });
    if (res.ok) {
      setRates((await res.json()).rates);
      notify("Live bullion feed synced");
    }
  };

  // Leads
  const updateLeadStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
      notify("Lead status updated");
    }
  };

  // CMS Actions
  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "settings", data: settings }),
    });
    if (res.ok) notify("Storefront settings saved");
  };

  const addBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "banner",
        action: "create",
        data: newBanner,
      }),
    });
    if (res.ok) {
      const { banner } = await res.json();
      setBanners((b) => [...b, banner]);
      setNewBanner({
        title: "",
        subtitle: "",
        ctaText: "Explore Collection",
        ctaHref: "/shop",
        image: "/images/editorial/hero-gold.webp",
      });
      notify("Hero banner added");
    }
  };

  const deleteCmsItem = async (
    entity: "banner" | "testimonial" | "blog" | "gallery",
    id: string
  ) => {
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, action: "delete", id }),
    });
    if (res.ok) {
      if (entity === "banner") setBanners((x) => x.filter((i) => i.id !== id));
      if (entity === "testimonial")
        setTestimonials((x) => x.filter((i) => i.id !== id));
      if (entity === "blog") setBlogs((x) => x.filter((i) => i.id !== id));
      if (entity === "gallery") setGallery((x) => x.filter((i) => i.id !== id));
      notify("Item removed");
    }
  };

  const addTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "testimonial",
        action: "create",
        data: newReview,
      }),
    });
    if (res.ok) {
      const { testimonial } = await res.json();
      setTestimonials((t) => [testimonial, ...t]);
      setNewReview({
        customerName: "",
        rating: 5,
        reviewText: "",
        serviceTag: "Bridal Gold",
      });
      notify("Testimonial added");
    }
  };

  const addBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "blog", action: "create", data: newBlog }),
    });
    if (res.ok) {
      const { post } = await res.json();
      setBlogs((b) => [post, ...b]);
      setNewBlog({
        title: "",
        category: "Jewellery Guide",
        excerpt: "",
        content: "",
        coverImage: "/images/editorial/hero-gold.webp",
      });
      notify("Blog post published");
    }
  };

  const tabs: { key: TabKey; label: string; icon: typeof BarChart3 }[] = [
    { key: "analytics", label: "Analytics", icon: BarChart3 },
    { key: "products", label: `Products (${products.length})`, icon: Package },
    { key: "bulk", label: "Bulk Automation", icon: UploadCloud },
    { key: "rates", label: "Live Rates", icon: TrendingUp },
    { key: "leads", label: `Leads (${leads.length})`, icon: Users },
    { key: "cms", label: "CMS & Settings", icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F4] text-[#0F2D32]">
      {/* Top Bar */}
      <header className="border-b border-[#1E4C52] bg-[#0F2D32] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-header-white.png"
              alt="Rajendra Jewellers Pvt. Ltd."
              className="h-10 w-auto object-contain"
            />
            <span className="border-l border-[#2C656D] pl-4 text-xs uppercase tracking-[0.2em] text-[#F0A514]">
              Atelier Admin • {adminName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-[#2C656D] px-3.5 py-2 text-xs text-[#E6EFEF] hover:border-[#F0A514] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Storefront</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-[#163B40] px-3.5 py-2 text-xs text-[#F0A514] hover:bg-[#F0A514] hover:text-[#0F2D32]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl overflow-x-auto px-4 sm:px-6">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] transition ${
                tab === t.key
                  ? "border-[#F0A514] text-[#F0A514]"
                  : "border-transparent text-[#B8C9CB] hover:text-white"
              }`}
            >
              <t.icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-[#F0A514] bg-[#0F2D32] px-5 py-3 text-xs font-medium text-white shadow-xl">
          <Check className="h-4 w-4 text-[#F0A514]" />
          <span>{toast}</span>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* ================= TAB: ANALYTICS ================= */}
        {tab === "analytics" && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Total Catalog Pieces", products.length, "Across 7 departments"],
                ["Customer Enquiries", leads.length, `${newLeadsCount} awaiting reply`],
                ["Catalog Product Views", totalViews.toLocaleString("en-IN"), "Tracked page views"],
                ["WhatsApp Intent Clicks", totalWhatsapp.toLocaleString("en-IN"), "Direct buyer leads"],
              ].map(([label, val, sub]) => (
                <div
                  key={String(label)}
                  className="border border-[#CEDAD8] bg-white p-6"
                >
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#6B6B70]">
                    {label}
                  </span>
                  <p className="mt-2 font-serif text-4xl font-semibold text-[#0F2D32]">
                    {val}
                  </p>
                  <p className="mt-1 text-xs text-[#C88306]">{sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="border border-[#CEDAD8] bg-white p-6">
                <h2 className="font-serif text-2xl font-medium">
                  Top Viewed Jewellery Pieces
                </h2>
                <div className="mt-4 divide-y divide-[#E7ECEB] text-sm">
                  {topViewed.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div className="min-w-0 pr-4">
                        <p className="truncate font-medium">{p.name}</p>
                        <p className="text-xs text-[#6B6B70]">
                          {p.sku} • {p.purity} {p.metal}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-semibold">{p.viewCount} views</p>
                        <p className="text-xs text-[#C88306]">
                          {p.whatsappClicks} WhatsApp
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#CEDAD8] bg-white p-6">
                <h2 className="font-serif text-2xl font-medium">
                  Recent Customer Leads
                </h2>
                <div className="mt-4 divide-y divide-[#E7ECEB] text-sm">
                  {leads.slice(0, 6).map((l) => (
                    <div
                      key={l.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="font-medium">
                          {l.name}{" "}
                          <span className="ml-2 bg-[#F1F5F4] px-2 py-0.5 text-[10px] uppercase tracking-wider">
                            {l.type}
                          </span>
                        </p>
                        <p className="text-xs text-[#6B6B70]">{l.phone}</p>
                      </div>
                      <span className="border border-[#CEDAD8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                        {l.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB: PRODUCTS ================= */}
        {tab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <input
                type="text"
                value={prodSearch}
                onChange={(e) => setProdSearch(e.target.value)}
                placeholder="Search products by name, SKU, metal, purity..."
                className="w-full max-w-md border border-[#CEDAD8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#F0A514]"
              />
              <button
                onClick={openCreateProduct}
                className="inline-flex items-center gap-2 bg-[#0F2D32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0A514] hover:bg-[#F0A514] hover:text-[#0F2D32]"
              >
                <Plus className="h-4 w-4" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-[#CEDAD8] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#CEDAD8] bg-[#F1F5F4] text-[10px] uppercase tracking-[0.18em] text-[#6B6B70]">
                  <tr>
                    <th className="p-3.5">Piece</th>
                    <th className="p-3.5">SKU</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Spec</th>
                    <th className="p-3.5">Est. Price</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7ECEB]">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAFBF9]">
                      <td className="p-3.5 flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.images[0] || "/products/gold/bridal-necklace-1.webp"}
                          alt={p.name}
                          className="h-10 w-10 object-cover bg-[#E7ECEB]"
                        />
                        <div>
                          <p className="font-medium text-[#0F2D32]">{p.name}</p>
                          <div className="flex gap-1.5 text-[10px] text-[#C88306]">
                            {p.isFeatured && <span>Featured</span>}
                            {p.isNewArrival && <span>• New</span>}
                            {p.isPiercingFriendly && <span>• Piercing</span>}
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 font-mono">{p.sku}</td>
                      <td className="p-3.5">{p.categoryName}</td>
                      <td className="p-3.5">
                        {p.purity} {p.metal} • {p.weightGrams}g
                      </td>
                      <td className="p-3.5 font-semibold">
                        {formatINR(p.finalPrice)}
                      </td>
                      <td className="p-3.5">{p.stockStatus}</td>
                      <td className="p-3.5 text-right">
                        <div className="inline-flex gap-2">
                          <button
                            onClick={() => openEditProduct(p)}
                            aria-label="Edit product"
                            className="p-1.5 text-[#0F2D32] hover:text-[#F0A514]"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            aria-label="Delete product"
                            className="p-1.5 text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB: BULK AUTOMATION ================= */}
        {tab === "bulk" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="border border-[#CEDAD8] bg-white p-7 space-y-4">
              <h2 className="font-serif text-2xl font-medium">
                1. Bulk CSV / Excel Catalog Import
              </h2>
              <p className="text-xs leading-relaxed text-[#6B6B70]">
                Upload a `.csv` or `.xlsx` sheet. Products are matched by SKU
                (updating existing or creating new ones) with automatic SEO
                title, slug, meta description, and live rate pricing.
              </p>
              <button
                onClick={downloadSampleCsv}
                className="inline-flex items-center gap-2 border border-[#0F2D32] px-4 py-2 text-xs uppercase tracking-[0.16em]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Sample CSV Template</span>
              </button>

              <label className="mt-4 block cursor-pointer border border-dashed border-[#B8B8BA] bg-[#F1F5F4] p-6 text-center text-xs hover:border-[#F0A514]">
                <span className="font-medium">
                  Click to Select CSV or Excel (.xlsx) File
                </span>
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleBulkFile}
                  className="hidden"
                />
              </label>

              {bulkReport && (
                <div className="border border-[#F0A514] bg-[#FAFBF9] p-4 text-xs">
                  {bulkReport}
                </div>
              )}
            </div>

            <div className="border border-[#CEDAD8] bg-white p-7 space-y-4">
              <h2 className="font-serif text-2xl font-medium">
                2. Bulk Image Upload (Auto-Map by SKU + WebP)
              </h2>
              <p className="text-xs leading-relaxed text-[#6B6B70]">
                Select multiple JPG/PNG product photos named with their SKU
                (e.g. <code>RJ-GLD-001.jpg</code> or{" "}
                <code>RJ-DIA-002_2.png</code>). Every image is converted to
                WebP, thumbnailed, optionally watermarked, and attached to its
                matching product automatically.
              </p>

              <label className="block cursor-pointer border border-dashed border-[#B8B8BA] bg-[#F1F5F4] p-6 text-center text-xs hover:border-[#F0A514]">
                <span className="font-medium">
                  Select Multiple SKU-Named Product Photos
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleBulkSkuImages}
                  className="hidden"
                />
              </label>

              {skuImgReport.length > 0 && (
                <ul className="max-h-48 overflow-y-auto border border-[#DCE5E3] bg-[#FAFBF9] p-3 text-xs space-y-1">
                  {skuImgReport.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* ================= TAB: LIVE RATES ================= */}
        {tab === "rates" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[#CEDAD8] bg-white p-6">
              <div>
                <h2 className="font-serif text-2xl font-medium">
                  Live Bullion Rates & Auto-Pricing Engine
                </h2>
                <p className="text-xs text-[#6B6B70]">
                  Updating rates automatically recalculates every product with{" "}
                  <code>autoPriceEnabled</code> across the storefront using:{" "}
                  <code>(Weight × Rate) + Making% + 3% GST</code>.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={syncRatesApi}
                  className="inline-flex items-center gap-2 border border-[#0F2D32] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] hover:border-[#F0A514]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Sync Bullion API</span>
                </button>
                <button
                  onClick={saveManualRates}
                  className="bg-[#0F2D32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F0A514] hover:bg-[#F0A514] hover:text-[#0F2D32]"
                >
                  Save Rate Overrides
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rates.map((r) => (
                <div
                  key={r.metalKey}
                  className="border border-[#CEDAD8] bg-white p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F0A514]">
                      {r.purity}
                    </span>
                    <span className="text-[10px] text-[#7A7A7D]">
                      Source: {r.source}
                    </span>
                  </div>
                  <p className="font-serif text-xl font-medium">{r.label}</p>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#6B6B70]">
                      Rate per Gram (INR)
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={r.ratePerGram}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setRates((prev) =>
                          prev.map((x) =>
                            x.metalKey === r.metalKey
                              ? {
                                  ...x,
                                  ratePerGram: val,
                                  ratePer10Gram: Math.round(val * 10),
                                }
                              : x
                          )
                        );
                      }}
                      className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm font-semibold outline-none focus:border-[#F0A514]"
                    />
                  </div>
                  <p className="text-xs text-[#6B6B70]">
                    10g Rate: <strong>{formatINR(r.ratePer10Gram)}</strong>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB: LEADS ================= */}
        {tab === "leads" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {[
                  "ALL",
                  "CUSTOM_JEWELLERY",
                  "PIERCING",
                  "STORE_VISIT",
                  "CONTACT",
                  "NEWSLETTER",
                ].map((tp) => (
                  <button
                    key={tp}
                    onClick={() => setLeadFilter(tp)}
                    className={`border px-3 py-1.5 text-[11px] uppercase tracking-wider ${
                      leadFilter === tp
                        ? "border-[#0F2D32] bg-[#0F2D32] text-[#F0A514]"
                        : "border-[#CEDAD8] bg-white"
                    }`}
                  >
                    {tp.replace(/_/g, " ")}
                  </button>
                ))}
              </div>
              <a
                href={`/api/leads?format=csv&type=${leadFilter}`}
                className="inline-flex items-center gap-2 bg-[#0F2D32] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F0A514]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </a>
            </div>

            <div className="space-y-3">
              {leads
                .filter((l) => leadFilter === "ALL" || l.type === leadFilter)
                .map((l) => (
                  <div
                    key={l.id}
                    className="border border-[#CEDAD8] bg-white p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-[#0F2D32] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F0A514]">
                          {l.type.replace(/_/g, " ")}
                        </span>
                        <h3 className="font-serif text-xl font-medium">
                          {l.name}
                        </h3>
                        <span className="text-xs text-[#6B6B70]">
                          • {l.phone}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A4A4F]">
                        {[
                          l.metalPreference && `Metal: ${l.metalPreference}`,
                          l.budgetRange && `Budget: ${l.budgetRange}`,
                          l.piercingType && `Service: ${l.piercingType}`,
                          l.preferredDate &&
                            `Slot: ${l.preferredDate} ${l.preferredTime}`,
                        ]
                          .filter(Boolean)
                          .join(" | ")}
                      </p>
                      {l.message && (
                        <p className="text-sm text-[#163B40]">{l.message}</p>
                      )}
                      {l.referenceImage && (
                        <a
                          href={l.referenceImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-xs text-[#C88306] underline"
                        >
                          View Uploaded Reference Image
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <select
                        value={l.status}
                        onChange={(e) => updateLeadStatus(l.id, e.target.value)}
                        className="border border-[#CEDAD8] bg-[#F1F5F4] px-3 py-2 text-xs font-medium outline-none"
                      >
                        <option value="NEW">NEW</option>
                        <option value="CONTACTED">CONTACTED</option>
                        <option value="IN_PROGRESS">IN PROGRESS</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="ARCHIVED">ARCHIVED</option>
                      </select>
                      {l.phone !== "N/A" && (
                        <a
                          href={buildWhatsAppUrl(
                            l.phone,
                            `Namaste ${l.name}, this is Rajendra Jewellers Pvt. Ltd. (Ellisbridge) regarding your ${l.type
                              .toLowerCase()
                              .replace(/_/g, " ")} enquiry.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[#F0A514] px-3 py-2 text-xs font-medium text-[#0F2D32] hover:bg-[#F0A514]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ================= TAB: CMS & SETTINGS ================= */}
        {tab === "cms" && (
          <div className="space-y-8">
            {/* Store Settings */}
            <form
              onSubmit={saveSettings}
              className="border border-[#CEDAD8] bg-white p-7 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E7ECEB] pb-4">
                <h2 className="font-serif text-2xl font-medium">
                  Store Details, Offers, Timings & Automation Flags
                </h2>
                <button
                  type="submit"
                  className="bg-[#0F2D32] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0A514] hover:bg-[#F0A514] hover:text-[#0F2D32]"
                >
                  Save All Settings
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Phone
                  </label>
                  <input
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    WhatsApp Number (digits)
                  </label>
                  <input
                    value={settings.whatsapp}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsapp: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Opening Hours
                  </label>
                  <input
                    value={settings.openingHours}
                    onChange={(e) =>
                      setSettings({ ...settings, openingHours: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Announcement Bar Text
                  </label>
                  <input
                    value={settings.announcementText}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        announcementText: e.target.value,
                      })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex items-end gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={settings.announcementEnabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          announcementEnabled: e.target.checked,
                        })
                      }
                    />
                    <span>Show Announcement</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={settings.watermarkEnabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          watermarkEnabled: e.target.checked,
                        })
                      }
                    />
                    <span>Watermark Uploads</span>
                  </label>
                </div>

                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    First-Visit Popup Title
                  </label>
                  <input
                    value={settings.popupTitle}
                    onChange={(e) =>
                      setSettings({ ...settings, popupTitle: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Popup Offer Code
                  </label>
                  <input
                    value={settings.popupOfferCode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        popupOfferCode: e.target.value,
                      })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    GST %
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={settings.gstPct}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        gstPct: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </form>

            {/* Banners, Testimonials, Blog */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Hero Sliders */}
              <div className="border border-[#CEDAD8] bg-white p-6 space-y-4">
                <h3 className="font-serif text-xl font-medium">
                  Hero Slider Banners ({banners.length})
                </h3>
                <div className="space-y-2 text-xs">
                  {banners.map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between border border-[#E7ECEB] p-2.5"
                    >
                      <span className="truncate font-medium pr-2">
                        {b.title}
                      </span>
                      <button
                        onClick={() => deleteCmsItem("banner", b.id)}
                        className="text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <form onSubmit={addBanner} className="space-y-2 border-t pt-3">
                  <input
                    required
                    placeholder="New Banner Headline"
                    value={newBanner.title}
                    onChange={(e) =>
                      setNewBanner({ ...newBanner, title: e.target.value })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2 text-xs"
                  />
                  <input
                    required
                    placeholder="Subtitle"
                    value={newBanner.subtitle}
                    onChange={(e) =>
                      setNewBanner({ ...newBanner, subtitle: e.target.value })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2 text-xs"
                  />
                  <button className="w-full bg-[#0F2D32] py-2 text-[11px] uppercase tracking-wider text-[#F0A514]">
                    Add Banner
                  </button>
                </form>
              </div>

              {/* Testimonials */}
              <div className="border border-[#CEDAD8] bg-white p-6 space-y-4">
                <h3 className="font-serif text-xl font-medium">
                  Testimonials ({testimonials.length})
                </h3>
                <div className="max-h-48 overflow-y-auto space-y-2 text-xs">
                  {testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between border border-[#E7ECEB] p-2.5"
                    >
                      <span className="truncate font-medium pr-2">
                        {t.customerName} ({t.rating}★)
                      </span>
                      <button
                        onClick={() => deleteCmsItem("testimonial", t.id)}
                        className="text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={addTestimonial}
                  className="space-y-2 border-t pt-3"
                >
                  <input
                    required
                    placeholder="Customer Name"
                    value={newReview.customerName}
                    onChange={(e) =>
                      setNewReview({
                        ...newReview,
                        customerName: e.target.value,
                      })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2 text-xs"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Review text"
                    value={newReview.reviewText}
                    onChange={(e) =>
                      setNewReview({ ...newReview, reviewText: e.target.value })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2 text-xs"
                  />
                  <button className="w-full bg-[#0F2D32] py-2 text-[11px] uppercase tracking-wider text-[#F0A514]">
                    Add Review
                  </button>
                </form>
              </div>

              {/* Blog / SEO Articles */}
              <div className="border border-[#CEDAD8] bg-white p-6 space-y-4">
                <h3 className="font-serif text-xl font-medium">
                  SEO Blog Posts ({blogs.length})
                </h3>
                <div className="max-h-48 overflow-y-auto space-y-2 text-xs">
                  {blogs.map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between border border-[#E7ECEB] p-2.5"
                    >
                      <span className="truncate font-medium pr-2">
                        {b.title}
                      </span>
                      <button
                        onClick={() => deleteCmsItem("blog", b.id)}
                        className="text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <form onSubmit={addBlog} className="space-y-2 border-t pt-3">
                  <input
                    required
                    placeholder="Article Title"
                    value={newBlog.title}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, title: e.target.value })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2 text-xs"
                  />
                  <input
                    required
                    placeholder="Short Excerpt"
                    value={newBlog.excerpt}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, excerpt: e.target.value })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2 text-xs"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Full Article Content"
                    value={newBlog.content}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, content: e.target.value })
                    }
                    className="w-full border border-[#CEDAD8] px-3 py-2 text-xs"
                  />
                  <button className="w-full bg-[#0F2D32] py-2 text-[11px] uppercase tracking-wider text-[#F0A514]">
                    Publish Article
                  </button>
                </form>
              </div>
            </div>

            {/* Gallery Management */}
            <div className="border border-[#CEDAD8] bg-white p-6 space-y-4">
              <h3 className="font-serif text-xl font-medium">
                Instagram Style Gallery ({gallery.length})
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {gallery.map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between border border-[#E7ECEB] p-2.5 text-xs"
                  >
                    <span className="truncate pr-2">{g.title}</span>
                    <button
                      onClick={() => deleteCmsItem("gallery", g.id)}
                      className="text-red-600 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Product Add/Edit Modal */}
      {prodModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto">
          <div className="relative my-8 w-full max-w-2xl border border-[#F0A514]/50 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setProdModalOpen(false)}
              className="absolute right-4 top-4 text-[#6B6B70] hover:text-[#0F2D32]"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-serif text-2xl font-medium">
              {editingProd ? `Edit ${editingProd.sku}` : "Add New Jewellery Piece"}
            </h3>

            <form onSubmit={saveProduct} className="mt-5 space-y-4 text-xs">
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    SKU *
                  </label>
                  <input
                    required
                    value={prodForm.sku}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, sku: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Product Name *
                  </label>
                  <input
                    required
                    value={prodForm.name}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, name: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Category
                  </label>
                  <select
                    value={prodForm.categoryId}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, categoryId: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] bg-white px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Sub-Category
                  </label>
                  <input
                    value={prodForm.subCategory}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, subCategory: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Stock Status
                  </label>
                  <select
                    value={prodForm.stockStatus}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, stockStatus: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] bg-white px-3 py-2 text-sm"
                  >
                    <option value="IN_STOCK">IN_STOCK</option>
                    <option value="MADE_TO_ORDER">MADE_TO_ORDER</option>
                    <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Metal
                  </label>
                  <select
                    value={prodForm.metal}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, metal: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] bg-white px-3 py-2 text-sm"
                  >
                    <option>Gold</option>
                    <option>Diamond</option>
                    <option>Silver</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Purity
                  </label>
                  <input
                    value={prodForm.purity}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, purity: e.target.value })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Weight (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={prodForm.weightGrams}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        weightGrams: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-[#6B6B70]">
                    Making %
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={prodForm.makingChargePct}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        makingChargePct: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full border border-[#CEDAD8] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 border border-[#E7ECEB] bg-[#FAFBF9] p-3">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodForm.autoPriceEnabled}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        autoPriceEnabled: e.target.checked,
                      })
                    }
                  />
                  <span>Auto Price from Live Rate</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodForm.isFeatured}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, isFeatured: e.target.checked })
                    }
                  />
                  <span>Featured</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodForm.isNewArrival}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        isNewArrival: e.target.checked,
                      })
                    }
                  />
                  <span>New Arrival</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodForm.isBestseller}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        isBestseller: e.target.checked,
                      })
                    }
                  />
                  <span>Bestseller</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={prodForm.isPiercingFriendly}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        isPiercingFriendly: e.target.checked,
                      })
                    }
                  />
                  <span>Piercing Friendly</span>
                </label>
              </div>

              <div>
                <label className="font-semibold uppercase text-[#6B6B70]">
                  Multi-Image Upload (Auto WebP + Thumbnail)
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleProductImageUpload}
                  className="mt-1 block w-full border border-[#CEDAD8] p-2"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {prodForm.images.map((img, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      src={img}
                      alt=""
                      className="h-14 w-14 border object-cover"
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0F2D32] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F0A514] hover:bg-[#F0A514] hover:text-[#0F2D32]"
              >
                {editingProd
                  ? "Save Changes"
                  : "Create Product (Auto SEO & Slug)"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
