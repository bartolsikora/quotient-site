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
  page.tsx          Home: headline, ESAT countdown and the admissions journey
  esat/page.tsx     ESAT practice index: three tiers and question of the day
  esat/practice/page.tsx      Click-through starter practice set
  globals.css       Tailwind import, brand colours, type base, count-in animation (motion-safe only)
components/
  site-header.tsx   Wordmark and journey navigation
  site-footer.tsx
  wordmark.tsx      quotient wordmark (lavender italic t, SVG outlines)
  countdown.tsx     Client: countdown to ESAT_DATE (4 January 2027, UTC)
  math.tsx          Server-side KaTeX component
  ui/button.tsx     Pill button (primary only)
  quiz/quiz-card.tsx          Client: one question, instant feedback, worked solution. Controlled (selected/onChoose) or uncontrolled
  quiz/esat-paper.tsx         Client: one question per screen, previous/next, result, optional timer
  quiz/esat-question-of-the-day.tsx  Server: date-based question of the day
content/questions/
  types.ts          Question and InterviewPrompt types
  maths1.ts, maths2.ts, physics.ts   ESAT starter bank (10 each)
  interview.ts      Six public interview questions: category, prompt, optional videoUrl (no written answers)
  index.ts          Exports esatQuestions, interviewQuestions and interviewCategories
lib/
  utils.ts          cn()
  quiz.ts           Question of the day, paper pacing (pure functions)
  render-question.tsx  Server only: $...$ to KaTeX, pre-rendered for client cards
.env.example        Required environment variables
```

## Navigation

The header follows the admissions journey: `/guides` (application guides), `/esat` (ESAT prep), `/interview` (interview practice), `/tutoring` (tutoring). Built: `/` (home), `/guides` and `/guides/[slug]`, `/tutoring`, `/esat` and `/interview`.

## ESAT and interview practice (Thread 2)

- Question shape: `prompt`, `options`, `correctOption` (zero-based index) and `explanation`, which holds the worked solution.
- Maths uses `$...$` (inline) and `$$...$$` (display). Strings are converted to HTML on the server (`renderQuestion`), then passed to client cards. KaTeX never ships to the browser.
- Client state is in memory only, for one visit. Nothing is stored or sent.
- Practice is split across `/esat` (index: free past papers linked to official sources, free prediction papers, paid papers marked "Coming soon") and `/esat/practice` (click-through set).
- Pacing: a full part is 27 questions in 40 minutes. The timer scales for smaller banks (`paperMinutes`).
- Question of the day uses the UTC date and is rendered per request inside a Suspense boundary, because the `connection()` call requires it under Cache Components.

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
