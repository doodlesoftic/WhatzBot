import { NextRequest, NextResponse } from "next/server";
import { leadSchema } from "@/lib/validators";

const rateMap = new Map<string, number[]>();

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const hits = (rateMap.get(ip) || []).filter((t) => now - t < 60_000);
  if (hits.length >= 5) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  hits.push(now);
  rateMap.set(ip, hits);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Lead API Dev]", parsed.data);
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed.data),
  });
  return res.ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Upstream error" }, { status: 502 });
}
