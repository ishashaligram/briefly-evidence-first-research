# Briefly — evidence-first research studio

🚀 **[Open the live application](https://briefly-evidence-first-research.vercel.app)**

Briefly turns an open-ended market question into a one-page, decision-grade brief. Unlike a generic AI summary, every factual claim is attached to a source, source quality is visible, uncertainty is flagged, and a reviewer must approve the brief before publication.

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6) ![Tests](https://img.shields.io/badge/evaluation-20_cases-0b6b53) ![Responsible AI](https://img.shields.io/badge/human_approval-required-c27a1a)

## Product demo

[▶ Watch the two-minute muted product demo](https://1drv.ms/v/c/23115115f416c398/IQCJoL_cAdLWTZanAmHnprVEAZXCsMaZhu5bzePrzqYqab8?e=ekfqKP)

The recording is intentionally understandable without narration. Follow the workflow below alongside the muted demo.

### Demo workflow

```mermaid
flowchart LR
    A[1. Open workspace] --> B[2. Inspect market analytics]
    B --> C[3. Frame a research decision]
    C --> D[4. Review the evidence brief]
    D --> E[5. Switch to reviewer mode]

    A:::screen
    B:::analysis
    C:::action
    D:::evidence
    E:::review

    classDef screen fill:#15211d,stroke:#51e5b4,color:#ffffff
    classDef analysis fill:#15211d,stroke:#c9ff65,color:#ffffff
    classDef action fill:#15211d,stroke:#51e5b4,color:#ffffff
    classDef evidence fill:#f3f0e8,stroke:#17201d,color:#17201d
    classDef review fill:#fb6e52,stroke:#fb6e52,color:#111111
```

| Step | On-screen action | What it demonstrates |
|---:|---|---|
| **1** | Open the **Workspace** dashboard | Evidence protocol, trust index, active briefs and citation coverage are visible immediately. |
| **2** | Scroll through **India EV pulse** | A clearly labelled seeded dataset surfaces quarterly momentum, segment mix and evidence composition. |
| **3** | Open **Start intelligence run** | Research is scoped by market, geography, time horizon and a decision objective before generation. The demo does not submit a live API request. |
| **4** | Open the prepared **Field report** | Claim-level citations, confidence, verification flags, recommendations, risks, sources and methodology remain together in one auditable brief. |
| **5** | Switch from **Analyst** to **Reviewer** | Human responsibility is explicit; unresolved evidence remains visible before approval or publication. |

![Briefly evidence-first research workspace](docs/screenshots/01-workspace-hero.png)

## Product walkthrough

### Reproducible market analytics

128 seeded demonstration observations surface quarterly momentum, segment mix and confidence composition without presenting synthetic values as real-world facts.

![India EV pulse analytics dashboard](docs/screenshots/02-market-analytics.png)

### Decision-scoped research

Analysts define the market, geography, time horizon and decision objective before research begins.

<p align="center">
  <img src="docs/screenshots/03-research-form.png" width="520" alt="Decision-scoped research form" />
</p>

### Claim-level evidence brief

Each factual or numerical claim maps to a source, while confidence, verification state, recommendations, risks and methodology remain visible.

![One-page evidence-backed market brief](docs/screenshots/04-evidence-brief.png)

### Human review workflow

Separate analyst and reviewer views keep approval human-led and expose unresolved evidence before publication.

![Reviewer dashboard and evidence analytics](docs/screenshots/05-reviewer-dashboard.png)

## Why this stands out

- **Claim-level evidence ledger** — citations sit beside the claim they support, not in an untraceable bibliography.
- **Source discipline** — primary, authoritative and secondary sources are labelled; unsupported claims remain visible.
- **Human-in-the-loop workflow** — analyst and reviewer roles, review queue, blocked approval when claims need attention, and an audit trail.
- **Decision-ready output** — executive view, recommendations, opportunities, risks and an A4 one-page PDF export.
- **Real product behaviour** — persistent Neon Postgres data, schema validation, safe errors, demo mode and optional live web research.
- **Evaluation, not vibes** — 20 adversarial acceptance cases covering grounding, freshness, conflicts and refusal behaviour.

## Quick start

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open `http://localhost:4173`. The included India electric-mobility brief works without any API key.

For live research, copy `.env.example` to `.env`, add `OPENAI_API_KEY`, then restart. The key stays server-side and is never sent to the browser.

## Quality commands

```bash
npm run test
npm run lint
npm run build
npm run check
```

## Architecture

```text
React + TypeScript UI
        │ REST / validated JSON
Express API ─── Zod policy boundary
   │                    │
Neon Postgres audit store   OpenAI web search (optional)
```

The app is deliberately local-first: a recruiter can clone and verify it immediately. Live generation uses web search and structured output; deterministic demo data keeps the portfolio demo reliable.

## Responsible AI controls

- No personal data is required or included in the demo.
- Secrets remain in `.env` and are excluded from Git.
- Figures and factual claims require source IDs; sources include publisher, date, URL and quality tier.
- Forecasts are presented as scenarios, not established facts.
- Low-confidence and interpretation-heavy claims are flagged.
- External publication requires a reviewer; approval is blocked while claims remain flagged.
- Research actions and status changes are recorded in an audit trail.

## Repository guide

| Path | Purpose |
|---|---|
| `src/` | React product UI, API client, types and tests |
| `server/` | Express API, research orchestration, SQLite store and seeded demo |
| `evaluation/evaluation-set.md` | 20-case grounding and refusal test set |
| `docs/portfolio-writeup.md` | Problem, approach, failures, measurement and learnings |
| `docs/demo-script.md` | Two-minute recruiter demo script and shot list |
| `.env.example` | Optional live-research configuration |

## Scope and limitations

This is a portfolio-grade decision-support tool, not an autonomous investment adviser. A citation proves traceability, not truth: the reviewer must still inspect whether a source supports the exact claim, check publication dates and resolve conflicting evidence. Web availability and model output can vary; production deployment should add authentication, rate limiting, encrypted secret management and source-content snapshots.

## License

MIT — use and adapt with attribution.
