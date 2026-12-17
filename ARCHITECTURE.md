# Architecture

## Stack

- Next.js 16 (App Router), TypeScript, React 19.
- Tailwind CSS v4 with brand tokens in `app/globals.css`.
- shadcn/ui conventions: `components/ui/` for primitives, `lib/utils.ts` for `cn()`.
- KaTeX for maths, rendered server-side (`components/math.tsx`). Stylesheet imported in the root layout.
- `next-mdx-remote` and `gray-matter` for guides.
- `@vercel/analytics` for page views, via `<Analytics />` in the root layout.
- Hosting on Vercel from GitHub (repository not yet attached).

See [DECISIONS.md](./DECISIONS.md) for why.

## Layout

```
app/
  layout.tsx        Root layout: fonts, header, footer, analytics, KaTeX css
  page.tsx          Home: headline and the admissions journey
  globals.css       Tailwind import, brand colours, type base
components/
  site-header.tsx   Wordmark and journey navigation
  site-footer.tsx
  wordmark.tsx      quo/tient wordmark (lavender slash)
  math.tsx          Server-side KaTeX component
  ui/button.tsx     Pill button (primary only)
lib/
  utils.ts          cn()
.env.example        Required environment variables
```

## Navigation

The header follows the admissions journey: `/guides` (application guides), `/esat` (ESAT prep), `/interview` (interview practice), `/tutoring` (tutoring). Built: `/` (home), `/guides` and `/guides/[slug]` (guides), `/tutoring`. `/esat` and `/interview` are planned for the ESAT and interview thread and currently return 404.

## Planned content structure (not yet built)

- **Guides:** MDX files in `content/guides/` with `title`, `summary` and optional `order` frontmatter. Read by `lib/guides.ts`, rendered with `next-mdx-remote/rsc` at build time. Each file name becomes its URL.
- **Tutors:** founder and vetted tutors in `content/tutors.ts`.
- **ESAT and interview questions:** structured TS or JSON in `content/questions/`. Fields: `module` (Maths 1, Maths 2, Physics), `difficulty`, `prompt`, `options`, `correctOption`, `explanation`. Kept in a shape that can move to a database in Phase 2.
- **Tutoring inquiry:** `components/tutoring-form.tsx` posts to `app/api/tutoring-inquiry/route.ts`, which validates the fields and forwards them server-side to `GOOGLE_SHEETS_WEBHOOK_URL`, a Google Apps Script web app that appends to a Google Sheet. Setup is in README.md.

## Environment variables

| Name | Purpose |
|---|---|
| `GOOGLE_SHEETS_WEBHOOK_URL` | Apps Script web app URL for tutoring inquiries. Used only by the server route. |

## Constraints

- Light mode only. Do not add dark mode.
- No database, auth library or payment SDK in Phase 1.
- Keep dependencies minimal.
