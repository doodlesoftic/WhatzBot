import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { COMPETITORS } from "@/content/compare";
import { CompareCalculator } from "@/components/mockups/CompareCalculator";

export const metadata = buildMetadata({
  title: "Compare WhatsApp API Platforms | WhatzBot",
  description:
    "See what you save by switching to WhatzBot with 0% markup on Meta official conversation fees.",
  path: "/compare",
});

export default function ComparePage() {
  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb max-w-3xl space-y-4 mb-10">
          <span className="eyebrow-wb text-brand-600">0% Meta Markup</span>
          <h1 className="h1-wb text-ink-950">
            See what you save by switching to WhatzBot
          </h1>
          <p className="text-lg text-slate-500">
            Compare Meta conversation costs with 0% markup against other
            platforms.
          </p>
        </div>

        <div className="container-wb max-w-4xl">
          <CompareCalculator />
          <div className="mt-6 space-y-2 text-xs text-slate-500">
            <p>{SITE.complianceNote}</p>
            <p>{SITE.antiSpamNote}</p>
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb">
          <h2 className="h2-wb text-ink-950 mb-8">Platform comparisons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPETITORS.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="card-wb p-7 flex flex-col justify-between"
              >
                <div>
                  <h3 className="h3-wb text-ink-950 mb-2">
                    WhatzBot vs {c.name}
                  </h3>
                  <p className="text-sm text-slate-500">{c.tagline}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  Compare now <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
