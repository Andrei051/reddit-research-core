# reddit-research-core

Public disclosure repository for a **read-only**, **non-commercial** Reddit Data API client used in payment-operations research.

The main Research Core codebase (classification atlas, canonical signals, FOS validation) lives in a **private** repository. This repo documents how Reddit data is accessed, bounded, reviewed, and handled.

## Purpose

Support **manual, analyst-reviewed discovery** of public posts describing post-execution payment state problems — for example, money debited but not received, or settlement/traceability gaps after value movement.

This is **not**:

- a public bot (no posting, commenting, voting, or DMs)
- a scraping or resale pipeline
- an ML/AI training dataset
- a republication or syndication service

## Reddit API usage

| Property | Value |
|----------|-------|
| App type | `script` (personal use, single Reddit account) |
| App name | `signal-discovery` |
| Auth | OAuth2 password grant → `oauth.reddit.com` |
| Operations | **Read-only** subreddit search |
| Volume | ~30 search calls per weekly run; ≤200 posts per run |
| Subreddits | `personalfinance`, `UKPersonalFinance`, `Banking`, `dubai`, `UAE`, `saudiarabia` |

See [architecture.md](./architecture.md) for the end-to-end flow and [privacy.md](./privacy.md) for data-handling boundaries.

## Repository layout

```
reddit-research-core/     ← this repo (public disclosure)
reddit-fetch.example.js   ← illustrative OAuth search client
.env.example              ← credential template (never commit .env)
README.md
architecture.md
privacy.md
COMPLIANCE.md
```

Implementation that runs in production is maintained in the private Research Core repository. Behavior matches `reddit-fetch.example.js` in spirit: OAuth, bounded search, local JSON/CSV output, human review gate.

## Quick start (illustrative)

```bash
cp .env.example .env
# Fill REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET, REDDIT_USERNAME, REDDIT_PASSWORD
node reddit-fetch.example.js
```

Requires a Reddit **script** app created at [reddit.com/prefs/apps](https://www.reddit.com/prefs/apps) after Data API access approval.

## Analyst workflow

1. **Search & collection** — bounded OAuth searches against curated queries
2. **Review queue** — candidates scored with deterministic heuristics (no ML)
3. **Analyst classification** — human triage; most candidates rejected or held
4. **Research metrics** — aggregate programme metrics only; no bulk republication of Reddit content

Only items that pass human review may be referenced in private research notes. Reddit post text is not republished at scale.

## Contact

Reddit account: `Live-Version-563`

## Related documents

- [architecture.md](./architecture.md)
- [privacy.md](./privacy.md)
- [COMPLIANCE.md](./COMPLIANCE.md)
