export const MASTER_FAQ = [
  {
    q: "What is WhatzBot?",
    a: "WhatzBot is a no-code chatbot and automation platform that helps businesses automate conversations on WhatsApp, Instagram and Facebook, manage CRM workflows, and streamline WooCommerce and Shopify orders using webhooks and direct sync.",
  },
  {
    q: "Do I need coding skills to use WhatzBot?",
    a: "No. WhatzBot is a drag-and-drop, no-code platform. Anyone can create, customise and launch chatbots without technical knowledge.",
  },
  {
    q: "Can I integrate WhatzBot with WooCommerce and Shopify?",
    a: "Yes. WhatzBot supports direct sync and webhook workflows so you can automate order confirmations, payment updates, abandoned-cart reminders and follow-ups.",
  },
  {
    q: "How do I connect my business account to WhatzBot?",
    a: "Create your Meta Business account and Cloud API app, then connect it to WhatzBot with your Business ID and access token. Once connected, configure automated replies and workflows. Our team can do it with you.",
  },
  {
    q: "Does WhatzBot support API integration?",
    a: "Yes. Secure REST API endpoints let developers send text and template messages, manage subscribers and connect external applications. Webhooks deliver events in real time.",
  },
  {
    q: "Can I use my existing WhatsApp number?",
    a: "Yes. Number Coexistence lets you use the same WhatsApp number on your mobile Business app and on WhatzBot.",
  },
  {
    q: "Does WhatzBot charge a markup on Meta's fees?",
    a: "No. We pass Meta's official conversation charges through at cost. You pay only the official fee plus your WhatzBot plan.",
  },
  {
    q: "Can multiple team members answer chats?",
    a: "Yes. The shared inbox supports multiple agents with automatic routing by department or custom rules, role-based permissions and phone number masking.",
  },
  {
    q: "Is my customers' data safe?",
    a: "Yes. Data is encrypted in transit and at rest, we never sell customer data, and we follow GDPR principles (see our GDPR and Privacy policies).",
  },
  {
    q: "Will my messages comply with Meta's rules?",
    a: "WhatzBot enforces Meta's official template guidelines. Messages outside the 24-hour window require explicit opt-in and approved templates. We do not support scrapers or unverified blasts.",
  },
] as const;

export const HOME_FAQ = MASTER_FAQ.slice(0, 8);
