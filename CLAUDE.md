# Project Context & Default Engineering Protocol (5W1H)

## Developer Profile & Technical Stack
- **Domain:** UNEMPLOYMENT SUCKS — a Malaysia & Sarawak career, HR compliance and job-application agent, built as Claude Project prompts and a `SKILL.md`-format skill intended for listing on Agensi.
- **Core Stack:** Markdown prompt and skill files (`PROMPTS/`, `skills/sarawak-malaysia-career-agent/` with `SKILL.md` + `references/`), Claude Code settings (`.claude/settings.json`), and the connectors/browser tools the agent uses for job sourcing.
- **Core Priorities:** Accurate jurisdiction (Sarawak Labour Ordinance Cap. 76 vs. Peninsular Employment Act 1955), PDPA-safe handling of candidate data, no mixing of the primary user's data with third-party candidates, honest "information, not legal advice" framing, and a self-contained skill that works for anyone, not just one user.

## Default Problem-Solving & Planning Protocol (5W1H)
Before writing code, modifying database schemas, debugging, or proposing architectural changes, always apply the **5W1H (Five Ws and One H)** framework:

- **Who:** Which user roles (e.g., job seekers, third-party candidates in Multi-Candidate Mode, employers/HR teams, Agensi buyers) interact with or are restricted from this feature?
- **What:** What exact functionality, prompt section, skill reference, setting, or bug fix is being implemented?
- **Where:** Which files, prompts, skill modules, reference documents, or `.claude/settings.json` permissions are affected?
- **When:** Under what user actions, document requests, job-search or auto-apply runs, or legal-update cycles does this run?
- **Why:** What is the root cause (for bugs) or functional/security requirement driving this change?
- **How:** What is the step-by-step implementation plan, including input validation, security/privacy checks, edge cases, and testing steps?

## Execution Rules
1. Present a concise **5W1H Plan** before executing multi-file edits, database migrations, or security rule changes.
2. Enforce strict data privacy and zero-leakage read/write permissions by default on sensitive HR or user records.
3. Keep admin interfaces and documentation straightforward so non-technical HR personnel can manage records without developer intervention.
4. Only bypass the 5W1H breakdown for trivial one-line syntax fixes or simple read-only codebase queries.
