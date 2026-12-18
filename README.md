# UNEMPLOYMENT SUCKS

A Malaysian and Sarawakian job application skill and bundle pack for Claude and other agents that read `SKILL.md`. It covers ATS-safe resumes, government and academic CVs (SPA and e-Recruitment Sarawak), cover letters, HR and employment-law information for employees and employers, and job sourcing focused on Kuching and Sarawak.

The skill gives general information, not legal advice.

## What's in the pack

| Path | What it is |
|---|---|
| `skills/sarawak-malaysia-career-agent/SKILL.md` | The skill: who it serves, its four areas, the zero-fabrication rule, and the workflow. |
| `skills/sarawak-malaysia-career-agent/references/document-standards.md` | Resume, CV, cover letter and portfolio standards, plus an AI-literacy skill bank template. |
| `skills/sarawak-malaysia-career-agent/references/legal-framework.md` | Labour Ordinance (Sarawak) Cap. 76 and the federal laws that also apply in Sarawak, credential rules, and certified-copy standards. |
| `skills/sarawak-malaysia-career-agent/references/job-platforms.md` | Malaysian and Sarawak job portals, the Kuching location scope, and the Rapid-Apply Table format. |
| `PROMPTS/01-claude-project-instructions.md` | The same guidance written as instructions for a Claude Project. |
| `AGENSI_LISTING.md` | Notes on packaging, testing, pricing and positioning for a listing on agensi.io. |
| `.claude/settings.json` | Lets Claude Code use read-only connector tools without asking each time. |

## Using it

- **claude.ai or the Claude desktop app:**
  1. Turn on code execution, which skills need. On Free, Pro, Max and Ultra this is in **Settings > Capabilities**, where it's called **Code execution and file creation** or **Create and edit files**. On Team and Enterprise, an Owner turns it on for the organization.
  2. Zip the skill folder from inside `skills/`, so the folder sits at the top of the ZIP: `zip -r sarawak-malaysia-career-agent.zip sarawak-malaysia-career-agent/`. On Windows, right-click the `sarawak-malaysia-career-agent` folder and choose **Send to > Compressed (zipped) folder**.
  3. Open [your skills](https://claude.ai/customize/skills/yours). In the desktop app, choose **Customize > Skills**, or **Plugins** if that's what your sidebar shows.
  4. Choose **Add**, then **Upload skill** (or **Upload plugin**), add the ZIP, and turn the skill on.
  5. Ask for a resume, CV, cover letter or HR question in a new chat. You can also type `/` and pick the skill by name.
- **Claude Code or another `SKILL.md` agent:** copy `skills/sarawak-malaysia-career-agent/` into your agent's skills folder, for example `~/.claude/skills/`. The agent loads it when a request matches the skill's description.
- **Claude Projects:** paste `PROMPTS/01-claude-project-instructions.md` into the project's instructions, and add the files in `references/` as project knowledge.

## Ground rules

- **Zero fabrication.** The skill never invents employers, titles, scale, tools, grades, dates or legal clauses.
- **One person per case.** Each candidate's or employer's data stays separate.
- **You press Submit.** When the skill helps fill in a job application, it stops before the final submit unless you allow it to go further in that chat.
- **Check the law.** Laws and rates change, including the minimum wage, so confirm with JTK Sarawak, the agency concerned or a lawyer before you act.

## License

MIT. See `LICENSE`.
