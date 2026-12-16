"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";

const STORAGE_KEY = "wb_announcement_dismissed";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-ink-900 text-white h-10 px-4 flex items-center justify-center relative text-xs sm:text-sm border-b border-white/10">
      <div className="flex items-center gap-2 truncate pr-8">
        <span className="font-medium text-aurora">
          Zero markup on Meta fees. Switch to WhatzBot and save up to 30%.
        </span>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-1 font-semibold text-white hover:text-brand-500 transition-colors shrink-0"
        >
          See pricing
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      <button
        type="button"
        onClick={() => {
          setVisible(false);
          try {
            localStorage.setItem(STORAGE_KEY, "1");
          } catch {}
        }}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-white/60 hover:text-white"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
