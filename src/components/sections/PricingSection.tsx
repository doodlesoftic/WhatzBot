"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus, Crown, Sparkles } from "lucide-react";
import {
  PLANS,
  PLATFORM_MATRIX,
  type BillingCycle,
} from "@/content/pricing";
import { trackEvent } from "@/lib/events";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  const [cycle, setCycle] = useState<BillingCycle>("annual");

  const handleToggle = (next: BillingCycle) => {
    setCycle(next);
    trackEvent("pricing_toggle", { cycle: next });
  };

  return (
    <div>
      {/* Billing Toggle */}
      <div className="flex justify-center mb-12">
        <div
          role="group"
          aria-label="Billing cycle"
          className="inline-flex items-center p-1.5 rounded-full bg-white border border-slate-200 shadow-sm"
        >
          <button
            type="button"
            onClick={() => handleToggle("monthly")}
            className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-all ${
              cycle === "monthly"
                ? "bg-ink-950 text-white"
                : "text-slate-500 hover:text-ink-950"
            }`}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            onClick={() => handleToggle("annual")}
            className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-all inline-flex items-center gap-2 ${
              cycle === "annual"
                ? "bg-ink-950 text-white"
                : "text-slate-500 hover:text-ink-950"
            }`}
          >
            <span>Annual Billing</span>
            <span className="px-2 py-0.5 rounded-full bg-brand-500 text-ink-950 text-[11px] font-bold">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* 3 Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch pt-4">
        {PLANS.map((plan) => {
          const isAnnual = cycle === "annual";
          const price = isAnnual ? plan.price.annualPerMonth : plan.price.monthly;
          const isPro = plan.id === "pro";
          const isEnterprise = plan.id === "enterprise";
          const isExternal = plan.cta.href.startsWith("http");
          const featuresToShow = compact ? plan.features.slice(0, 5) : plan.features;

          return (
            <div
              key={plan.id}
              className={`rounded-[24px] bg-white p-7 sm:p-8 flex flex-col justify-between relative transition-all ${
                isPro
                  ? "border-2 border-azure-500 shadow-2xl lg:-translate-y-4"
                  : "border border-slate-200 shadow-md"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-ink-950 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                  {plan.badge}
                </span>
              )}

              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="h3-wb text-ink-950">{plan.name}</h3>
                  <span className="px-2.5 py-1 rounded-full bg-cloud-50 border border-slate-200 text-[11px] font-semibold text-ink-700 text-right">
                    {plan.supportBadge}
                  </span>
                </div>

                <p className="text-sm text-slate-500 mt-3 min-h-[42px]">
                  {plan.tagline}
                </p>

                <div className="my-6 py-6 border-y border-slate-200">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-5xl sm:text-6xl text-ink-950 tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-slate-500">/ month</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    {isAnnual ? (
                      <>
                        Billed annually (${plan.price.annualTotal.toLocaleString()}/yr)
                        {plan.price.saveAnnual && (
                          <span className="text-brand-600 font-bold ml-1.5">
                            — Save ${plan.price.saveAnnual}/yr
                          </span>
                        )}
                      </>
                    ) : (
                      "Billed monthly"
                    )}
                  </p>
                </div>

                {plan.accountManager && (
                  <div className="mb-5 p-3.5 rounded-2xl bg-violet-500/10 border border-violet-500/20">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-violet-500 flex items-center gap-1.5">
                      <Crown className="w-3.5 h-3.5" />
                      {plan.accountManager.title}
                    </p>
                    <p className="text-xs text-ink-700 mt-1">
                      {plan.accountManager.text}
                    </p>
                  </div>
                )}

                {isExternal ? (
                  <a
                    href={`${plan.cta.href}&billing=${cycle}`}
                    onClick={() => trackEvent("plan_select", { plan: plan.id, cycle })}
                    className={`w-full h-12 inline-flex items-center justify-center rounded-full text-sm font-semibold transition-all mb-6 ${
                      isPro
                        ? "bg-azure-500 text-white hover:brightness-95"
                        : "bg-ink-950 text-white hover:bg-ink-900"
                    }`}
                  >
                    {plan.cta.label} →
                  </a>
                ) : (
                  <Link
                    href={plan.cta.href}
                    onClick={() => trackEvent("plan_select", { plan: plan.id, cycle })}
                    className="w-full h-12 inline-flex items-center justify-center rounded-full bg-ink-950 text-white text-sm font-semibold hover:bg-ink-900 transition-all mb-6"
                  >
                    {plan.cta.label} →
                  </Link>
                )}

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-cloud-50 border border-slate-200">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                      Workspaces
                    </p>
                    <p className="font-display font-bold text-base text-ink-950 mt-0.5">
                      {plan.workspaces}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-cloud-50 border border-slate-200">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                      Subscribers
                    </p>
                    <p className="font-display font-bold text-base text-ink-950 mt-0.5">
                      {plan.subscribers}
                    </p>
                  </div>
                </div>

                <div className="mb-5">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-2">
                    CHANNELS
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {plan.channels.map((ch) => (
                      <span
                        key={ch.id}
                        className="px-2.5 py-1 rounded-full bg-cloud-50 border border-slate-200 text-xs font-medium text-ink-950 inline-flex items-center gap-1"
                      >
                        {ch.label}
                        {ch.tag && (
                          <span className="px-1.5 py-0.2 rounded-full bg-brand-500 text-ink-950 text-[9px] font-bold">
                            {ch.tag}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mt-2">{plan.channelNote}</p>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <p
                    className={`text-[11px] font-bold uppercase tracking-wider mb-3 ${
                      isPro
                        ? "text-azure-500"
                        : isEnterprise
                        ? "text-violet-500"
                        : "text-brand-600"
                    }`}
                  >
                    {plan.featuresHeading}
                  </p>
                  <ul className="space-y-2.5">
                    {featuresToShow.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-ink-700"
                      >
                        <Check className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PlatformFeatureMatrix() {
  const [activeTab, setActiveTab] = useState<string>(PLATFORM_MATRIX[0].id);
  const current =
    PLATFORM_MATRIX.find((t) => t.id === activeTab) ?? PLATFORM_MATRIX[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-center gap-2">
        {PLATFORM_MATRIX.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-all ${
                active
                  ? "bg-ink-950 text-white"
                  : "bg-white border border-slate-200 text-ink-700 hover:border-brand-500"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="text-center max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider">
          Included in All Plans
        </p>
        <p className="text-base text-slate-500 mt-1">{current.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {current.items.map((item) => (
          <div key={item.title} className="card-wb p-6">
            <h3 className="font-display font-bold text-base text-ink-950 mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ComparePlansTable() {
  const rows: Array<{
    label: string;
    go: string | boolean;
    pro: string | boolean;
    ent: string | boolean;
  }> = [
    { label: "Workspaces", go: "1", pro: "5", ent: "Up to 25" },
    { label: "Subscribers", go: "10,000", pro: "100,000", ent: "Unlimited" },
    { label: "Channels", go: "3", pro: "3", ent: "7" },
    { label: "Chatbot flows", go: "50", pro: "Unlimited", ent: "Unlimited (custom)" },
    ...PLANS[0].features.map((f) => ({ label: f, go: true, pro: true, ent: true })),
    ...PLANS[1].features.map((f) => ({ label: f, go: false, pro: true, ent: true })),
    ...PLANS[2].features.map((f) => ({ label: f, go: false, pro: false, ent: true })),
  ];

  const renderCell = (val: string | boolean) =>
    typeof val === "string" ? (
      <span className="font-semibold text-ink-950">{val}</span>
    ) : val ? (
      <Check className="w-5 h-5 text-brand-600 mx-auto" />
    ) : (
      <Minus className="w-4 h-4 text-slate-500/40 mx-auto" />
    );

  return (
    <div className="overflow-x-auto rounded-[24px] border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left border-collapse min-w-[640px]">
        <thead>
          <tr className="border-b border-slate-200 bg-cloud-50">
            <th className="py-4 px-6 text-sm font-display font-bold text-ink-950">
              Feature
            </th>
            <th className="py-4 px-6 text-sm font-display font-bold text-ink-950 text-center">
              Go Plan
            </th>
            <th className="py-4 px-6 text-sm font-display font-bold text-azure-500 text-center">
              Pro Plan
            </th>
            <th className="py-4 px-6 text-sm font-display font-bold text-violet-500 text-center">
              Enterprise
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-sm">
          {rows.map((r) => (
            <tr key={r.label} className="hover:bg-cloud-50/60">
              <td className="py-3.5 px-6 font-medium text-ink-950">{r.label}</td>
              <td className="py-3.5 px-6 text-center">{renderCell(r.go)}</td>
              <td className="py-3.5 px-6 text-center bg-azure-500/[0.03]">
                {renderCell(r.pro)}
              </td>
              <td className="py-3.5 px-6 text-center">{renderCell(r.ent)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
