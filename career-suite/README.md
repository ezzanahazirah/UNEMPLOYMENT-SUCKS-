# Unemployment Sucks · Career Suite (EN / BM)

One self-contained HTML file (`index.html`): no installs and no external scripts or fonts. It works offline and on phones, tablets and laptops.

## Modules
| Section | What it does |
|---|---|
| Home | Dashboard: whose profile is active, profile completeness, applications, interview readiness |
| Profile | One profile per candidate (multi-candidate mode, data never mixed). Saved only on this device. No MyKad numbers (PDPA 2010). |
| Documents | ATS resume, Government / academic CV (SPA, e-Recruitment Sarawak), EN/BM cover letter, certified-copy checklist, ATS keyword check against a job ad. Print / Save as PDF or copy as plain text. |
| Jobs | One-tap searches on LinkedIn, Indeed, JobStreet, Jora and Glassdoor; links to Hiredly, MauKerja, RiceBowl, FastJobs, MYFutureJobs, Foundit and Sarawak GLC / government portals. Rapid-apply tracker: match %, ready-to-paste cover note and screening answers, status. **The app never submits anything: the user presses Submit on the portal.** |
| HR & Law | Employee / employer views: Labour Ordinance (Sarawak) Cap. 76 and its 2025 amendment, minimum wage, EPF, SOCSO/EIS, LHDN, unfair dismissal (IRA 1967 s.20), PDPA, offer letters. Each card links its source. |
| Interview prep | Full Interview PrepPass module: company research board, flashcards, quiz, cheat sheet, dress code, checklist, WhatsApp / Telegram / email sharing. "Prep this interview" in the tracker fills it in. |

## Storage
- Global keys: `us.g.*` (language, candidate list, active candidate).
- Per-candidate keys: `us.v1.<candidateId>.*`. Deleting a candidate removes only their keys.

## Editing
- Source of the suite layer: `src/suite.js` and `src/suite.css`.
- `index.html` is built by `src/build.py`, which merges them into `src/base.html` (the interview-prep module). Run `python3 career-suite/src/build.py`. You can also edit `index.html` directly.
- Demo data is fictional ("Aina Binti Contoh", "Contoh Holdings Sdn Bhd").

General guidance only, not legal advice. Law facts as of December 2026; check the linked sources before relying on them.
