"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "CONTACT", ...form }),
      });
      if (res.ok) setSent(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="border border-[#C9A96E] bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#C9A96E]" />
        <h3 className="mt-3 font-serif text-2xl text-[#0E0E0F]">
          Message Received
        </h3>
        <p className="mt-1 text-sm text-[#4A4A4F]">
          Thank you for reaching out. Our showroom team will call or message you
          shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border border-[#D9D9DB] bg-white p-6 sm:p-8"
    >
      <h2 className="font-serif text-3xl font-medium text-[#0E0E0F]">
        Send an Enquiry
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          type="text"
          placeholder="Your Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
        />
        <input
          required
          type="tel"
          placeholder="Phone / WhatsApp *"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
        />
      </div>
      <input
        type="email"
        placeholder="Email Address (Optional)"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
      />
      <textarea
        required
        rows={4}
        placeholder="Ask about gold rates, bridal appointments, custom designs, or piercing..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="w-full border border-[#D9D9DB] px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A96E]"
      />
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#0E0E0F] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#0E0E0F]"
      >
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
