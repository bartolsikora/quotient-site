import { NextResponse } from "next/server";

// Receives a tutoring inquiry from the form and forwards it to the Google Apps Script
// web app in GOOGLE_SHEETS_WEBHOOK_URL. The URL stays on the server.

const MAX = { name: 120, email: 200, target: 200, area: 100 };
const AREAS = new Set([
  "ESAT",
  "Interview preparation",
  "Engineering application strategy",
  "Other",
]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "The inquiry could not be read." }, { status: 400 });
  }

  // Honeypot filled in: pretend success, store nothing.
  if (typeof input.website === "string" && input.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fields = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    target: String(input.target ?? "").trim(),
    area: String(input.area ?? "").trim(),
  };

  for (const key of Object.keys(MAX) as (keyof typeof MAX)[]) {
    if (!fields[key] || fields[key].length > MAX[key]) {
      return NextResponse.json({ error: "Please complete every field." }, { status: 400 });
    }
  }
  if (!EMAIL.test(fields.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!AREAS.has(fields.area)) {
    return NextResponse.json({ error: "Please choose an area of help." }, { status: 400 });
  }

  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhook) {
    console.error("GOOGLE_SHEETS_WEBHOOK_URL is not set.");
    return NextResponse.json(
      { error: "Inquiries are not available right now. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, submittedAt: new Date().toISOString() }),
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("Tutoring inquiry forward failed", error);
    return NextResponse.json(
      { error: "We could not save your inquiry. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
