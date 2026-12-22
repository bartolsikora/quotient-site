"use client";

import { useState, type FormEvent } from "react";

export const UNLOCK_KEY = "quotient-esat-unlocked";

// Results and worked solutions stay behind this form. No account is created; the browser
// remembers the unlock on this device only.
export function EmailGate({
  paperTitle,
  onUnlock,
}: {
  paperTitle: string;
  onUnlock: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/esat-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, paper: paperTitle, website: data.website }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(body.error ?? "Something went wrong. Please try again.");
        return;
      }
      window.localStorage.setItem(UNLOCK_KEY, "1");
      onUnlock();
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please check your connection and try again.");
    }
  }

  return (
    <div className="border-t border-[var(--exam-rule)] pt-8">
      <h2 className="font-serif text-[28px] leading-[1.2]">Your paper is marked</h2>
      <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-[var(--exam-muted)]">
        Enter your email to unlock your score, your breakdown by topic and the worked solution to
        every question. We keep your email to send occasional ESAT practice updates.
      </p>
      <form onSubmit={onSubmit} className="mt-6 flex max-w-[30rem] flex-col gap-3">
        <label className="text-[15px]" htmlFor="esat-email">
          Email address
        </label>
        <input
          id="esat-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="border border-[var(--exam-rule)] bg-transparent px-4 py-3 text-[17px] text-[var(--exam-ink)] focus:border-[var(--exam-accent)] focus:outline-2 focus:outline-[var(--exam-accent)]"
        />
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button
          type="submit"
          disabled={status === "sending"}
          className="self-start rounded-full bg-[var(--exam-accent)] px-6 py-2.5 text-[16px] font-medium text-[var(--exam-on-accent)] hover:opacity-90 disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Unlock results"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-[15px] text-[var(--exam-ink)]">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
