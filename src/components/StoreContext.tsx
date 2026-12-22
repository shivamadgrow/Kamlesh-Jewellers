"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { DICTIONARY, Locale } from "@/lib/i18n";
import { Phone, MessageCircle, X, Sparkles } from "lucide-react";

export interface PublicSettings {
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
  googleRating: number;
  googleReviewCount: number;
  googleProfileUrl: string;
  googleMapsEmbedUrl: string;
  instagramUrl: string;
  facebookUrl: string;
}

export interface PublicRate {
  metalKey: string;
  label: string;
  purity: string;
  ratePerGram: number;
  ratePer10Gram: number;
}

interface StoreContextValue {
  settings: PublicSettings;
  rates: PublicRate[];
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  locale: Locale;
  setLocale: (loc: Locale) => void;
  t: (key: string) => string;
}

const DEFAULT_SETTINGS: PublicSettings = {
  brandName: "Rajendra Jewellers Pvt. Ltd.",
  tagline: "Timeless Craftsmanship in Gold, Silver & Diamonds",
  phone: "97120 57444",
  whatsapp: "919712057444",
  email: "concierge@rajendrajewellers.in",
  address:
    "6-G Floor, 103 - 1st Floor, National Plaza, Chimanlal Girdharlal Rd, near Sasuji Dining Hall, opposite Lal Bunglow, Mithakhali, Ellisbridge, Ahmedabad, Gujarat 380006",
  openingHours: "Open Daily: 10:00 AM – 9:00 PM",
  announcementText:
    "BIS HUID 22K Gold & Hygienic Painless Piercing Daily from 10 AM — C.G. Road, Ellisbridge, Ahmedabad",
  announcementEnabled: true,
  popupTitle: "Privilege Bridal & Festive Consultation",
  popupSubtitle:
    "Enjoy transparent making charges on BIS Hallmarked 22K Gold & certified diamond solitaires.",
  popupOfferCode: "RAJENDRA22K",
  popupEnabled: true,
  googleRating: 4.9,
  googleReviewCount: 2659,
  googleProfileUrl:
    "https://www.google.com/maps/search/?api=1&query=Rajendra+Jewellers+National+Plaza+Chimanlal+Girdharlal+Rd+Ellisbridge+Ahmedabad",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Rajendra+Jewellers+National+Plaza+Chimanlal+Girdharlal+Rd+Mithakhali+Ellisbridge+Ahmedabad+380006&output=embed",
  instagramUrl: "https://www.instagram.com/rajendrajewellers",
  facebookUrl: "https://www.facebook.com/rajendrajewellers",
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({
  children,
  initialSettings,
  initialRates,
}: {
  children: React.ReactNode;
  initialSettings: PublicSettings | null;
  initialRates: PublicRate[];
}) {
  const settings = initialSettings || DEFAULT_SETTINGS;
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [locale, setLocaleState] = useState<Locale>("en");
  const [showPopup, setShowPopup] = useState(false);
  const [showCookie, setShowCookie] = useState(false);

  useEffect(() => {
    let popupTimer: ReturnType<typeof setTimeout> | undefined;
    const initTimer = setTimeout(() => {
      try {
        const savedWish = localStorage.getItem("rj_wishlist");
        if (savedWish) setWishlist(JSON.parse(savedWish));

        const savedLang = localStorage.getItem("rj_locale") as Locale | null;
        if (savedLang && ["en", "gu", "hi"].includes(savedLang)) {
          setLocaleState(savedLang);
        }

        const cookieOk = localStorage.getItem("rj_cookie_consent");
        if (!cookieOk) {
          setTimeout(() => setShowCookie(true), 1800);
        }

        if (settings.popupEnabled) {
          const popupSeen = localStorage.getItem("rj_offer_popup_seen");
          if (!popupSeen) {
            popupTimer = setTimeout(() => setShowPopup(true), 4500);
          }
        }
      } catch {
        // ignore storage restrictions
      }
    }, 0);
    return () => {
      clearTimeout(initTimer);
      if (popupTimer) clearTimeout(popupTimer);
    };
  }, [settings.popupEnabled]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      try {
        localStorage.setItem("rj_wishlist", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    try {
      localStorage.setItem("rj_locale", loc);
    } catch {
      // ignore
    }
  };

  const t = (key: string) => DICTIONARY[locale]?.[key] || DICTIONARY.en[key] || key;

  const dismissPopup = () => {
    setShowPopup(false);
    try {
      localStorage.setItem("rj_offer_popup_seen", "1");
    } catch {
      // ignore
    }
  };

  const acceptCookies = () => {
    setShowCookie(false);
    try {
      localStorage.setItem("rj_cookie_consent", "1");
    } catch {
      // ignore
    }
  };

  const waClean = settings.whatsapp.replace(/[^\d]/g, "");
  const waHref = `https://wa.me/${waClean}?text=${encodeURIComponent(
    "Hello Rajendra Jewellers Pvt. Ltd., I would like to enquire about your jewellery collection."
  )}`;

  return (
    <StoreContext.Provider
      value={{
        settings,
        rates: initialRates,
        wishlist,
        toggleWishlist,
        isWishlisted,
        locale,
        setLocale,
        t,
      }}
    >
      {children}

      {/* Sticky Floating Call + WhatsApp Concierge Buttons */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        <a
          href={`tel:${settings.phone.replace(/\s+/g, "")}`}
          aria-label="Call Rajendra Jewellers Pvt. Ltd."
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#F0A514]/50 bg-[#0F2D32] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:border-[#F0A514] hover:bg-[#163B40]"
        >
          <Phone className="h-5 w-5 text-[#F0A514]" />
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#F0A514] bg-[#0F2D32] text-[#F0A514] shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#F0A514] hover:text-[#0F2D32]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* First-Visit Editorial Offer Popup */}
      {showPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={settings.popupTitle}
        >
          <div className="relative w-full max-w-md border border-[#F0A514]/40 bg-[#0F2D32] p-8 text-white shadow-2xl">
            <button
              onClick={dismissPopup}
              aria-label="Close offer popup"
              className="absolute right-4 top-4 text-[#B8C9CB] transition hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#F0A514]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ellisbridge Atelier Invitation</span>
            </div>
            <h3 className="font-serif text-3xl font-medium leading-tight text-white">
              {settings.popupTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E6EFEF]">
              {settings.popupSubtitle}
            </p>
            {settings.popupOfferCode && (
              <div className="mt-5 border border-dashed border-[#F0A514]/60 bg-[#163B40] px-4 py-3 text-center">
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#B8C9CB]">
                  Mention In-Store or on WhatsApp
                </span>
                <span className="mt-1 block font-mono text-lg font-semibold tracking-widest text-[#F0A514]">
                  {settings.popupOfferCode}
                </span>
              </div>
            )}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={dismissPopup}
                className="flex-1 bg-[#F0A514] px-5 py-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#0F2D32] transition hover:bg-[#C88306]"
              >
                Claim on WhatsApp
              </a>
              <button
                onClick={dismissPopup}
                className="border border-[#2C656D] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#E6EFEF] transition hover:border-[#F0A514] hover:text-white"
              >
                Explore
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Cookie Consent Bar */}
      {showCookie && (
        <div className="fixed bottom-4 left-4 right-20 z-30 max-w-xl border border-[#CEDAD8] bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[#163B40]">
              We use essential cookies to preserve your wishlist and live bullion
              preferences. View our{" "}
              <Link href="/privacy-policy" className="underline hover:text-[#F0A514]">
                Privacy Policy
              </Link>
              .
            </p>
            <button
              onClick={acceptCookies}
              className="shrink-0 bg-[#0F2D32] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#F0A514] hover:text-[#0F2D32]"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
