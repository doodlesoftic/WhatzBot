"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FaqAccordion({
  items,
}: {
  items: ReadonlyArray<{ q: string; a: string }>;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 min-h-[44px] flex items-center justify-between gap-4 text-left font-display font-bold text-lg text-ink-950 hover:text-brand-600 transition-colors"
            >
              <span>{item.q}</span>
              {isOpen ? (
                <Minus className="w-5 h-5 shrink-0 text-brand-600" />
              ) : (
                <Plus className="w-5 h-5 shrink-0 text-slate-500" />
              )}
            </button>
            {isOpen && (
              <div className="pb-5 text-base text-slate-500 leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
