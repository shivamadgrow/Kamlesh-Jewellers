"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@shreenathjijewellers.in");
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#12100E] px-4 text-white">
      <div className="w-full max-w-md border border-[#363028] bg-[#1C1915] p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-white.png"
            alt="Shreenathji Jewellers"
            className="h-24 w-auto object-contain"
          />
          <p className="mt-4 flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#C59B38]">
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
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#C4BCA8]">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full border border-[#363028] bg-[#12100E] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C59B38]"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#C4BCA8]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="mt-1.5 w-full border border-[#363028] bg-[#12100E] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C59B38]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C59B38] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#12100E] transition hover:bg-[#A88128] disabled:opacity-60"
          >
            {loading ? "Authenticating..." : "Enter Admin Dashboard"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#7A7A7D] hover:text-[#C59B38]">
            ← Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
