// Tile for Bartol's solution video. Shows a placeholder until `videoUrl` (an embed URL) is set.
export function SolutionVideo({ title, videoUrl }: { title: string; videoUrl?: string }) {
  if (videoUrl) {
    return (
      <div className="mt-4 aspect-video w-full max-w-[640px]">
        <iframe
          src={videoUrl}
          title={title}
          loading="lazy"
          allowFullScreen
          className="h-full w-full border border-rule"
        />
      </div>
    );
  }

  return (
    <div className="mt-4 flex aspect-video w-full max-w-[640px] flex-col items-center justify-center border border-rule text-center">
      <p className="font-serif text-[21px] leading-[1.3] text-ink">Solution video</p>
      <p className="mt-1 text-[15px] text-slate-ink">Coming soon</p>
    </div>
  );
}
