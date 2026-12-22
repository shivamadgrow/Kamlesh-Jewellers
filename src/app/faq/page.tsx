import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Purity, Piercing & Custom Orders",
  description:
    "Answers to common questions about BIS HUID gold hallmarking, painless ear & nose piercing on C.G. Road, Ellisbridge, Ahmedabad, custom jewellery turnaround, and old gold exchange.",
};

const FAQS = [
  {
    q: "Are all gold ornaments at Rajendra Jewellers Pvt. Ltd. BIS HUID Hallmarked?",
    a: "Yes. All 22K (916), 18K (750), and 14K (585) gold jewellery carries official BIS HUID hallmarking. You can verify the 6-digit HUID code live on the BIS Care app at our Ellisbridge counter.",
  },
  {
    q: "Is ear and nose piercing truly painless and hygienic for babies and kids?",
    a: "Yes. We use sealed, single-use medical-grade cartridges opened fresh for every customer, paired with hypoallergenic 18K or 22K gold studs. The mechanism is quick and gentle, ideal for infants, children, and adults.",
  },
  {
    q: "How long does custom made-to-order jewellery take?",
    a: "Depending on design complexity, bespoke gold and diamond pieces typically take 10 to 21 days from CAD design approval to BIS HUID delivery.",
  },
  {
    q: "Do you offer old gold exchange?",
    a: "Yes, we offer transparent old gold valuation tested in your presence with fair rates toward new gold, diamond, or custom purchases.",
  },
  {
    q: "What are your showroom hours on C.G. Road, Ellisbridge, Ahmedabad?",
    a: "We are open daily from 10:00 AM to 9:00 PM at 6-G Floor, 103 - 1st Floor, National Plaza, Chimanlal Girdharlal Rd, Mithakhali, Ellisbridge, Ahmedabad 380006.",
  },
];

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        <section className="bg-[#0F2D32] py-14 text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#F0A514]">
              Client Assistance
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              Frequently Asked Questions
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-4 px-4 py-14 sm:px-6">
          {FAQS.map((item) => (
            <details
              key={item.q}
              open
              className="border border-[#CEDAD8] bg-white p-6"
            >
              <summary className="cursor-pointer font-serif text-xl font-medium text-[#0F2D32]">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4A4F]">
                {item.a}
              </p>
            </details>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
