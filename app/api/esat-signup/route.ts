import { NextResponse } from "next/server";

// Receives the email from the results gate and forwards it to the same Google Apps Script
// web app as tutoring inquiries (GOOGLE_SHEETS_WEBHOOK_URL). The URL stays on the server.
// The payload carries source: "esat-results" so the script can keep these rows apart.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL = 200;
const MAX_PAPER = 100;

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "The sign-up could not be read." }, { status: 400 });
  }

  // Honeypot filled in: pretend success, store nothing.
  if (typeof input.website === "string" && input.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = String(input.email ?? "").trim();
  const paper = String(input.paper ?? "").trim().slice(0, MAX_PAPER);
  if (!email || email.length > MAX_EMAIL || !EMAIL.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhook) {
    console.error("GOOGLE_SHEETS_WEBHOOK_URL is not set.");
    return NextResponse.json(
      { error: "Results are not available right now. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "esat-results",
        email,
        paper,
        submittedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      console.error("ESAT sign-up webhook responded", res.status);
      return NextResponse.json(
        { error: "We could not save your email. Please try again." },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("ESAT sign-up webhook failed", err);
    return NextResponse.json(
      { error: "We could not save your email. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
