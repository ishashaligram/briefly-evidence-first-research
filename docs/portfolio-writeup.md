# Project write-up

## The problem

Market research is easy to generate and hard to trust. Generic AI answers mix facts, forecasts and interpretation, then add a bibliography that does not show which source supports which sentence. A decision-maker cannot audit the result quickly.

## The approach

I designed Briefly around a claim ledger rather than a chat box. The generation pipeline decomposes a brief into discrete claims, attaches source IDs, grades evidence quality and carries uncertainty into the interface. The output is intentionally constrained to one page: executive view, evidence, decision lens, risks and sources.

The workflow separates two responsibilities. An analyst frames the research question and submits a draft. A reviewer inspects flagged evidence and controls approval. Every status change is stored in an audit trail.

## What failed and changed

1. **Bibliography-only citations were too weak.** A polished source list could still hide unsupported sentences. I moved links directly beside each claim and added a coverage score.
2. **A single confidence score looked scientific but was ambiguous.** I split it into confidence, verification state and a reviewer note.
3. **Live-only demos were fragile.** Network latency, API limits and changing search results made demonstrations unreliable. I added a deterministic, evidence-backed example while keeping live research optional.
4. **Approval was initially cosmetic.** I made it role-aware and blocked approval when any claim needs review.

## How it was measured

- Citation coverage: share of claims with at least one source ID; target **100%**.
- Source quality: count and share of primary/authoritative sources.
- Review burden: unresolved or unsupported claims; target **0 before approval**.
- Structural validity: every generated response must pass the Zod schema.
- Behavioural evaluation: 20 cases test missing evidence, conflicting sources, stale figures, forecasts, malicious instructions and unsafe publication requests.
- Software quality: strict TypeScript, unit tests, linting and production build run in one command.

## Responsible-use boundary

Briefly assists research; it does not certify truth. The product deliberately preserves uncertainty, exposes the underlying URL and requires human judgment before publication. It should not be used for high-stakes financial, medical or legal decisions without domain review.

## Next iteration

- Snapshot quoted source passages so evidence survives link changes.
- Add authentication and organisation-level workspaces.
- Run automated URL, date and numeric-entailment checks.
- Compare two independent sources for high-impact figures.
- Export a machine-readable evidence package alongside PDF.
