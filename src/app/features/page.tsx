import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { DashDemo } from "@/components/mockups/DashDemo";
import { ChatDemo } from "@/components/mockups/ChatDemo";
import { CatalogDemo } from "@/components/mockups/CatalogDemo";
import { InboxDemo } from "@/components/mockups/InboxDemo";
import { FeaturesHubClient } from "@/components/sections/FeaturesHubClient";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "Features | WhatzBot",
  description:
    "WhatzBot brings Marketing, CRM and Customer Support into one unified WhatsApp, Instagram and Facebook automation platform.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow-wb text-brand-600">Features</span>
            <h1 className="h1-wb text-ink-950">
              Everything you need for powerful WhatsApp engagement
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed">
              WhatzBot brings Marketing, CRM and Customer Support into one
              unified platform. Manage conversations, automate campaigns,
              capture leads and deliver seamless service from a single,
              easy-to-use dashboard.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE.appUrl}
                className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
              >
                {SITE.primaryCta}
              </a>
              <Link
                href={SITE.demoUrl}
                className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-ink-950 font-semibold"
              >
                {SITE.secondaryCta}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <DashDemo />
          </div>
        </div>
      </section>

      {/* Three Spotlight Rows */}
      <section className="section-py bg-white">
        <div className="container-wb space-y-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="eyebrow-wb text-brand-600">Messaging</span>
                <h2 className="h2-wb text-ink-950">Personalized Message</h2>
                <p className="text-base text-slate-500 leading-relaxed">
                  Send personalised offers, discount coupon codes and festive
                  greetings safely and effectively.
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-brand-100 text-brand-600 text-xs font-semibold">
                    Flexible solution
                  </span>
                  <span className="px-3 py-1 rounded-full bg-brand-100 text-brand-600 text-xs font-semibold">
                    Setup in seconds
                  </span>
                </div>
              </div>
              <div className="lg:col-span-6">
                <ChatDemo
                  messages={[
                    { from: "bot", text: "Festive offer! Use code SAVE20 for 20% off today." },
                    { from: "user", text: "Awesome, ordering now!" },
                  ]}
                />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <span className="eyebrow-wb text-brand-600">Sales</span>
                <h2 className="h2-wb text-ink-950">
                  Product Catalogs on WhatsApp
                </h2>
                <p className="text-base text-slate-500 leading-relaxed">
                  Showcase your products directly on WhatsApp and turn
                  conversations into instant sales. Create and manage your
                  catalog effortlessly, so customers can browse, add items to
                  their cart and place orders, all within WhatsApp.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1">
                <CatalogDemo />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="eyebrow-wb text-brand-600">Support</span>
                <h2 className="h2-wb text-ink-950">Shared Team Inbox</h2>
                <p className="text-base text-slate-500 leading-relaxed">
                  Let multiple team members manage live chat support from a
                  single WhatsApp Business number.
                </p>
              </div>
              <div className="lg:col-span-6">
                <InboxDemo />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filterable 18 Features */}
      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <Reveal>
            <h2 className="h2-wb text-ink-950 mb-8">
              Discover everything you can do with WhatzBot
            </h2>
            <FeaturesHubClient />
          </Reveal>
        </div>
      </section>
    </>
  );
}
