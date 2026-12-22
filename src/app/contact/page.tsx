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
  title: "Contact & Showroom Directions — C.G. Road, Ellisbridge, Ahmedabad",
  description:
    "Visit Rajendra Jewellers Pvt. Ltd. at 6-G Floor, 103 - 1st Floor, National Plaza, Chimanlal Girdharlal Rd, Mithakhali, Ellisbridge, Ahmedabad. Call or WhatsApp 97120 57444. Open daily from 10 AM.",
};

export default async function ContactPage() {
  const { settings } = await getSiteChromeData();
  const phone = settings?.phone || "97120 57444";
  const whatsapp = settings?.whatsapp || "919712057444";
  const address =
    settings?.address ||
    "6-G Floor, 103 - 1st Floor, National Plaza, Chimanlal Girdharlal Rd, near Sasuji Dining Hall, opposite Lal Bunglow, Mithakhali, Ellisbridge, Ahmedabad, Gujarat 380006";
  const hours = settings?.openingHours || "Open Daily: 10:00 AM – 9:00 PM";
  const mapUrl =
    settings?.googleMapsEmbedUrl ||
    "https://www.google.com/maps?q=Rajendra+Jewellers+National+Plaza+Chimanlal+Girdharlal+Rd+Mithakhali+Ellisbridge+Ahmedabad+380006&output=embed";

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        <section className="bg-[#0F2D32] py-14 text-white border-b border-[#1E4C52]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#F0A514]">
              Showroom Concierge
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              Visit or Reach Rajendra Jewellers Pvt. Ltd.
            </h1>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#CEDAD8] bg-white p-7 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#F0A514]" />
                <div>
                  <p className="font-semibold text-[#0F2D32]">Showroom Address</p>
                  <p className="mt-1 text-[#4A4A4F]">{address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#F0A514]" />
                <div>
                  <p className="font-semibold text-[#0F2D32]">Phone &amp; WhatsApp</p>
                  <div className="mt-1 flex flex-col gap-0.5">
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="text-[#4A4A4F] hover:text-[#F0A514]"
                    >
                      {phone}
                    </a>
                    <a
                      href="tel:9825218893"
                      className="text-[#4A4A4F] hover:text-[#F0A514]"
                    >
                      98252 18893
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#F0A514]" />
                <div>
                  <p className="font-semibold text-[#0F2D32]">Showroom Hours</p>
                  <p className="mt-1 text-[#4A4A4F]">{hours}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex-1 bg-[#0F2D32] py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#F0A514] hover:text-[#0F2D32]"
                >
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(
                    whatsapp,
                    "Hello Rajendra Jewellers Pvt. Ltd., I have an enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 border border-[#0F2D32] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F2D32] hover:border-[#F0A514] hover:text-[#C88306]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="h-72 overflow-hidden border border-[#CEDAD8] bg-[#E7ECEB]">
              <iframe
                title="Rajendra Jewellers Pvt. Ltd. Map"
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
