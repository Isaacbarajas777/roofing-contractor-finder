import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type LeadBody = {
  projectType?: unknown;
  roofType?: unknown;
  timeline?: unknown;
  zip?: unknown;
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  language?: unknown;
  website?: unknown; // honeypot
  startedAt?: unknown;
};

const PROJECT: Record<string, string> = {
  replacement: "Full roof replacement",
  repair: "Roof repair or leak",
  storm: "Storm or hail damage",
  inspection: "Free roof inspection",
};
const ROOF: Record<string, string> = {
  shingle: "Shingle",
  tile: "Tile",
  metal: "Metal",
  flat: "Flat",
  unsure: "Not sure",
};
const TIMELINE: Record<string, string> = {
  asap: "ASAP (active leak)",
  "30days": "Within 30 days",
  "1to3months": "1–3 months",
  comparing: "Just comparing quotes",
};

const LIMITS = { name: 80, email: 254, phone: 30, zip: 10 } as const;
const MIN_FILL_MS = 2000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Best effort: per serverless instance, resets on cold start.
const rateHits = new Map<string, number[]>();

function clientIp(request: NextRequest) {
  const fwd = request.headers.get("x-forwarded-for");
  return fwd?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (rateHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  rateHits.set(ip, hits);
  if (rateHits.size > 5000) {
    for (const [k, v] of rateHits) {
      if (!v.some((t) => now - t < RATE_WINDOW_MS)) rateHits.delete(k);
    }
  }
  return hits.length > RATE_LIMIT;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const tooLong = (v: unknown, max: number) => typeof v === "string" && v.length > max;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function formatPhone(digits: string) {
  if (digits.length > 11 || (digits.length === 11 && !digits.startsWith("1"))) return "+" + digits;
  const d = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : digits;
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": "600" } }
    );
  }

  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  // Honeypot: people never see this field. Entries that trip it are still delivered,
  // but flagged for review instead of being dropped.
  const flaggedForReview = typeof body.website === "string" && body.website.trim() !== "";

  // Time trap: a 4-step quiz submitted within 2 seconds of loading is a bot.
  if (typeof body.startedAt === "number" && Number.isFinite(body.startedAt)) {
    const elapsed = Date.now() - body.startedAt;
    if (!flaggedForReview && elapsed >= 0 && elapsed < MIN_FILL_MS) {
      return NextResponse.json({ ok: true });
    }
  }

  if (
    tooLong(body.name, LIMITS.name) ||
    tooLong(body.email, LIMITS.email) ||
    tooLong(body.phone, LIMITS.phone) ||
    tooLong(body.zip, LIMITS.zip)
  ) {
    return NextResponse.json({ ok: false, error: "One or more fields are too long." }, { status: 400 });
  }

  const zip = str(body.zip);
  const name = str(body.name).replace(/\s+/g, " ");
  const phoneRaw = str(body.phone);
  const phoneDigits = phoneRaw.replace(/\D/g, "");
  const email = str(body.email);
  const language = body.language === "es" ? "es" : "en";
  const projectType = typeof body.projectType === "string" && body.projectType in PROJECT ? body.projectType : "";
  const roofType = typeof body.roofType === "string" && body.roofType in ROOF ? body.roofType : "";
  const timeline = typeof body.timeline === "string" && body.timeline in TIMELINE ? body.timeline : "";

  const errors: Record<string, string> = {};
  if (!/^\d{5}$/.test(zip)) errors.zip = "invalid";
  if (name.length < 1) errors.name = "invalid";
  if (
    !/^[+\d\s().-]+$/.test(phoneRaw) ||
    !(phoneDigits.length === 10 || (phoneDigits.length === 11 && phoneDigits.startsWith("1")))
  ) {
    errors.phone = "invalid";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "invalid";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "Validation failed.", errors }, { status: 400 });
  }

  const phone = formatPhone(phoneDigits);
  const receivedAt = new Date();
  const lead = {
    name,
    phone,
    email: email || undefined,
    zip,
    project: projectType ? PROJECT[projectType] : "(not answered)",
    roofType: roofType ? ROOF[roofType] : "(not answered)",
    timeline: timeline ? TIMELINE[timeline] : "(not answered)",
    language: language === "es" ? "Spanish" : "English",
    receivedAt: receivedAt.toISOString(),
    flaggedForReview,
  };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL || "Roofing Contractor Finder <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.log(
      `[lead]${flaggedForReview ? " [REVIEW - HONEYPOT]" : ""} preview mode (RESEND_API_KEY / LEAD_TO_EMAIL not set):`,
      JSON.stringify(lead)
    );
    return NextResponse.json({ ok: true, mode: "preview" });
  }

  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "(not provided)"],
    ["ZIP code", lead.zip],
    ["Project", lead.project],
    ["Roof type", lead.roofType],
    ["Timeline", lead.timeline],
    ["Language", lead.language],
    ...(flaggedForReview ? ([["Review", "Flagged for review: hidden spam-check field was filled in"]] as [string, string][]) : []),
  ];
  const heading = flaggedForReview ? "[REVIEW - HONEYPOT] New roofing estimate request" : "New roofing estimate request";
  const text = [heading, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", "— Sent from roofingcontractorfinder.com"].join("\n");
  const html = `<h2 style="font-family:Arial,sans-serif;color:#0A1633">${escapeHtml(heading)}</h2>
<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#475569">${k}</td><td style="padding:6px 0;color:#0A1633"><strong>${escapeHtml(v)}</strong></td></tr>`).join("\n")}
</table>
<p style="font-family:Arial,sans-serif;font-size:12px;color:#475569">Sent from roofingcontractorfinder.com</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        subject: `${flaggedForReview ? "[REVIEW - HONEYPOT] " : ""}New roofing lead · ${lead.zip} · ${lead.project} · ${lead.language}`,
        text,
        html,
        ...(lead.email ? { reply_to: lead.email } : {}),
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[lead] Resend error:", res.status, detail.slice(0, 500));
      console.log("[lead] undelivered lead:", JSON.stringify(lead));
      return NextResponse.json({ ok: false, error: "Could not send your request." }, { status: 502 });
    }
  } catch (err) {
    console.error("[lead] Resend request failed:", err);
    console.log("[lead] undelivered lead:", JSON.stringify(lead));
    return NextResponse.json({ ok: false, error: "Could not send your request." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, mode: "email" });
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
