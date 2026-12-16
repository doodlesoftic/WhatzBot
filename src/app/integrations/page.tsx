import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { INTEGRATIONS } from "@/content/integrations";
import { IntegrationLogo } from "@/components/ui/IntegrationLogo";

export const metadata = buildMetadata({
  title: "Integrations | WhatzBot",
  description:
    "Connect WhatzBot with Shopify, WooCommerce, Zapier, Pabbly, Make, n8n, Google Sheets, WhatsApp Commerce and REST API.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb max-w-3xl space-y-4">
          <span className="eyebrow-wb text-brand-600">Integrations</span>
          <h1 className="h1-wb text-ink-950">
            Connect WhatzBot with all your existing software
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Sync orders, export leads to sheets and trigger automated WhatsApp
            workflows from your existing stack.
          </p>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTEGRATIONS.map((int) => (
            <Link
              key={int.slug}
              href={`/integrations/${int.slug}`}
              className="card-wb p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <IntegrationLogo slug={int.slug} />
                  <span className="px-2.5 py-1 rounded-full bg-brand-100 text-brand-600 text-xs font-semibold">
                    {int.category}
                  </span>
                </div>
                <h2 className="h3-wb text-ink-950 mt-4 mb-2">{int.name}</h2>
                <p className="text-sm text-slate-500 mb-4">{int.headline}</p>
                <ul className="space-y-1.5">
                  {int.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs text-ink-700">
                      <Check className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                View integration <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
