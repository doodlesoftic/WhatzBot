export type BillingCycle = "annual" | "monthly";

export interface Plan {
  id: "go" | "pro" | "enterprise";
  name: string;
  tagline: string;
  badge?: string;
  supportBadge: string;
  price: {
    monthly: number;
    annualPerMonth: number;
    annualTotal: number;
    saveAnnual?: number;
  };
  workspaces: string;
  subscribers: string;
  channels: { id: string; label: string; tag?: string }[];
  channelNote: string;
  featuresHeading: string;
  features: string[];
  accountManager?: { title: string; text: string };
  cta: { label: string; href: string };
}

export const PRICING_HERO = {
  badge: "0% Markup on Meta Official Fees",
  title: "Choose the plan that fits your growth",
  subtitle:
    "Connect directly to official Meta Cloud APIs with transparent plans, AI automation, and omnichannel support.",
  taxNote:
    "Prices shown exclude applicable taxes. Taxes will be charged based on your billing region.",
} as const;

export const PLANS: Plan[] = [
  {
    id: "go",
    name: "Go Plan",
    supportBadge: "Free Onboarding Support",
    tagline:
      "Perfect for emerging brands scaling their first conversational channels.",
    price: {
      monthly: 35,
      annualPerMonth: 29,
      annualTotal: 348,
      saveAnnual: 72,
    },
    workspaces: "1",
    subscribers: "10,000",
    channels: [
      { id: "whatsapp", label: "WhatsApp" },
      { id: "instagram", label: "Instagram" },
      { id: "facebook", label: "Facebook" },
    ],
    channelNote:
      "Unified omnichannel inbox across WhatsApp, Instagram, and Facebook.",
    featuresHeading: "INCLUDED IN GO PLAN",
    features: [
      "0% markup on Meta official fees",
      "No-Code Drag & Drop Bot Builder",
      "50 Chatbots Automation Flows",
      "Omnichannel Inbox (WA, IG, FB)",
      "Built-in CRM & Contact Sync",
      "Send Bulk Broadcast Campaigns",
      "Automated Drip Sequences",
      "3rd Party Webhook Integrations",
      "WooCommerce Store Direct Sync",
      "Shopify Direct Sync & Catalog",
      "Comment Auto-Reply System",
      "Standard Email & Ticket Support",
    ],
    cta: { label: "Get Go Plan", href: "https://go.whatzbot.com?plan=go" },
  },
  {
    id: "pro",
    name: "Pro Plan",
    badge: "MOST POPULAR",
    supportBadge: "Free Onboarding Support",
    tagline:
      "Everything growing teams need to automate high-volume commerce.",
    price: {
      monthly: 95,
      annualPerMonth: 79,
      annualTotal: 948,
      saveAnnual: 192,
    },
    workspaces: "5",
    subscribers: "100,000",
    channels: [
      { id: "whatsapp", label: "WhatsApp" },
      { id: "instagram", label: "Instagram" },
      { id: "facebook", label: "Facebook" },
    ],
    channelNote:
      "One unified inbox for WhatsApp, Instagram, and Facebook.",
    featuresHeading: "EVERYTHING IN GO PLAN, PLUS",
    features: [
      "High-speed message broadcasting",
      "Unlimited Chatbots & Flow Automation",
      "Appointment & Calendar Booking System",
      "ChatGPT & Custom AI Model Integration",
      "Dynamic Developer API Access & Webhooks",
      "Priority Broadcast Queuing System",
      "Advanced Multi-Agent Live Routing",
      "Granular Team Role & Inbox Permissions",
      "Automated Abandoned Cart Reminders",
      "Priority Live Chat & Technical Support",
    ],
    cta: { label: "Get Pro Plan", href: "https://go.whatzbot.com?plan=pro" },
  },
  {
    id: "enterprise",
    name: "Enterprise Plan",
    supportBadge: "AI Solution Engineer Support",
    tagline:
      "Built for large teams and custom workflows requiring bespoke SLA & infrastructure.",
    price: {
      monthly: 399,
      annualPerMonth: 399,
      annualTotal: 4788,
    },
    workspaces: "Up to 25",
    subscribers: "Unlimited",
    channels: [
      { id: "whatsapp", label: "WhatsApp" },
      { id: "instagram", label: "Instagram" },
      { id: "facebook", label: "Facebook" },
      { id: "website", label: "Website" },
      { id: "rcs", label: "RCS", tag: "NEXT-GEN" },
      { id: "sms", label: "SMS" },
      { id: "voice", label: "AI Voice Call", tag: "AI VOICE" },
    ],
    channelNote:
      "Unified omnichannel inbox & AI automation across all 7 channels.",
    accountManager: {
      title: "DEDICATED ACCOUNT MANAGER",
      text: "1-on-1 strategy, tailored architecture & priority Meta Cloud API onboarding",
    },
    featuresHeading: "EVERYTHING IN PRO, PLUS",
    features: [
      "Official RCS & Bulk SMS Gateway Integration",
      "AI Voice Call Agent with Inbound/Outbound Calling",
      "Custom AI Training on Company Docs & Knowledge Base",
      "Enterprise SLA & 99.9% Uptime Guarantee",
      "Priority Meta Cloud API Escalations & Green Tick Assistance",
      "Custom CRM, ERP, SAP & Salesforce Integrations",
      "Enterprise SOC2-Compliant Security & Audit Logs",
      "Custom Automation Flows & Bespoke Logic Webhooks",
      "24/7 VIP Phone, Video & Slack Emergency Support",
    ],
    cta: { label: "View Enterprise Plans", href: "/enterprise" },
  },
];

