"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useStore } from "./StoreContext";
import { buildWhatsAppUrl } from "@/lib/pricing";

export function PiercingBookingForm() {
  const { settings } = useStore();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    piercingType: "Ear Lobe Piercing (Adult)",
    preferredDate: "",
    preferredTime: "11:30 AM",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "PIERCING",
          ...form,
        }),
      });
      if (res.ok) setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Hello Kamlesh Jewellers, I would like to book a hygienic piercing slot:\nName: ${form.name}\nService: ${form.piercingType}\nDate: ${form.preferredDate} at ${form.preferredTime}`
  );

  if (submitted) {
    return (
      <div className="border border-[#C9A96E] bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#C9A96E]" />
        <h3 className="mt-4 font-serif text-3xl text-[#0E0E0F]">
          Piercing Appointment Booked
        </h3>
        <p className="mt-2 text-sm text-[#4A4A4F]">
          We have reserved your hygienic piercing slot at our Chandkheda
          showroom ({form.preferredDate || "Requested Date"} •{" "}
          {form.preferredTime}).
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 bg-[#0E0E0F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0E0E0F]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Confirm on WhatsApp</span>
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border border-[#D9D9DB] bg-white p-6 sm:p-8"
    >
      <h2 className="font-serif text-3xl font-medium text-[#0E0E0F]">
        Book Your Piercing Slot
      </h2>
      <p className="text-xs text-[#6B6B70]">
        Walk-ins welcome daily from 10 AM, or book ahead for zero wait time.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          type="text"
          placeholder="Your Name / Parent's Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
        />
        <input
          required
          type="tel"
          placeholder="Phone / WhatsApp Number *"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
        />
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
          Piercing Service
        </label>
        <select
          value={form.piercingType}
          onChange={(e) => setForm({ ...form, piercingType: e.target.value })}
          className="mt-1.5 w-full border border-[#D9D9DB] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
        >
          <option>Ear Lobe Piercing (Adult)</option>
          <option>Kids / Baby Ear Piercing (Painless Cartridge)</option>
          <option>Nose Piercing (Traditional / Stud)</option>
          <option>Upper Ear / Helix Piercing</option>
          <option>Multiple / Bridal Ear Styling</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
            Preferred Date
          </label>
          <input
            required
            type="date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="mt-1.5 w-full border border-[#D9D9DB] px-3 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6B70]">
            Preferred Time
          </label>
          <select
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            className="mt-1.5 w-full border border-[#D9D9DB] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
          >
            <option>10:30 AM</option>
            <option>11:30 AM</option>
            <option>01:00 PM</option>
            <option>04:30 PM</option>
            <option>06:30 PM</option>
            <option>08:00 PM</option>
          </select>
        </div>
      </div>

      <textarea
        rows={3}
        placeholder="Child's age (if baby piercing), preferred stud style (18K/22K gold or diamond)..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
      />

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#0E0E0F] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#0E0E0F]"
      >
        {submitting ? "Reserving Slot..." : "Reserve Hygienic Piercing Slot"}
      </button>
    </form>
  );
}
