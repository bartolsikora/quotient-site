"use client";

import { useEffect, useState } from "react";

// The ESAT date, counted from midnight UTC on that day.
export const ESAT_DATE_LABEL = "4 January 2027";
const ESAT_TARGET = Date.UTC(2027, 0, 4);
const MINUTE_MS = 60_000;

// Hourglass geometry in a 48 by 72 box. The neck sits at y = 36.
const TOP_Y = 6;
const NECK_Y = 36;
const BOTTOM_Y = 66;
const BULB_HEIGHT = NECK_Y - TOP_Y;

// Smooth glass: each bulb is a curved shape that narrows to the neck.
const GLASS =
  "M8 6 H40 C40 18 26.5 24 26.5 36 C26.5 48 40 54 40 66 H8 C8 54 21.5 48 21.5 36 C21.5 24 8 18 8 6 Z";
const UPPER_BULB = "M8 6 H40 C40 18 26.5 24 26.5 36 H21.5 C21.5 24 8 18 8 6 Z";
const LOWER_BULB = "M21.5 36 H26.5 C26.5 48 40 54 40 66 H8 C8 54 21.5 48 21.5 36 Z";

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
    // Read the clock once per frame so the sand moves continuously.
    let frame = 0;
    const tick = () => {
      setRemaining(ESAT_TARGET - Date.now());
      frame = window.requestAnimationFrame(tick);
    };
    tick();
    return () => window.cancelAnimationFrame(frame);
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
  const pileTop = BOTTOM_Y - bottomSandHeight;

  // One grain falls each second. The key changes with the second, so the animation restarts.
  const secondKey = remaining === null ? 0 : Math.floor(remaining / 1000);

  return (
    <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto] items-start gap-x-2 sm:gap-x-4">
      {units.map((unit, index) => (
        <div key={unit.label} className="contents">
          {index > 0 && (
            <span
              aria-hidden="true"
              className="pt-4 font-serif text-[40px] leading-none text-azure sm:text-[56px]"
            >
              :
            </span>
          )}
          <div className="border-t border-azure pt-4 text-center">
            <div
              key={unit.value}
              className="count-in font-serif text-[40px] leading-none tabular-nums text-azure sm:text-[56px]"
            >
              {unit.value === undefined ? "–" : unit.value.toString().padStart(2, "0")}
            </div>
            <div className="mt-3 text-[14px] text-slate-ink">{unit.label}</div>
          </div>
        </div>
      ))}

      <svg
        aria-hidden="true"
        viewBox="0 0 48 72"
        width="40"
        height="60"
        className="ml-1 mt-5 text-azure sm:ml-3 sm:h-[72px] sm:w-[48px]"
      >
        <defs>
          <clipPath id="hourglass-upper">
            <path d={UPPER_BULB} />
          </clipPath>
          <clipPath id="hourglass-lower">
            <path d={LOWER_BULB} />
          </clipPath>
          {/* Sand is made of fine particles, so it reads as grains rather than a solid fill. */}
          <pattern id="sand-grain" width="3" height="3" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.9" fill="currentColor" />
          </pattern>
        </defs>

        {/* Sand left in the top bulb. */}
        <g clipPath="url(#hourglass-upper)">
          <rect
            x="0"
            y={NECK_Y - topSandHeight}
            width="48"
            height={topSandHeight}
            fill="currentColor"
            fillOpacity="0.12"
          />
          <rect
            x="0"
            y={NECK_Y - topSandHeight}
            width="48"
            height={topSandHeight}
            fill="url(#sand-grain)"
            fillOpacity="0.55"
          />
        </g>

        {/* Sand collected in the bottom bulb. */}
        <g clipPath="url(#hourglass-lower)">
          <rect
            x="0"
            y={pileTop}
            width="48"
            height={bottomSandHeight}
            fill="currentColor"
            fillOpacity="0.12"
          />
          <rect
            x="0"
            y={pileTop}
            width="48"
            height={bottomSandHeight}
            fill="url(#sand-grain)"
            fillOpacity="0.55"
          />
        </g>

        {/* A single grain drops through the neck once every second. */}
        <circle key={secondKey} cx="24" cy={NECK_Y} r="1.1" fill="currentColor">
          <animate
            attributeName="cy"
            from={NECK_Y}
            to={pileTop}
            dur="0.85s"
            fill="freeze"
          />
          <animate
            attributeName="opacity"
            values="0.9;0.9;0"
            keyTimes="0;0.85;1"
            dur="1s"
            fill="freeze"
          />
        </circle>

        {/* Glass outline and frame caps. */}
        <path
          d={GLASS}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect x="4" y="0" width="40" height="3" rx="1.5" fill="currentColor" />
        <rect x="4" y="69" width="40" height="3" rx="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}
