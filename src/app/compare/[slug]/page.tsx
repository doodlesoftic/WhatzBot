import { notFound } from "next/navigation";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { COMPETITORS } from "@/content/compare";
import { CompareCalculator } from "@/components/mockups/CompareCalculator";

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = COMPETITORS.find((c) => c.slug === slug);
  if (!comp) return {};
  return buildMetadata({
    title: `WhatzBot vs ${comp.name} | WhatzBot`,
    description: comp.tagline,
    path: `/compare/${comp.slug}`,
  });
}

export default async function CompetitorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = COMPETITORS.find((c) => c.slug === slug);
  if (!comp) notFound();

  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb max-w-3xl space-y-5 mb-10">
          <span className="eyebrow-wb text-brand-600">Platform Comparison</span>
          <h1 className="h1-wb text-ink-950">WhatzBot vs {comp.name}</h1>
          <p className="text-lg text-slate-500">{comp.tagline}</p>
        </div>
        <div className="container-wb max-w-4xl">
          <CompareCalculator defaultPlatform={comp.slug} />
          <p className="text-xs text-slate-500 mt-4">
            Competitor names are trademarks of their respective owners.
            Comparisons are based on public information as of December 2026.
          </p>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "0% Meta Markup", text: "Pay Meta's official rates with zero per-conversation commission." },
            { title: "No-Code Builder", text: "Drag, drop and launch WhatsApp, Instagram and Facebook bots." },
            { title: "Free Onboarding", text: "Go and Pro plans include free onboarding support." },
          ].map((card) => (
            <div key={card.title} className="card-wb p-7">
              <h2 className="h3-wb text-ink-950 mb-2">{card.title}</h2>
              <p className="text-sm text-slate-500">{card.text}</p>
            </div>
          ))}
        </div>
        <div className="container-wb text-center mt-10">
          <Link
            href={SITE.demoUrl}
            className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
          >
            {SITE.secondaryCta}
          </Link>
        </div>
      </section>
    </>
  );
}
