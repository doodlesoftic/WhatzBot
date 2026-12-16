export type CountryCode = "IN" | "AE" | "GB" | "US" | "OTHER";
export type CurrencyCode = "USD" | "INR";
export type MessageCategory = "marketing" | "utility" | "service" | "authentication";

// Placeholder Meta rates (USD per conversation)
export const META_RATES_USD: Record<CountryCode, Record<MessageCategory, number>> = {
  IN: { marketing: 0.0107, utility: 0.0014, service: 0.0, authentication: 0.0014 },
  AE: { marketing: 0.038, utility: 0.0157, service: 0.0, authentication: 0.0157 },
  GB: { marketing: 0.0529, utility: 0.022, service: 0.0, authentication: 0.022 },
  US: { marketing: 0.025, utility: 0.004, service: 0.0, authentication: 0.004 },
  OTHER: { marketing: 0.035, utility: 0.012, service: 0.0, authentication: 0.012 },
};

export const USD_TO_INR = 84.5;

export const CATEGORY_SHARES: Record<MessageCategory, number> = {
  marketing: 0.5,
  utility: 0.25,
  service: 0.2,
  authentication: 0.05,
};
