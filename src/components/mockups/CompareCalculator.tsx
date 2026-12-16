"use client";

import { useState } from "react";
import { COMPETITORS } from "@/content/compare";
import {
  META_RATES_USD,
  CATEGORY_SHARES,
  USD_TO_INR,
  type CountryCode,
  type CurrencyCode,
  type MessageCategory,
} from "@/lib/rates";
import { trackEvent } from "@/lib/events";

export function CompareCalculator({
  defaultPlatform = "wati",
}: {
  defaultPlatform?: string;
}) {
  const [country, setCountry] = useState<CountryCode>("IN");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [platform, setPlatform] = useState(defaultPlatform);
  const [conversations, setConversations] = useState(10000);

  const comp = COMPETITORS.find((c) => c.slug === platform) ?? COMPETITORS[0];
  const rates = META_RATES_USD[country];
  const mult = currency === "INR" ? USD_TO_INR : 1;
  const symbol = currency === "INR" ? "₹" : "$";

  const categories: { key: MessageCategory; label: string }[] = [
    { key: "marketing", label: "Marketing" },
    { key: "utility", label: "Utility" },
    { key: "service", label: "Service" },
    { key: "authentication", label: "Authentication" },
  ];

  const rows = categories.map((cat) => {
    const count = conversations * CATEGORY_SHARES[cat.key];
    const wbCost = count * rates[cat.key] * mult;
    const compCost = wbCost * (1 + comp.defaultMarkup);
    const saving = compCost - wbCost;
    return { ...cat, wbCost, compCost, saving };
  });

  const totalWb = rows.reduce((acc, r) => acc + r.wbCost, 0);
  const totalComp = rows.reduce((acc, r) => acc + r.compCost, 0);
  const totalSaving = totalComp - totalWb;

  const fmt = (n: number) =>
    `${symbol}${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  return (
    <div className="card-wb p-6 sm:p-8 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1.5">
            Country
          </label>
          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value as CountryCode);
              trackEvent("calc_use", { field: "country" });
            }}
            className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-white text-sm"
          >
            <option value="IN">India</option>
            <option value="AE">UAE</option>
            <option value="GB">UK</option>
            <option value="US">US</option>
            <option value="OTHER">Others</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1.5">
            Compare with
          </label>
          <select
            value={platform}
            onChange={(e) => {
              setPlatform(e.target.value);
              trackEvent("calc_use", { field: "platform" });
            }}
            className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-white text-sm"
          >
            {COMPETITORS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1.5">
            Currency
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(["USD", "INR"] as const).map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => setCurrency(cur)}
                className={`h-11 rounded-lg text-sm font-semibold border transition-colors ${
                  currency === cur
                    ? "bg-ink-950 text-white border-ink-950"
                    : "bg-white text-ink-700 border-slate-200"
                }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs font-semibold text-ink-700 mb-2">
          <span>Monthly conversations</span>
          <span className="font-mono text-sm text-ink-950">
            {conversations.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={1000}
          max={500000}
          step={1000}
          value={conversations}
          onChange={(e) => setConversations(Number(e.target.value))}
          className="w-full accent-brand-500"
          aria-label="Monthly conversations"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-cloud-50 border-b border-slate-200">
            <tr>
              <th className="py-3 px-4 font-semibold text-ink-700">Category</th>
              <th className="py-3 px-4 font-semibold text-brand-600">WhatzBot (0%)</th>
              <th className="py-3 px-4 font-semibold text-ink-700">{comp.name}</th>
              <th className="py-3 px-4 font-semibold text-ink-950">Savings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((r) => (
              <tr key={r.key}>
                <td className="py-2.5 px-4 font-medium text-ink-950">{r.label}</td>
                <td className="py-2.5 px-4 text-brand-600 font-semibold">{fmt(r.wbCost)}</td>
                <td className="py-2.5 px-4 text-slate-500">{fmt(r.compCost)}</td>
                <td className="py-2.5 px-4 font-semibold text-ink-950">{fmt(r.saving)}</td>
              </tr>
            ))}
            <tr className="bg-brand-100/50 font-bold">
              <td className="py-3 px-4 text-ink-950">Total</td>
              <td className="py-3 px-4 text-brand-600">{fmt(totalWb)}</td>
              <td className="py-3 px-4 text-ink-700">{fmt(totalComp)}</td>
              <td className="py-3 px-4 text-ink-950">Save {fmt(totalSaving)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
