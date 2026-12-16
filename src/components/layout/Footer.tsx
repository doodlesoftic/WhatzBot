import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/content/site";
import { FOOTER_COLUMNS, LEGAL_LINKS } from "@/content/nav";

export function Footer() {
  return (
    <footer className="bg-ink-950 text-white border-t border-white/10">
      <div className="container-wb py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-block bg-white px-3.5 py-2 rounded-xl"
            >
              <Image
                src="/brand/whatzbot-logo.png"
                alt="WhatzBot"
                width={136}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/75 max-w-sm leading-relaxed">
              {SITE.footerTagline}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-white/90">
                Meta Business Partner
              </span>
              <span className="px-3 py-1 rounded-full bg-brand-500/20 text-xs font-semibold text-brand-500">
                Official WhatsApp Business API
              </span>
            </div>
            <p className="text-xs text-white/60 max-w-sm leading-relaxed pt-2">
              {SITE.address}
            </p>
            <p className="text-xs text-white/80">
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-brand-500 underline underline-offset-4"
              >
                {SITE.email}
              </a>
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow-wb text-white/50 mb-4">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        className="text-sm text-white/75 hover:text-brand-500 transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm text-white/75 hover:text-brand-500 transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex flex-wrap gap-5">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
          <p>{SITE.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
