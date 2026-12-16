import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Thank You | WhatzBot",
  description: "We have received your request and will email you within one business day.",
  path: "/thank-you",
});

export default function ThankYouPage() {
  return (
    <section className="section-py bg-mesh-light">
      <div className="container-wb text-center max-w-xl mx-auto space-y-5">
        <CheckCircle2 className="w-12 h-12 text-brand-600 mx-auto" />
        <h1 className="h1-wb text-ink-950">You are in.</h1>
        <p className="text-lg text-slate-500">
          We will email you within one business day. In the meantime, explore
          the platform.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/features"
            className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
          >
            Explore features
          </Link>
          <Link
            href="/"
            className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-ink-950 font-semibold"
          >
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
