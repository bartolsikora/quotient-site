"use client";

import Script from "next/script";

const CALENDLY_URL = "https://calendly.com/bartolsikora/compos-interview-i-with-bartol";

declare global {
  interface Window {
    Calendly?: { initInlineWidgets: () => void };
  }
}

// Inline Calendly booking widget. The script loads when idle and initialises the
// widget once it is ready, so it also works after client-side navigation.
export function CalendlyEmbed() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://assets.calendly.com/assets/external/widget.css"
        precedence="default"
      />
      <div
        className="calendly-inline-widget mt-4 min-w-[320px] w-full max-w-[40rem]"
        data-url={CALENDLY_URL}
        style={{ height: 700 }}
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onReady={() => window.Calendly?.initInlineWidgets()}
      />
    </>
  );
}
