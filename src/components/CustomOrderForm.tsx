"use client";

import React, { useState } from "react";
import { Upload, CheckCircle2, MessageCircle } from "lucide-react";
import { useStore } from "./StoreContext";
import { buildWhatsAppUrl } from "@/lib/pricing";

export function CustomOrderForm() {
  const { settings } = useStore();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    metalPreference: "22K Yellow Gold",
    budgetRange: "₹1,00,000 – ₹2,50,000",
    occasion: "Bridal / Wedding",
    message: "",
    referenceImage: "",
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "custom");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((f) => ({ ...f, referenceImage: data.url }));
      } else {
        setError(data.error || "Could not upload reference image.");
      }
    } catch {
      setError("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "CUSTOM_JEWELLERY",
          ...form,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        const d = await res.json();
        setError(d.error || "Could not submit enquiry.");
      }
    } catch {
      setError("Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Hello Kamlesh Jewellers, I submitted a custom jewellery request:\nName: ${form.name}\nMetal: ${form.metalPreference}\nBudget: ${form.budgetRange}\nOccasion: ${form.occasion}\nNotes: ${form.message}`
  );

  if (submitted) {
    return (
      <div className="border border-[#C9A96E] bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#C9A96E]" />
        <h3 className="mt-4 font-serif text-3xl text-[#0E0E0F]">
          Bespoke Request Received
        </h3>
        <p className="mt-2 text-sm text-[#4A4A4F]">
          Thank you, {form.name}. Our Chandkheda master designer will review your
          design brief and respond shortly with weight & CAD timelines.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0E0E0F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0E0E0F]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            onClick={() => setSubmitted(false)}
            className="border border-[#D9D9DB] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#0E0E0F]"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-[#D9D9DB] bg-white p-6 sm:p-8"
    >
      <h2 className="font-serif text-3xl font-medium text-[#0E0E0F]">
        Request a Custom Creation
      </h2>
      <p className="text-xs text-[#6B6B70]">
        Upload any inspiration photo, sketch, or bridal outfit palette.
      </p>

      {error && (
        <div className="border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
            Full Name *
          </label>
          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Hetvi Patel"
            className="mt-1.5 w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
            Phone / WhatsApp *
          </label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98..."
            className="mt-1.5 w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
            Preferred Metal
          </label>
          <select
            value={form.metalPreference}
            onChange={(e) =>
              setForm({ ...form, metalPreference: e.target.value })
            }
            className="mt-1.5 w-full border border-[#D9D9DB] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
          >
            <option>22K Yellow Gold</option>
            <option>18K Gold + VVS Diamonds</option>
            <option>22K Antique / Kundan Polki</option>
            <option>18K Rose Gold</option>
            <option>925 Sterling Silver</option>
            <option>Old Gold Redesign</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
            Estimated Budget
          </label>
          <select
            value={form.budgetRange}
            onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
            className="mt-1.5 w-full border border-[#D9D9DB] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
          >
            <option>Under ₹50,000</option>
            <option>₹50,000 – ₹1,00,000</option>
            <option>₹1,00,000 – ₹2,50,000</option>
            <option>₹2,50,000 – ₹5,00,000</option>
            <option>₹5,00,000+</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
            Occasion
          </label>
          <input
            type="text"
            value={form.occasion}
            onChange={(e) => setForm({ ...form, occasion: e.target.value })}
            placeholder="Wedding, Engagement..."
            className="mt-1.5 w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
          Upload Design / Reference Image (Optional)
        </label>
        <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 border border-dashed border-[#B8B8BA] bg-[#F4F4F5] px-4 py-4 text-xs text-[#4A4A4F] transition hover:border-[#C9A96E]">
          <Upload className="h-4 w-4 text-[#C9A96E]" />
          <span>
            {uploading
              ? "Optimizing & uploading..."
              : form.referenceImage
                ? `Uploaded: ${form.referenceImage}`
                : "Click to upload reference JPG/PNG/WebP"}
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
          Design Notes & Weight Preference
        </label>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Describe necklace length, bangle size, gemstone colors, or delivery deadline..."
          className="mt-1.5 w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#0E0E0F] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#0E0E0F] disabled:opacity-60"
      >
        {submitting ? "Sending Request..." : "Submit Custom Design Request"}
      </button>
    </form>
  );
}
