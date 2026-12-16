import Link from "next/link";
import { Check, Crown } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PLANS } from "@/content/pricing";

export const metadata = buildMetadata({
  title: "Enterprise Plans | WhatzBot",
  description:
    "Built for large teams and custom workflows requiring bespoke SLA, RCS, SMS, AI Voice Call and dedicated account management.",
  path: "/enterprise",
});

export default function EnterprisePage() {
  const ent = PLANS[2];
  return (
    <>
      <section className="bg-dusk text-white section-py">
        <div className="container-wb max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/20 text-violet-500 text-xs font-bold uppercase tracking-wider">
            <Crown className="w-4 h-4" /> Enterprise
          </span>
          <h1 className="h1-wb text-white">
            Built for large teams and custom workflows.
          </h1>
          <p className="text-lg text-white/80 leading-relaxed">
            {ent.tagline}
          </p>
          <div className="pt-2">
            <Link
              href="/contact?interest=Enterprise"
              className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
            >
              Talk to an AI Solution Engineer
            </Link>
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb">
          <h2 className="h2-wb text-ink-950 mb-8">
            Included in Enterprise ($399/mo billed annually)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ent.features.map((f, i) => (
              <div key={f} className="card-wb p-6 space-y-2">
                <span className="text-xs font-bold text-violet-500">
                  0{i + 1}
                </span>
                <p className="font-display font-bold text-base text-ink-950 flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand-600 shrink-0 mt-1" />
                  <span>{f}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
