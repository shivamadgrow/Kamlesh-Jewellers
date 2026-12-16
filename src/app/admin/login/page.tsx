"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@kamleshjewellers.in");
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0E0E0F] px-4 text-white">
      <div className="w-full max-w-md border border-[#2D2D31] bg-[#1A1A1C] p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-white.png"
            alt="Kamlesh Jewellers"
            className="h-12 w-auto object-contain"
          />
          <p className="mt-4 flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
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
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B8BA]">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full border border-[#2D2D31] bg-[#0E0E0F] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C9A96E]"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#B8B8BA]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="mt-1.5 w-full border border-[#2D2D31] bg-[#0E0E0F] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C9A96E]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A96E] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0E0E0F] transition hover:bg-[#B59150] disabled:opacity-60"
          >
            {loading ? "Authenticating..." : "Enter Admin Dashboard"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#7A7A7D] hover:text-[#C9A96E]">
            ← Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
