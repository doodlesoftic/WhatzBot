"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { SITE } from "@/content/site";
import {
  PRODUCT_MEGA_MENU,
  CHANNELS_MENU,
  INDUSTRIES_MENU,
  INTEGRATIONS_MENU,
} from "@/content/nav";
import { trackEvent } from "@/lib/events";

type MenuKey = "product" | "channels" | "industries" | "integrations" | "resources" | null;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOut = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOut);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOut);
    };
  }, []);

  const toggle = (key: MenuKey) => setOpenMenu((cur) => (cur === key ? null : key));

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "h-[64px] bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm"
          : "h-[72px] bg-transparent"
      }`}
    >
      <div
        ref={navRef}
        className="container-wb h-full flex items-center justify-between gap-4 relative"
      >
        <Link href="/" className="shrink-0 flex items-center min-h-[44px]">
          <Image
            src="/brand/whatzbot-logo.png"
            alt="WhatzBot"
            width={136}
            height={36}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {(
            [
              { key: "product", label: "Product" },
              { key: "channels", label: "Channels" },
              { key: "industries", label: "Industries" },
              { key: "integrations", label: "Integrations" },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => toggle(item.key)}
              aria-expanded={openMenu === item.key}
              className="inline-flex items-center gap-1 px-3 py-2 min-h-[44px] text-sm font-medium text-ink-950 hover:text-brand-600 rounded-full transition-colors"
            >
              {item.label}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openMenu === item.key ? "rotate-180" : ""
                }`}
              />
            </button>
          ))}

          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] text-sm font-medium text-ink-950 hover:text-brand-600 rounded-full transition-colors"
          >
            Pricing
            <span className="px-2 py-0.5 rounded-full bg-brand-100 text-brand-600 text-[10px] font-bold">
              Zero markup
            </span>
          </Link>

          <button
            type="button"
            onClick={() => toggle("resources")}
            aria-expanded={openMenu === "resources"}
            className="inline-flex items-center gap-1 px-3 py-2 min-h-[44px] text-sm font-medium text-ink-950 hover:text-brand-600 rounded-full transition-colors"
          >
            Resources
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                openMenu === "resources" ? "rotate-180" : ""
              }`}
            />
          </button>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={SITE.appUrl}
            onClick={() => trackEvent("cta_click", { label: "login" })}
            className="px-3 py-2 min-h-[44px] inline-flex items-center text-sm font-medium text-ink-950 hover:text-brand-600"
          >
            {SITE.loginCta}
          </a>
          <Link
            href={SITE.demoUrl}
            onClick={() => trackEvent("cta_click", { label: "schedule_demo" })}
            className="px-4 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-semibold text-ink-950 hover:border-brand-500 transition-colors"
          >
            Schedule Demo
          </Link>
          <a
            href={SITE.appUrl}
            onClick={() => trackEvent("signup_start", { source: "navbar" })}
            className="relative overflow-hidden btn-shine px-5 py-2 min-h-[44px] inline-flex items-center justify-center rounded-full bg-brand-500 text-sm font-semibold text-ink-950 hover:bg-brand-600 hover:text-white transition-colors"
          >
            {SITE.primaryCta}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden w-11 h-11 rounded-full border border-slate-200 bg-white flex items-center justify-center text-ink-950"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mega Menus */}
        {openMenu === "product" && (
          <div className="hidden lg:grid absolute left-0 right-0 top-full mt-2 rounded-[24px] bg-white border border-slate-200 shadow-2xl p-6 grid-cols-4 gap-6 z-50">
            {PRODUCT_MEGA_MENU.map((col) => (
              <div key={col.column}>
                <p className="eyebrow-wb text-slate-500 mb-3">{col.column}</p>
                <ul className="space-y-2.5">
                  {col.items.map((it) => (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        onClick={() => setOpenMenu(null)}
                        className="block p-2 -mx-2 rounded-xl hover:bg-cloud-50"
                      >
                        <p className="text-sm font-semibold text-ink-950">{it.title}</p>
                        <p className="text-xs text-slate-500">{it.desc}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="rounded-2xl bg-ink-950 text-white p-5 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-500">
                  Platform
                </span>
                <p className="font-display font-bold text-lg mt-1">
                  18 automation tools in one inbox
                </p>
              </div>
              <Link
                href="/features"
                onClick={() => setOpenMenu(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:underline mt-4"
              >
                See all features <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {openMenu === "channels" && (
          <div className="hidden lg:grid absolute left-1/4 top-full mt-2 w-[520px] rounded-[24px] bg-white border border-slate-200 shadow-2xl p-5 grid-cols-2 gap-3 z-50">
            {CHANNELS_MENU.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                onClick={() => setOpenMenu(null)}
                className="p-2.5 rounded-xl hover:bg-cloud-50 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-semibold text-ink-950">{c.title}</p>
                  <p className="text-xs text-slate-500">{c.desc}</p>
                </div>
                {c.enterprise && (
                  <span className="px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-500 text-[10px] font-bold">
                    Enterprise
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}

        {openMenu === "industries" && (
          <div className="hidden lg:grid absolute left-1/3 top-full mt-2 w-[480px] rounded-[24px] bg-white border border-slate-200 shadow-2xl p-5 grid-cols-2 gap-3 z-50">
            {INDUSTRIES_MENU.map((ind) => (
              <Link
                key={ind.href}
                href={ind.href}
                onClick={() => setOpenMenu(null)}
                className="p-2.5 rounded-xl hover:bg-cloud-50"
              >
                <p className="text-sm font-semibold text-ink-950">{ind.title}</p>
                <p className="text-xs text-slate-500">{ind.desc}</p>
              </Link>
            ))}
          </div>
        )}

        {openMenu === "integrations" && (
          <div className="hidden lg:block absolute left-1/3 top-full mt-2 w-[420px] rounded-[24px] bg-white border border-slate-200 shadow-2xl p-5 z-50">
            <div className="grid grid-cols-2 gap-2">
              {INTEGRATIONS_MENU.map((int) => (
                <Link
                  key={int.href}
                  href={int.href}
                  onClick={() => setOpenMenu(null)}
                  className="p-2 rounded-xl hover:bg-cloud-50 text-sm font-semibold text-ink-950"
                >
                  {int.title}
                </Link>
              ))}
            </div>
            <Link
              href="/integrations"
              onClick={() => setOpenMenu(null)}
              className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:underline"
            >
              View all integrations <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {openMenu === "resources" && (
          <div className="hidden lg:flex flex-col absolute right-48 top-full mt-2 w-56 rounded-[20px] bg-white border border-slate-200 shadow-2xl p-3 z-50">
            {[
              { label: "Compare platforms", href: "/compare" },
              { label: "Enterprise", href: "/enterprise" },
              { label: "Concierge Service", href: "/concierge" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((r) => (
              <Link
                key={r.href}
                href={r.href}
                onClick={() => setOpenMenu(null)}
                className="px-3 py-2 rounded-xl hover:bg-cloud-50 text-sm font-medium text-ink-950"
              >
                {r.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Sheet */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[64px] z-40 bg-white flex flex-col justify-between overflow-y-auto border-t border-slate-200 p-5">
          <div className="space-y-3">
            {[
              { label: "Features", href: "/features" },
              { label: "WhatsApp", href: "/channels/whatsapp" },
              { label: "Industries", href: "/industries/ecommerce" },
              { label: "Integrations", href: "/integrations" },
              { label: "Pricing", href: "/pricing" },
              { label: "Compare", href: "/compare" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((m) => (
              <Link
                key={m.href}
                href={m.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-base font-semibold text-ink-950 border-b border-slate-200"
              >
                {m.label}
              </Link>
            ))}
          </div>
          <div className="pt-4 grid grid-cols-2 gap-3 sticky bottom-0 bg-white">
            <Link
              href={SITE.demoUrl}
              onClick={() => setMobileOpen(false)}
              className="min-h-[48px] inline-flex items-center justify-center rounded-full border border-slate-200 text-sm font-semibold text-ink-950"
            >
              Book a demo
            </Link>
            <a
              href={SITE.appUrl}
              onClick={() => setMobileOpen(false)}
              className="min-h-[48px] inline-flex items-center justify-center rounded-full bg-brand-500 text-sm font-semibold text-ink-950"
            >
              {SITE.primaryCta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
