"use client";

import { useEffect, useState } from "react";

// The ESAT date, counted from midnight UTC on that day.
export const ESAT_DATE_LABEL = "4 January 2027";
const ESAT_TARGET = Date.UTC(2027, 0, 4);
const MINUTE_MS = 60_000;

function split(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3_600),
    minutes: Math.floor((total % 3_600) / 60),
  };
}

// Server render and first client render show placeholders, so the page does not shift.
export function EsatCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(ESAT_TARGET - Date.now());
    tick();
    // Ten updates a second keeps the line under the timer moving smoothly.
    const id = window.setInterval(tick, 100);
    return () => window.clearInterval(id);
  }, []);

  if (remaining !== null && remaining <= 0) {
    return (
      <p className="text-[19px] leading-[1.6] text-ink">
        The ESAT date, {ESAT_DATE_LABEL}, has arrived.
      </p>
    );
  }

  const parts = remaining === null ? null : split(remaining);
  const units = [
    { label: "Days", value: parts?.days },
    { label: "Hours", value: parts?.hours },
    { label: "Minutes", value: parts?.minutes },
  ];

  // The share of the current minute still to run. It starts full and draws back to nothing
  // as the seconds pass, then the next minute refills it.
  const minuteLeft = remaining === null ? 0 : (remaining % MINUTE_MS) / MINUTE_MS;

  return (
    <div>
      <dl className="grid grid-cols-3 gap-4 sm:gap-8">
        {units.map((unit) => (
          <div key={unit.label} className="border-t border-azure pt-4">
            <dd
              key={unit.value}
              className="count-in font-serif text-[40px] leading-none tabular-nums text-azure sm:text-[56px]"
            >
              {unit.value === undefined ? "–" : unit.value.toString().padStart(2, "0")}
            </dd>
            <dt className="mt-3 text-[14px] text-slate-ink">{unit.label}</dt>
          </div>
        ))}
      </dl>
      <div
        aria-hidden="true"
        className="mx-auto mt-10 h-[5px] w-[60%] overflow-hidden rounded-full bg-rule"
      >
        <div
          className="h-full origin-center rounded-full bg-azure"
          style={{ transform: `scaleX(${minuteLeft})` }}
        />
      </div>
    </div>
  );
}
