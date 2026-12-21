"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "./StoreContext";
import { MapPin, Phone, Clock, Star, Check } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const { settings } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "NEWSLETTER",
          name: "Newsletter Subscriber",
          phone: "N/A",
          email: email.trim(),
          message: "Subscribed via footer newsletter",
        }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      }
    } catch {
      // ignore
    }
  };

  return (
    <footer className="bg-[#12100E] text-[#EAE3D2] border-t border-[#2B2620]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-white.png"
              alt="Shreenathji Jewellers"
              width={168}
              height={154}
              className="h-24 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-[#C4BCA8] max-w-sm">
              Established heritage jewellery house at 379, Old City, Delhi
              Chakla, Delhi Darwaja, Ahmedabad — celebrated for modern &amp;
              heirloom gold, certified diamonds, custom made-to-order creations,
              and painless hygienic piercing.
            </p>
            <a
              href={settings.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#C59B38]/40 bg-[#1C1915] px-4 py-2.5 transition hover:border-[#C59B38]"
            >
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[#C59B38] text-[#C59B38]"
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-white">
                {settings.googleRating}★ ({settings.googleReviewCount.toLocaleString("en-IN")}+ Google Reviews)
              </span>
            </a>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-[#2B2620] text-[#C4BCA8] transition hover:border-[#C59B38] hover:text-[#C59B38]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center border border-[#2B2620] text-[#C4BCA8] transition hover:border-[#C59B38] hover:text-[#C59B38]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B38]">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Collections Hub", "/collections"],
                ["All Jewellery", "/shop"],
                ["22K & 18K Gold", "/gold"],
                ["Diamond Atelier", "/diamond"],
                ["Silver & Pooja", "/silver"],
                ["Bridal Trousseau", "/bridal"],
                ["Men's Collection", "/mens"],
                ["Kids & Baby", "/kids"],
                ["Piercing Friendly", "/piercing"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[#C4BCA8] transition hover:text-[#C59B38]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Info */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B38]">
              Atelier & Info
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Custom Jewellery", "/custom-jewellery"],
                ["Piercing Services", "/piercing"],
                ["About Us", "/about"],
                ["Style Gallery", "/gallery"],
                ["Journal & Guides", "/blog"],
                ["FAQ", "/faq"],
                ["Privacy Policy", "/privacy-policy"],
                ["Terms & Conditions", "/terms"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[#C4BCA8] transition hover:text-[#C59B38]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B38]">
              Delhi Darwaja Showroom
            </h3>
            <div className="space-y-3 text-sm text-[#C4BCA8]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C59B38]" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C59B38]" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {settings.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C59B38]" />
                <span>{settings.openingHours}</span>
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs uppercase tracking-[0.18em] text-white">
                Private Previews & Festive Releases
              </p>
              {subscribed ? (
                <p className="mt-2 flex items-center gap-2 text-xs text-[#C59B38]">
                  <Check className="h-4 w-4" /> Thank you for joining Shreenathji Privé.
                </p>
              ) : (
                <form onSubmit={handleNewsletter} className="mt-2.5 flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 border border-[#363028] bg-[#1C1915] px-3 py-2.5 text-xs text-white placeholder-[#7A7A7D] outline-none focus:border-[#C59B38]"
                  />
                  <button
                    type="submit"
                    className="bg-[#C59B38] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#12100E] transition hover:bg-[#A88128]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#1C1915] pt-8 text-xs text-[#A1A1A6] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. All rights reserved.
            BIS Hallmarked Fine Jewellery — Ahmedabad, Gujarat.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/sitemap.xml" className="hover:text-[#C59B38]">
              Sitemap
            </Link>
            <Link href="/admin" className="hover:text-[#C59B38]">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
