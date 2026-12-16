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
  title: "Contact & Showroom Directions — Chandkheda, Ahmedabad",
  description:
    "Visit Kamlesh Jewellers at Shop No. D-75, Chandannagar Society, IOC Road, Chandkheda, Ahmedabad. Call or WhatsApp +91 93751 66133. Open daily from 10 AM.",
};

export default async function ContactPage() {
  const { settings } = await getSiteChromeData();
  const phone = settings?.phone || "+91 93751 66133";
  const whatsapp = settings?.whatsapp || "919375166133";
  const address =
    settings?.address ||
    "Shop No. D-75, Chandannagar Society, Bhaktinagar, IOC Road, Chandkheda, Ahmedabad, Gujarat 382424";
  const hours = settings?.openingHours || "Open Daily: 10:00 AM – 9:00 PM";
  const mapUrl =
    settings?.googleMapsEmbedUrl ||
    "https://www.google.com/maps?q=Kamlesh+Jewellers+IOC+Road+Chandkheda+Ahmedabad+382424&output=embed";

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F4F4F5]">
        <section className="bg-[#0E0E0F] py-14 text-white border-b border-[#252528]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C9A96E]">
              Showroom Concierge
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              Visit or Reach Kamlesh Jewellers
            </h1>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#D9D9DB] bg-white p-7 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" />
                <div>
                  <p className="font-semibold text-[#0E0E0F]">Showroom Address</p>
                  <p className="mt-1 text-[#4A4A4F]">{address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" />
                <div>
                  <p className="font-semibold text-[#0E0E0F]">Phone & WhatsApp</p>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="mt-1 block text-[#4A4A4F] hover:text-[#C9A96E]"
                  >
                    {phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" />
                <div>
                  <p className="font-semibold text-[#0E0E0F]">Showroom Hours</p>
                  <p className="mt-1 text-[#4A4A4F]">{hours}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex-1 bg-[#0E0E0F] py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#C9A96E] hover:text-[#0E0E0F]"
                >
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(
                    whatsapp,
                    "Hello Kamlesh Jewellers, I have an enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 border border-[#0E0E0F] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E0E0F] hover:border-[#C9A96E] hover:text-[#B59150]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="h-72 overflow-hidden border border-[#D9D9DB] bg-[#EFEFF1]">
              <iframe
                title="Kamlesh Jewellers Map"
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
