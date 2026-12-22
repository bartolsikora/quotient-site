"use client";

import { useEffect, useState } from "react";

// The ESAT date, counted from midnight UTC on that day.
export const ESAT_DATE_LABEL = "4 January 2027";
const ESAT_TARGET = Date.UTC(2027, 0, 4);
const MINUTE_MS = 60_000;

// Hourglass geometry in its own 56 by 88 box. The neck sits at y = 44.
const BULB_TOP = 4;
const NECK = 44;
const BULB_BOTTOM = 84;
const BULB_HEIGHT = NECK - BULB_TOP;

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
    // Ten updates a second keeps the sand draining smoothly.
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

  // Share of the current minute still to run. The sand drains from the top bulb into the
  // bottom one, and the next minute refills the top bulb.
  const minuteLeft = remaining === null ? 1 : (remaining % MINUTE_MS) / MINUTE_MS;
  const topSandHeight = BULB_HEIGHT * minuteLeft;
  const bottomSandHeight = BULB_HEIGHT * (1 - minuteLeft);

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-start justify-center gap-2 sm:gap-4">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex items-start gap-2 sm:gap-4">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="font-serif text-[40px] leading-none text-azure sm:text-[56px]"
              >
                :
              </span>
            )}
            <div className="text-center">
              <dd
                key={unit.value}
                className="count-in font-serif text-[40px] leading-none tabular-nums text-azure sm:text-[56px]"
              >
                {unit.value === undefined ? "–" : unit.value.toString().padStart(2, "0")}
              </dd>
              <dt className="mt-3 text-[14px] text-slate-ink">{unit.label}</dt>
            </div>
          </div>
        ))}
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 56 88"
        width="56"
        height="88"
        className="mt-10 text-azure"
      >
        <defs>
          <clipPath id="hourglass-upper">
            <path d={`M10 ${BULB_TOP} H46 L28 ${NECK} Z`} />
          </clipPath>
          <clipPath id="hourglass-lower">
            <path d={`M28 ${NECK} L10 ${BULB_BOTTOM} H46 Z`} />
          </clipPath>
        </defs>
        {/* Sand left in the top bulb, which drains down towards the neck. */}
        <rect
          x="0"
          y={NECK - topSandHeight}
          width="56"
          height={topSandHeight}
          fill="currentColor"
          clipPath="url(#hourglass-upper)"
        />
        {/* Sand collected in the bottom bulb. */}
        <rect
          x="0"
          y={BULB_BOTTOM - bottomSandHeight}
          width="56"
          height={bottomSandHeight}
          fill="currentColor"
          clipPath="url(#hourglass-lower)"
        />
        {/* Glass outline. */}
        <path
          d={`M10 ${BULB_TOP} L46 ${BULB_TOP} L28 ${NECK} L46 ${BULB_BOTTOM} L10 ${BULB_BOTTOM} L28 ${NECK} Z`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Frame caps top and bottom. */}
        <rect x="6" y="0" width="44" height="3" rx="1" fill="currentColor" />
        <rect x="6" y="85" width="44" height="3" rx="1" fill="currentColor" />
      </svg>
    </div>
  );
}
