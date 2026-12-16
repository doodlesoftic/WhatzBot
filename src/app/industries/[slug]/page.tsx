import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { INDUSTRIES } from "@/content/industries";
import { ChatDemo } from "@/components/mockups/ChatDemo";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) return {};
  return buildMetadata({
    title: `${ind.title} WhatsApp Automation | WhatzBot`,
    description: ind.sub,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow-wb text-brand-600">{ind.title}</span>
            <h1 className="h1-wb text-ink-950">{ind.h1}</h1>
            <p className="text-lg text-slate-500 leading-relaxed">{ind.sub}</p>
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
            <ChatDemo
              title={ind.scenario.title}
              subtitle={`${ind.title} Example`}
              messages={ind.scenario.messages}
            />
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb">
          <h2 className="h2-wb text-ink-950 mb-8">Problems we solve</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ind.painPoints.map((p) => (
              <div key={p.title} className="card-wb p-7">
                <h3 className="h3-wb text-ink-950 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <h2 className="h2-wb text-ink-950 mb-8">
            Automations for {ind.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ind.automations.map((a) => (
              <div key={a} className="card-wb p-5 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" />
                </span>
                <span className="font-semibold text-sm text-ink-950">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {ind.faq.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-wb max-w-3xl">
            <h2 className="h2-wb text-ink-950 mb-6">FAQ</h2>
            <FaqAccordion items={ind.faq} />
          </div>
        </section>
      )}
    </>
  );
}
