# Architecture

## Stack

- Next.js 16 (App Router), TypeScript, React 19.
- Tailwind CSS v4 with brand tokens in `app/globals.css`.
- shadcn/ui conventions: `components/ui/` for primitives, `lib/utils.ts` for `cn()`.
- KaTeX for maths, rendered server-side (`components/math.tsx`). Stylesheet imported in the root layout.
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

The header follows the admissions journey: `/guides` (application guides), `/esat` (ESAT prep), `/interview` (interview practice), `/tutoring` (tutoring). Only the home page exists in Thread 1. The other routes are planned for later threads and currently return 404.

## Planned content structure (not yet built)

- **Guides:** MDX files in `content/guides/`.
- **ESAT and interview questions:** structured TS or JSON in `content/questions/`. Fields: `module` (Maths 1, Maths 2, Physics), `difficulty`, `prompt`, `options`, `correctOption`, `explanation`. Kept in a shape that can move to a database in Phase 2.
- **Tutoring inquiry:** form posts to `GOOGLE_SHEETS_WEBHOOK_URL`, a Google Apps Script web app that appends to a Google Sheet.

## Environment variables

| Name | Purpose |
|---|---|
| `GOOGLE_SHEETS_WEBHOOK_URL` | Apps Script endpoint for tutoring inquiries (Thread 2). Not yet used. |

## Constraints

- Light mode only. Do not add dark mode.
- No database, auth library or payment SDK in Phase 1.
- Keep dependencies minimal.
