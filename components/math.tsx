import katex from "katex";
import { cn } from "@/lib/utils";

// Server-rendered KaTeX. Renders at build or request time, so no client JavaScript is shipped.
export function Math({
  tex,
  display = false,
  className,
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    output: "htmlAndMathml",
  });

  return (
    <span
      className={cn(display ? "my-4 block" : "inline", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
