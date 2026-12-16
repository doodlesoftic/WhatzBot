import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/content/site";

export const metadata = buildMetadata({
  title: "About Us | WhatzBot",
  description:
    "WhatzBot is a no-code automation platform combining chatbot technology, CRM tools and eCommerce integrations in one system.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-mesh-light section-py">
        <div className="container-wb max-w-3xl space-y-5">
          <span className="eyebrow-wb text-brand-600">About us</span>
          <h1 className="h1-wb text-ink-950">
            Simplifying automation. Empowering growth.
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            WhatzBot is a powerful no-code automation platform that helps
            businesses streamline communication, enhance customer engagement and
            drive sales effortlessly. By combining chatbot technology, CRM tools
            and eCommerce integrations in one system, we help businesses operate
            smarter and grow faster.
          </p>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-wb grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-wb p-8 space-y-3">
            <span className="font-display font-extrabold text-3xl text-aurora">
              01
            </span>
            <h2 className="h3-wb text-ink-950">Mission</h2>
            <p className="text-base text-slate-500">
              Automating conversations. Accelerating success.
            </p>
          </div>
          <div className="card-wb p-8 space-y-3">
            <span className="font-display font-extrabold text-3xl text-aurora">
              02
            </span>
            <h2 className="h3-wb text-ink-950">Vision</h2>
            <p className="text-base text-slate-500">
              Shaping the future of smart business communication as a global
              leader in conversational automation.
            </p>
          </div>
        </div>
      </section>

      <section className="section-py bg-cloud-50">
        <div className="container-wb grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Create chatbots", text: "Easy drag and drop flow builder." },
            { title: "Build your work", text: "Simple to complex automation." },
            { title: "Integrate apps", text: "Zapier, Google, HTTP API, Webhooks and more." },
          ].map((item) => (
            <div key={item.title} className="card-wb p-7">
              <h3 className="h3-wb text-ink-950 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="container-wb mt-10 text-center">
          <p className="text-sm text-slate-500 mb-4">{SITE.address}</p>
          <Link
            href="/contact"
            className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
          >
            Talk to our team
          </Link>
        </div>
      </section>
    </>
  );
}
