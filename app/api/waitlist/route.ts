import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { trainings } from "@/data/trainings/trainings";

// POST /api/waitlist: training waiting list (form on /trainings/<id> while `waitlist: true`).
// Saved in training_bot.waitlist (Frankfurt neondb) with the INSERT-only role `waitlist_web`
// (automations/training-bot/setup-waitlist.mjs); list it with automations/training-bot/waitlist.mjs.
// Defences, in order: same-origin check, body size cap, honeypot, fill time, strict validation, per-IP rate limit,
// Cloudflare Turnstile (verified here, server side; only while TURNSTILE_SECRET_KEY is set), parameterised insert. Errors are codes; the form shows the text.
// Nothing personal is logged.

const MAX_BODY_BYTES = 4096;
const MIN_FILL_TIME_MS = 3000;
const MAX_FILL_TIME_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT = { max: 3, windowMs: 10 * 60 * 1000 };
const recent = new Map<string, number[]>();

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
// Letters (any script), spaces, apostrophes, dots and dashes: no digits, links or markup in a name
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}' .-]*$/u;
const LOCALES = ["ar", "en", "fr"] as const;
const APPS = ["whatsapp", "telegram"] as const;

type ErrorCode = "invalid" | "name" | "email" | "phone" | "captcha" | "too-fast" | "rate-limit" | "unavailable";

function fail(code: ErrorCode, status = 400) {
  return NextResponse.json({ error: code }, { status });
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
  const limited = hits.length >= RATE_LIMIT.max;
  if (!limited) hits.push(now);
  recent.set(ip, hits);
  // Keep the map small on a long-lived instance
  if (recent.size > 5000) recent.clear();
  return limited;
}

// "+213 555 12-34-56" / "00213…" / "0555…" → "+213555123456" / "0555123456"; undefined when it isn't a phone number
function normalizePhone(value: string) {
  const compact = value.replace(/[\s().-]/g, "").replace(/^00/, "+");
  if (!/^\+?\d{8,15}$/.test(compact)) return undefined;
  return compact;
}

async function verifyTurnstile(token: string, ip: string, host: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip === "unknown" ? undefined : ip }),
      signal: AbortSignal.timeout(5000),
    });
    const result = (await res.json()) as { success?: boolean; hostname?: string; action?: string };
    if (!result.success) return false;
    // In production the token must come from this site's widget (Cloudflare's test keys report "example.com")
    if (process.env.VERCEL_ENV === "production") {
      if (result.action !== "waitlist") return false;
      if (host && result.hostname && result.hostname !== host.split(":")[0]) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  // Same origin only: a page on another site can't post people's details here
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return fail("invalid", 403);

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return fail("invalid", 413);
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return fail("invalid");
  }
  if (!data || typeof data !== "object") return fail("invalid");

  // Honeypot filled: answer like a success so bots don't adapt
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const elapsed = Date.now() - Number(data.startedAt);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_TIME_MS || elapsed > MAX_FILL_TIME_MS) {
    return fail("too-fast");
  }

  const text = (key: string, max: number) => {
    const value = data[key];
    return typeof value === "string" && value.length <= max ? value.replace(/\s+/g, " ").trim() : undefined;
  };
  const trainingId = text("trainingId", 60);
  const fullName = text("fullName", 100);
  const email = text("email", 254)?.toLowerCase();
  const phoneInput = text("phone", 30);
  const app = text("contactApp", 10) as (typeof APPS)[number] | undefined;
  const locale = text("locale", 2) as (typeof LOCALES)[number] | undefined;
  const token = text("token", 2048);

  const training = trainings.find((t) => t.id === trainingId);
  if (!training?.waitlist || !app || !APPS.includes(app) || !locale || !LOCALES.includes(locale)) {
    return fail("invalid");
  }
  if (!fullName || fullName.length < 2 || !NAME_PATTERN.test(fullName)) return fail("name");
  if (!email || !EMAIL_PATTERN.test(email)) return fail("email");
  const phone = phoneInput && normalizePhone(phoneInput);
  if (!phone) return fail("phone");

  const ip =
    req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return fail("rate-limit", 429);

  // Captcha only while TURNSTILE_SECRET_KEY is set (off since 2026-12-24 until the Cloudflare widget is created;
  // the other checks above still run). Set both Turnstile keys on Vercel to turn it on.
  if (process.env.TURNSTILE_SECRET_KEY && (!token || !(await verifyTurnstile(token, ip, host)))) {
    return fail("captcha");
  }

  const databaseUrl = process.env.WAITLIST_DATABASE_URL;
  if (!databaseUrl) {
    console.error("waitlist: WAITLIST_DATABASE_URL is missing");
    return fail("unavailable", 503);
  }

  try {
    const sql = neon(databaseUrl);
    // Same email twice for one training: ignored by the unique index, and the answer stays the same, so the form
    // never tells anyone whether an address is already on the list
    await sql`
      INSERT INTO training_bot.waitlist (training_id, full_name, email, phone, contact_app, locale)
      VALUES (${training.id}, ${fullName}, ${email}, ${phone}, ${app}, ${locale})
      ON CONFLICT DO NOTHING`;
  } catch (error) {
    console.error("waitlist: insert failed", (error as { code?: string }).code ?? "");
    return fail("unavailable", 503);
  }

  return NextResponse.json({ success: true });
}