export const PLATFORM_MATRIX = [
  {
    id: "whatsapp",
    label: "WhatsApp Automation",
    description:
      "Direct Meta Cloud API automation, broadcasts, catalogs and shared inbox.",
    items: [
      {
        title: "Bulk WhatsApp Messaging",
        text: "Broadcast targeted promotional updates, alerts, and campaigns to verified opt-in lists.",
      },
      {
        title: "AI Chatbot Automation",
        text: "Auto-respond to FAQs, product discovery, order inquiries, and support tickets 24/7.",
      },
      {
        title: "Media & Document Sharing",
        text: "Send high-res PDF catalogs, brochures, payment receipts, images, and videos in-chat.",
      },
      {
        title: "Official WhatsApp Business API",
        text: "Direct Meta Cloud API connectivity with verified Green Tick verification support.",
      },
      {
        title: "Template Messaging Engine",
        text: "Design, test, and manage Meta-approved interactive button templates and lists.",
      },
      {
        title: "Broadcast Management",
        text: "Segment contacts, schedule broadcasts, and trigger automated drip sequences.",
      },
      {
        title: "Delivery & Read Reports",
        text: "Real-time read receipts (double checkmarks), delivery rates, and analytics tracking.",
      },
    ],
  },
  {
    id: "facebook",
    label: "Facebook Automation",
    description:
      "Turn Messenger chats, page comments and Click-to-Messenger ads into qualified leads.",
    items: [
      {
        title: "Messenger Chatbot",
        text: "Automate FAQs, product discovery and support in Messenger.",
      },
      {
        title: "Click-to-Messenger Ads",
        text: "Route ad clicks into automated qualification flows.",
      },
      {
        title: "Comment Auto-Reply",
        text: "Reply publicly and move the conversation into DMs.",
      },
      {
        title: "Lead Qualification",
        text: "Ask budget, location and intent step by step.",
      },
      {
        title: "Appointment Booking",
        text: "Let customers book calls and services in chat.",
      },
      {
        title: "CRM Routing",
        text: "Assign conversations to the right team automatically.",
      },
      {
        title: "Funnel Analytics",
        text: "Measure ad-to-conversation-to-order performance.",
      },
    ],
  },
  {
    id: "instagram",
    label: "Instagram Automation",
    description:
      "Convert post comments, reel engagement and story mentions into instant DMs.",
    items: [
      {
        title: "Comment-to-DM Automation",
        text: "Turn post and reel comments into instant, personalised DMs.",
      },
      {
        title: "Story Mention Replies",
        text: "Auto-reply when customers mention or react to your stories.",
      },
      {
        title: "DM Chatbot",
        text: "Qualify leads and answer product questions around the clock.",
      },
      {
        title: "Quick Replies and Ice Breakers",
        text: "Guide new chats with one-tap options.",
      },
      {
        title: "Lead Capture",
        text: "Collect name, phone and intent and sync to CRM.",
      },
      {
        title: "Human Handover",
        text: "Pass complex chats to an agent with full context.",
      },
      {
        title: "Engagement Analytics",
        text: "Track replies, conversions and top-performing triggers.",
      },
    ],
  },
] as const;

export const PRICING_FAQ = [
  {
    q: "Are you really an official Meta Business Partner?",
    a: "Yes. WhatzBot is built on the official Meta Cloud API, which gives you direct access to WhatsApp Business Platform features and Meta's support channels.",
  },
  {
    q: "Is it difficult to set up the WhatsApp API?",
    a: "No. Connect your Meta Business account with your Business ID and access token, or let our onboarding team do it for you. Most teams are live within a day.",
  },
  {
    q: "How quickly can I start sending messages?",
    a: "As soon as your number is connected and your first templates are approved by Meta, usually within hours.",
  },
  {
    q: "What makes WhatzBot more affordable than other providers?",
    a: "We charge zero markup on Meta's official conversation fees. Many providers add 20-35% on every conversation. With WhatzBot you pay Meta's rate plus a simple flat plan.",
  },
  {
    q: "What happens if my Meta account faces any issues?",
    a: "Pro and Go customers get priority support through our team. Enterprise customers get priority Meta Cloud API escalations and Green Tick assistance.",
  },
  {
    q: "Is there any risk of getting banned?",
    a: "We follow Meta's official template and opt-in rules and do not support scrapers, web automation or unverified blasts. Following policy keeps your number healthy.",
  },
  {
    q: "I'm currently using another BSP. Can you help me migrate?",
    a: "Yes. Our team helps you move your number, templates, contacts and flows, with minimal downtime.",
  },
  {
    q: "What features do I get with WhatzBot?",
    a: "Go includes the no-code bot builder, omnichannel inbox, CRM, broadcasts, drips, webhooks, WooCommerce and Shopify sync. Pro adds unlimited bots, AI, booking, API and multi-agent routing. Enterprise adds RCS, SMS, AI voice, SLA and custom integrations.",
  },
  {
    q: "Can I integrate WhatzBot with my existing tools?",
    a: "Yes: Zapier, Pabbly, Make, n8n, Google Sheets, WooCommerce, Shopify, WhatsApp Commerce, plus REST API and webhooks.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. You can cancel anytime from your dashboard. Annual plans stay active until the end of the billing period (see Refund Policy).",
  },
] as const;
