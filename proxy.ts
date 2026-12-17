import { NextResponse, type NextRequest } from "next/server";
import fs from "node:fs";
import path from "node:path";

// Unknown guide slugs get a real 404. Next renders the guide page as a stream, which would
// otherwise send 200 before notFound() runs, so the check happens here, before rendering.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  const file = path.join(process.cwd(), "content", "guides", `${slug}.mdx`);
  if (/^[a-z0-9-]+$/.test(slug) && fs.existsSync(file)) {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
}

export const config = {
  matcher: "/guides/:slug",
};
