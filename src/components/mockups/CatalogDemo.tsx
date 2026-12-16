"use client";

import { ShoppingBag } from "lucide-react";

export function CatalogDemo() {
  const items = [
    { name: "Glow Serum 30ml", price: "₹899" },
    { name: "Hydra Cream", price: "₹1,199" },
  ];
  return (
    <div className="rounded-[20px] bg-white border border-slate-200 p-4 space-y-3 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-semibold text-ink-950">
        <ShoppingBag className="w-4 h-4 text-brand-600" />
        <span>WhatsApp Catalog</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.name} className="rounded-xl border border-slate-200 p-3 bg-cloud-50">
            <div className="h-14 rounded-lg bg-gradient-to-br from-brand-100 to-azure-500/15 mb-2" />
            <p className="text-xs font-bold text-ink-950 truncate">{item.name}</p>
            <p className="text-xs font-semibold text-brand-600 mt-0.5">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
