import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CustomOrderForm } from "@/components/CustomOrderForm";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Custom & Made-to-Order Jewellery in Ahmedabad",
  description:
    "Design bespoke 22K gold bridal sets, Kundan chokers, diamond engagement rings, or re-craft family gold at Rajendra Jewellers Pvt. Ltd., C.G. Road, Ellisbridge, Ahmedabad.",
};

export default function CustomJewelleryPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F1F5F4]">
        <section className="bg-[#0F2D32] py-16 text-white border-b border-[#1E4C52]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#F0A514]">
                Bespoke Karigar Studio • Ahmedabad
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
                Custom Made-to-Order Jewellery
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#E6EFEF]">
                From matching a bridal lehenga palette to transforming ancestral
                gold into modern heirlooms, our studio crafts bespoke pieces
                with complete weight & BIS HUID transparency.
              </p>
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#1E4C52]">
              <Image
                src="/images/editorial/custom-craft.webp"
                alt="Custom jewellery crafting at Rajendra Jewellers Pvt. Ltd."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl font-medium text-[#0F2D32]">
              How Our Bespoke Process Works
            </h2>
            {[
              [
                "01. Consultation & Reference",
                "Upload your reference photo or visit our Ellisbridge showroom to discuss purity, weight, and budget.",
              ],
              [
                "02. CAD & Proportion Approval",
                "Preview exact dimensions, diamond grading, and locked-in making charges before crafting begins.",
              ],
              [
                "03. Handcrafting & BIS HUID",
                "Our master karigars bring your piece to life in 10–21 days with full BIS hallmark certification.",
              ],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="border border-[#CEDAD8] bg-white p-5 space-y-1.5"
              >
                <h3 className="font-serif text-xl font-medium text-[#0F2D32]">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-[#4A4A4F]">{desc}</p>
              </div>
            ))}

            <div className="border border-[#F0A514]/40 bg-[#0F2D32] p-6 text-white space-y-2.5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#F0A514]">
                Zero-Deduction Old Gold Redesign
              </p>
              <p className="text-xs leading-relaxed text-[#E6EFEF]">
                Bring your old 22K gold ornaments — we melt and verify purity in
                your presence so you receive full value toward your custom piece.
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs text-[#F0A514]">
                <CheckCircle2 className="h-4 w-4" />
                <span>100% Transparent Purity Testing</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CustomOrderForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
