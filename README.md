# Rajendra Jewellers Pvt. Ltd. — Luxury Fine Jewellery Catalog & Automated Storefront

Production-ready Next.js (App Router) + TypeScript + Tailwind CSS + Prisma web application for **Rajendra Jewellers Pvt. Ltd.**, 6-G Floor, 103 - 1st Floor, National Plaza, Chimanlal Girdharlal Rd, near Sasuji Dining Hall, opposite Lal Bunglow, Mithakhali, Ellisbridge, Ahmedabad, Gujarat 380006.

---

## Key Features

- **Editorial Luxury Storefront**: Rich black/charcoal (`#0F2D32`, `#163B40`), silver/platinum (`#D9D9DB`, `#F1F5F4`), and subtle champagne gold (`#F0A514`) design system with `Cormorant Garamond` + `Inter` + `Jost` typography, logo preloader, Framer Motion animations, and studio hover zoom + second-image reveal.
- **100-Product Seeded Catalog**: Covers Gold (necklaces, chains, pendants, mangalsutra, rings, jhumka/chandbali/studs/hoops, bangles, kada, bracelets, nose pins/nath, anklets, maang tikka, choker & bridal sets, temple, antique/kundan/polki, 24K coins & bars), Silver (payal, chains, rings, bracelets, kada, idols & pooja items, coins, kids' items, gift utensils), Diamond (solitaires, engagement rings, earrings, pendants, necklace sets, bracelets, mangalsutra), Men's, Kids', and Piercing-friendly pieces.
- **Live Bullion Pricing Engine**: Automatic formula `(Weight × Live Rate) + Making Charge % + 3% GST`, editable from `/admin` or synced via `/api/rates/sync` cron.
- **Dedicated Service Pages**:
  - `/custom-jewellery`: Reference design upload, metal/budget/occasion brief, saved to DB + WhatsApp/email notification.
  - `/piercing`: Clinical 4-step sterile cartridge hygiene protocol, transparent pricing, slot booking, and piercing-safe jewellery grid.
  - SEO category landings (`/gold`, `/silver`, `/diamond`, `/bridal`, `/mens`, `/kids`), `/shop`, `/product/[slug]`, `/about`, `/contact`, `/gallery`, `/blog`, `/faq`, `/wishlist`.
- **Full Admin Automation (`/admin`)**:
  - JWT-protected login (`/admin/login`)
  - Product CRUD with multi-image WebP conversion, auto-thumbnails, optional logo watermark, and auto-generated SEO title/meta/slug/alt tags
  - **Bulk CSV / Excel Import** + **Bulk SKU Image Upload** (auto-maps `RJ-GLD-001.jpg` -> SKU `RJ-GLD-001`)
  - Live Gold/Silver Rate overrides & API sync
  - Lead & Appointment CRM with status tracking, WhatsApp click-to-chat, and CSV export
  - CMS for Hero Banners, Testimonials, Blog Posts, Announcement Bar, First-Visit Offer Popup, and Store Hours
  - Analytics dashboard (top viewed products & WhatsApp buyer intent)
- **SEO & Local SEO**: `JewelryStore`, `Product`, `FAQPage` Schema.org JSON-LD, dynamic `sitemap.xml` & `robots.txt`, Open Graph tags, English / ગુજરાતી / हिन्दी language toggle.

---

## Quick Start (Local Development)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` to set your `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optional SMTP/Cloudinary/Bullion API keys.

3. **Initialize & seed the database (100 products + categories + CMS)**
   ```bash
   npx prisma db push
   npm run seed
   ```

4. **Run development or production server**
   ```bash
   npm run dev
   # or production:
   npm run build
   npm start
   ```

---

## Default Admin Credentials

- **Admin URL**: `/admin` (redirects to `/admin/login`)
- **Email**: `admin@rajendrajewellers.in` (or `ADMIN_EMAIL` in `.env`)
- **Password**: `Rajendra@2026!` (or `ADMIN_PASSWORD` in `.env` — change immediately in production)

---

## Client Guide: Managing Products & Storefront from `/admin`

1. **Log in** at `https://yourdomain.com/admin/login`.
2. **Add a Single Product**: Open **Products** → click **Add Product** → enter SKU, Name, Category, Metal, Purity, Weight (g), and Making %. Upload JPG/PNG photos (automatically converted to WebP + thumbnail; optionally watermarked if enabled in **CMS & Settings**). SEO title, slug, meta description, and alt tags are auto-generated.
3. **Bulk Upload via CSV/Excel**: Open **Bulk Automation** → click **Download Sample CSV Template** → fill rows in Excel/Sheets → upload `.csv` or `.xlsx`. Then drop SKU-named product photos (`RJ-GLD-001.jpg`) into the **Bulk Image Upload** box to auto-attach images to matching SKUs.
4. **Update Gold & Silver Rates**: Open **Live Rates** → adjust per-gram rates and click **Save Rate Overrides**, or click **Sync Bullion API**. All product prices with auto-pricing recalculate immediately.
5. **Manage Enquiries & Appointments**: Open **Leads** to view custom orders, piercing bookings, and showroom visits, update statuses, export CSV, or reply directly on WhatsApp.
6. **Update Offers, Banners & Hours**: Open **CMS & Settings** to edit announcement bar text, first-visit popup offer code, store timings, hero slider banners, customer testimonials, and SEO blog articles.

---

## Deployment on VPS (Ubuntu + PM2 + Nginx + SSL)

1. **Provision Node.js 20+ & build**
   ```bash
   git clone https://github.com/shivamadgrow/Kamlesh-Jewellers.git
   cd Kamlesh-Jewellers
   npm ci
   cp .env.example .env   # set production JWT_SECRET, ADMIN_PASSWORD, NEXT_PUBLIC_SITE_URL
   npx prisma db push
   npm run seed
   npm run build
   ```
2. **Start with PM2**
   ```bash
   npm i -g pm2
   pm2 start npm --name "rajendra-jewellers" -- start
   pm2 save
   ```
3. **Configure Nginx reverse proxy + Certbot SSL**
   Proxy `https://rajendrajewellers.in` → `http://127.0.0.1:3000` with `client_max_body_size 20M;` and run `certbot --nginx -d rajendrajewellers.in -d www.rajendrajewellers.in`.
4. **Automated Bullion Rate Cron (every 4 hours)**
   ```cron
   0 */4 * * * curl -s "https://rajendrajewellers.in/api/rates/sync?secret=YOUR_CRON_SECRET" > /dev/null
   ```

> **Note for Vercel / Serverless**: Switch `provider = "postgresql"` in `prisma/schema.prisma`, point `DATABASE_URL` to Neon/Supabase Postgres, and set `CLOUDINARY_*` environment variables for persistent cloud media uploads.
