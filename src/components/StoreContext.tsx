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
  brandName: "Shreenathji Jewellers",
  tagline: "Timeless Craftsmanship in Gold, Silver & Diamonds",
  phone: "094290 62804",
  whatsapp: "919429062804",
  email: "concierge@shreenathjijewellers.in",
  address:
    "379, Old City, Delhi Chakla, Delhi darwaja, Ahmedabad, Gujarat 380001",
  openingHours: "Open Daily: 10:00 AM – 9:00 PM",
  announcementText:
    "BIS HUID 22K Gold & Hygienic Painless Piercing Daily from 10 AM — Delhi Darwaja, Ahmedabad",
  announcementEnabled: true,
  popupTitle: "Privilege Bridal & Festive Consultation",
  popupSubtitle:
    "Enjoy transparent making charges on BIS Hallmarked 22K Gold & certified diamond solitaires.",
  popupOfferCode: "SHREENATHJI22K",
  popupEnabled: true,
  googleRating: 4.9,
  googleReviewCount: 2659,
  googleProfileUrl:
    "https://www.google.com/maps/search/?api=1&query=Shreenathji+Jewellers+379+Old+City+Delhi+Chakla+Delhi+Darwaja+Ahmedabad",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Shreenathji+Jewellers+379+Old+City+Delhi+Chakla+Delhi+Darwaja+Ahmedabad+380001&output=embed",
  instagramUrl: "https://www.instagram.com/shreenathjijewellers",
  facebookUrl: "https://www.facebook.com/shreenathjijewellers",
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
        const savedWish = localStorage.getItem("snj_wishlist");
        if (savedWish) setWishlist(JSON.parse(savedWish));

        const savedLang = localStorage.getItem("snj_locale") as Locale | null;
        if (savedLang && ["en", "gu", "hi"].includes(savedLang)) {
          setLocaleState(savedLang);
        }

        const cookieOk = localStorage.getItem("snj_cookie_consent");
        if (!cookieOk) {
          setTimeout(() => setShowCookie(true), 1800);
        }

        if (settings.popupEnabled) {
          const popupSeen = localStorage.getItem("snj_offer_popup_seen");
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
        localStorage.setItem("snj_wishlist", JSON.stringify(next));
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
      localStorage.setItem("snj_locale", loc);
    } catch {
      // ignore
    }
  };

  const t = (key: string) => DICTIONARY[locale]?.[key] || DICTIONARY.en[key] || key;

  const dismissPopup = () => {
    setShowPopup(false);
    try {
      localStorage.setItem("snj_offer_popup_seen", "1");
    } catch {
      // ignore
    }
  };

  const acceptCookies = () => {
    setShowCookie(false);
    try {
      localStorage.setItem("snj_cookie_consent", "1");
    } catch {
      // ignore
    }
  };

  const waClean = settings.whatsapp.replace(/[^\d]/g, "");
  const waHref = `https://wa.me/${waClean}?text=${encodeURIComponent(
    "Hello Shreenathji Jewellers, I would like to enquire about your jewellery collection."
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
          aria-label="Call Shreenathji Jewellers"
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B38]/50 bg-[#12100E] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:border-[#C59B38] hover:bg-[#1C1915]"
        >
          <Phone className="h-5 w-5 text-[#C59B38]" />
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B38] bg-[#12100E] text-[#C59B38] shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#C59B38] hover:text-[#12100E]"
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
          <div className="relative w-full max-w-md border border-[#C59B38]/40 bg-[#12100E] p-8 text-white shadow-2xl">
            <button
              onClick={dismissPopup}
              aria-label="Close offer popup"
              className="absolute right-4 top-4 text-[#C4BCA8] transition hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C59B38]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Delhi Darwaja Atelier Invitation</span>
            </div>
            <h3 className="font-serif text-3xl font-medium leading-tight text-white">
              {settings.popupTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#EAE3D2]">
              {settings.popupSubtitle}
            </p>
            {settings.popupOfferCode && (
              <div className="mt-5 border border-dashed border-[#C59B38]/60 bg-[#1C1915] px-4 py-3 text-center">
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#C4BCA8]">
                  Mention In-Store or on WhatsApp
                </span>
                <span className="mt-1 block font-mono text-lg font-semibold tracking-widest text-[#C59B38]">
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
                className="flex-1 bg-[#C59B38] px-5 py-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#12100E] transition hover:bg-[#A88128]"
              >
                Claim on WhatsApp
              </a>
              <button
                onClick={dismissPopup}
                className="border border-[#3D362D] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#EAE3D2] transition hover:border-[#C59B38] hover:text-white"
              >
                Explore
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Cookie Consent Bar */}
      {showCookie && (
        <div className="fixed bottom-4 left-4 right-20 z-30 max-w-xl border border-[#DFD6C0] bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[#1C1915]">
              We use essential cookies to preserve your wishlist and live bullion
              preferences. View our{" "}
              <Link href="/privacy-policy" className="underline hover:text-[#C59B38]">
                Privacy Policy
              </Link>
              .
            </p>
            <button
              onClick={acceptCookies}
              className="shrink-0 bg-[#12100E] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C59B38] hover:text-[#12100E]"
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
