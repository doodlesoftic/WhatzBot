import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { PRICING_HERO, PRICING_FAQ } from "@/content/pricing";
import {
  PricingCards,
  ComparePlansTable,
  PlatformFeatureMatrix,
} from "@/components/sections/PricingSection";
import { CompareCalculator } from "@/components/mockups/CompareCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "WhatzBot Pricing: Plans from $29/month, Zero Markup on Meta Fees",
  description:
    "Connect directly to official Meta Cloud APIs with transparent plans, AI automation, and omnichannel support. 0% markup on Meta official fees.",
  path: "/pricing",
});

export default function PricingPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Hero + 3. Plan Cards */}
      <section className="bg-mesh-light section-py">
        <div className="container-wb text-center max-w-3xl mx-auto space-y-5 mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm eyebrow-wb text-brand-600">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            {PRICING_HERO.badge}
          </span>
          <h1 className="h1-wb text-ink-950">{PRICING_HERO.title}</h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            {PRICING_HERO.subtitle}
          </p>
        </div>

        <div className="container-wb">
          <PricingCards />
          <p className="text-center text-xs text-slate-500 mt-8">
            {PRICING_HERO.taxNote}
          </p>
        </div>
      </section>

      {/* 4. Trust Strip */}
      <section className="py-8 bg-white border-y border-slate-200">
        <div className="container-wb grid grid-cols-2 lg:grid-cols-4 gap-4 text-center text-sm font-semibold text-ink-950">
          {[
            "Official Meta Cloud API",
            "0% markup on Meta fees",
            "Free onboarding (Go & Pro)",
            "Cancel anytime",
          ].map((item) => (
            <div key={item} className="flex items-center justify-center gap-2 py-2">
              <ShieldCheck className="w-4 h-4 text-brand-600 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Compare Plans Table */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="h2-wb text-ink-950">Compare plans</h2>
              <p className="text-base text-slate-500 mt-2">
                Transparent pricing for every stage.
              </p>
            </div>
            <ComparePlansTable />
          </Reveal>
        </div>
      </section>

      {/* 6. Platform Feature Matrix */}
      <section className="section-py bg-white">
        <div className="container-wb">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="eyebrow-wb text-brand-600 mb-2">
                Platform Feature Matrix
              </p>
              <h2 className="h2-wb text-ink-950">
                Select a Platform to View Features
              </h2>
              <p className="text-base text-slate-500 mt-2">
                Explore deep channel capabilities included across our plans.
              </p>
            </div>
            <PlatformFeatureMatrix />
          </Reveal>
        </div>
      </section>

      {/* 7. Zero-markup calculator */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb max-w-4xl">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="h2-wb text-ink-950">
                See what you save by switching
              </h2>
            </div>
            <CompareCalculator />
          </Reveal>
        </div>
      </section>

      {/* 8. Add-ons and services */}
      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Concierge Service",
              text: "Setup and optimisation by experts.",
              href: "/concierge",
            },
            {
              title: "Migration assistance",
              text: "Move your number, templates and contacts with minimal downtime.",
              href: "/contact?interest=Migration",
            },
            {
              title: "Custom AI training",
              text: "Train on company docs and knowledge base (Enterprise).",
              href: "/enterprise",
            },
          ].map((card) => (
            <div key={card.title} className="card-wb p-7 flex flex-col justify-between">
              <div>
                <h3 className="h3-wb text-ink-950 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-500">{card.text}</p>
              </div>
              <Link
                href={card.href}
                className="mt-6 text-sm font-semibold text-brand-600 hover:underline"
              >
                Talk to us →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Pricing FAQ */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb max-w-4xl">
          <Reveal>
            <h2 className="h2-wb text-ink-950 mb-8">Pricing FAQ</h2>
            <FaqAccordion items={PRICING_FAQ} />
          </Reveal>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section-py bg-dusk text-white">
        <div className="container-wb text-center max-w-2xl mx-auto space-y-6">
          <h2 className="h2-wb text-white">Start free today</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={SITE.appUrl}
              className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
            >
              {SITE.primaryCta}
            </a>
            <Link
              href={SITE.demoUrl}
              className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 text-white font-semibold"
            >
              {SITE.secondaryCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
