import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { INTEGRATIONS } from "@/content/integrations";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { IntegrationLogo } from "@/components/ui/IntegrationLogo";

export function generateStaticParams() {
  return INTEGRATIONS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const int = INTEGRATIONS.find((i) => i.slug === slug);
  if (!int) return {};
  return buildMetadata({
    title: `${int.name} Integration | WhatzBot`,
    description: int.headline,
    path: `/integrations/${int.slug}`,
  });
}

export default async function IntegrationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const int = INTEGRATIONS.find((i) => i.slug === slug);
  if (!int) notFound();

  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb max-w-3xl space-y-5">
          <div className="flex items-center gap-3">
            <IntegrationLogo slug={int.slug} size="lg" />
            <span className="eyebrow-wb text-brand-600">
              {int.category} Integration
            </span>
          </div>
          <h1 className="h1-wb text-ink-950">WhatzBot + {int.name}</h1>
          <p className="text-lg text-slate-500 leading-relaxed">{int.headline}</p>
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
      </section>

      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 md:grid-cols-3 gap-6">
          {int.bullets.map((b) => (
            <div key={b} className="card-wb p-6 flex items-center gap-3">
              <Check className="w-5 h-5 text-brand-600 shrink-0" />
              <span className="font-display font-bold text-base text-ink-950">
                {b}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-py bg-cloud-50">
        <div className="container-wb max-w-3xl">
          <h2 className="h2-wb text-ink-950 mb-8">3-step setup</h2>
          <div className="space-y-4">
            {int.steps.map((s, i) => (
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

      <section className="section-py bg-white">
        <div className="container-wb max-w-3xl">
          <h2 className="h2-wb text-ink-950 mb-6">FAQ</h2>
          <FaqAccordion items={int.faq} />
        </div>
      </section>
    </>
  );
}
