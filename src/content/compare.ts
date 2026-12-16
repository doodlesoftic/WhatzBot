export interface CompetitorItem {
  slug: string;
  name: string;
  tagline: string;
  defaultMarkup: number;
}

export const COMPETITORS: CompetitorItem[] = [
  { slug: "wati", name: "Wati", tagline: "Zero markup on Meta fees vs per-conversation markups.", defaultMarkup: 0.2 },
  { slug: "gallabox", name: "Gallabox", tagline: "Transparent flat plans with no-code bots and omnichannel inbox.", defaultMarkup: 0.2 },
  { slug: "doubleticks", name: "DoubleTick", tagline: "Official Meta Cloud API with 0% markup and full flow builder.", defaultMarkup: 0.2 },
  { slug: "interakt", name: "Interakt", tagline: "No-code automation, AI agent and Shopify/WooCommerce sync.", defaultMarkup: 0.2 },
  { slug: "quickreply", name: "QuickReply", tagline: "Predictable USD pricing from $29/mo with 0% Meta markup.", defaultMarkup: 0.2 },
  { slug: "aisensy", name: "AiSensy", tagline: "WhatsApp, Instagram and Facebook in one unified inbox.", defaultMarkup: 0.2 },
];
