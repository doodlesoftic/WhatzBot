import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE, CLIENT_LOGOS } from "@/content/site";
import { FEATURES } from "@/content/features";
import { CHANNELS } from "@/content/channels";
import { INDUSTRIES } from "@/content/industries";
import { INTEGRATIONS } from "@/content/integrations";
import { TESTIMONIALS } from "@/content/testimonials";
import { HOME_FAQ } from "@/content/faqs";
import { ChatDemo } from "@/components/mockups/ChatDemo";
import { FlowDemo } from "@/components/mockups/FlowDemo";
import { DashDemo } from "@/components/mockups/DashDemo";
import { InboxDemo } from "@/components/mockups/InboxDemo";
import { CatalogDemo } from "@/components/mockups/CatalogDemo";
import { CompareCalculator } from "@/components/mockups/CompareCalculator";
import {
  EcommerceScenarioCarousel,
  FinalCtaForm,
} from "@/components/sections/HomeInteractive";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { IntegrationLogo } from "@/components/ui/IntegrationLogo";

export const metadata = buildMetadata({
  title: "WhatzBot: WhatsApp, Instagram & Facebook Chatbot Platform | Zero Markup",
  description:
    "Build no-code chatbots, broadcast campaigns and a shared team inbox on the official Meta Cloud API. Zero markup on Meta fees. Start free in minutes.",
  path: "/",
});

