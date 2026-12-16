"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout>;
    let fadeTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;
    try {
      if (sessionStorage.getItem("kj_preloaded")) return;
      showTimer = setTimeout(() => setVisible(true), 0);
      fadeTimer = setTimeout(() => setFading(true), 280);
      hideTimer = setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem("kj_preloaded", "1");
      }, 620);
    } catch {
      // ignore
    }
    return () => {
      clearTimeout(showTimer);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center pt-5 transition-opacity duration-300 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-center gap-3 border border-[#C9A96E]/60 bg-[#0E0E0F]/95 px-6 py-3 shadow-2xl backdrop-blur-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-white.png"
          alt=""
          width={140}
          height={33}
          className="h-8 w-auto object-contain"
        />
        <span className="h-4 w-[1px] bg-[#C9A96E]/50" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]">
          Chandkheda
        </span>
      </div>
    </div>
  );
}
