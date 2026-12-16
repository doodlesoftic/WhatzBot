import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Concierge Service | WhatzBot",
  description:
    "Get dedicated assistance from our experts to set up, customise and optimise your WhatzBot system.",
  path: "/concierge",
});

export default function ConciergePage() {
  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb max-w-3xl space-y-5">
          <span className="eyebrow-wb text-brand-600">Concierge Service</span>
          <h1 className="h1-wb text-ink-950">
            Let our experts build it with you.
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Get dedicated assistance from our experts to set up, customise and
            optimise your WhatzBot system.
          </p>
          <Link
            href="/contact?interest=Concierge"
            className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
          >
            Book a Concierge call
          </Link>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: "1", title: "Discovery", text: "Map your customer journeys and goals." },
            { step: "2", title: "Cloud API Setup", text: "Connect your number and Meta templates." },
            { step: "3", title: "Flow Build", text: "We build and test your bots and webhooks." },
            { step: "4", title: "Launch & Train", text: "Handover and team training." },
          ].map((s) => (
            <div key={s.step} className="card-wb p-6">
              <span className="w-8 h-8 rounded-full bg-brand-500 text-ink-950 font-display font-bold text-sm flex items-center justify-center mb-4">
                {s.step}
              </span>
              <h2 className="h3-wb text-ink-950 mb-1.5">{s.title}</h2>
              <p className="text-sm text-slate-500">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
