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

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://shreenathjijewellers.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shreenathji Jewellers | Gold, Diamond & Silver Jewellery in Delhi Darwaja, Ahmedabad",
    template: "%s | Shreenathji Jewellers Delhi Darwaja",
  },
  description:
    "Established jewellery showroom in Delhi Darwaja, Ahmedabad offering 22K BIS Hallmarked Gold, IGI Certified Diamonds, Pure Silver, Custom Jewellery & Hygienic Painless Piercing. Rated 4.9★ (2,659+ reviews).",
  keywords: [
    "jewellery shop in Old City, Ahmedabad",
    "jewellers in Ahmedabad",
    "gold jewellery Ahmedabad",
    "silver jewellery Delhi Darwaja",
    "diamond jewellery Ahmedabad",
    "custom jewellery Ahmedabad",
    "ear piercing in Old City, Ahmedabad",
    "Shreenathji Jewellers",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Shreenathji Jewellers",
    title: "Shreenathji Jewellers — Fine Gold, Silver & Diamond Atelier in Delhi Darwaja, Ahmedabad",
    description:
      "Unique modern & bridal jewellery, custom made-to-order designs, and painless hygienic ear & nose piercing. Rated 4.9★ by 2,659+ families.",
    images: [
      {
        url: "/images/editorial/hero-gold.webp",
        width: 1600,
        height: 900,
        alt: "Shreenathji Jewellers 22K Gold & Diamond Collection",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/icon.png?v=3", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/apple-icon.png?v=3",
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
    name: settings?.brandName || "Shreenathji Jewellers",
    image: `${SITE_URL}/images/editorial/hero-gold.webp`,
    logo: `${SITE_URL}/images/logo-dark.png`,
    url: SITE_URL,
    telephone: settings?.phone || "094290 62804",
    priceRange: "₹₹ - ₹₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "379, Old City, Delhi Chakla, Delhi darwaja",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.0355,
      longitude: 72.5835,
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
      <body className="min-h-screen flex flex-col bg-[#FCFBF7] text-[#12100E] antialiased selection:bg-[#C59B38]/25 selection:text-[#12100E]">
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
