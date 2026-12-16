import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Jost } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreContext";
import { getSiteChromeData } from "@/lib/store-data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kamleshjewellers.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kamlesh Jewellers | Gold, Diamond & Silver Jewellery in Chandkheda, Ahmedabad",
    template: "%s | Kamlesh Jewellers Chandkheda",
  },
  description:
    "Established jewellery showroom in Chandkheda, Ahmedabad offering 22K BIS Hallmarked Gold, IGI Certified Diamonds, Pure Silver, Custom Jewellery & Hygienic Painless Piercing. Rated 4.9★ (2,659+ reviews).",
  keywords: [
    "jewellery shop in Chandkheda",
    "jewellers in Ahmedabad",
    "gold jewellery Ahmedabad",
    "silver jewellery Chandkheda",
    "diamond jewellery Ahmedabad",
    "custom jewellery Ahmedabad",
    "ear piercing in Chandkheda",
    "Kamlesh Jewellers",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Kamlesh Jewellers",
    title: "Kamlesh Jewellers — Fine Gold, Silver & Diamond Atelier in Chandkheda, Ahmedabad",
    description:
      "Unique modern & bridal jewellery, custom made-to-order designs, and painless hygienic ear & nose piercing. Rated 4.9★ by 2,659+ families.",
    images: [
      {
        url: "/images/editorial/hero-gold.webp",
        width: 1600,
        height: 900,
        alt: "Kamlesh Jewellers 22K Gold & Diamond Collection",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.png?v=2", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-icon.png?v=2",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { settings, rates } = await getSiteChromeData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: settings?.brandName || "Kamlesh Jewellers",
    image: `${SITE_URL}/images/editorial/hero-gold.webp`,
    logo: `${SITE_URL}/images/logo-dark.png`,
    url: SITE_URL,
    telephone: settings?.phone || "+91 93751 66133",
    priceRange: "₹₹ - ₹₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. D-75, Chandannagar Society, Bhaktinagar, IOC Road, Chandkheda",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "382424",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.1116,
      longitude: 72.5877,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "21:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: settings?.googleRating || 4.9,
      reviewCount: settings?.googleReviewCount || 2659,
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${jost.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0E0E0F] antialiased selection:bg-[#C9A96E]/25 selection:text-[#0E0E0F]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StoreProvider
          initialSettings={
            settings
              ? {
                  brandName: settings.brandName,
                  tagline: settings.tagline,
                  phone: settings.phone,
                  whatsapp: settings.whatsapp,
                  email: settings.email,
                  address: settings.address,
                  openingHours: settings.openingHours,
                  announcementText: settings.announcementText,
                  announcementEnabled: settings.announcementEnabled,
                  popupTitle: settings.popupTitle,
                  popupSubtitle: settings.popupSubtitle,
                  popupOfferCode: settings.popupOfferCode,
                  popupEnabled: settings.popupEnabled,
                  googleRating: settings.googleRating,
                  googleReviewCount: settings.googleReviewCount,
                  googleProfileUrl: settings.googleProfileUrl,
                  googleMapsEmbedUrl: settings.googleMapsEmbedUrl,
                  instagramUrl: settings.instagramUrl,
                  facebookUrl: settings.facebookUrl,
                }
              : null
          }
          initialRates={rates.map((r) => ({
            metalKey: r.metalKey,
            label: r.label,
            purity: r.purity,
            ratePerGram: r.ratePerGram,
            ratePer10Gram: r.ratePer10Gram,
          }))}
        >
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
