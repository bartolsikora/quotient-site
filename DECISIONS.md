# Decisions

Settled choices for quotient. Record a new decision here before a thread relies on it. Each entry gives the date, the decision and the reason.

## Settled (set by Bartol, 2026-12-17)

1. **Name and visual direction.** The name is "quotient" (written as "quo/tient" until 22 December 2026) and is final. The whole site follows BRAND.md: Off White paper, Steel Azure primary, Newsreader and Instrument Sans, no cards, gradients or stock imagery. Only the clean, distraction-free question layout is borrowed from Pearson VUE. Its heavy grey and blue colour scheme is not.
2. **ESAT modules and pacing.** Launch with Mathematics 1, Mathematics 2 and Physics. Use the standard 27 questions in 40 minutes. Chemistry is not in Phase 1.
3. **Tutoring inquiry routing.** No paid email provider in Phase 1. Form submissions are posted to a Google Apps Script web app (`GOOGLE_SHEETS_WEBHOOK_URL`) that appends a row to a Google Sheet. The script can optionally send a notification with `MailApp.sendEmail`. All leads sit in one free sheet for review. This replaces the Resend or Formspree option in TECH_STACK.md.
4. **Founder bio.** Bartol is the featured founder. He holds a Bachelor's and a Master's in Engineering Science from St John's College, University of Oxford, specialising in Mechanical Engineering. He has 6 years of admissions exam tutoring experience, the last 2 full-time. Open slots are shown for vetted external tutors alongside him. The bio page is built in the tutoring thread, not Thread 1.
5. **Analytics.** Vercel Web Analytics (`@vercel/analytics`), with no cookies and no configuration beyond the `<Analytics />` component in the root layout.

## Carried from TECH_STACK.md

6. **Framework.** Next.js App Router with TypeScript. Next 16 in use at scaffold time.
7. **Styling.** Tailwind CSS v4 with brand tokens in `app/globals.css` (`@theme`). shadcn/ui conventions for components (`cva`, `cn` helper, `components/ui/`).
8. **Maths rendering.** KaTeX, rendered on the server with `components/math.tsx`, so no client JavaScript is sent.
9. **Hosting.** Vercel, connected to GitHub.
10. **No accounts, database, auth library or payment SDK in Phase 1.** Practice state is client-side only. No login.
11. **Content.** Guides as MDX. ESAT and interview questions as typed TS/JSON files tagged by module, difficulty, prompt, options, correctOption and explanation.

## Thread 2 decisions (2026-12-17)

12. **Starter bank size.** The bank has 10 questions per module, not the 27 in a full part. The timed run uses pro-rata time (for 10 questions, 15 minutes). A full 27-question paper per module needs about 17 more questions each. Pending: content work.
13. **Feedback model.** Instant right/wrong feedback and a worked solution on every question. No scoring is stored.
14. **Interview format.** Interview prompts are open questions with a framework and a plain-text model answer. They are not multiple choice.

## Thread 3 decisions (2026-12-18)

15. **Practice index in three tiers.** `/esat` lists free past papers, free prediction papers and paid prediction papers. The click-through set lives at `/esat/practice`.
16. **Past papers link to official sources only.** The free tier links to the official ESAT preparation site run by UAT-UK (`https://esat-tmua.ac.uk/?p=809`), which publishes the ENGAA 2016 to 2023 papers and ESAT guides. No copies of past papers are hosted in the repo or on the site.
17. **Paid tier is a placeholder.** Paid prediction papers show "Coming soon". No payment provider or payment code exists in the repo.
18. **Countdown.** The home page counts down to 4 January 2027, from midnight UTC. Digits fade in on change. The animation is disabled under `prefers-reduced-motion`.
19. **Click-through practice.** One question per screen with previous and next controls, a progress rule, a result summary, and the optional timed run. Answers are kept in memory for the visit only.

## Logo (2026-12-22)

20. **Logo.** The wordmark is "quotient" with a leaning Lavender Grey italic t in place of the division slash, drawn as SVG outlines in `components/wordmark.tsx`. The tab icon is the same t. This replaces the "quo/tient" slash logo. The name is written "quotient" everywhere.

## Tutoring booking (2026-12-22)

21. **Calendly booking widget.** The `/tutoring` page embeds Bartol's Calendly event inline, under the inquiry form, under the heading "Need more info? Book a short call". It loads Calendly's script and stylesheet from `assets.calendly.com` in the client component `components/calendly-embed.tsx`. No booking data is stored in the repo, and no Calendly API key is used. The event is `compos-interview-i-with-bartol`. Bartol to confirm this is the right event type for general info calls.

## Interview bank (2026-12-22)

22. **Interview bank scope.** Only six questions from Bartol's interview sheet are public, one or two from each of Maths, Motion, Electricity, Statics and Energy. The five generic sample prompts from Thread 2 are removed. Questions are typed data in `content/questions/interview.ts`.
23. **Solutions are videos.** Bartol gives each solution in his own video, so the site carries no written answers or graphs. Each question has a placeholder tile (`components/solution-video.tsx`) until `videoUrl` is set.
24. **Rest of the bank stays private.** The other questions and their worked answers are kept outside the repository, because the repository is public. The interview page no longer has a question of the day, since six questions are all listed.

## Thread 4 decisions (2026-12-22)

21. **Exam-style practice replaces the instant-feedback click-through.** `/esat/practice` lists the papers. Each paper runs like the real test: a timed or untimed choice, a question navigator with flags, an end-exam confirmation, and no feedback until the end. The instant-feedback click-through from decision 19 is retired. Its one-question-at-a-time layout is replaced by the navigator layout.
22. **Papers.** One paper per module (Maths 1, Maths 2, Physics), each full length at 27 questions in 40 minutes, plus a nine-question diagnostic (three per module) with a scaled timed run. Questions are original and tagged by topic in `content/questions/topics.ts`.
23. **Results and solutions unlock with an email.** Results, the topic breakdown and worked solutions sit behind an email form. The email goes through `/api/esat-signup` to the same Apps Script web app as tutoring, with `source: "esat-results"`. The unlock is stored in the browser only (`quotient-esat-unlocked`). There are no accounts and no answers are stored.
24. **Results show raw marks.** Each correct answer is 1 mark. The official score for each part is on a 1.0 to 9.0 scale, but the raw-to-scaled conversion is not published here, so the site shows raw marks only.
25. **Results hexagon.** Each Maths or Physics paper has six topic axes, and each topic is a group of questions. The cohort average is a placeholder at 50% until real data exists. The label on the chart says so.
26. **Colour schemes are an exam-only choice.** Off white (default), Steel Azure and Near black, all built from BRAND.md colours. They apply inside the exam only, and the rest of the site stays light.
27. **Benchmarks.** There is no pass mark for any of the three universities, so /esat states that and quotes only UAT-UK's scaling (median 4.5, 90th percentile 7.0 per module). Third-party target scores are not published.

## Open

- **Repository.** No GitHub repository is attached to this project yet. Thread 1 is built in the working container, not pushed anywhere. The owner/repo must be given before it can be pushed.
- **Guide content and sources.** Not decided. Needs Bartol's input before writing guides.
