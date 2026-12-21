import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { getSiteChromeData } from "@/lib/store-data";
import { buildWhatsAppUrl } from "@/lib/pricing";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Showroom Directions — Delhi Darwaja, Ahmedabad",
  description:
    "Visit Shreenathji Jewellers at 379, Old City, Delhi Chakla, Delhi darwaja, Ahmedabad. Call or WhatsApp 094290 62804. Open daily from 10 AM.",
};

export default async function ContactPage() {
  const { settings } = await getSiteChromeData();
  const phone = settings?.phone || "094290 62804";
  const whatsapp = settings?.whatsapp || "919429062804";
  const address =
    settings?.address ||
    "379, Old City, Delhi Chakla, Delhi darwaja, Ahmedabad, Gujarat 380001";
  const hours = settings?.openingHours || "Open Daily: 10:00 AM – 9:00 PM";
  const mapUrl =
    settings?.googleMapsEmbedUrl ||
    "https://www.google.com/maps?q=Shreenathji+Jewellers+379+Old+City+Delhi+Chakla+Delhi+Darwaja+Ahmedabad+380001&output=embed";

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F7F3EA]">
        <section className="bg-[#12100E] py-14 text-white border-b border-[#2B2620]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C59B38]">
              Showroom Concierge
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              Visit or Reach Shreenathji Jewellers
            </h1>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#DFD6C0] bg-white p-7 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C59B38]" />
                <div>
                  <p className="font-semibold text-[#12100E]">Showroom Address</p>
                  <p className="mt-1 text-[#4A4A4F]">{address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C59B38]" />
                <div>
                  <p className="font-semibold text-[#12100E]">Phone & WhatsApp</p>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="mt-1 block text-[#4A4A4F] hover:text-[#C59B38]"
                  >
                    {phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C59B38]" />
                <div>
                  <p className="font-semibold text-[#12100E]">Showroom Hours</p>
                  <p className="mt-1 text-[#4A4A4F]">{hours}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex-1 bg-[#12100E] py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#C59B38] hover:text-[#12100E]"
                >
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(
                    whatsapp,
                    "Hello Shreenathji Jewellers, I have an enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 border border-[#12100E] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#12100E] hover:border-[#C59B38] hover:text-[#A88128]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="h-72 overflow-hidden border border-[#DFD6C0] bg-[#EFE9DA]">
              <iframe
                title="Shreenathji Jewellers Map"
                src={mapUrl}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
