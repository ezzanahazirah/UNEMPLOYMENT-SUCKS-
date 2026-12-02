# Interview PrepPass — Universal Interview Guide & Mini-Game (EN / BM)

A single-file, zero-dependency web app (`index.html`) that helps anyone prepare for a job interview
for **any [Job Role] at any [Company, Location]** in Malaysia and Sarawak. Built to be sold or
shared as a template (e.g. on agensi.io).

## What's inside
| Module | What it does |
|---|---|
| Setup / customizer | Top-bar ⚙️ button opens a form: question set (7 job types + "other"), job role, company, location, date, online / in-person. Opens with a fictional demo ("Contoh Holdings Sdn Bhd", Kuching) so it works instantly. |
| Language toggle | Sticky EN ↔ BM switch for the whole interface and all content, written in plain everyday language. |
| 1. Company intel | Research prompts + quick links (Google, LinkedIn, Glassdoor, Indeed, JobStreet, MYFutureJobs, SSM e-Info), auto-saving notes, official pay benchmarks (RM1,700 minimum wage, EPF rates, with sources), Sarawak Labour Ordinance (Cap. 76) note. Never invents company facts or reviews. |
| 2. Q&A | 11 HR screening + 4 role-specific flashcards per job type, with "What HR looks for" and a sample answer. Flip, shuffle, mark "got it / practise again", progress meter. STAR card. 10-question scored quiz with best score. |
| 3. Cheat sheet | Mind map, online and in-person etiquette, green DO / red DON'T cards, dress code (corporate formal vs smart casual, wear vs avoid), local Malaysia/Sarawak tips. |
| 4. Checklist | 22 tappable items across 24h before / 1h before / during / after. Fills the readiness ring on the Interview Pass. |
| Share bar | WhatsApp, Telegram, Email, Copy link (link carries role/company/location/date/language), Copy summary (plain text for chat apps), native Share sheet where supported, Print / Save as PDF (dedicated one-page print layout). |

## Use it
- Open `index.html` in any modern browser, or host it anywhere static (GitHub Pages, Netlify, Vercel, your own site).
- Pre-fill for someone via URL: `index.html?role=Admin%20Officer&company=ABC%20Sdn%20Bhd&loc=Kuching&set=admin&date=2026-12-10&mode=inperson&lang=ms`
  - `set` = `comms`, `admin`, `software`, `cs`, `accounts`, `sales`, `hr`, `custom`
- Deep-link a module: `#company`, `#qa`, `#cheat`, `#checklist`.
- All notes, ticks and scores are stored in the browser (localStorage) on that device only.

## Customise / extend
All content lives in plain JS objects near the top of the `<script>`:
- `T` — interface text (`en` / `ms`)
- `PRESETS` + `ROLEQ` — add a job type by adding a key to both (4+ questions, each `{q,l,a}` with `en`/`ms`)
- `HRQ`, `QUIZ`, `CHECK`, `CHEAT` — HR questions, quiz, checklist, cheat sheet
- Tokens `{role}`, `{company}`, `{location}` are replaced with the user's setup (HTML-escaped).

## Tested
Headless Chromium at iPhone 13, Galaxy S9+, iPad Mini, 360px and 1366px desktop: no horizontal
scroll, no console errors, 44px+ touch targets on controls, setup/flip/quiz/checklist/language/persistence
and print layout exercised. Real-device Safari and Samsung Internet were not tested — do a quick pass before selling.

## Accuracy notes
- Minimum wage RM1,700/month: Minimum Wages Order 2024, P.U.(A) 376/2024 (gajiminimum.mohr.gov.my).
- EPF: employer 13% (wages ≤ RM5,000) / 12% above; employee 11%. Check kwsp.gov.my for changes.
- General guidance, not legal advice. Re-check figures before each sale/update.
