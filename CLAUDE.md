# Project Context & Default Engineering Protocol (5W1H)

## Product Profile & Technical Stack
- **Product:** UNEMPLOYMENT SUCKS — a paid Malaysian & Sarawakian ATS-standard job application guide, sold as a `SKILL.md`-format skill and a bundle pack (skill + Claude Project prompts + reference guides) on Agensi.
- **What buyers get:** ATS-compliant resume/CV, cover letter and selection-criteria standards for Malaysian private-sector and public-service applications (SPA, e-Recruitment Sarawak), document and certified-true-copy checklists, job-platform guidance, and Sarawak Labour Ordinance (Cap. 76) / federal employment-law reference material.
- **Core Stack:** Markdown only: `skills/sarawak-malaysia-career-agent/` (`SKILL.md` + `references/`), `PROMPTS/` (Claude Project instructions), `AGENSI_LISTING.md` (listing and pricing plan), and `.claude/settings.json`.
- **Core Priorities:** ATS accuracy that matches how Malaysian and Sarawak employers and portals actually screen; correct jurisdiction (Cap. 76 for Sarawak, not the Peninsular Employment Act 1955); a self-contained pack that works for any buyer, with no one person's data in it; PDPA-safe handling of candidate details; and honest listing claims ("information, not legal advice", no promised hiring outcomes).

## Default Problem-Solving & Planning Protocol (5W1H)
Before editing the skill, prompts or reference guides, changing what the bundle contains, or proposing changes to the listing, always apply the **5W1H (Five Ws and One H)** framework:

- **Who:** Which buyers or users does this serve or affect (e.g., fresh graduates, mid-career job seekers, public-service applicants, small Sarawak employers, third-party candidates in Multi-Candidate Mode)?
- **What:** What exact guide section, ATS rule, template, checklist, prompt, or listing text is being added, fixed or removed?
- **Where:** Which files (`SKILL.md`, a `references/` guide, a `PROMPTS/` file, `AGENSI_LISTING.md`, `.claude/settings.json`) and which tier of the bundle (free or paid) are affected?
- **When:** Under what buyer action does this apply (building a resume, applying on a given portal, a government application, an employer drafting an offer), and when must it be rechecked (portal changes, minimum-wage or labour-law amendments)?
- **Why:** What is the root cause (for an error) or the buyer, ATS, legal or sales requirement driving this change?
- **How:** What is the step-by-step plan, including the official source each rule or legal claim is checked against, privacy checks, edge cases, and how the change is tested on realistic buyer cases?

## Execution Rules
1. Present a concise **5W1H Plan** before multi-file edits, changes to what the paid bundle contains, or changes to legal or ATS guidance.
2. Keep the pack free of personal data: no real candidate's resume, MyKad details or contact information in the skill, prompts, references or examples, and handle any candidate data a buyer supplies under PDPA 2010.
3. Keep the guides and listing plain enough for a non-technical job seeker or small-business owner to follow without help, and make no claim a buyer could not verify.
4. Only bypass the 5W1H breakdown for trivial one-line fixes (typos, broken links) or simple read-only questions about the repo.
