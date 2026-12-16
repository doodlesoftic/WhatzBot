export type TrackEventName =
  | "cta_click"
  | "signup_start"
  | "demo_submit"
  | "pricing_toggle"
  | "plan_select"
  | "calc_use";

export function trackEvent(name: TrackEventName, payload?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
  };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event: name, ...payload });
  }
}
