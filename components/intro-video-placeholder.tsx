// Placeholder for the intro video. Replace the inner box with a player once the film is ready.
export function IntroVideoPlaceholder() {
  return (
    <figure aria-labelledby="intro-video-caption" className="mx-auto max-w-[720px]">
      <div className="relative flex aspect-video w-full items-center justify-center border border-rule bg-paper">
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-full border border-azure text-azure"
        >
          <svg width="18" height="20" viewBox="0 0 18 20" fill="currentColor">
            <path d="M1 1.2v17.6L17 10z" />
          </svg>
        </span>
        <span className="absolute bottom-4 left-5 text-[14px] text-slate-ink">
          Intro video, coming soon
        </span>
      </div>
      <figcaption id="intro-video-caption" className="mt-3 text-center text-[15px] text-slate-ink">
        One place for an engineering admission to Oxford, Cambridge or Imperial.
      </figcaption>
    </figure>
  );
}
