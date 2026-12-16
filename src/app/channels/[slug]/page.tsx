import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { CHANNELS } from "@/content/channels";
import { ChatDemo } from "@/components/mockups/ChatDemo";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export function generateStaticParams() {
  return CHANNELS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ch = CHANNELS.find((c) => c.slug === slug);
  if (!ch) return {};
  return buildMetadata({
    title: `${ch.name} Automation | WhatzBot`,
    description: ch.sub,
    path: `/channels/${ch.slug}`,
  });
}

export default async function ChannelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ch = CHANNELS.find((c) => c.slug === slug);
  if (!ch) notFound();

  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow-wb text-brand-600">{ch.eyebrow}</span>
            <h1 className="h1-wb text-ink-950">{ch.h1}</h1>
            <p className="text-lg text-slate-500 leading-relaxed">{ch.sub}</p>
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
                Schedule 1-on-1 demo
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ChatDemo
              title={`WhatzBot ${ch.name}`}
              subtitle={ch.enterpriseOnly ? "Enterprise Channel" : "Included in All Plans"}
              messages={[
                { from: "user", text: `Hi, can I automate ${ch.name} with WhatzBot?` },
                { from: "bot", text: `Yes! ${ch.sub}` },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb">
          <h2 className="h2-wb text-ink-950 mb-10">Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ch.capabilities.map((cap) => (
              <div key={cap.title} className="card-wb p-7 space-y-4">
                <h3 className="h3-wb text-ink-950">{cap.title}</h3>
                <ul className="space-y-2">
                  {cap.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-ink-700">
                      <Check className="w-4 h-4 text-brand-600 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-py bg-cloud-50">
        <div className="container-wb">
          <h2 className="h2-wb text-ink-950 mb-10">What you can automate</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ch.automations.map((a) => (
              <div key={a.title} className="card-wb p-6">
                <h3 className="font-display font-bold text-lg text-ink-950 mb-1.5">
                  {a.title}
                </h3>
                <p className="text-sm text-slate-500">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {ch.faq.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-wb max-w-3xl">
            <h2 className="h2-wb text-ink-950 mb-6">{ch.name} FAQ</h2>
            <FaqAccordion items={ch.faq} />
          </div>
        </section>
      )}
    </>
  );
}
