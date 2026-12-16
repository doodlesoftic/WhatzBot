import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { FEATURES } from "@/content/features";
import { FlowDemo } from "@/components/mockups/FlowDemo";
import { ChatDemo } from "@/components/mockups/ChatDemo";
import { DashDemo } from "@/components/mockups/DashDemo";
import { InboxDemo } from "@/components/mockups/InboxDemo";
import { CatalogDemo } from "@/components/mockups/CatalogDemo";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feat = FEATURES.find((f) => f.slug === slug);
  if (!feat) return {};
  return buildMetadata({
    title: `${feat.title} | WhatzBot`,
    description: feat.lead,
    path: `/features/${feat.slug}`,
  });
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feat = FEATURES.find((f) => f.slug === slug);
  if (!feat) notFound();

  const renderVisual = () => {
    switch (feat.visual) {
      case "flow":
        return <FlowDemo />;
      case "dash":
        return <DashDemo />;
      case "inbox":
        return <InboxDemo />;
      case "catalog":
        return <CatalogDemo />;
      default:
        return (
          <ChatDemo
            messages={[
              { from: "user", text: `Hi, tell me about ${feat.title}` },
              { from: "bot", text: feat.short },
            ]}
          />
        );
    }
  };

  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow-wb text-brand-600">{feat.category}</span>
            <h1 className="h1-wb text-ink-950">{feat.headline}</h1>
            <p className="text-lg text-slate-500 leading-relaxed">{feat.lead}</p>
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
          <div className="lg:col-span-6">{renderVisual()}</div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 md:grid-cols-3 gap-6">
          {feat.benefits.map((b) => (
            <div key={b.title} className="card-wb p-7">
              <h2 className="h3-wb text-ink-950 mb-2">{b.title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-py bg-cloud-50">
        <div className="container-wb max-w-4xl">
          <h2 className="h2-wb text-ink-950 mb-8">How it works</h2>
          <div className="space-y-4">
            {feat.steps.map((s, i) => (
              <div key={s} className="card-wb p-5 flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-brand-500 text-ink-950 font-display font-bold text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <p className="text-base font-medium text-ink-950">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {feat.faq.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-wb max-w-3xl">
            <h2 className="h2-wb text-ink-950 mb-6">FAQ</h2>
            <FaqAccordion items={feat.faq} />
          </div>
        </section>
      )}
    </>
  );
}
