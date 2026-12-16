import type { Metadata } from "next";
import { SITE } from "@/content/site";

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const cleanPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const url = `${SITE.url}${cleanPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: `${SITE.url}/brand/whatzbot-logo.png`,
          width: 1200,
          height: 630,
          alt: SITE.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
