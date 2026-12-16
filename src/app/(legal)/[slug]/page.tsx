import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";

const LEGAL_PAGES = {
  "privacy-policy": {
    title: "Privacy Policy",
    description:
      "This Privacy Policy explains how WhatzBot collects, uses and protects your information.",
    sections: [
      {
        id: "overview",
        heading: "1. Overview",
        text: "This Privacy Policy explains how WhatzBot collects, uses and protects your information when you use our website and automation platform.",
      },
      {
        id: "data",
        heading: "2. Information We Collect",
        text: "We collect contact details submitted through our forms and account information required to connect your official Meta Cloud API.",
      },
      {
        id: "contact",
        heading: "3. Contact",
        text: `For privacy questions, contact ${SITE.email} or write to ${SITE.address}.`,
      },
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    description:
      "These Terms of Service govern your use of the WhatzBot platform and website.",
    sections: [
      {
        id: "acceptance",
        heading: "1. Acceptance of Terms",
        text: "By accessing or using WhatzBot, you agree to these Terms of Service.",
      },
      {
        id: "compliance",
        heading: "2. Official Meta Cloud API Compliance",
        text: SITE.complianceNote,
      },
    ],
  },
  gdpr: {
    title: "GDPR Policy",
    description:
      "WhatzBot supports data protection rights under the General Data Protection Regulation (GDPR).",
    sections: [
      {
        id: "rights",
        heading: "1. Your Rights",
        text: `You may request access to, correction of, or deletion of your personal data by contacting ${SITE.email}.`,
      },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    description:
      "This Refund Policy outlines how cancellations and refunds are handled for WhatzBot subscriptions.",
    sections: [
      {
        id: "cancellations",
        heading: "1. Cancellations",
        text: "You can cancel your subscription anytime from your dashboard. Annual plans stay active until the end of the billing period.",
      },
      {
        id: "refunds",
        heading: "2. Refund Requests",
        text: `For billing or refund enquiries, contact ${SITE.email}.`,
      },
    ],
  },
} as const;

type LegalSlug = keyof typeof LEGAL_PAGES;

export function generateStaticParams() {
  return Object.keys(LEGAL_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = LEGAL_PAGES[slug as LegalSlug];
  if (!page) return {};
  return buildMetadata({
    title: `${page.title} | WhatzBot`,
    description: page.description,
    path: `/${slug}`,
  });
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = LEGAL_PAGES[slug as LegalSlug];
  if (!page) notFound();

  return (
    <section className="section-py bg-white">
      <div className="container-wb grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-24">
          <p className="eyebrow-wb text-slate-500 mb-3">Contents</p>
          <ul className="space-y-2 border-l border-slate-200 pl-4">
            {page.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm text-slate-500 hover:text-brand-600 block py-1"
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <article className="lg:col-span-9 max-w-[760px] space-y-8">
          <header className="space-y-2 pb-6 border-b border-slate-200">
            <h1 className="h1-wb text-ink-950">{page.title}</h1>
            <p className="text-sm text-slate-500">Last updated: December 16, 2026</p>
          </header>
          <div className="space-y-8">
            {page.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 space-y-2">
                <h2 className="h3-wb text-ink-950">{s.heading}</h2>
                <p className="text-base text-ink-700 leading-relaxed">{s.text}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
