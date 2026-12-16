export type VisualType = "chat" | "flow" | "dash" | "inbox" | "catalog" | "api";

export interface FeatureItem {
  slug: string;
  title: string;
  category: "Build" | "Engage" | "Grow";
  icon: string;
  short: string;
  headline: string;
  lead: string;
  benefits: { title: string; text: string }[];
  steps: string[];
  useCases: string[];
  faq: { q: string; a: string }[];
  visual: VisualType;
}

export const FEATURES: FeatureItem[] = [
  {
    slug: "chatbot-builder",
    title: "Chatbot Builder",
    category: "Build",
    icon: "Workflow",
    short: "Drag, drop and publish flows without writing code.",
    headline: "Build WhatsApp bots without writing code.",
    lead: "An intuitive flow builder to design and automate conversational journeys with drag and drop. 50 flows on Go, unlimited on Pro.",
    benefits: [
      { title: "Visual drag-and-drop canvas", text: "Connect triggers, messages, conditions and AI nodes in minutes." },
      { title: "Instant testing", text: "Preview every branch in the built-in simulator before going live." },
      { title: "Scales with you", text: "50 flows included on Go, unlimited flows on Pro and Enterprise." },
    ],
    steps: [
      "Pick a trigger such as a keyword, ad click or webhook.",
      "Drag message, button, condition or AI nodes onto the canvas.",
      "Test the full journey and publish to your official WhatsApp number.",
    ],
    useCases: ["E-commerce", "Health Care", "Education", "Real Estate"],
    faq: [
      { q: "Do I need to know how to code?", a: "No. Everything is built visually with drag-and-drop blocks." },
      { q: "How many flows can I build?", a: "Go includes 50 chatbot flows; Pro and Enterprise include unlimited flows." },
    ],
    visual: "flow",
  },
  {
    slug: "ai-agent",
    title: "AI Agent",
    category: "Build",
    icon: "Sparkles",
    short: "Train an AI agent on your website, PDFs and FAQs.",
    headline: "An AI agent that actually knows your business.",
    lead: "Train it on your website, PDFs and FAQs to handle customer questions automatically. ChatGPT and custom AI model integration on Pro; custom training on company docs on Enterprise.",
    benefits: [
      { title: "Grounded in your docs", text: "Answers come from your website pages, product sheets and FAQs." },
      { title: "24/7 instant replies", text: "Handle customer questions at any hour without waiting for an agent." },
      { title: "Smooth human handover", text: "Escalate complex queries to your team inbox with full context." },
    ],
    steps: [
      "Upload PDFs, paste your website URL or add FAQ pairs.",
      "Choose your tone and fallback rules.",
      "Connect the AI node inside any chatbot flow.",
    ],
    useCases: ["E-commerce", "Education", "Health Care", "Spa & Salons"],
    faq: [
      { q: "Which plans include AI Agent?", a: "ChatGPT and custom AI model integration is included on Pro; custom AI training on company docs is on Enterprise." },
      { q: "Can it hand over to a human?", a: "Yes. You can route to an agent whenever confidence is low or the user asks." },
    ],
    visual: "chat",
  },
  {
    slug: "whatsapp-flows",
    title: "WhatsApp Flows",
    category: "Build",
    icon: "LayoutList",
    short: "Guide customers through forms and choices inside WhatsApp.",
    headline: "Guide customers through forms and choices inside WhatsApp.",
    lead: "Collect details, take selections and complete tasks quickly and smoothly without sending customers to an external browser.",
    benefits: [
      { title: "Higher completion", text: "Customers stay inside WhatsApp instead of dropping off on web forms." },
      { title: "Structured data", text: "Capture validated dates, dropdowns and text fields." },
      { title: "Instant sync", text: "Push submissions straight to your CRM, Google Sheets or webhooks." },
    ],
    steps: [
      "Design your multi-screen form inside WhatzBot.",
      "Attach it to a template or chatbot reply.",
      "Map submitted fields to custom attributes or webhooks.",
    ],
    useCases: ["Health Care", "Real Estate", "Education", "Event & Exhibition"],
    faq: [
      { q: "Do users leave WhatsApp?", a: "No. Native WhatsApp Flows open directly inside the chat." },
    ],
    visual: "chat",
  },
  {
    slug: "user-input-collection",
    title: "User Input Collection",
    category: "Build",
    icon: "MessageSquarePlus",
    short: "Ask one question at a time and save each answer.",
    headline: "Ask one question at a time.",
    lead: "Collect names, budgets and preferences step by step, with validation, and save them to custom fields.",
    benefits: [
      { title: "Conversational capture", text: "Feels like a natural chat rather than a long form." },
      { title: "Input validation", text: "Verify emails, phone numbers and numbers automatically." },
      { title: "Saved to profile", text: "Every answer updates the subscriber's custom fields." },
    ],
    steps: [
      "Add an Input node to your flow.",
      "Set the question prompt and expected data type.",
      "Map the answer to a custom field.",
    ],
    useCases: ["Real Estate", "Education", "Spa & Salons"],
    faq: [
      { q: "Can I validate email or phone inputs?", a: "Yes. Built-in validators re-prompt if the format is invalid." },
    ],
    visual: "flow",
  },
  {
    slug: "native-whatsapp-forms",
    title: "Native WhatsApp Forms",
    category: "Build",
    icon: "ClipboardList",
    short: "Ditch external forms and collect details in chat.",
    headline: "Ditch forms, collect details on WhatsApp.",
    lead: "Capture information without sending users to an external site and sync responses to Google Sheets, your CRM or any webhook.",
    benefits: [
      { title: "Zero redirect friction", text: "Keep prospects in the conversation where intent is highest." },
      { title: "Real-time export", text: "Send every response to Google Sheets or your CRM." },
    ],
    steps: [
      "Create your form fields in WhatzBot.",
      "Trigger the form from an ad click or keyword.",
      "Connect Google Sheets or a webhook.",
    ],
    useCases: ["Event & Exhibition", "Education", "Real Estate"],
    faq: [
      { q: "Where do responses go?", a: "They are stored in WhatzBot and can be synced to Google Sheets, CRMs or webhooks." },
    ],
    visual: "chat",
  },
  {
    slug: "broadcasting",
    title: "Broadcasting",
    category: "Engage",
    icon: "Megaphone",
    short: "Send offers and updates to thousands of opted-in contacts.",
    headline: "Send to thousands in minutes.",
    lead: "High-speed broadcasts of offers, updates and festive greetings to opted-in segments, with scheduling and delivery reports.",
    benefits: [
      { title: "Meta-compliant templates", text: "Send approved promotional and utility templates safely." },
      { title: "Audience segmentation", text: "Target by tags, custom fields or purchase history." },
      { title: "Live delivery tracking", text: "Monitor sent, delivered, read and replied in real time." },
    ],
    steps: [
      "Pick an approved Meta template.",
      "Select your opted-in segment.",
      "Send immediately or schedule for later.",
    ],
    useCases: ["E-commerce", "Restaurant & Cafe", "Event & Exhibition"],
    faq: [
      { q: "Is broadcasting safe for my number?", a: "Yes, when you message opted-in contacts using Meta-approved templates." },
    ],
    visual: "dash",
  },
  {
    slug: "drip-messaging",
    title: "Drip Messaging",
    category: "Engage",
    icon: "Clock",
    short: "Nurture leads on autopilot with scheduled sequences.",
    headline: "Nurture leads on autopilot.",
    lead: "A sequence of scheduled messages at the right intervals that builds relationships and guides prospects to conversion.",
    benefits: [
      { title: "Timed follow-ups", text: "Send reminders hours or days after an enquiry or order." },
      { title: "Event-triggered", text: "Start or stop sequences when a customer replies or buys." },
    ],
    steps: [
      "Define the entry trigger or tag.",
      "Add timed message steps.",
      "Activate and track replies.",
    ],
    useCases: ["E-commerce", "Education", "Real Estate"],
    faq: [
      { q: "Included in Go Plan?", a: "Yes. Automated drip sequences are included in Go, Pro and Enterprise." },
    ],
    visual: "flow",
  },
  {
    slug: "shared-inbox",
    title: "Shared Team Inbox",
    category: "Engage",
    icon: "Inbox",
    short: "One WhatsApp number, your whole team.",
    headline: "One number, your whole team.",
    lead: "Share the WhatzBot inbox with every agent, assign chats and deliver great support on WhatsApp, Instagram and Facebook.",
    benefits: [
      { title: "Unified omnichannel inbox", text: "Manage WhatsApp, Instagram and Facebook in one place." },
      { title: "Clear ownership", text: "Assign conversations, add internal notes and track status." },
    ],
    steps: [
      "Invite your team members.",
      "Set up routing rules by department.",
      "Reply together from one number.",
    ],
    useCases: ["E-commerce", "Health Care", "Spa & Salons"],
    faq: [
      { q: "Can multiple agents reply at once?", a: "Yes. Your whole team can work in parallel from a single number." },
    ],
    visual: "inbox",
  },
  {
    slug: "agent-routing",
    title: "Automatic Agent Routing",
    category: "Engage",
    icon: "GitFork",
    short: "Assign chats by department or custom rules.",
    headline: "The right chat to the right person.",
    lead: "Assign conversations by department or custom rules, with advanced multi-agent live routing on Pro.",
    benefits: [
      { title: "Faster first response", text: "No more manual triage in a shared queue." },
      { title: "Rule-based assignment", text: "Route by language, product line or VIP tag." },
    ],
    steps: [
      "Create team departments.",
      "Add routing rules in your flow.",
      "Monitor agent load live.",
    ],
    useCases: ["Real Estate", "Health Care", "E-commerce"],
    faq: [
      { q: "Which plan includes multi-agent live routing?", a: "Advanced multi-agent live routing is included in Pro and Enterprise." },
    ],
    visual: "inbox",
  },
  {
    slug: "phone-number-masking",
    title: "Phone Number Masking",
    category: "Engage",
    icon: "EyeOff",
    short: "Hide customer numbers from support agents.",
    headline: "Protect customer privacy.",
    lead: "Hide WhatsApp numbers from support agents while keeping conversations fully functional.",
    benefits: [
      { title: "Privacy by default", text: "Agents see the customer name and chat history without raw phone numbers." },
      { title: "Role-based control", text: "Grant full visibility only to admins." },
    ],
    steps: [
      "Enable number masking in team permissions.",
      "Assign roles to support agents.",
      "Audit access anytime.",
    ],
    useCases: ["Health Care", "Real Estate", "E-commerce"],
    faq: [
      { q: "Can admins still see numbers?", a: "Yes. Visibility is controlled per role." },
    ],
    visual: "inbox",
  },
  {
    slug: "catalog-payments",
    title: "WhatsApp Catalog and Payments",
    category: "Engage",
    icon: "ShoppingBag",
    short: "Showcase products, take carts and share payment links.",
    headline: "Shop and pay without leaving WhatsApp.",
    lead: "Showcase products, let customers add to cart and place orders, and share secure payment links.",
    benefits: [
      { title: "In-chat browsing", text: "Customers explore your catalog without opening a browser." },
      { title: "Synced inventory", text: "Connect Shopify or WooCommerce to keep stock up to date." },
    ],
    steps: [
      "Sync your Meta Commerce catalog.",
      "Share product lists inside bot flows.",
      "Send payment links and order confirmations.",
    ],
    useCases: ["E-commerce", "Restaurant & Cafe"],
    faq: [
      { q: "Does it sync with Shopify and WooCommerce?", a: "Yes. Direct sync is included in Go, Pro and Enterprise." },
    ],
    visual: "catalog",
  },
  {
    slug: "click-to-whatsapp-ads",
    title: "Click to WhatsApp Ads",
    category: "Grow",
    icon: "MousePointerClick",
    short: "Turn Meta ad clicks into automated WhatsApp chats.",
    headline: "Turn ad clicks into conversations.",
    lead: "Drive potential customers from your ads straight into automated WhatsApp chats and qualify them instantly.",
    benefits: [
      { title: "Instant engagement", text: "Greet every ad click within seconds." },
      { title: "Automated qualification", text: "Capture budget, intent and contact details before routing." },
    ],
    steps: [
      "Launch a Click-to-WhatsApp ad in Meta Ads Manager.",
      "Connect the ad trigger to a WhatzBot flow.",
      "Track conversions in analytics.",
    ],
    useCases: ["Real Estate", "Education", "E-commerce"],
    faq: [
      { q: "Can I trigger different flows per ad?", a: "Yes. Match flows to specific ad IDs or pre-filled messages." },
    ],
    visual: "chat",
  },
  {
    slug: "analytics",
    title: "Powerful Analytics",
    category: "Grow",
    icon: "BarChart3",
    short: "Real-time insights on campaigns and conversations.",
    headline: "Decisions backed by real-time data.",
    lead: "Insights and detailed reports on campaigns and conversations when you need them most.",
    benefits: [
      { title: "Delivery & read rates", text: "See double-tick delivery and read metrics for every broadcast." },
      { title: "Agent performance", text: "Track response times and resolved chats." },
    ],
    steps: [
      "Open the Analytics dashboard.",
      "Filter by campaign, channel or date range.",
      "Export reports anytime.",
    ],
    useCases: ["E-commerce", "Education", "Event & Exhibition"],
    faq: [
      { q: "Are read receipts tracked?", a: "Yes, delivered, read and replied metrics are tracked in real time." },
    ],
    visual: "dash",
  },
  {
    slug: "segmentation",
    title: "Segment Subscribers",
    category: "Grow",
    icon: "Users",
    short: "Message the right audience, not everyone.",
    headline: "Message the right audience.",
    lead: "Group subscribers by tags, behaviour and custom fields so every broadcast lands with the people who care.",
    benefits: [
      { title: "Dynamic filters", text: "Combine tags, order status and last-seen dates." },
      { title: "Higher engagement", text: "Relevant messages reduce opt-outs and boost replies." },
    ],
    steps: [
      "Tag contacts automatically in flows.",
      "Build a segment with filter rules.",
      "Target that segment in your next broadcast.",
    ],
    useCases: ["E-commerce", "Spa & Salons", "Restaurant & Cafe"],
    faq: [
      { q: "Can segments update automatically?", a: "Yes. Contacts enter or leave segments as their tags and fields change." },
    ],
    visual: "dash",
  },
  {
    slug: "custom-fields",
    title: "Custom Fields",
    category: "Grow",
    icon: "Database",
    short: "Store more than a name and number.",
    headline: "Store more than a name and number.",
    lead: "Capture and use detailed customer data to personalise every conversation.",
    benefits: [
      { title: "Rich subscriber profiles", text: "Save order IDs, cities, preferences and renewal dates." },
      { title: "Dynamic variables", text: "Insert custom fields directly into bot replies and templates." },
    ],
    steps: [
      "Define custom fields in your workspace.",
      "Populate them via bot inputs, imports or API.",
      "Use them in messages and segments.",
    ],
    useCases: ["Health Care", "Real Estate", "Education"],
    faq: [
      { q: "Can I update custom fields via API?", a: "Yes. Both REST API and webhooks can read and write custom fields." },
    ],
    visual: "api",
  },
  {
    slug: "api-webhooks",
    title: "Powerful API and Webhooks",
    category: "Grow",
    icon: "Code2",
    short: "Send messages and sync events from your own system.",
    headline: "Build on WhatzBot.",
    lead: "Secure REST endpoints to send messages, trigger automations and manage subscribers; webhooks for real-time events.",
    benefits: [
      { title: "RESTful endpoints", text: "Trigger template and text messages from any backend." },
      { title: "Real-time webhooks", text: "Receive incoming messages and status updates instantly." },
    ],
    steps: [
      "Generate your API key in settings.",
      "Call the messages endpoint from your app.",
      "Configure webhook URLs for live events.",
    ],
    useCases: ["E-commerce", "Health Care", "Event & Exhibition"],
    faq: [
      { q: "Which plans include Developer API?", a: "Dynamic Developer API Access & Webhooks are included in Pro and Enterprise." },
    ],
    visual: "api",
  },
  {
    slug: "ecommerce-automation",
    title: "WooCommerce and Shopify Automation",
    category: "Grow",
    icon: "ShoppingCart",
    short: "Recover carts and confirm orders automatically.",
    headline: "Recover carts and confirm orders automatically.",
    lead: "Direct sync for abandoned carts, order confirmations, payment and shipping updates.",
    benefits: [
      { title: "Abandoned cart recovery", text: "Remind shoppers automatically with a direct checkout link." },
      { title: "COD to prepaid", text: "Nudge cash-on-delivery buyers to pay online with a UPI link." },
    ],
    steps: [
      "Connect your Shopify or WooCommerce store.",
      "Enable order and cart triggers.",
      "Pick your approved message templates.",
    ],
    useCases: ["E-commerce"],
    faq: [
      { q: "Are Shopify and WooCommerce included in Go?", a: "Direct sync is included in Go; automated abandoned cart reminders are in Pro and Enterprise." },
    ],
    visual: "catalog",
  },
  {
    slug: "number-coexistence",
    title: "Number Coexistence",
    category: "Build",
    icon: "Smartphone",
    short: "Use one WhatsApp number on your phone and in WhatzBot.",
    headline: "Use one WhatsApp number everywhere.",
    lead: "Keep using your number on your phone's Business app and WhatzBot at the same time.",
    benefits: [
      { title: "No number migration pain", text: "Keep your existing Business app chats and contacts." },
      { title: "Best of both worlds", text: "Run automations in WhatzBot while replying on mobile when needed." },
    ],
    steps: [
      "Connect your existing WhatsApp Business number.",
      "Enable coexistence during Cloud API onboarding.",
      "Use both apps seamlessly.",
    ],
    useCases: ["Spa & Salons", "Restaurant & Cafe", "Real Estate"],
    faq: [
      { q: "Do I need a brand new phone number?", a: "No. Number Coexistence lets you keep your existing number." },
    ],
    visual: "chat",
  },
];