const HERO_CHAT = [
  { from: "user" as const, text: "Do you have the Glow serum in stock?" },
  { from: "bot" as const, text: "Yes! Glow Serum 30ml is in stock (₹899). Want to order?" },
  { from: "user" as const, text: "Buy now" },
  { from: "bot" as const, text: "Order confirmed #1042. Here is your payment link." },
];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const moreFeatures = FEATURES.slice(0, 12);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* S1 HERO */}
      <section className="bg-mesh-light bg-dot-grid relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm eyebrow-wb text-brand-600">
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              {SITE.eyebrow}
            </span>

            <h1 className="h1-wb text-ink-950">
              Turn every conversation into a{" "}
              <span className="text-aurora">customer.</span>
            </h1>

            <p className="text-lg sm:text-[19px] text-slate-500 leading-relaxed max-w-[540px]">
              WhatzBot is the no-code platform that automates WhatsApp, Instagram
              and Facebook on the official Meta Cloud API. Build bots, broadcast
              offers and answer from one shared inbox, with zero markup on Meta
              fees.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SITE.appUrl}
                className="relative overflow-hidden btn-shine px-7 py-3.5 min-h-[52px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold text-base hover:bg-brand-600 hover:text-white transition-colors shadow-lg"
              >
                {SITE.primaryCta}
              </a>
              <Link
                href={SITE.demoUrl}
                className="px-7 py-3.5 min-h-[52px] inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-ink-950 font-semibold text-base hover:border-brand-500 transition-colors"
              >
                {SITE.secondaryCta}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-700 pt-1">
              {SITE.trustChecks.map((c) => (
                <span key={c} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-brand-600" />
                  {c}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-ink-700">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-brand-500 shrink-0" fill="currentColor" aria-hidden="true">
                  <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.26h.01c5.52 0 9.99-4.47 9.99-9.99C22.03 6.47 17.55 2 12.03 2zm5.82 14.17c-.25.7-1.44 1.34-2 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.31-5.09-4.51-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.43z" />
                </svg>
                Powered by Official WhatsApp Business API
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-ink-700">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-azure-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
                </svg>
                Meta Business Partner
              </span>
            </div>
          </div>

          {/* Right: Conversation Engine */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3.5 py-2 shadow-lg absolute -top-4 left-2 z-10 text-xs font-semibold text-ink-950">
              <Sparkles className="w-4 h-4 text-violet-500" />
              AI replied in 2s
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3.5 py-2 shadow-lg absolute bottom-8 -left-2 z-10 text-xs font-semibold text-ink-950">
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              Cart recovered +₹4,299
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3.5 py-2 shadow-lg absolute top-1/3 -right-2 z-10 text-xs font-semibold text-ink-950">
              Broadcast sent: 98% delivered
            </div>

            <ChatDemo
              title="WhatzBot Store"
              subtitle="Conversation Engine"
              messages={HERO_CHAT}
            />
          </div>
        </div>
      </section>

      {/* S2 Trust Rail */}
      <section className="py-10 bg-white border-y border-slate-200 overflow-hidden">
        <div className="container-wb mb-6 text-center">
          <p className="eyebrow-wb text-slate-500">Trusted by growing businesses</p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee-wb items-center gap-12 px-6">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="shrink-0 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S3 Stat Trio */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-wb p-8 flex flex-col justify-between min-h-[200px]">
            <p className="eyebrow-wb text-slate-500">Meta fee markup</p>
            <p className="font-display font-extrabold text-6xl text-aurora">
              <Counter value={0} suffix="%" />
            </p>
            <p className="text-sm text-slate-500">Direct Meta Cloud API rates</p>
          </div>
          <div className="card-wb p-8 flex flex-col justify-between min-h-[200px]">
            <p className="eyebrow-wb text-slate-500">Setup time</p>
            <p className="font-display font-extrabold text-5xl text-ink-950">
              Minutes
            </p>
            <p className="text-sm text-slate-500">No-code drag & drop builder</p>
          </div>
          <div className="card-wb p-8 flex flex-col justify-between min-h-[200px]">
            <p className="eyebrow-wb text-slate-500">Channels</p>
            <p className="font-display font-extrabold text-5xl text-ink-950">
              <Counter value={3} />{" "}
              <span className="text-xl font-semibold text-violet-500">
                (7 on Enterprise)
              </span>
            </p>
            <p className="text-sm text-slate-500">WhatsApp, Instagram, Facebook & more</p>
          </div>
        </div>
      </section>

      {/* S4 Everything you need Bento */}
      <section className="section-py bg-white">
        <div className="container-wb">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="eyebrow-wb text-brand-600 mb-3">Platform</p>
              <h2 className="h2-wb text-ink-950">
                Everything you need, in one inbox
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 card-wb p-7 space-y-5">
                <div>
                  <h3 className="h3-wb text-ink-950">No-code chatbot builder</h3>
                  <p className="text-sm text-slate-500 mt-1.5">
                    Drag, drop and publish bots for FAQs, lead capture and order
                    updates. No developers needed.
                  </p>
                </div>
                <FlowDemo />
              </div>

              <div className="lg:col-span-5 card-wb p-7 space-y-5">
                <div>
                  <h3 className="h3-wb text-ink-950">24/7 AI Agent</h3>
                  <p className="text-sm text-slate-500 mt-1.5">
                    Train your agent on your website, PDFs and FAQs so it answers
                    customers instantly, any time of day.
                  </p>
                </div>
                <div className="rounded-2xl bg-cloud-50 border border-slate-200 p-4 space-y-2">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-500 text-xs font-semibold">
                    Trained on 3 sources
                  </span>
                  <p className="text-xs text-ink-700 bg-white p-3 rounded-xl border border-slate-200">
                    &ldquo;Yes, we ship pan-India within 2–4 business days.&rdquo;
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 card-wb p-7 space-y-4">
                <h3 className="h3-wb text-ink-950">Smart broadcasting</h3>
                <p className="text-sm text-slate-500">
                  Send offers and updates to thousands of opted-in contacts with
                  high-speed delivery.
                </p>
                <DashDemo />
              </div>

              <div className="lg:col-span-4 card-wb p-7 space-y-4">
                <h3 className="h3-wb text-ink-950">Shared team inbox</h3>
                <p className="text-sm text-slate-500">
                  One WhatsApp number, many agents. Auto-route chats by
                  department or rules.
                </p>
                <InboxDemo />
              </div>

              <div className="lg:col-span-4 card-wb p-7 space-y-4">
                <h3 className="h3-wb text-ink-950">Catalog and payments</h3>
                <p className="text-sm text-slate-500">
                  Show products, take carts and orders inside WhatsApp.
                </p>
                <CatalogDemo />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* S6 Channels (Dark) */}
      <section className="section-py bg-dusk text-white">
        <div className="container-wb">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="eyebrow-wb text-brand-500 mb-3">Omnichannel</p>
              <h2 className="h2-wb text-white">
                One core, every customer channel
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {CHANNELS.filter((c) => !c.enterpriseOnly).map((ch) => (
                <Link
                  key={ch.slug}
                  href={`/channels/${ch.slug}`}
                  className="rounded-[20px] bg-white/5 border border-white/10 p-7 hover:border-brand-500/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="h3-wb text-white mb-2">{ch.name}</h3>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {ch.sub}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500">
                    Explore channel <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {CHANNELS.filter((c) => c.enterpriseOnly).map((ch) => (
                <Link
                  key={ch.slug}
                  href={`/channels/${ch.slug}`}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center justify-between hover:border-violet-500/60 transition-colors"
                >
                  <span className="text-sm font-semibold text-white">{ch.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-500 text-[10px] font-bold">
                    Enterprise
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* S7 E-commerce Scenario Carousel */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="eyebrow-wb text-brand-600 mb-2">E-commerce flows</p>
              <h2 className="h2-wb text-ink-950">
                See how brands automate every order
              </h2>
            </div>
            <EcommerceScenarioCarousel />
          </Reveal>
        </div>
      </section>

      {/* S8 Zero-markup savings */}
      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="eyebrow-wb text-brand-600">0% Markup</p>
            <h2 className="h2-wb text-ink-950">
              Stop paying a commission on every conversation.
            </h2>
            <p className="text-base text-slate-500 leading-relaxed">
              Unlike others who charge 20–35% on every WhatsApp conversation,
              WhatzBot connects you directly to Meta with absolutely no markup.
              Pay only the official charges, nothing extra, no hidden costs.
            </p>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline pt-2"
            >
              Open the full calculator <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <CompareCalculator />
          </div>
        </div>
      </section>

      {/* S9 More Features (12-tile) */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow-wb text-brand-600 mb-2">Capabilities</p>
                <h2 className="h2-wb text-ink-950">
                  More features built for scale
                </h2>
              </div>
              <Link
                href="/features"
                className="px-5 py-2.5 min-h-[44px] inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white text-sm font-semibold text-ink-950 hover:border-brand-500"
              >
                View all features <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {moreFeatures.map((f) => (
                <Link
                  key={f.slug}
                  href={`/features/${f.slug}`}
                  className="card-wb p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                      {f.category}
                    </span>
                    <h3 className="font-display font-bold text-lg text-ink-950 mt-1 mb-1.5">
                      {f.title}
                    </h3>
                    <p className="text-sm text-slate-500">{f.short}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* S10 Integrations */}
      <section className="section-py bg-white">
        <div className="container-wb text-center">
          <Reveal>
            <p className="eyebrow-wb text-brand-600 mb-2">Integrations</p>
            <h2 className="h2-wb text-ink-950 mb-10">
              Plugs into the tools you already use.
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-4 mb-8">
              {INTEGRATIONS.map((int) => (
                <Link
                  key={int.slug}
                  href={`/integrations/${int.slug}`}
                  className="card-wb p-4 flex flex-col items-center justify-center text-center gap-2.5 text-xs font-bold text-ink-950 min-h-[104px]"
                >
                  <IntegrationLogo slug={int.slug} size="sm" />
                  <span>{int.name}</span>
                </Link>
              ))}
            </div>
            <Link
              href="/integrations"
              className="px-6 py-3 min-h-[44px] inline-flex items-center gap-2 rounded-full bg-ink-950 text-white text-sm font-semibold hover:bg-ink-900"
            >
              Browse integrations <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* S11 Customer Stories */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <Reveal>
            <p className="eyebrow-wb text-brand-600 mb-2">Customer stories</p>
            <h2 className="h2-wb text-ink-950 mb-10">
              Teams growing with WhatzBot
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="card-wb p-7 flex flex-col justify-between">
                  <p className="text-base text-ink-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <p className="font-display font-bold text-sm text-ink-950">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                    {t.metric.verified && (
                      <span className="mt-2 inline-block px-2.5 py-1 rounded-full bg-brand-100 text-brand-600 text-xs font-bold">
                        +{t.metric.value}
                        {t.metric.suffix} {t.metric.label}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* S13 Our Promises */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <Reveal>
            <h2 className="h2-wb text-ink-950 mb-10">Our promises</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {[
                { n: "01", text: "Zero markup on Meta fees.", href: "/pricing" },
                { n: "02", text: "Official Meta Cloud API, no unofficial tools.", href: "/terms-of-service" },
                { n: "03", text: "Setup in minutes, with free onboarding support on Go and Pro.", href: "/concierge" },
                { n: "04", text: "No credit card to start, cancel anytime.", href: "/refund-policy" },
                { n: "05", text: "Your data stays yours: encrypted, never sold.", href: "/privacy-policy" },
              ].map((p) => (
                <Link key={p.n} href={p.href} className="card-wb p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-display font-extrabold text-2xl text-aurora">
                      {p.n}
                    </span>
                    <p className="text-sm font-medium text-ink-950 mt-3 leading-relaxed">
                      {p.text}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-brand-600 inline-flex items-center gap-1">
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* S14 Industries Strip */}
      <section className="section-py bg-white">
        <div className="container-wb">
          <Reveal>
            <h2 className="h2-wb text-ink-950 mb-10">
              Built for the way your industry talks to customers.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="card-wb p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display font-bold text-lg text-ink-950 mb-1.5">
                      {ind.title}
                    </h3>
                    <p className="text-sm text-slate-500">{ind.h1}</p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-brand-600 inline-flex items-center gap-1">
                    See how it works <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* S15 FAQ */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <p className="eyebrow-wb text-brand-600">FAQ</p>
            <h2 className="h2-wb text-ink-950">Common questions</h2>
            <div className="card-wb p-6 space-y-3">
              <p className="font-display font-bold text-base text-ink-950">
                Still have questions?
              </p>
              <p className="text-sm text-slate-500">
                Talk to our team in Navi Mumbai.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"
              >
                Talk to our team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQ} />
          </div>
        </div>
      </section>

      {/* S17 Final CTA */}
      <section className="section-py bg-dusk text-white">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="h2-wb text-white">
              Ready to put your business on auto mode?
            </h2>
            <p className="text-lg text-white/80 leading-relaxed">
              Start automating conversations, capturing leads and increasing
              sales. Build smarter workflows, connect your store and scale
              effortlessly from one simple dashboard.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-white/80 pt-2">
              {SITE.trustChecks.map((c) => (
                <span key={c} className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-500" />
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <FinalCtaForm />
          </div>
        </div>
      </section>
    </>
  );
}
