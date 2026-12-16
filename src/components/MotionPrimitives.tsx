"use client";

import React from "react";

export function FadeUp({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={`transition-all duration-500 ${className}`}>{children}</div>;
}
