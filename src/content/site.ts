export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://go.whatzbot.com";

export const SITE = {
  name: "WhatzBot",
  url: "https://whatzbot.com",
  appUrl: APP_URL,
  demoUrl: "/contact?interest=demo",
  primaryCta: "Start free",
  secondaryCta: "Book a demo",
  loginCta: "Log in",
  eyebrow: "Most Affordable Platform in India",
  trustChecks: ["Setup in seconds", "No credit card", "Cancel anytime"],
  address:
    "Z2-2126, Akshar Business Park, Sec 19F Plot No 3, Vashi, Navi Mumbai 400703, Maharashtra, India",
  email: "support@whatzbot.com",
  footerTagline:
    "WhatzBot is your all-in-one automation platform for smarter customer engagement and business growth.",
  copyright: "© 2026 WhatzBot. All rights reserved.",
  youtubeDemoId: "w03-ddqY-AE",
  complianceNote:
    "WhatzBot strictly enforces Meta's official template guidelines. Messages sent outside the 24-hour window require explicit user opt-in and pre-approved Meta Utility templates.",
  antiSpamNote:
    "Anti-Spam Commitment: Our platform does not support unofficial scrapers, web automation, or unverified contact blasts. It is strictly a B2B integration tool.",
} as const;

export const CLIENT_LOGOS = [
  { name: "Alaric", src: "/brand/client-alaric.webp" },
  { name: "Uness Learning Community", src: "/brand/client-uness.webp" },
  { name: "Magppie", src: "/brand/client-magppie.webp" },
  { name: "Cyber Alchemist", src: "/brand/client-cyber-alchemist.webp" },
  { name: "BetterSpace", src: "/brand/client-betterspace.webp" },
  { name: "Nexx", src: "/brand/client-nexx.webp" },
  { name: "Workflick", src: "/brand/client-workflick.webp" },
] as const;
