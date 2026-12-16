import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import { FEATURES } from "@/content/features";
import { CHANNELS } from "@/content/channels";
import { INDUSTRIES } from "@/content/industries";
import { INTEGRATIONS } from "@/content/integrations";
import { COMPETITORS } from "@/content/compare";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/pricing",
    "/features",
    "/integrations",
    "/compare",
    "/about",
    "/contact",
    "/enterprise",
    "/concierge",
    "/privacy-policy",
    "/terms-of-service",
    "/gdpr",
    "/refund-policy",
  ];

  const dynamicRoutes = [
    ...FEATURES.map((f) => `/features/${f.slug}`),
    ...CHANNELS.map((c) => `/channels/${c.slug}`),
    ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
    ...INTEGRATIONS.map((int) => `/integrations/${int.slug}`),
    ...COMPETITORS.map((c) => `/compare/${c.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date("2026-12-16"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
