import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-py bg-mesh-light">
      <div className="container-wb text-center max-w-xl mx-auto space-y-5">
        <h1 className="h1-wb text-ink-950">This chat went quiet.</h1>
        <p className="text-lg text-slate-500">
          The page you wanted is not here.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-ink-950 font-semibold"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="px-7 py-3.5 min-h-[48px] inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-ink-950 font-semibold"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
