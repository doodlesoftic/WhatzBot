"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURES } from "@/content/features";

const CATEGORIES = ["All", "Build", "Engage", "Grow"] as const;

export function FeaturesHubClient() {
  const [cat, setCat] = useState<string>("All");
  const filtered =
    cat === "All" ? FEATURES : FEATURES.filter((f) => f.category === cat);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = cat === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-colors ${
                active
                  ? "bg-ink-950 text-white"
                  : "bg-white border border-slate-200 text-ink-700 hover:border-brand-500"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((f) => (
          <Link
            key={f.slug}
            href={`/features/${f.slug}`}
            className="card-wb p-6 flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                {f.category}
              </span>
              <h3 className="h3-wb text-ink-950 mt-1 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.short}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
              Learn more <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
