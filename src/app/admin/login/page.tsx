"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@rajendrajewellers.in");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F2D32] px-4 text-white">
      <div className="w-full max-w-md border border-[#26585F] bg-[#163B40] p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-white.png"
            alt="Rajendra Jewellers Pvt. Ltd."
            className="h-14 w-auto object-contain"
          />
          <p className="mt-4 flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#F0A514]">
            <Lock className="h-3.5 w-3.5" />
            <span>Atelier Admin Portal</span>
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium">Sign In</h1>
        </div>

        {error && (
          <div className="mt-5 border border-red-500/40 bg-red-950/50 px-4 py-2.5 text-xs text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8C9CB]">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full border border-[#26585F] bg-[#0F2D32] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#F0A514]"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8C9CB]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="mt-1.5 w-full border border-[#26585F] bg-[#0F2D32] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#F0A514]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F0A514] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D32] transition hover:bg-[#C88306] disabled:opacity-60"
          >
            {loading ? "Authenticating..." : "Enter Admin Dashboard"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#7A7A7D] hover:text-[#F0A514]">
            ← Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
