import { MapPin, Mail } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";
import { FinalCtaForm } from "@/components/sections/HomeInteractive";

export const metadata = buildMetadata({
  title: "Contact Us | WhatzBot",
  description:
    "Talk to our team in Navi Mumbai. Book a demo, ask about Enterprise plans or get onboarding support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb max-w-3xl space-y-4">
          <span className="eyebrow-wb text-brand-600">Contact</span>
          <h1 className="h1-wb text-ink-950">Talk to our team</h1>
          <p className="text-lg text-slate-500">
            Book a demo, ask about Enterprise or Concierge setup, or reach
            support.
          </p>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="card-wb p-6 flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-1" />
              <div>
                <h2 className="font-display font-bold text-base text-ink-950">
                  Navi Mumbai Office
                </h2>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                  {SITE.address}
                </p>
              </div>
            </div>
            <div className="card-wb p-6 flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-brand-600 shrink-0 mt-1" />
              <div>
                <h2 className="font-display font-bold text-base text-ink-950">
                  Email
                </h2>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-brand-600 hover:underline mt-1 inline-block"
                >
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FinalCtaForm />
          </div>
        </div>
      </section>
    </>
  );
}
