"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-2 w-full rounded-none border border-rule bg-paper px-4 py-3 text-[17px] text-ink focus:border-azure focus:outline-2 focus:outline-azure";

export function TutoringForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/tutoring-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(body.error ?? "Something went wrong. Please try again.");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage("We could not reach the server. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <p className="text-[19px] text-azure" role="status">
        Thank you. Your inquiry has been received, and we will reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 max-w-[40rem]">
      <label className="block text-[15px] text-ink">
        Name
        <input name="name" required maxLength={120} autoComplete="name" className={fieldClass} />
      </label>
      <label className="block text-[15px] text-ink">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
      </label>
      <label className="block text-[15px] text-ink">
        Target university and course
        <input name="target" required maxLength={200} placeholder="for example, Engineering at Cambridge" className={fieldClass} />
      </label>
      <label className="block text-[15px] text-ink">
        Area of help
        <select name="area" required className={fieldClass} defaultValue="">
          <option value="" disabled>Choose one</option>
          <option>ESAT</option>
          <option>Interview preparation</option>
          <option>Engineering application strategy</option>
          <option>Other</option>
        </select>
      </label>
      {/* Honeypot: real visitors leave this empty. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-full bg-azure px-[26px] py-[13px] text-[15px] font-medium text-paper hover:bg-azure-hover disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send inquiry"}
        </button>
      </div>
      {status === "error" && (
        <p className="text-[15px] text-ink" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}
