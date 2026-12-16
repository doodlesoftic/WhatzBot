export interface IntegrationItem {
  slug: string;
  name: string;
  category: "Automation" | "E-commerce" | "Data" | "Developer";
  headline: string;
  bullets: [string, string, string];
  steps: string[];
  faq: { q: string; a: string }[];
}

export const INTEGRATIONS: IntegrationItem[] = [
  {
    slug: "zapier",
    name: "Zapier",
    category: "Automation",
    headline: "Connect WhatzBot with thousands of applications and automate your data effortlessly.",
    bullets: ["5000+ App Integrations", "Real-Time Data Sync", "Fully Customizable Workflows"],
    steps: [
      "Connect your WhatzBot API key in Zapier.",
      "Choose a trigger app (CRM, forms, payments).",
      "Map fields to send a WhatsApp template or update a subscriber.",
    ],
    faq: [{ q: "Do I need to code?", a: "No, Zapier workflows are completely no-code." }],
  },
  {
    slug: "pabbly",
    name: "Pabbly",
    category: "Automation",
    headline: "Integrate WhatzBot with thousands of applications to automate data and business processes.",
    bullets: ["Multi-App Integration", "Automated Workflow", "Seamless Data Synchronization"],
    steps: [
      "Create a workflow in Pabbly Connect.",
      "Add WhatzBot webhook or API action.",
      "Test and enable.",
    ],
    faq: [{ q: "Does Pabbly work with Go Plan?", a: "Yes, 3rd party webhook integrations are included in Go." }],
  },
  {
    slug: "woocommerce",
    name: "WooCommerce",
    category: "E-commerce",
    headline: "Simplify and automate your e-commerce operations.",
    bullets: ["Instant Order Notifications", "Automated Cart Recovery Messages", "Real-Time Customer Updates"],
    steps: [
      "Connect your WooCommerce store URL and keys.",
      "Enable order, payment and cart triggers.",
      "Select your approved WhatsApp templates.",
    ],
    faq: [{ q: "Is WooCommerce sync in Go Plan?", a: "Yes, WooCommerce Store Direct Sync is included in Go." }],
  },
  {
    slug: "api",
    name: "API",
    category: "Developer",
    headline: "Connect custom applications with secure API integration for advanced automation and complete flexibility.",
    bullets: ["RESTful API Support", "Webhook Connectivity", "Custom Development Capabilities"],
    steps: [
      "Generate a bearer token in WhatzBot.",
      "Call /v1/messages to send templates or text.",
      "Listen to webhooks for incoming replies.",
    ],
    faq: [{ q: "Which plans include Developer API?", a: "Pro and Enterprise include Dynamic Developer API Access & Webhooks." }],
  },
  {
    slug: "shopify",
    name: "Shopify",
    category: "E-commerce",
    headline: "Automate and optimise your e-commerce workflows.",
    bullets: ["Automated Order Management", "Real-Time Inventory Updates", "Smart Customer Engagement"],
    steps: [
      "Install and connect your Shopify store.",
      "Sync your product catalog.",
      "Activate order confirmation and cart recovery flows.",
    ],
    faq: [{ q: "Is Shopify sync in Go Plan?", a: "Yes, Shopify Direct Sync & Catalog is included in Go." }],
  },
  {
    slug: "google-sheets",
    name: "Google Sheets",
    category: "Data",
    headline: "Manage and automate your data effortlessly.",
    bullets: ["Easy Data Export", "Real-Time Updates", "Automated Report Generation"],
    steps: [
      "Authorise your Google account.",
      "Pick a spreadsheet and tab.",
      "Map chatbot inputs or form replies to columns.",
    ],
    faq: [{ q: "Do rows update in real time?", a: "Yes, every captured lead or reply appends immediately." }],
  },
  {
    slug: "whatsapp-commerce",
    name: "WhatsApp Commerce",
    category: "E-commerce",
    headline: "Elevate your sales process and strengthen customer engagement.",
    bullets: ["Interactive Product Catalog", "Smooth Order Processing", "Instant Customer Support"],
    steps: [
      "Connect your Meta Commerce Manager catalog.",
      "Add catalog nodes to your WhatzBot flows.",
      "Collect carts and send payment links in chat.",
    ],
    faq: [{ q: "Can customers add multiple items to cart?", a: "Yes, native WhatsApp carts are supported." }],
  },
  {
    slug: "make",
    name: "Make",
    category: "Automation",
    headline: "Unlock advanced workflow automation and intelligent data processing.",
    bullets: ["Visual Workflow Builder", "Advanced Logic & Conditions", "Real-Time Data Processing"],
    steps: [
      "Add an HTTP or Webhook module in Make.",
      "Point it to WhatzBot's API or webhook.",
      "Build conditional branches.",
    ],
    faq: [{ q: "Can I use routers and filters?", a: "Yes, Make scenarios support full conditional logic." }],
  },
  {
    slug: "n8n",
    name: "n8n",
    category: "Automation",
    headline: "Enable flexible, open-source workflow automation and fully customisable integrations.",
    bullets: ["Open-Source Flexibility", "Custom Node Support", "Self-Hosted Deployment Option"],
    steps: [
      "Add an HTTP Request or Webhook node in n8n.",
      "Authenticate with your WhatzBot token.",
      "Deploy on cloud or self-hosted n8n.",
    ],
    faq: [{ q: "Does it work with self-hosted n8n?", a: "Yes, any n8n instance can connect via REST API and webhooks." }],
  },
];