export const ECOMMERCE_SCENARIOS = [
  {
    id: "cart",
    title: "Abandoned cart recovery",
    trigger: "Trigger: Cart abandoned for 30 mins",
    messages: [
      { from: "bot" as const, text: "Hi Priya, you left the Glow Serum in your cart. Complete your order with 15% off today?" },
      { from: "user" as const, text: "Yes, send the link" },
      { from: "bot" as const, text: "Here is your 1-tap checkout link. Your 15% code GLOW15 is applied." },
    ],
  },
  {
    id: "cod",
    title: "COD to prepaid",
    trigger: "Trigger: New Cash-on-Delivery order",
    messages: [
      { from: "bot" as const, text: "Thanks for order #1042! Pay via UPI now and get ₹100 instant cashback." },
      { from: "user" as const, text: "Pay via UPI" },
      { from: "bot" as const, text: "Payment confirmed! Your order is marked priority dispatch." },
    ],
  },
  {
    id: "vip",
    title: "VIP broadcast",
    trigger: "Trigger: VIP segment flash sale",
    messages: [
      { from: "bot" as const, text: "Early access for our VIPs: Festive collection is live 4 hours early." },
      { from: "user" as const, text: "Show catalog" },
      { from: "bot" as const, text: "Here are our top 3 picks. Tap any item to add to cart." },
    ],
  },
  {
    id: "dispatch",
    title: "Order and dispatch updates",
    trigger: "Trigger: Shipment status updated",
    messages: [
      { from: "bot" as const, text: "Good news! Order #1042 has shipped via BlueDart. Track live here." },
      { from: "user" as const, text: "Thanks!" },
    ],
  },
  {
    id: "ai",
    title: "AI shopping assistant",
    trigger: "Trigger: Customer product question",
    messages: [
      { from: "user" as const, text: "Which serum is best for dry skin?" },
      { from: "bot" as const, text: "Our Hydrating Hyaluronic Serum is formulated for dry skin. Would you like to see it?" },
    ],
  },
  {
    id: "reorder",
    title: "Re-order drip",
    trigger: "Trigger: 30 days after delivery",
    messages: [
      { from: "bot" as const, text: "Time to restock your Glow Serum? Re-order in one tap to your saved address." },
      { from: "user" as const, text: "Re-order now" },
    ],
  },
] as const;
