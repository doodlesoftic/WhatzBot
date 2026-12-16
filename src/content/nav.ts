import { SITE } from "./site";

export const PRODUCT_MEGA_MENU = [
  {
    column: "Build",
    items: [
      { title: "Chatbot Builder", desc: "Drag, drop and publish flows", href: "/features/chatbot-builder" },
      { title: "AI Agent", desc: "Train on your site, PDFs and FAQs", href: "/features/ai-agent" },
      { title: "WhatsApp Flows", desc: "Native forms inside chat", href: "/features/whatsapp-flows" },
      { title: "Drip Messaging", desc: "Scheduled lead nurturing", href: "/features/drip-messaging" },
    ],
  },
  {
    column: "Engage",
    items: [
      { title: "Broadcasting", desc: "High-speed opted-in campaigns", href: "/features/broadcasting" },
      { title: "Shared Inbox", desc: "One number, whole team", href: "/features/shared-inbox" },
      { title: "Catalog and Payments", desc: "Browse, cart and pay in chat", href: "/features/catalog-payments" },
      { title: "Click to WhatsApp Ads", desc: "Turn ad clicks into chats", href: "/features/click-to-whatsapp-ads" },
    ],
  },
  {
    column: "Grow",
    items: [
      { title: "Analytics", desc: "Real-time delivery and replies", href: "/features/analytics" },
      { title: "Segmentation", desc: "Target the right audience", href: "/features/segmentation" },
      { title: "API and Webhooks", desc: "REST endpoints and events", href: "/features/api-webhooks" },
      { title: "Number Coexistence", desc: "Phone app + WhatzBot together", href: "/features/number-coexistence" },
    ],
  },
] as const;

export const CHANNELS_MENU = [
  { title: "WhatsApp", desc: "Official Meta Cloud API", href: "/channels/whatsapp", enterprise: false },
  { title: "Instagram", desc: "Comment-to-DM & story replies", href: "/channels/instagram", enterprise: false },
  { title: "Facebook", desc: "Messenger & Click-to-Messenger", href: "/channels/facebook", enterprise: false },
  { title: "Website chat", desc: "Live widget + bot handover", href: "/channels/website", enterprise: true },
  { title: "RCS", desc: "Rich branded Android messaging", href: "/channels/rcs", enterprise: true },
  { title: "SMS", desc: "Bulk SMS gateway fallback", href: "/channels/sms", enterprise: true },
  { title: "AI Voice Call", desc: "Inbound & outbound AI agent", href: "/channels/ai-voice", enterprise: true },
] as const;

export const INDUSTRIES_MENU = [
  { title: "E-commerce", desc: "Cart recovery & order updates", href: "/industries/ecommerce" },
  { title: "Health Care", desc: "Appointments & patient alerts", href: "/industries/healthcare" },
  { title: "Restaurant & Cafe", desc: "Menus & table bookings", href: "/industries/restaurant-cafe" },
  { title: "Spa & Salons", desc: "Slot booking & reminders", href: "/industries/spa-salons" },
  { title: "Event & Exhibition", desc: "Tickets & exhibitor leads", href: "/industries/event-exhibition" },
  { title: "Education", desc: "Admissions & learner support", href: "/industries/education" },
  { title: "Real Estate", desc: "Lead qualification & site visits", href: "/industries/real-estate" },
] as const;

export const INTEGRATIONS_MENU = [
  { title: "Shopify", href: "/integrations/shopify" },
  { title: "WooCommerce", href: "/integrations/woocommerce" },
  { title: "Zapier", href: "/integrations/zapier" },
  { title: "Pabbly", href: "/integrations/pabbly" },
  { title: "Make", href: "/integrations/make" },
  { title: "n8n", href: "/integrations/n8n" },
  { title: "Google Sheets", href: "/integrations/google-sheets" },
  { title: "WhatsApp Commerce", href: "/integrations/whatsapp-commerce" },
  { title: "API & Webhooks", href: "/integrations/api" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Chatbot Builder", href: "/features/chatbot-builder" },
      { label: "Shared Inbox", href: "/features/shared-inbox" },
      { label: "Broadcasting", href: "/features/broadcasting" },
      { label: "Catalog", href: "/features/catalog-payments" },
      { label: "Analytics", href: "/features/analytics" },
      { label: "AI Agent", href: "/features/ai-agent" },
      { label: "API", href: "/features/api-webhooks" },
    ],
  },
  {
    title: "Channels",
    links: CHANNELS_MENU.map((c) => ({ label: c.title, href: c.href })),
  },
  {
    title: "Industries",
    links: INDUSTRIES_MENU.map((i) => ({ label: i.title, href: i.href })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Pricing", href: "/pricing" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Concierge", href: "/concierge" },
      { label: "Compare", href: "/compare" },
      { label: "Log in", href: SITE.appUrl, external: true },
    ],
  },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "GDPR Policy", href: "/gdpr" },
  { label: "Refund Policy", href: "/refund-policy" },
] as const;
