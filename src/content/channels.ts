export interface ChannelItem {
  slug: string;
  name: string;
  enterpriseOnly: boolean;
  eyebrow: string;
  h1: string;
  sub: string;
  capabilities: { title: string; bullets: string[] }[];
  automations: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  art: string;
}

export const CHANNELS: ChannelItem[] = [
  {
    slug: "whatsapp",
    name: "WhatsApp",
    enterpriseOnly: false,
    eyebrow: "The easiest WhatsApp automation for any workflow",
    h1: "Automate WhatsApp messaging with AI-powered intelligence",
    sub: "Verified business profile, rich catalogs, broadcasts and 24/7 AI chatbots on the official Meta Cloud API with 0% markup.",
    capabilities: [
      {
        title: "Verified business profile",
        bullets: ["Official Meta Cloud API", "Green Tick verification support", "Branded business info"],
      },
      {
        title: "Rich media & catalogs",
        bullets: ["In-chat product catalogs", "PDFs, receipts & videos", "Interactive cart & checkout"],
      },
      {
        title: "Quick replies & buttons",
        bullets: ["List messages & tap buttons", "Multi-language support", "Higher reply rates"],
      },
      {
        title: "Broadcast & bulk messaging",
        bullets: ["Meta-approved templates", "Segmented opt-in lists", "Real-time delivery reports"],
      },
      {
        title: "AI & no-code flows",
        bullets: ["Drag-and-drop builder", "Train AI on docs & site", "24/7 instant answers"],
      },
      {
        title: "Shared team inbox",
        bullets: ["One number, whole team", "Auto-routing by rules", "Phone number masking"],
      },
    ],
    automations: [
      { title: "Lead capture & qualification", text: "Qualify enquiries step by step and sync to CRM." },
      { title: "FAQ & support", text: "Answer common questions 24/7 with AI." },
      { title: "Order & booking updates", text: "Send confirmations, shipping and reminders." },
      { title: "Payments & documents", text: "Share payment links, invoices and catalogs." },
      { title: "Reminders & renewals", text: "Nudge customers before appointments or renewals." },
      { title: "Campaigns & journeys", text: "Run drip sequences and festive broadcasts." },
    ],
    faq: [
      { q: "Does WhatsApp charge for messages?", a: "Meta charges conversation-based fees at official rates. WhatzBot adds 0% markup." },
      { q: "Do I need a new number?", a: "No. Number Coexistence lets you use your existing WhatsApp Business number." },
      { q: "Are you built on the official API?", a: "Yes. WhatzBot connects directly to Meta's official Cloud API." },
    ],
    art: "/images/channel-whatsapp-art.webp",
  },
  {
    slug: "instagram",
    name: "Instagram",
    enterpriseOnly: false,
    eyebrow: "The easiest Instagram automation for any workflow",
    h1: "Turn Instagram DMs, comments and stories into customers",
    sub: "Reply to post comments, reel engagement and story mentions on autopilot and capture high-intent leads in Go, Pro and Enterprise.",
    capabilities: [
      { title: "Comment-to-DM triggers", bullets: ["Auto-DM on post comments", "Reel keyword triggers", "Public + private reply"] },
      { title: "Story mention replies", bullets: ["Instant thank-you DMs", "Capture story reactions", "Send promo codes"] },
      { title: "DM chatbot", bullets: ["24/7 product answers", "Quick replies & ice breakers", "Lead qualification"] },
      { title: "Human handover", bullets: ["Route to shared inbox", "Full conversation history", "Team assignment"] },
      { title: "Lead capture", bullets: ["Collect name & phone", "Sync to CRM & Sheets", "Tag by campaign"] },
      { title: "Engagement analytics", bullets: ["Track top triggers", "Measure DM conversions", "Export reports"] },
    ],
    automations: [
      { title: "Reel comment-to-DM", text: "Send product links the moment someone comments." },
      { title: "Story mention rewards", text: "Reply to every story tag with a discount code." },
      { title: "DM lead qualification", text: "Ask budget and intent before handing to sales." },
    ],
    faq: [
      { q: "Which plans include Instagram?", a: "Instagram automation is included in Go, Pro and Enterprise." },
    ],
    art: "/images/channel-instagram-art.webp",
  },
  {
    slug: "facebook",
    name: "Facebook",
    enterpriseOnly: false,
    eyebrow: "The easiest Facebook automation for any workflow",
    h1: "Convert Messenger chats and ad clicks into orders",
    sub: "Connect Click-to-Messenger ads, page comments and Messenger chats to automated qualification and booking flows.",
    capabilities: [
      { title: "Click-to-Messenger funnels", bullets: ["Greet ad clicks instantly", "Qualify leads in chat", "Lower cost per lead"] },
      { title: "Comment auto-reply", bullets: ["Reply to page comments", "Move buyers into DMs", "Filter spam"] },
      { title: "Messenger chatbot", bullets: ["24/7 FAQ & catalog", "Appointment booking", "CRM routing"] },
    ],
    automations: [
      { title: "Ad-to-chat qualification", text: "Turn Facebook ad clicks into booked calls." },
      { title: "Page comment replies", text: "Respond publicly and follow up in Messenger." },
    ],
    faq: [
      { q: "Which plans include Facebook?", a: "Facebook Messenger automation is included in Go, Pro and Enterprise." },
    ],
    art: "/images/channel-facebook-art.webp",
  },
  {
    slug: "website",
    name: "Website chat",
    enterpriseOnly: true,
    eyebrow: "Enterprise omnichannel",
    h1: "Chat with visitors the moment they land",
    sub: "Add a customisable website chat widget connected to the same AI bots, shared inbox and WhatsApp handover.",
    capabilities: [
      { title: "Customisable launcher", bullets: ["Match your brand colors", "Pre-chat lead form", "Mobile-ready widget"] },
      { title: "Unified inbox", bullets: ["Same team inbox as WhatsApp", "Handover to WhatsApp", "Full visitor context"] },
    ],
    automations: [
      { title: "Instant visitor greeting", text: "Answer pricing and product questions before they bounce." },
    ],
    faq: [
      { q: "Which plan includes Website chat?", a: "Website chat is included in the Enterprise plan." },
    ],
    art: "/images/channel-rcs-art.webp",
  },
  {
    slug: "rcs",
    name: "RCS",
    enterpriseOnly: true,
    eyebrow: "Next-Gen Enterprise channel",
    h1: "Rich, branded messaging on Android",
    sub: "Official RCS gateway with rich cards, carousels, suggested replies and verified sender branding.",
    capabilities: [
      { title: "Rich cards & carousels", bullets: ["Interactive product cards", "Suggested action buttons", "Verified sender badge"] },
      { title: "Enterprise scale", bullets: ["High-throughput delivery", "Fallback to SMS", "Unified analytics"] },
    ],
    automations: [
      { title: "Rich promotional carousels", text: "Showcase multiple products natively in Android Messages." },
    ],
    faq: [
      { q: "Which plan includes RCS?", a: "Official RCS & Bulk SMS Gateway Integration is included in Enterprise." },
    ],
    art: "/images/channel-rcs-art.webp",
  },
  {
    slug: "sms",
    name: "SMS",
    enterpriseOnly: true,
    eyebrow: "Enterprise channel",
    h1: "Bulk SMS gateway integration",
    sub: "Transactional and promotional SMS, DLT-ready for India, with automatic fallback when WhatsApp is not reachable.",
    capabilities: [
      { title: "Transactional & OTP", bullets: ["DLT-ready templates", "High-speed delivery", "API & flow triggers"] },
      { title: "Smart fallback", text: "", bullets: ["Reach users offline", "Unified contact history", "Delivery tracking"] } as unknown as { title: string; bullets: string[] },
    ],
    automations: [
      { title: "Order & OTP alerts", text: "Deliver critical alerts even without internet." },
    ],
    faq: [
      { q: "Which plan includes SMS?", a: "Bulk SMS Gateway Integration is included in Enterprise." },
    ],
    art: "/images/channel-sms-art.webp",
  },
  {
    slug: "ai-voice",
    name: "AI Voice Call",
    enterpriseOnly: true,
    eyebrow: "AI Voice Enterprise channel",
    h1: "An AI voice agent for inbound and outbound calls",
    sub: "Natural-sounding AI voice agent that qualifies leads, books appointments and answers FAQs by phone with transcripts and CRM sync.",
    capabilities: [
      { title: "Inbound & outbound calling", bullets: ["24/7 call handling", "Appointment booking", "Lead qualification"] },
      { title: "Transcripts & CRM sync", bullets: ["Full call summaries", "Trigger WhatsApp follow-up", "Custom knowledge base"] },
    ],
    automations: [
      { title: "Instant lead callback", text: "Call new web leads within seconds and book a slot." },
    ],
    faq: [
      { q: "Which plan includes AI Voice Call?", a: "AI Voice Call Agent is included in the Enterprise plan." },
    ],
    art: "/images/channel-voice-art.webp",
  },
];
